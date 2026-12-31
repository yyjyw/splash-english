// 모든 재질이 함께 쓰는 셰이더 조각. 빛 계산을 한곳에 두어 캐릭터·배경·물이 같은 햇빛 아래 있는 것처럼 보인다
export const BEND = /* glsl */`
uniform vec2 uBend;
vec4 bend(vec4 mv){ float z = max(0., -mv.z - 7.); mv.xy += vec2(uBend.x, -uBend.y) * z * z; return mv; }   // 먼 곳이 둥글게 내려앉는 세상
`;
export const SKY = /* glsl */`
uniform vec3 uSun, uSunCol, uZenith, uHorizon, uGround; uniform float uTime;
vec3 skyCol(vec3 d, float rough){
  float h = d.y; vec3 c = mix(uHorizon, uZenith, pow(smoothstep(-.02, .85 + rough * .4, h), .62));
  c = mix(c, uGround, smoothstep(.0 + rough * .5, -.12 - rough * .6, h));
  float s = max(dot(d, uSun), 0.); return c + uSunCol * (pow(s, mix(1400., 6., sqrt(rough))) * mix(5., .16, sqrt(rough)));
}`;
export const LIGHT = SKY + /* glsl */`
uniform vec3 uAmbUp, uAmbDn; uniform sampler2D uFoam; uniform sampler2DShadow uShadow; uniform mat4 uShadowMat; uniform float uShadowOn, uCausAmt, uFogK, uUnder; uniform vec3 uFogCol, uDeep; uniform vec4 uAir;   // uAir(헤엄 화면에서만 켜진다): 주인공 뒤 테두리 빛 · 먼 곳 색 가라앉히기 · 해 쪽 안개의 빛 · 배경 한 단계 어둡게
float shadow(vec3 P){
  if (uShadowOn < .5) return 1.; vec4 q = uShadowMat * vec4(P, 1.); vec3 s = q.xyz / q.w * .5 + .5; if (s.x < .01 || s.y < .01 || s.x > .99 || s.y > .99 || s.z > 1.) return 1.;
  s.z -= .0022;
#ifdef SHELL
  s.z -= .0016; return texture(uShadow, s);
#endif
  float r = 1.15 / 1024., a = 0.; a += texture(uShadow, s + vec3(-r, -r * .4, 0)); a += texture(uShadow, s + vec3(r * .4, -r, 0)); a += texture(uShadow, s + vec3(r, r * .4, 0)); a += texture(uShadow, s + vec3(-r * .4, r, 0)); a *= .25;
  vec2 e = smoothstep(vec2(.5), vec2(.40), abs(s.xy - .5)); return mix(1., a, e.x * e.y);
}
float caustic(vec3 P){   // 물결이 모은 햇빛 그물이 물속에 어른거린다
  vec2 p = P.xz - uSun.xz / uSun.y * P.y; float a = texture(uFoam, p * .145 + uTime * vec2(.021, .014)).r, b = texture(uFoam, p.yx * .118 - uTime * vec2(.017, -.019) + .37).r; float c = min(a, b); return c * c * 5.2;
}
vec3 fog(vec3 c, float d, vec3 V){ vec3 f = uFogCol; if (uAir.z > 0.) { float s = max(-dot(V, uSun), 0.); f += uSunCol * uAir.z * s * s * s; } return mix(c, mix(f, uDeep, uUnder), 1. - exp(-max(0., d - 14.) * uFogK)); }   // 해가 있는 쪽 먼 공기는 햇빛을 머금는다
// 배경 가라앉히기: 멀수록 색이 옅어지고, 관중(k = 1)은 주인공보다 한 단계 차분하다
vec3 settle(vec3 c, float d, float k){ if (uAir.w <= 0.) return c; float f = 1. - exp(-max(0., d - 6.) * .030); c = mix(vec3(dot(c, vec3(.3, .59, .11))), c, 1. - uAir.y * (.08 + .42 * k + .45 * f)); return c * (1. - uAir.w * (.5 + .7 * k)) * mix(.70, 1., smoothstep(1.5, 6., d)); }   // 코앞을 스치는 것은 어둑한 액자가 된다
#ifdef TOY
vec3 warm(vec3 a){ return mix(a, dot(a, vec3(.3, .6, .1)) * vec3(1.22, 1.02, .86), .5) * 1.20; }   // 인물에는 둘레에서 되비친 따뜻한 빛이 든다(그늘이 잿빛으로 죽지 않는다)
#else
vec3 warm(vec3 a){ return a; }
#endif
struct Look { vec3 alb; float gloss, rough, sss, rim, emit; };
vec3 lit(Look m, vec3 N, vec3 V, vec3 P, float occ){
#ifdef TOY
  float nl = dot(N, uSun), sh = shadow(P + N * .02 + uSun * .22);   // 제 손이나 귀가 제 몸에 얼룩처럼 드리우는 가까운 그림자는 뺀다
#else
  float nl = dot(N, uSun), sh = shadow(P + N * .02);
#endif
 vec3 w = vec3(.46, .26, .20) * m.sss + .06, dif = clamp((nl + w) / (1. + w), 0., 1.); dif = dif * dif * (3. - 2. * dif) * .35 + dif * .65; dif *= mix(vec3(sh), vec3(1.), vec3(.34, .22, .17) * m.sss);
  float up = N.y * .5 + .5; vec3 amb = warm(mix(uAmbDn, uAmbUp, up * up * (3. - 2. * up))); float wet = smoothstep(.03, -.10, P.y); if (P.y < .15) dif *= 1. + wet * uCausAmt * (caustic(P) - .42);
  vec3 c = m.alb * (uSunCol * dif + amb * occ); float nv = max(dot(N, V), 0.), fr = pow(1. - nv, 3.2);
  c += (uAmbUp * 1.15 + uSunCol * .20 * clamp(nl + .55, 0., 1.)) * fr * m.rim * (.25 + .75 * up) * (m.alb * .55 + .30) * occ;
#ifdef TOY
  if (uAir.x > 0.) { c += m.alb * amb * uAir.x * .22 * occ; float b = 1. - nv; c += uSunCol * uAir.x * b * b * smoothstep(-.15, .75, nl) * (m.alb * .75 + .22) * (.35 + .65 * sh); }   // 해를 등진 주인공의 윤곽에 도는 햇빛
#endif
  if (m.gloss > .001) { vec3 R = reflect(-V, N); float F = mix(.045, 1., pow(1. - nv, 5.)); c += skyCol(R, m.rough) * F * m.gloss * occ; vec3 H = normalize(V + uSun); c += uSunCol * pow(max(dot(N, H), 0.), mix(900., 14., sqrt(m.rough))) * m.gloss * mix(2.6, .22, sqrt(m.rough)) * sh * step(0., nl); }
  return c + m.alb * m.emit;
}`;
export const TONE = /* glsl */`
vec3 tone(vec3 c){   // 색감을 지키면서 밝은 곳만 부드럽게 눌러 준다
  float x = min(c.r, min(c.g, c.b)), o = x < .08 ? x - 6.25 * x * x : .04; c -= o; float p = max(c.r, max(c.g, c.b)); const float s = .74; if (p < s) return c; float d = 1. - s, np = 1. - d * d / (p + d - s); c *= np / p; return mix(c, vec3(np), 1. - 1. / (.12 * (p - np) + 1.));
}
vec3 srgb(vec3 c){ return mix(c * 12.92, 1.055 * pow(max(c, 1e-5), vec3(1. / 2.4)) - .055, step(.0031308, c)); }`;
