// 장난감처럼 매끈한 재질: 색은 그림(map)이나 점 색, 윤기·살빛·테두리 빛을 조절한다
import * as T from 'three';
import { BEND, LIGHT } from './glsl.js';
import { share, LIT } from './engine.js';
const VERT = /* glsl */`
${BEND}
#include <common>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
varying vec3 vP, vN, vMv; varying vec2 vU; varying vec3 vC; uniform float uPuff, uFront;
#ifdef LM
attribute vec2 uv1; varying vec2 vU1;
#endif
#ifdef SWAY
attribute float sway;
#endif
#ifdef FACE
uniform mat4 uHead; uniform vec2 uHs; varying vec3 vF;
#endif
#ifdef SHELL
attribute vec4 color; attribute float aH; uniform float uLen, uWet; varying vec2 vH; varying vec3 vT;   // 털: 살갗 위로 겹겹이 띄운 얇은 껍질. color = 눕는 방향(rgb) 과 길이(a)
#endif
void main(){
  #ifdef FACE
  vF = ((uHead * vec4(position, 1.)).xyz - vec3(0., uHs.y, 0.)) / uHs.x + vec3(0., .80, 0.);
  #endif
  #include <beginnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <begin_vertex>
  #include <morphtarget_vertex>
  transformed += objectNormal * uPuff;
  #ifdef SHELL
  vH = vec2(aH, color.a * 1.6); transformed += (normal * aH * (1. - .30 * uWet) + (color.rgb * 2. - 1.) * aH * aH * (.60 + 1.3 * uWet) - vec3(0., .12, 0.) * aH * aH) * vH.y * uLen * (1. - .45 * uWet);
  vec3 tl = normal * (1. - .30 * uWet) + ((color.rgb * 2. - 1.) * (.60 + 1.3 * uWet) - vec3(0., .12, 0.)) * 2. * aH;   // 털 가닥이 뻗는 방향(결 따라 반짝이는 빛에 쓴다)
  #ifdef USE_SKINNING
  tl = (skinMatrix * vec4(tl, 0.)).xyz;
  #endif
  #endif
  #include <skinning_vertex>
  mat4 M = modelMatrix;
  #ifdef USE_INSTANCING
  M = M * instanceMatrix;
  #endif
  vec4 w = M * vec4(transformed, 1.); vN = normalize(mat3(M) * objectNormal); vP = w.xyz; vec4 mv = viewMatrix * w; vMv = mv.xyz; gl_Position = projectionMatrix * bend(mv);
  #ifdef SHELL
  vT = mat3(M) * tl;
  #endif
  #ifdef FRONT
  gl_Position.z = (uFront + (gl_Position.z / gl_Position.w - .9826) * 2.) * gl_Position.w;
  #endif
  #ifdef VC
  vC = color.rgb;
  #else
  vC = vec3(1.);
  #endif
  #ifdef USE_INSTANCING_COLOR
  vC *= instanceColor;
  #endif
  vU = uv;
  #ifdef LM
  vU1 = uv1;
  #endif
}`;
const FRAG = /* glsl */`
${LIGHT}
varying vec3 vP, vN, vMv, vC; varying vec2 vU; uniform vec3 uColor, uFlash; uniform float uGloss, uRough, uSss, uRim, uEmit, uAlpha, uClip; uniform sampler2D map; uniform vec4 uTone;
#ifdef LM
varying vec2 vU1; uniform sampler2D uLM;
#endif
#if defined(SHELL) || defined(WETS)
uniform float uWet, uWl;   // 젖은 정도(0 마름 … 1 헤엄치는 중)와 둘레의 물 높이. 한 캐릭터의 털·모자·고무가 같은 값을 함께 쓴다
vec3 soak(vec3 c, float k){ return max(mix(vec3(dot(c, vec3(.30, .59, .11))), c, 1. + .42 * k), 0.) * (1. - .40 * k); }   // 젖으면 짙고 진해진다
float gW = 0., gL = 0., gD = 1.;   // (gD: 물속 깊이 들어가면 젖은 털도 검게 보이지 않는다)
// 이 자리의 젖은 정도와, 물선에 맺힌 얇은 물띠
// 물에 잠긴 데와 물이 스며 올라온 데는 흠뻑, 그 위(hi 1 = 머리)는 덜 젖는다. n 은 물선을 들쭉날쭉하게 한다
void wetAt(vec3 P, float hi, float n){ float y = P.y - uWl + (n - .5) * .07; gW = uWet * mix(mix(.90, .54, hi), 1., smoothstep(.11, .01, y)); gD = mix(.25, 1., smoothstep(-.42, -.06, y)); gL = uWet * smoothstep(.016, .004, abs(P.y - uWl - .010 + (n - .5) * .012)); }
// 물속에 든 몸: 붉은빛부터 사라져 물빛으로 가라앉는다
vec3 sunk(vec3 c, vec3 P){ float d = max(uWl - P.y, 0.), k = uWet * smoothstep(.0, .025, d); return c * mix(vec3(1.), mix(vec3(.32, .48, .55), vec3(.11, .38, .52), smoothstep(.01, .28, d)), k * (1. - .62 * smoothstep(.30, .80, d))); }   // 깊이 잠수하면 물 자체가 빛깔을 덜어 가니 덜 가라앉혀 주인공이 또렷하다
// 몸을 타고 뒤로 흐르는 물막: 물속을 헤치고 나아가는 만큼 무늬가 뒤로 흘러 윤기가 일렁인다
vec3 film(vec3 N, vec3 P, float k){ vec2 q = vec2(P.x * 1.3 + P.y * .7, P.y * .8 + P.z * .62); vec2 g = texture2D(uFoam, q + vec2(0., uTime * .10)).rg - texture2D(uFoam, q + vec2(.030, .035 + uTime * .10)).rg; return normalize(N + vec3(g.x, 0., g.y) * k); }
#endif
#ifdef SHELL
varying vec2 vH; varying vec3 vT; uniform sampler2D uHair; uniform float uStrand;
// 털의 빛: 가닥 결을 따라 띠처럼 흐르는 윤기 두 겹(흰 것과 털빛 것), 뿌리 쪽 그늘, 역광에서 털빛으로 비치는 가장자리
vec3 furLit(vec3 alb, vec4 hx, vec3 N, vec3 V, vec3 P, float h){
  float nl = dot(N, uSun), sh = shadow(P + N * .02 + uSun * .22), wet = gW; vec3 w = vec3(.46, .26, .20) * uSss + .06, dif = clamp((nl + w) / (1. + w), 0., 1.); dif = dif * dif * (3. - 2. * dif) * .35 + dif * .65; dif *= mix(vec3(sh), vec3(1.), vec3(.34, .22, .17) * uSss);
  float up = N.y * .5 + .5; vec3 amb = warm(mix(uAmbDn, uAmbUp, up * up * (3. - 2. * up))); if (P.y < .15) dif *= 1. + smoothstep(.03, -.10, P.y) * uCausAmt * (caustic(P) - .42);
  float lite = clamp(nl, 0., 1.), deep = mix(mix(.62, .90, lite), 1., h);   // 빛이 비스듬할수록 뿌리는 이웃 털에 가려 어둡다
  vec3 c = alb * (uSunCol * dif * deep + amb * mix(.66, 1., h));
  vec3 T = normalize(vT), H = normalize(V + uSun); float s1 = dot(normalize(T + N * (.10 + .30 * hx.g)), H), s2 = dot(normalize(T - N * (.28 - .20 * hx.a)), H); s1 = sqrt(max(0., 1. - s1 * s1)); s2 = sqrt(max(0., 1. - s2 * s2));
  float gate = sh * smoothstep(-.25, .30, nl) * h * (.35 + .65 * h), sat = max(alb.r, max(alb.g, alb.b)) + .02; vec3 tint = alb / sat;
  c += uSunCol * tint * pow(s2, mix(9., 20., wet)) * mix(.28, .30, wet) * gate * (.55 + .9 * hx.r);
  c += uSunCol * (.35 + .65 * tint) * pow(s1, mix(40., 150., wet)) * (mix(.12, .50, wet) + wet * 1.0 * smoothstep(.72, .96, hx.g)) * gate;
  float nv = max(dot(N, V), 0.), fr = pow(1. - nv, 3.), bk = clamp(.5 - .5 * dot(V, uSun), 0., 1.), tips = (.30 + .70 * h) * (1. - .55 * wet);
  c += ((uAmbUp * 1.15 + uSunCol * .20 * clamp(nl + .55, 0., 1.)) * (.25 + .75 * up) * (alb * .85 + .12) + uSunCol * (tint * .55 + alb * .6) * bk * bk * mix(.35, 1., sh) * 1.5) * fr * uRim * tips;
  if (wet > .01) { vec3 R = reflect(-V, N); float F = mix(.04, 1., pow(1. - nv, 5.)), k = wet * (.35 + .65 * hx.r) * (.4 + .6 * h); c += skyCol(R, .22) * F * k * .95 + uSunCol * (pow(max(dot(N, H), 0.), 90.) * 1.9 + pow(max(dot(N, H), 0.), 14.) * .16) * k * sh * step(0., nl); }   // 젖은 털을 덮은 물막
  return c + alb * uEmit;
}
#endif
#ifdef FACE
// 입: 얼굴 앞에서 본 자리(vF)에 그린다. uLip = 높이·반너비·입꼬리·굵기, uMouth = 벌린 정도·처진 정도·동그란 정도(놀람)
varying vec3 vF; uniform vec4 uLip; uniform vec3 uMouth, uLipC;
// 눈썹: uBrowP = 가운데 자리(x, y)·반길이·굵기, uBrow = 올린 정도·기울기(+ 바깥이 위)·휜 정도
uniform vec4 uBrowP; uniform vec3 uBrow, uBrowC;
void brow(inout vec3 alb){
  if (vF.z < .06 || abs(vF.y - uBrowP.y) > .08) return; vec2 q = vec2(abs(vF.x) - uBrowP.x, vF.y - uBrowP.y - uBrow.x); float cs = cos(uBrow.y), sn = sin(uBrow.y); q = vec2(cs * q.x + sn * q.y, cs * q.y - sn * q.x);
  float u = clamp(q.x / uBrowP.z, -1., 1.), y = q.y + uBrow.z * u * u, w = uBrowP.w * (1. - .38 * u * u - .14 * u), d = length(vec2(max(abs(q.x) - uBrowP.z, 0.), y)) - w, e = max(fwidth(vF.y), .0008); alb = mix(alb, uBrowC, smoothstep(e, -e, d) * .92);
}
float lipY(float b){ return mix(uLip.x - .028 + uLip.z * b * b * b - .066 * b * (1. - b), uLip.x - .027 - .040 * b * b, uMouth.y); }
// 점에서 입꼬리 선까지의 거리: 가장 가까운 자리를 세 번 고쳐 찾는다(이음매와 가시가 생기지 않는다)
float lipD(vec2 p, float h){ float b = min(p.x / h, 1.); for (int i = 0; i < 3; i++) { float y = lipY(b), s = (lipY(b + .01) - y) / (.01 * h); b = clamp(b + (p.x - b * h + (p.y - y) * s) / (h * (1. + s * s)), 0., 1.); } return length(p - vec2(b * h, lipY(b))); }
void mouth(inout vec3 alb){
  if (vF.z < .12 || abs(vF.x) > .16 || vF.y > uLip.x + .06 || vF.y < uLip.x - .18) return; float e = max(fwidth(vF.y) + fwidth(vF.x), .0006) * .7, w = uLip.w, op = uMouth.x;
  // 놀란 입: 동그라미
  if (uMouth.z > .5) { vec2 r = vec2(uLip.y * .46, .030) * (.35 + .75 * op), q = (vF.xy - vec2(0., uLip.x - .062)) / r; float l = (dot(q, q) - 1.) / max(2. * length(q / r), 1.); vec3 c = mix(vec3(.12, .006, .012), vec3(.85, .17, .20), smoothstep(1.05, .85, length((q - vec2(0., -.85)) / vec2(.80, .75)))); alb = mix(alb, c, smoothstep(e, -e, l)); alb = mix(alb, mix(alb * vec3(.4, .2, .16), uLipC, .5), smoothstep(w * .5 + e, w * .5 - e, abs(l))); alb *= mix(vec3(1.), vec3(.72, .50, .42), .5 * exp(-l * l / .00012) * step(0., l)); return; }
  float h = uLip.y * (1. - .10 * uMouth.y), x = abs(vF.x), b = x / h, l = lipD(vec2(x, vF.y), h);
  // 벌린 입: 위는 입꼬리 선, 아래는 둥근 활꼴. 그 안에 이와 혀
  if (op > .02) {
    float t = lipY(min(b, 1.)), y1 = lipY(1.), yc = lipY(0.), y0 = yc - .070 * op * (1. - .25 * uMouth.y), H = max(y1 - y0, .004), bot = min(t, y1 - H * pow(max(0., 1. - b * b), .62)), v = (yc - vF.y) / max(yc - y0, .001), th = min(.0185, (t - bot) * .40) * (1. - .55 * b * b), dt = t - vF.y;
    vec3 c = mix(vec3(.26, .022, .030), vec3(.045, .002, .006), smoothstep(.0, .55, v) * smoothstep(1., .2, b)); vec2 q = vec2(b / .66, (v - 1.16) / .66); float tq = length(q);                                     // 목구멍으로 갈수록 어둡다
    c = mix(c, vec3(.92, .20, .22) * (.55 + .55 * smoothstep(1.05, .35, tq)) * (1. - .30 * exp(-x * x / .00002) * smoothstep(1., .5, tq)) + vec3(.22, .12, .11) * smoothstep(.42, .0, length(q - vec2(.42, -.52))), smoothstep(1.06, .92, tq));   // 가운데가 살짝 패고 젖어 반짝이는 혀
    c = mix(c, vec3(.97, .94, .88) * (.52 + .50 * smoothstep(.0, .010, dt)) * (1. - .16 * smoothstep(th * .55, th, dt)) * (1. - .45 * b * b), smoothstep(th + e, th - e, dt) * smoothstep(.86, .76, b));   // 윗입술 그늘이 드리운 윗니
    if (b < 1.) alb = mix(alb, c, smoothstep(-e, e, dt) * smoothstep(-e, e, vF.y - bot));
    if (vF.y < y1) { float u = (y1 - vF.y) / H; l = min(l, abs(pow(u, 1.61) + b * b - 1.) / length(vec2(2. * b / h, 1.61 * pow(u, .61) / H)) + w * .2); }
  }
  float up = step(lipY(min(b, 1.)), vF.y), tp = smoothstep(1.35, .9, b); w *= .62 * mix(1., .55, smoothstep(.55, 1., b)); vec3 sk = alb;                       // 선은 가늘게, 입꼬리로 갈수록 스러진다
  alb *= mix(vec3(1.), vec3(.66, .44, .36), .60 * exp(-l * l / mix(.00022, .00007, up)) * tp); alb *= 1. + .16 * exp(-pow((l - .017) / .008, 2.)) * tp;   // 접힌 자리는 붉은 그늘, 그 옆은 도톰하게 솟아 빛을 받는다
  alb = mix(alb, mix(sk * vec3(.34, .17, .13), uLipC, .55), smoothstep(w + e, w - e, l));
  float cy = lipY(1.), dc = length((vec2(x, vF.y) - vec2(h * 1.10, cy + .006)) / vec2(.016, .022)); alb *= mix(vec3(1.), vec3(.80, .62, .55), .5 * smoothstep(1., .2, dc) * (1. - uMouth.y));   // 웃을 때 입꼬리에 패는 볼우물
}
#if !defined(BEAK) && defined(WETS)
#define NAPE 1
#endif
#if defined(BEAK) && defined(WETS)
#define NAPE 0
#endif
// 뒤통수와 등의 볼거리: 목덜미로 모이는 털 결, 모자 끈에 눌린 자리와 그 밑으로 볼록한 털, 귀 밑 그늘, 등줄기. 헤엄칠 때(k)만 드러난다
void nape(inout vec3 alb, inout vec3 N, float k){
  float b = smoothstep(.07, -.08, vF.z) * k; if (b < .01) return; vec3 A = vec3(1.);
  if (vF.y > .72) {
    float an = atan(vF.x, -vF.z), dn = clamp((1.05 - vF.y) / .30, 0., 1.); vec2 q = vec2(an * mix(.62, .40, dn) + .10 * sin(vF.y * 21.) * an, vF.y * .34); float h = texture2D(uFoam, q * vec2(1.5, .55)).g * .55 + texture2D(uFoam, q * vec2(4.3, 1.1) + .31).g * .45 - .5;
    alb *= max(1. + 1.7 * h * b, .2); vec3 X = dFdx(vP), Y = dFdy(vP); N = normalize(N - (normalize(X + 1e-6) * dFdx(h) + normalize(Y + 1e-6) * dFdy(h)) * 1.6 * b);
    #if NAPE
    float d = 1.041 - .024 * smoothstep(-.28, -.02, vF.z) - vF.y; A *= mix(vec3(1.), vec3(.22, .14, .12), .95 * b * exp(-max(d - .018, 0.) / .034)); A *= 1. + .38 * b * exp(-pow((d - .115) / .036, 2.));
    #endif
    vec2 e = vec2(abs(vF.x) - .245, vF.y - .985) / vec2(.085, .13); A *= mix(vec3(1.), vec3(.34, .22, .20), .85 * k * smoothstep(1.25, .25, length(e))); A *= mix(vec3(1.), vec3(.50, .36, .33), .75 * b * smoothstep(.875, .755, vF.y)); A *= 1. - .14 * b * exp(-vF.x * vF.x / .0012) * smoothstep(1.0, .84, vF.y);
  } else if (abs(vF.x) < .16) {
    float t = smoothstep(.44, .54, vF.y) * smoothstep(.76, .68, vF.y); A *= 1. - .34 * b * t * exp(-vF.x * vF.x / .00045); vec2 w = vec2(abs(vF.x) - .062, vF.y - .640) / vec2(.040, .060); A *= 1. + b * t * (.30 * exp(-dot(w, w)) - .18 * exp(-dot(w - vec2(.2, -1.7), w - vec2(.2, -1.7))));
  }
  alb *= A;
}
#endif
void main(){
  vec3 alb = uColor * vC; float a = uAlpha;
  #ifdef MAP
  vec3 m = pow(texture2D(map, vU).rgb, vec3(2.2));
  if (uTone.w > 0.) { float hi = max(m.r, max(m.g, m.b)), lo = min(m.r, min(m.g, m.b)); m = mix(vec3(hi), uTone.rgb * min(1.25, .25 + .75 * hi / uTone.w), smoothstep(.25, .5, (hi - lo) / max(hi, .001))); }
  alb *= m;
  #endif
  #ifdef FACE
  #if !defined(SHELL) && !defined(BEAK)
  mouth(alb);
  #endif
  brow(alb);
  #endif
  #ifdef SHELL
  // uHair: r = 가닥 높이, g = 가닥마다 다른 값, b = 뭉치 가운데에서 떨어진 정도, a = 뭉치마다 다른 값. 젖으면 뭉치 가운데로 모여 뾰족한 가시가 된다
  if (vH.y < .03) discard; vec4 hx = texture2D(uHair, vU * uStrand); float hs = hx.r * mix(1., clamp(1.30 - hx.b * 1.2, .80, 1.14) * (.92 + .16 * hx.a), uWet), ht = .10 + .84 * vH.x; a = smoothstep(ht - .10, ht + .12, hs) * smoothstep(.03, .12, vH.y) * (1. - .30 * vH.x * vH.x * vH.x); if (a < .03) discard;
  #ifdef FACE
  wetAt(vP, smoothstep(.70, .84, vF.y), hx.a);
  #else
  wetAt(vP, 0., hx.a);
  #endif
  alb = soak(alb * (.93 + .14 * hx.g) * (.95 + .10 * hx.a), gW * gD) * mix(1., .78 + .44 * hx.a, .5 * gW) * mix(mix(.84, .80, gW), 1.18, vH.x * (.80 + .20 * smoothstep(ht - .1, ht + .5, hs)));
  #endif
  vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N; vec3 V = normalize(cameraPosition - vP);
  #ifdef MATCAPLESS
  vec3 c = alb;
  #elif defined(SHELL)
  if (gW > .01) N = film(N, vP, .95 * gW);
  #ifdef FACE
  nape(alb, N, uWet);
  #endif
  if (uWet > .01) alb = sunk(alb, vP);
  vec3 c = furLit(alb, hx, N, V, vP, vH.x) + gL * (uAmbUp * .28 + uSunCol * .14);
  #elif defined(WETS)
  float dry = min(uGloss * 2., 1.), bd = 0.;
  if (uWet > .01) {
    #ifdef FACE
    wetAt(vP, smoothstep(.70, .84, vF.y), .5);
    #else
    wetAt(vP, 0., .5);
    #endif
    #ifdef FACE
    nape(alb, N, uWet);
    #endif
    alb = sunk(alb, vP); N = film(N, vP, .45 * gW);
    #ifdef MAP
    // 맺힌 물방울: 크기가 저마다 다르고, 천천히 불어났다가 흘러내려 사라진다. 멀어 점보다 작아지면 그리지 않는다
    vec2 q = vU * 30., f = fwidth(q); float far = smoothstep(.55, .22, max(f.x, f.y)); if (far > 0.) { vec2 i = floor(q); float h = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5453), h2 = fract(h * 57.31), k = fract(h2 * 7. + uTime * (.10 + .12 * h)), r = (.13 + .23 * h2) * smoothstep(0., .25, k) * smoothstep(1., .8, k) + .001; vec2 d = (q - i - .5 - (vec2(h, h2) - .5) * .34) / r; float m = dot(d, d);
      vec3 px = dFdx(vP), py = dFdy(vP); vec2 ux = dFdx(q), uy = dFdy(q); float dt = ux.x * uy.y - ux.y * uy.x; if (h > .42 && m < 1.6 && abs(dt) > 1e-7) { bd = smoothstep(1.15, .75, m) * far * gW; vec3 tu = normalize((px * uy.y - py * ux.y) * sign(dt) + 1e-6), tv = normalize((py * ux.x - px * uy.x) * sign(dt) + 1e-6), b = tu * d.x + tv * d.y; N = normalize(N + b * bd * 1.5); alb *= 1. + bd * (.80 * clamp(-dot(b, uSun), -1., 1.) - .12); } }
    #endif
  }
  vec3 c = lit(Look(soak(alb, gW * gD * (1. - dry)), uGloss + gW * mix(.42, .30, dry) + bd * .5, uRough * (1. - .55 * gW) * (1. - .6 * bd), uSss, uRim, uEmit), N, V, vP, 1.) + gL * (uAmbUp * .28 + uSunCol * .14);   // 젖은 살갗·수영복은 짙어지고, 모자·고무·코는 물기로 더 반들거린다
  #else
  vec3 c = lit(Look(alb, uGloss, uRough, uSss, uRim, uEmit), N, V, vP, 1.);
  #endif
  c = mix(c, uFlash, clamp(length(uFlash) * .5, 0., .75)); c = fog(c, -vMv.z, V); gl_FragColor = vec4(c, a);
}`;
// 털 가닥의 높이 그림: 고운 털과 큰 뭉치를 섞는다(되풀이되는 256 칸, 실행할 때 한 번 만든다)
let hair = null; function hairTex() {
  if (hair) return hair; const n = 256, D = new Uint8Array(n * n * 4), rnd = (() => { let s = 77; return () => (s = (s * 16807) % 2147483647) / 2147483647; })(), grid = (g, j) => { const P = new Float32Array(g * g * 3); for (let i = 0; i < g * g; i++) { P[i * 3] = .5 + (rnd() - .5) * j; P[i * 3 + 1] = .5 + (rnd() - .5) * j; P[i * 3 + 2] = rnd(); } return (x, y) => { const gx = x * g, gy = y * g, ix = Math.floor(gx), iy = Math.floor(gy); let b = 9, h = 0; for (let v = -1; v < 2; v++) for (let u = -1; u < 2; u++) { const k = (((iy + v + g) % g) * g + (ix + u + g) % g) * 3, dx = ix + u + P[k] - gx, dy = iy + v + P[k + 1] - gy, d = dx * dx + dy * dy; if (d < b) { b = d; h = P[k + 2]; } } return [Math.sqrt(b), h]; }; }, fine = grid(48, .9), under = grid(84, .9), clump = grid(15, .8);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let [d, h] = fine((x + .5) / n, (y + .5) / n); const [d2, h2] = under((x + .5) / n, (y + .5) / n), [e, k] = clump((x + .5) / n, (y + .5) / n); const i = (y * n + x) * 4; const s1 = (1.10 - 1.32 * Math.pow(d, .9)) * (.52 + .48 * h), s2 = (1.08 - 1.2 * d2) * (.46 + .26 * h2); if (s2 > s1) h = h2; D[i] = 255 * Math.max(0, Math.min(1, Math.max(s1, s2) * (1.12 - e * .55) * (.86 + .2 * k))); D[i + 1] = 255 * h; D[i + 2] = 255 * Math.min(1, e); D[i + 3] = 255 * k; }
  hair = new T.DataTexture(D, n, n, T.RGBAFormat, T.UnsignedByteType); hair.wrapS = hair.wrapT = T.RepeatWrapping; hair.magFilter = T.LinearFilter; hair.minFilter = T.LinearMipmapLinearFilter; hair.generateMipmaps = true; hair.anisotropy = 4; hair.needsUpdate = true; return hair;
}
// 털옷: 몸 그물 하나를 여러 겹 껍질로 그린다. FUR.n 이 겹 수(화질에 따라), 멀면 겹을 줄인다
export const FUR = { n: 8, len: .034, tile: .5 }; const SG = new WeakMap(), HMAX = 12;
function shellGeo(g) {
  let s = SG.get(g); if (s) return s; s = new T.InstancedBufferGeometry(); for (const k in g.attributes) s.setAttribute(k, g.attributes[k]); s.boundingSphere = g.boundingSphere; s.instanceCount = FUR.n; s.userData.h = 0;
  // 털이 없는 자리(옷·발바닥·얼굴 가운데)의 삼각형은 뺀다
  const L = g.attributes.color, I0 = g.index, K = []; for (let i = 0; i < I0.count; i += 3) { const a = I0.getX(i), b = I0.getX(i + 1), c = I0.getX(i + 2); if (Math.max(L.getW(a), L.getW(b), L.getW(c)) > .025) K.push(a, b, c); } s.setIndex(new T.BufferAttribute(new Uint16Array(K), 1));
  const P = g.attributes.position, U = g.attributes.uv, I = g.index, a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(); let A = 0, B = 0; for (let i = 0; i < I.count; i += 21) { const [x, y, z] = [I.getX(i), I.getX(i + 1), I.getX(i + 2)]; a.fromBufferAttribute(P, x); b.fromBufferAttribute(P, y); c.fromBufferAttribute(P, z); A += b.sub(a).cross(c.sub(a)).length(); B += Math.abs((U.getX(y) - U.getX(x)) * (U.getY(z) - U.getY(x)) - (U.getX(z) - U.getX(x)) * (U.getY(y) - U.getY(x))); } s.userData.k = Math.sqrt(A / B); const h = new Float32Array(HMAX), n = s.userData.h = FUR.n || 8; for (let i = 0; i < n; i++) h[i] = (i + 1) / n; s.setAttribute('aH', new T.InstancedBufferAttribute(h, 1)); SG.set(g, s); return s;
}
const wp = new T.Vector3();
export function shells(body, base) {
  const g = shellGeo(body.geometry), m = toy({ map: base.uniforms.map.value, sss: .75, rim: 1.6, flash: base.uniforms.uFlash }); m.defines.SHELL = 1; if (base.defines.FACE) { m.defines.FACE = 1; if (base.defines.BEAK) m.defines.BEAK = 1; for (const k of ['uHead', 'uHs', 'uLip', 'uMouth', 'uLipC', 'uBrowP', 'uBrow', 'uBrowC']) m.uniforms[k] = base.uniforms[k]; } Object.assign(m.uniforms, { uLen: { value: FUR.len }, uHair: { value: hairTex() }, uStrand: { value: 1 } }); m.transparent = true; m.depthWrite = true; const s = new T.SkinnedMesh(g, m); s.bind(body.skeleton, body.bindMatrix); s.position.copy(body.position); s.quaternion.copy(body.quaternion); s.scale.copy(body.scale); s.frustumCulled = false; s.renderOrder = 2; s.name = 'fur'; body.parent.add(s);
  // 모형을 줄여 저장할 때 자리 값의 자(scale)가 바뀌므로, 뼈대의 자로 되돌려 털 길이와 굵기를 맞춘다
  const q = body.skeleton.boneInverses[0].getMaxScaleOnAxis() || 1; m.uniforms.uLen.value = FUR.len / q; m.uniforms.uStrand.value = g.userData.k * q / FUR.tile;
  s.onBeforeRender = (r, sc, cam) => { const d = s.getWorldPosition(wp).distanceTo(cam.position) * cam.fov / 60, n = Math.max(3, Math.round(FUR.n * Math.min(1, 7 / d))), h = g.attributes.aH; g.instanceCount = n; if (g.userData.h !== n) { g.userData.h = n; for (let i = 0; i < n; i++) h.array[i] = (i + 1) / n; h.needsUpdate = true; } }; return s;
}
const WET = new WeakMap(), wetOf = f => WET.get(f) || (WET.set(f, { w: { value: 0 }, l: { value: -9 } }), WET.get(f));   // 깜빡임 값(flash)을 함께 쓰는 재질끼리(= 한 캐릭터) 젖은 정도도 함께 쓴다
export const col = h => { const c = new T.Color(h); return new T.Vector3(c.r, c.g, c.b); };
export function toy(o = {}) {
  const u = { ...share(...LIT), uColor: { value: o.color ? col(o.color) : new T.Vector3(1, 1, 1) }, uFlash: o.flash || { value: new T.Vector3() }, uGloss: { value: o.gloss ?? 0 }, uRough: { value: o.rough ?? .5 }, uSss: { value: o.sss ?? .4 }, uRim: { value: o.rim ?? .6 }, uEmit: { value: o.emit ?? 0 }, uAlpha: { value: o.alpha ?? 1 }, uPuff: { value: o.puff ?? 0 }, uClip: { value: 0 }, map: { value: o.map || null }, uTone: { value: new T.Vector4(0, 0, 0, 0) }, ...(o.flash ? { uWet: wetOf(o.flash).w, uWl: wetOf(o.flash).l } : {}), ...(o.face ? { uHead: { value: new T.Matrix4() }, uHs: { value: new T.Vector2(o.face.hs, o.face.lift || 0) }, uLip: { value: new T.Vector4(...o.face.lip) }, uMouth: { value: new T.Vector3() }, uLipC: { value: col(o.face.color) }, uBrowP: { value: new T.Vector4(...o.face.brow) }, uBrow: { value: new T.Vector3(0, 0, .010) }, uBrowC: { value: col(o.face.browc) } } : {}) };
  const m = new T.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: u, vertexColors: !!o.vc, transparent: (o.alpha ?? 1) < 1, side: o.side || T.FrontSide, defines: { TOY: 1, ...(o.map ? { MAP: 1 } : {}), ...(o.vc ? { VC: 1 } : {}), ...(o.front ? { FRONT: 1 } : {}), ...(o.flash ? { WETS: 1 } : {}), ...(o.face ? { FACE: 1 } : {}), ...(o.face?.beak ? { BEAK: 1 } : {}) }, depthWrite: (o.alpha ?? 1) >= 1 }); m.toneMapped = false; return m;
}
// 눈: 흰자·눈동자·반짝임·눈꺼풀을 셰이더로 그려서 아무리 가까이 봐도 또렷하다. look 으로 시선을, lid(위·아래·기울기)로 눈꺼풀을 움직인다
// uEx = 동공 크기(눈동자에 견준 반지름)·두 눈꺼풀의 짝짝이, uHi = 큰 반짝임의 자리(xy)·눈을 보는 쪽(zw: 눈동자가 유리알 안쪽에 있는 것처럼 살짝 밀린다)
export function eye(iris, look, lid, fur) {
  return new T.ShaderMaterial({ vertexShader: VERT, vertexColors: true, defines: { VC: 1 }, uniforms: { ...share(...LIT), uIris: { value: col(iris) }, uLook: look, uLid: lid, uFur: { value: col(fur) }, uPuff: { value: 0 }, uEx: { value: new T.Vector4(.7, 0, 0, 0) }, uHi: { value: new T.Vector4(-.28, .36, 0, 0) } }, fragmentShader: /* glsl */`
${LIGHT}
varying vec3 vP, vN, vMv, vC; varying vec2 vU; uniform vec3 uIris, uLook, uLid, uFur; uniform vec4 uEx, uHi;
float dsk(float d, float e){ float w = max(fwidth(d), .012); return smoothstep(e + w, e - w, d); }
void main(){
  vec2 q = vU * 2. - 1.; float g = vC.r > .5 ? 1. : -1.; vec2 p = (q - vec2(uLook.x - .08 * g, uLook.y - .02) - uHi.zw * .055) / (vec2(.65, .69) * uLook.z); float d = length(p), dp = length(p - uHi.zw * .035), fw = fwidth(d), pr = uEx.x;
  // 눈꺼풀: 눈 양 끝을 축으로 여닫는 두 활꼴
  float t = -uLid.z * g, cs = cos(t), sn = sin(t); vec2 r = vec2(cs * q.x + sn * q.y, cs * q.y - sn * q.x); float yu = -sin(uLid.x + uEx.y * g) * sqrt(max(0., 1. - r.x * r.x)), yl = -sin(uLid.y) * sqrt(max(0., 1. - q.x * q.x)), e = max(fwidth(q.y), .008), du = r.y - yu, dl = yl - q.y;
  // 흰자: 공처럼 가장자리와 눈구석이 어둑하다
  float rq = dot(q, q); vec3 c = vec3(1.10, 1.10, 1.12) * (1. - .20 * smoothstep(.30, 1.05, rq)); c = mix(c, vec3(.86, .74, .76), .22 * smoothstep(.55, 1., abs(q.x)));
  // 눈동자: 바큇살 같은 결, 동공 둘레의 밝은 띠, 테두리의 짙은 고리, 빛 맞은편에 고이는 밝은 초승달
  float a = atan(p.y, p.x), fib = (sin(a * 19. + sin(a * 7.) * 1.6 + d * 3.) * .55 + sin(a * 43. + d * 8.) * .30 + sin(a * 71. + 1.7) * .15) * clamp(1.15 - fw * 13., 0., 1.), ring = smoothstep(pr - .02, pr + .10, d);
  vec2 hn = normalize(uHi.xy + vec2(1e-4, 2e-4)); float op = dot(p, -hn);
  vec3 ic = uIris * (1. + .30 * fib * ring * (1. - .5 * smoothstep(.80, 1., d))); ic = mix(ic, min(uIris * 1.7 + .03, vec3(1.)), .30 * smoothstep(pr + .20, pr + .05, d)); ic = mix(ic, uIris * .30, smoothstep(.84, 1., d));
  ic = mix(ic, min(uIris * 2.8 + .04, vec3(1.)), smoothstep(-.20, .70, op) * smoothstep(1., .84, d) * smoothstep(pr - .06, pr + .10, d) * (.82 + .18 * fib)); ic *= 1. - .30 * smoothstep(-.15, .75, -op) * ring;
  c = mix(c, ic, dsk(d, 1.)); c = mix(c, vec3(.012, .007, .007), smoothstep(pr + max(fw, .018), pr - max(fw, .018), dp));
  c *= 1. - .42 * smoothstep(.40, 1., q.y); c *= 1. - .50 * smoothstep(.40, 0., -du);   // 윗눈꺼풀이 드리우는 그늘은 눈꺼풀을 따라 내려온다
  vec3 N = normalize(vN), V = normalize(cameraPosition - vP); vec3 o = lit(Look(c, .8, .10, .2, .1, 0.), N, V, vP, 1.);
  // 반짝임: 큰 것 하나는 빛이 오는 쪽에(시선을 따라 조금 미끄러진다), 작은 것은 그 맞은편에. 아랫눈꺼풀 위에는 젖은 물기 한 줄
  vec2 hc = uHi.xy + uLook.xy * .30; float h1 = dsk(length((q - hc) / vec2(.22, .21)), 1.), h2 = dsk(length((q + hc * vec2(1.05, 1.) - uLook.xy * .5) / vec2(.13, .12)), 1.); o = mix(o, vec3(1.55), max(h1, h2 * .8));
  o += vec3(.95, .98, 1.) * (.34 * smoothstep(.10, .045, -dl) * smoothstep(.005, .035, -dl) * (1. - q.x * q.x));
  float k = max(smoothstep(-e, e, du), smoothstep(-e, e, dl)); if (k > 0.) { vec3 f = uFur * mix(.62, 1., smoothstep(0., .16, max(du, dl))); f = lit(Look(f, 0., .5, .75, .5, 0.), N, V, vP, 1.); o = mix(o, f, k); } o = mix(o, uFur * uFur * .10, smoothstep(.055 + e, .055 - e, abs(du)) * smoothstep(-e, e, min(1., r.y - yl + .06))); gl_FragColor = vec4(fog(o, -vMv.z, V), 1.);
}` });
}
