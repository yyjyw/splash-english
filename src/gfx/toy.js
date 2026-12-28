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
void main(){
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
void main(){
  vec3 alb = uColor * vC; float a = uAlpha;
  #ifdef MAP
  vec3 m = pow(texture2D(map, vU).rgb, vec3(2.2));
  if (uTone.w > 0.) { float hi = max(m.r, max(m.g, m.b)), lo = min(m.r, min(m.g, m.b)); m = mix(vec3(hi), uTone.rgb * min(1.25, .25 + .75 * hi / uTone.w), smoothstep(.25, .5, (hi - lo) / max(hi, .001))); }
  alb *= m;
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
  const u = { ...share(...LIT), uColor: { value: o.color ? col(o.color) : new T.Vector3(1, 1, 1) }, uFlash: o.flash || { value: new T.Vector3() }, uGloss: { value: o.gloss ?? 0 }, uRough: { value: o.rough ?? .5 }, uSss: { value: o.sss ?? .4 }, uRim: { value: o.rim ?? .6 }, uEmit: { value: o.emit ?? 0 }, uAlpha: { value: o.alpha ?? 1 }, uPuff: { value: o.puff ?? 0 }, uClip: { value: 0 }, map: { value: o.map || null }, uTone: { value: new T.Vector4(0, 0, 0, 0) } };
  const m = new T.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: u, vertexColors: !!o.vc, transparent: (o.alpha ?? 1) < 1, side: o.side || T.FrontSide, defines: { ...(o.map ? { MAP: 1 } : {}), ...(o.vc ? { VC: 1 } : {}), ...(o.front ? { FRONT: 1 } : {}) }, depthWrite: (o.alpha ?? 1) >= 1 }); m.toneMapped = false; return m;
}
// 눈: 흰자·눈동자·반짝임을 셰이더로 그려서 아무리 가까이 봐도 또렷하다. look 으로 시선을 옮긴다
export function eye(iris, look) {
  return new T.ShaderMaterial({ vertexShader: VERT, vertexColors: true, defines: { VC: 1 }, uniforms: { ...share(...LIT), uIris: { value: col(iris) }, uLook: look, uPuff: { value: 0 } }, fragmentShader: /* glsl */`
${LIGHT}
varying vec3 vP, vN, vMv, vC; varying vec2 vU; uniform vec3 uIris; uniform vec3 uLook;
float dsk(float d, float e){ float w = max(fwidth(d), .012); return smoothstep(e + w, e - w, d); }
void main(){
  vec2 q = vU * 2. - 1.; float g = vC.r > .5 ? 1. : -1.; vec2 p = vec2(q.x * g + .08, q.y + .02) - vec2(uLook.x * g, uLook.y); float d = length(p / vec2(.80, .85) / uLook.z);
  vec3 c = vec3(.96, .97, 1.); c = mix(c, uIris, dsk(d, 1.)); c = mix(c, uIris * .35, dsk(d, 1.) * smoothstep(.86, 1., d)); float gl = smoothstep(.25, -.75, p.y) * smoothstep(1., .82, d) * smoothstep(.66, .8, d); c = mix(c, min(uIris * 2.8 + .04, vec3(1.)), gl * .9); c = mix(c, vec3(.012, .007, .007), dsk(d, .70)); c *= 1. - .42 * smoothstep(.40, 1., q.y);
  vec3 N = normalize(vN), V = normalize(cameraPosition - vP); vec3 o = lit(Look(c, .8, .10, .2, .1, 0.), N, V, vP, 1.);
  float h1 = dsk(length((q - vec2(-.28, .36)) / vec2(.27, .25)), 1.), h2 = dsk(length((q - vec2(.30, -.36)) / vec2(.13, .12)), 1.); o = mix(o, vec3(1.55), max(h1, h2 * .8)); gl_FragColor = vec4(fog(o, -vMv.z, V), 1.);
}` });
}
