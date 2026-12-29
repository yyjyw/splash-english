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
  #include <skinning_vertex>
  mat4 M = modelMatrix;
  #ifdef USE_INSTANCING
  M = M * instanceMatrix;
  #endif
  vec4 w = M * vec4(transformed, 1.); vN = normalize(mat3(M) * objectNormal); vP = w.xyz; vec4 mv = viewMatrix * w; vMv = mv.xyz; gl_Position = projectionMatrix * bend(mv);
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
#ifdef FACE
// 입: 얼굴 앞에서 본 자리(vF)에 그린다. uLip = 높이·반너비·입꼬리·굵기, uMouth = 벌린 정도·처진 정도·동그란 정도(놀람)
varying vec3 vF; uniform vec4 uLip; uniform vec3 uMouth, uLipC;
float lipY(float b){ return mix(uLip.x - .028 + uLip.z * b * b * b - .066 * b * (1. - b), uLip.x - .027 - .040 * b * b, uMouth.y); }
// 점에서 입꼬리 선까지의 거리: 가장 가까운 자리를 세 번 고쳐 찾는다(이음매와 가시가 생기지 않는다)
float lipD(vec2 p, float h){ float b = min(p.x / h, 1.); for (int i = 0; i < 3; i++) { float y = lipY(b), s = (lipY(b + .01) - y) / (.01 * h); b = clamp(b + (p.x - b * h + (p.y - y) * s) / (h * (1. + s * s)), 0., 1.); } return length(p - vec2(b * h, lipY(b))); }
void mouth(inout vec3 alb){
  if (vF.z < .12 || abs(vF.x) > .16 || vF.y > uLip.x + .06 || vF.y < uLip.x - .18) return; float e = max(fwidth(vF.y) + fwidth(vF.x), .0006) * .7, w = uLip.w, op = uMouth.x;
  // 놀란 입: 동그라미
  if (uMouth.z > .5) { vec2 r = vec2(uLip.y * .46, .030) * (.35 + .75 * op), q = (vF.xy - vec2(0., uLip.x - .062)) / r; float l = (dot(q, q) - 1.) / max(2. * length(q / r), 1.); vec3 c = mix(vec3(.12, .006, .012), vec3(.85, .17, .20), smoothstep(1.05, .85, length((q - vec2(0., -.85)) / vec2(.80, .75)))); alb = mix(alb, c, smoothstep(e, -e, l)); alb = mix(alb, uLipC, smoothstep(w * .8 + e, w * .8 - e, abs(l))); return; }
  float h = uLip.y * (1. - .10 * uMouth.y), x = abs(vF.x), b = x / h, l = lipD(vec2(x, vF.y), h);
  // 벌린 입: 위는 입꼬리 선, 아래는 둥근 활꼴. 그 안에 이와 혀
  if (op > .02) {
    float t = lipY(min(b, 1.)), y1 = lipY(1.), yc = lipY(0.), y0 = yc - .060 * op * (1. - .25 * uMouth.y), H = max(y1 - y0, .004), bot = min(t, y1 - H * pow(max(0., 1. - b * b), .62)), v = (yc - vF.y) / max(yc - y0, .001), th = min(.0145, (t - bot) * .34); vec3 c = vec3(.200, .010, .018) * (.45 + .75 * clamp(v, 0., 1.)); vec2 q = vec2(b / .60, (v - 1.12) / .62);
    c = mix(c, vec3(1., .20, .24) * (.72 + .28 * smoothstep(1., .2, length(q))), smoothstep(1.06, .94, length(q))); c = mix(c, vec3(.93), smoothstep(th + e, th - e, t - vF.y) * smoothstep(.80, .72, b)); if (b < 1.) alb = mix(alb, c, smoothstep(-e, e, t - vF.y) * smoothstep(-e, e, vF.y - bot));
    if (vF.y < y1) { float u = (y1 - vF.y) / H; l = min(l, abs(pow(u, 1.61) + b * b - 1.) / length(vec2(2. * b / h, 1.61 * pow(u, .61) / H)) + w * .2); }
  }
  alb = mix(alb, uLipC, smoothstep(w + e, w - e, l));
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
  mouth(alb);
  #endif
  vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N; vec3 V = normalize(cameraPosition - vP);
  #ifdef MATCAPLESS
  vec3 c = alb;
  #else
  vec3 c = lit(Look(alb, uGloss, uRough, uSss, uRim, uEmit), N, V, vP, 1.);
  #endif
  c = mix(c, uFlash, clamp(length(uFlash) * .5, 0., .75)); c = fog(c, -vMv.z, V); gl_FragColor = vec4(c, a);
}`;
export const col = h => { const c = new T.Color(h); return new T.Vector3(c.r, c.g, c.b); };
export function toy(o = {}) {
  const u = { ...share(...LIT), uColor: { value: o.color ? col(o.color) : new T.Vector3(1, 1, 1) }, uFlash: o.flash || { value: new T.Vector3() }, uGloss: { value: o.gloss ?? 0 }, uRough: { value: o.rough ?? .5 }, uSss: { value: o.sss ?? .4 }, uRim: { value: o.rim ?? .6 }, uEmit: { value: o.emit ?? 0 }, uAlpha: { value: o.alpha ?? 1 }, uPuff: { value: o.puff ?? 0 }, uClip: { value: 0 }, map: { value: o.map || null }, uTone: { value: new T.Vector4(0, 0, 0, 0) }, ...(o.face ? { uHead: { value: new T.Matrix4() }, uHs: { value: new T.Vector2(o.face.hs, o.face.lift || 0) }, uLip: { value: new T.Vector4(...o.face.lip) }, uMouth: { value: new T.Vector3() }, uLipC: { value: col(o.face.color) } } : {}) };
  const m = new T.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: u, vertexColors: !!o.vc, transparent: (o.alpha ?? 1) < 1, side: o.side || T.FrontSide, defines: { ...(o.map ? { MAP: 1 } : {}), ...(o.vc ? { VC: 1 } : {}), ...(o.front ? { FRONT: 1 } : {}), ...(o.face ? { FACE: 1 } : {}) }, depthWrite: (o.alpha ?? 1) >= 1 }); m.toneMapped = false; return m;
}
// 눈: 흰자·눈동자·반짝임·눈꺼풀을 셰이더로 그려서 아무리 가까이 봐도 또렷하다. look 으로 시선을, lid(위·아래·기울기)로 눈꺼풀을 움직인다
export function eye(iris, look, lid, fur) {
  return new T.ShaderMaterial({ vertexShader: VERT, vertexColors: true, defines: { VC: 1 }, uniforms: { ...share(...LIT), uIris: { value: col(iris) }, uLook: look, uLid: lid, uFur: { value: col(fur) }, uPuff: { value: 0 } }, fragmentShader: /* glsl */`
${LIGHT}
varying vec3 vP, vN, vMv, vC; varying vec2 vU; uniform vec3 uIris, uLook, uLid, uFur;
float dsk(float d, float e){ float w = max(fwidth(d), .012); return smoothstep(e + w, e - w, d); }
void main(){
  vec2 q = vU * 2. - 1.; float g = vC.r > .5 ? 1. : -1.; vec2 p = vec2(q.x * g + .08, q.y + .02) - vec2(uLook.x * g, uLook.y); float d = length(p / vec2(.80, .85) / uLook.z);
  vec3 c = vec3(.96, .97, 1.); c = mix(c, uIris, dsk(d, 1.)); c = mix(c, uIris * .35, dsk(d, 1.) * smoothstep(.86, 1., d)); float gl = smoothstep(.25, -.75, p.y) * smoothstep(1., .82, d) * smoothstep(.66, .8, d); c = mix(c, min(uIris * 2.8 + .04, vec3(1.)), gl * .9); c = mix(c, vec3(.012, .007, .007), dsk(d, .70)); c *= 1. - .42 * smoothstep(.40, 1., q.y);
  vec3 N = normalize(vN), V = normalize(cameraPosition - vP); vec3 o = lit(Look(c, .8, .10, .2, .1, 0.), N, V, vP, 1.);
  float h1 = dsk(length((q - vec2(-.28, .36)) / vec2(.27, .25)), 1.), h2 = dsk(length((q - vec2(.30, -.36)) / vec2(.13, .12)), 1.); o = mix(o, vec3(1.55), max(h1, h2 * .8));
  // 눈꺼풀: 눈 양 끝을 축으로 여닫는 두 활꼴
  float t = -uLid.z * g, cs = cos(t), sn = sin(t); vec2 r = vec2(cs * q.x + sn * q.y, cs * q.y - sn * q.x); float yu = -sin(uLid.x) * sqrt(max(0., 1. - r.x * r.x)), yl = -sin(uLid.y) * sqrt(max(0., 1. - q.x * q.x)), e = max(fwidth(q.y), .008), du = r.y - yu, dl = yl - q.y;
  o *= 1. - .45 * smoothstep(.34, 0., -du); float k = max(smoothstep(-e, e, du), smoothstep(-e, e, dl)); if (k > 0.) { vec3 f = uFur * mix(.62, 1., smoothstep(0., .16, max(du, dl))); f = lit(Look(f, 0., .5, .75, .5, 0.), N, V, vP, 1.); o = mix(o, f, k); } o = mix(o, uFur * uFur * .10, smoothstep(.055 + e, .055 - e, abs(du)) * smoothstep(-e, e, min(1., r.y - yl + .06))); gl_FragColor = vec4(fog(o, -vMv.z, V), 1.);
}` });
}
