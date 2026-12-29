// 무늬: 줄무늬·나무판·벽돌·기와·잎을 셰이더가 그린다. 그림 파일이 아니라 계산이라서 아무리 가까이 봐도 또렷하다
// 들어오는 것: id 무늬 번호, u 무늬 좌표, w 그 자리의 한 점 크기, P 세상 자리, n 면이 보는 쪽. a·b 두 색. 나오는 것: 색, sh 명암, gl 윤기, em 스스로 빛남
export const PATTERNS = /* glsl */`
float h1(float x){ return fract(sin(x * 127.1) * 43758.5453); } float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1., 0.)), f.x), mix(h2(i + vec2(0., 1.)), h2(i + 1.), f.x), f.y); }
float band(float x, float w){ return clamp((abs(fract(x) - .5) * 2. - .5) / max(w * 2., 1e-4) + .5, 0., 1.); }
vec3 cells(vec2 p, float j){ vec2 i = floor(p), f = fract(p), id = i; float a = 9., b = 9.; for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 o = vec2(float(x), float(y)), e = o + .5 + j * (vec2(h2(i + o), h2(i + o + 7.3)) - .5) - f; float d = dot(e, e); if (d < a) { b = a; a = d; id = i + o; } else if (d < b) b = d; } return vec3(sqrt(a), sqrt(b) - sqrt(a), h2(id)); }
vec4 leaves(vec2 p){ vec2 i = floor(p), f = fract(p); float top = -1.; vec4 r = vec4(-1., 0., 0., 0.); for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 o = vec2(float(x), float(y)), c = i + o; float h = h2(c + 3.1); if (h < top) continue; float k = h2(c + 17.7), a = 6.2832 * k; vec2 d = f - o - .5 - .55 * (vec2(h2(c), h2(c + 9.2)) - .5); float ca = cos(a), sa = sin(a); d = vec2(ca * d.x + sa * d.y, ca * d.y - sa * d.x); float t = d.y / 1.62 + .5; if (t < 0. || t > 1.) continue; float w = .46 * sin(3.1416 * pow(t, .78)), q = abs(d.x) / max(w, 1e-3); if (q < 1.) { top = h; r = vec4(q, t, k, h); } } return r; }
vec3 paint(float id, vec2 u, vec2 w, vec2 wq, vec3 P, vec3 n, vec3 a, vec3 b, inout float sh, inout float gl, inout float em){
  vec3 c = a; float W = max(w.x, w.y), near = clamp(1.3 - W * 2.6, 0., 1.);
  if (id < 9.5) {
    if (id < 1.5) c = mix(a, b, band(u.x, w.x));
    else if (id < 2.5) { float x = band(u.x, w.x), y = band(u.y, w.y); c = mix(a, b, x + y - 2. * x * y); }
    else if (id < 3.5) { vec2 q = vec2(u.x + .5 * mod(floor(u.y), 2.), u.y); c = mix(a, b, smoothstep(.29 + W, .29 - W, length(fract(q) - .5))); }
    else if (id < 4.5) {   // 나무판: 판마다 색이 조금씩 다르고 틈·결·못이 있다
      float i = floor(u.x), f = fract(u.x), v = u.y * .42 + h1(i) * 7., j = floor(v), g = fract(v), r = h1(i * 3.7 + j * 9.1), e = min(f, 1. - f), z = min(g, 1. - g) * 2.38; c = mix(a, b, r * .75); float gr = vn(vec2(f * 9. + r * 40., v * 3.)) * .6 + vn(vec2(f * 26. + r * 9., v * 7.)) * .4; c *= mix(1., .84 + .32 * gr, near); float gp = smoothstep(.0, .045 + w.x, e) * smoothstep(.0, .03 + w.y, z); sh *= mix(.88, .42 + .58 * gp, near) * (1. + near * .16 * smoothstep(.05, .09, f) * smoothstep(.22, .12, f)); float nl = length(vec2((abs(f - .5) - .27) * .28, z - .13)); sh *= 1. - near * .55 * smoothstep(.030, .018, nl); }
    else if (id < 5.5) { float r = floor(u.y), f = fract(u.y), x = u.x * .5 + .5 * mod(r, 2.), g = fract(x); vec2 e = vec2(min(g, 1. - g) * 2., min(f, 1. - f)); float m = smoothstep(.03, .09 + W, min(e.x, e.y)), t = h2(vec2(floor(x), r)); c = mix(b, a * (.84 + .32 * t), mix(.85, m, near)); sh *= 1. + near * m * (.14 * smoothstep(.70, .88, f) - .16 * smoothstep(.30, .12, f)); }
    else if (id < 6.5) {   // 비늘 기와
      float r = floor(u.y), f = fract(u.y), x = fract(u.x + .5 * mod(r, 2.)) - .5, up = 1. - sqrt(max(0., 1. - 4. * x * x)) * .55; bool lo = f < up - .45 + .0; float t; vec2 q; if (f > .55 + .45 * (1. - sqrt(max(0., 1. - 4. * x * x)))) { q = vec2(floor(u.x + .5 * mod(r + 1., 2.)), r + 1.); f -= 1.; x = fract(u.x + .5 * mod(r + 1., 2.)) - .5; } else q = vec2(floor(u.x + .5 * mod(r, 2.)), r); t = h2(q); c = mix(a, b, t * .8); float d = f + .45 * sqrt(max(0., 1. - 4. * x * x)); sh *= mix(.92, .62 + .52 * smoothstep(-.1, .95, 1. - f) , near) ; sh *= 1. - near * .35 * smoothstep(.40, .5, abs(x)); }
    else if (id < 7.5) { float x = fract(u.x) * 2. - 1., r = floor(u.y), f = fract(u.y); c = mix(a, b, h2(vec2(floor(u.x), r)) * .7); sh *= mix(.90, (.58 + .52 * sqrt(max(0., 1. - x * x))) * (.74 + .34 * smoothstep(.0, .35, f)), near); }   // 둥근 기와
    else if (id < 8.5) { vec2 i = floor(u), f = fract(u), e = min(f, 1. - f); float m = smoothstep(.0, .04 + W, min(e.x, e.y)); c = mix(b, a * (.90 + .20 * h2(i)), mix(.92, m, near)); sh *= 1. + near * m * (.10 * smoothstep(.86, .95, f.y) - .08 * smoothstep(.14, .05, f.y)); }
    else { c = mix(a, b, band(u.x + u.y, w.x + w.y)); sh *= .82 + .30 * smoothstep(.0, .5, abs(fract((u.x + u.y) * 2.) - .5)); }
  } else if (id < 17.5) {
    if (id < 10.5) c = mix(a, b, band(u.y + abs(fract(u.x) - .5), W));
    else if (id < 11.5) c = mix(a, b, band(u.y + .16 * sin(u.x * 6.2832), w.y));
    else if (id < 12.5) { float x = min(abs(fract(u.x + u.y) - .5), abs(fract(u.x - u.y) - .5)); float m = smoothstep(.10 - W, .10 + W, x); c = mix(b, a, mix(.6, m, near)); sh *= mix(1., .7 + .3 * smoothstep(.1, .25, x), near); }
    else if (id < 13.5) {   // 겹쳐진 잎사귀
      vec2 q = abs(n.y) > .62 ? P.xz : abs(n.x) > abs(n.z) ? P.zy : P.xy; float up = .5 + .5 * n.y, g = vn(q * 1.3 + 4.); vec4 k = leaves(q * 5.2); c = mix(a, b, clamp(up * .62 + g * .42 - .12, 0., 1.)); vec3 lf = k.x < 0. ? mix(a, b, up * .4) * .62 : mix(a, b, clamp(up * .55 + k.z * .50 - .10, 0., 1.)) * (.80 + .30 * k.y) * (1. - .16 * smoothstep(.72, 1., k.x)) * (1. + .16 * smoothstep(.16, .05, k.x)); c = mix(c * .95, lf, near); }
    else if (id < 14.5) {   // 풀밭: 풀잎 결과 작은 꽃
      vec2 q = P.xz - n.xz * P.y * 1.2 * step(n.y, .97); float r = vn(q * .55), t = vn(vec2(q.x * 13. + sin(q.y * 3.) * .6, q.y * 5.)); c = mix(a, b, smoothstep(.25, .75, r * .65 + t * .45 * (.4 + .6 * near))); sh *= mix(1., .80 + .38 * t, near); vec3 k = cells(q * 1.55, .9); float f = smoothstep(.13, .10, k.x) * step(.72, k.z); vec3 fc = k.z > .93 ? vec3(1., .28, .45) : k.z > .84 ? vec3(1., .75, .08) : vec3(1., .97, .94); c = mix(c, k.x < .045 ? vec3(1., .62, .05) : fc, f * clamp(2.4 - W * 1.6, 0., 1.)); }
    else if (id < 15.5) { vec2 q = P.xz; float r = sin(q.y * 7. + 2.6 * vn(q * .9) + q.x * 1.4) * .5 + .5, s = h2(floor(q * 46.)); c = mix(a, b, .5 * vn(q * .7) + .28 * r); sh *= mix(1., .93 + .11 * r + .10 * (s - .5), near); c = mix(c, vec3(1., .95, .88), step(.985, s) * near); }   // 모래 물결
    else { c = pow(texture2D(uSigns, u / 64.).rgb, vec3(2.2)); if (id > 16.5) { em = 1.; sh = 1.; c *= .86 + .14 * step(.35, fract(u.y * 9.)); } }   // 간판, 전광판
  } else if (id < 25.5) {
    if (id < 18.5) { vec3 R = reflect(normalize(P - cameraPosition), n); float d = fract((u.x + u.y) * .62 + P.x * .1); c = mix(b, a, clamp(.30 + .70 * R.y + .12 * sin(P.y * 2.), 0., 1.)); c = mix(c, vec3(1.), .42 * (band((u.x + u.y) * .62, W) * step(.55, d) + .35 * smoothstep(.02, .0, abs(d - .44) - .03))); gl = 1.; }   // 유리: 하늘이 비치고 빛줄기가 어린다
    else if (id < 19.5) { float x = u.x * 9. + 1.6 * vn(vec2(u.x * 4., u.y * 1.6)), f = abs(fract(x) - .5) * 2., r = h1(floor(x)); c = mix(a, b, r * .7 + .3 * vn(u * vec2(20., 5.))); sh *= mix(.9, .52 + .60 * smoothstep(.0, .55, 1. - f), near); }   // 나무껍질
    else if (id < 20.5) { vec2 i = floor(u), f = fract(u); float k = mod(i.x + i.y, 2.); float x = k > .5 ? f.x : f.y, y = k > .5 ? f.y : f.x; c = mix(a, b, k * .6 + .2 * h2(i)); sh *= mix(.9, (.55 + .55 * sin(y * 3.1416)) * (.85 + .15 * sin(x * 3.1416)), near); }   // 바구니
    else if (id < 21.5) { vec2 q = vec2(u.x + .5 * mod(floor(u.y), 2.), u.y), f = fract(q) - .5; float t = atan(f.x, f.y), r = length(f), s = .20 + .12 * cos(t * 5.); c = mix(a, b, smoothstep(s + W, s - W, r)); }
    else if (id < 22.5) { float r = vn(P.xz * .9 + P.y * 1.3) * .6 + vn(vec2(P.x + P.z, P.y) * 3.1) * .4; c = mix(a, b, smoothstep(.55, .95, r) * .55); sh *= .95 + .09 * r; }   // 회벽
    else if (id < 23.5) { vec3 k = cells(P.xz * 3.4, 1.); vec3 q = k.z < .34 ? b : k.z < .5 ? vec3(1., .52, .36) : k.z < .66 ? vec3(.10, .62, .66) : k.z < .80 ? vec3(1., .74, .25) : a * .8; float s = .16 + .16 * fract(k.z * 7.); c = mix(a, q, smoothstep(s + .03 + W * .5, s, k.x) * (.35 + .55 * near)); }   // 테라초
    else if (id < 24.5) { vec3 k = cells(u, .8); c = mix(a, b, k.z); float m = smoothstep(.02, .16, k.y); sh *= mix(.86, (.45 + .55 * m) * (1.10 - .32 * k.x), near); }   // 자갈길
    else { vec2 q = vec2(u.x, u.y * 1.1547), r = vec2(1., 1.7320508), g1 = mod(q, r) - r * .5, g2 = mod(q - r * .5, r) - r * .5, g = dot(g1, g1) < dot(g2, g2) ? g1 : g2; vec2 i = q - g, k = abs(g); float d = .5 - max(dot(k, vec2(.5, .8660254)), k.x); c = mix(b, a * (.86 + .28 * h2(floor(i * 3. + .5))), mix(.9, smoothstep(.0, .05 + W, d), near)); }   // 벌집 타일
  } else {
    if (id < 26.5) { float t = uTime * 1.1, x = vn(vec2(u.x * 9., u.y * 1.3 + t * 1.6)) * .6 + vn(vec2(u.x * 23., u.y * 2.6 + t * 2.7)) * .4; c = mix(a, b, smoothstep(.36, .66, x)); gl = 1.; sh *= .9 + .25 * x; }   // 떨어지는 물
    else if (id < 27.5) { float x = vn(vec2(u.x * 5. + P.x * 3., u.y * 2.2 - uTime * 3.4)); c = mix(vec3(1., .16, .02), vec3(1., .80, .18), smoothstep(.95, .1, u.y + .5 * (x - .5))); em = 1.; }   // 불꽃
    else if (id < 28.5) { vec2 q = abs(n.y) > .6 ? P.xz : abs(n.x) > abs(n.z) ? P.zy : P.xy; vec3 k = cells(q * 1.7 + vn(q * 2.) * .5, .9); float r = vn(q * 6.); c = mix(a, b, k.z * .6 + r * .35); sh *= mix(.95, .60 + .48 * smoothstep(.0, .22, k.y), near); c = mix(c, vec3(.42, .72, .25), smoothstep(.55, .95, n.y) * smoothstep(.35, .7, vn(q * 1.6)) * .75); }   // 바위와 이끼
    else if (id < 29.5) { float r = vn((P.xy + P.zx * .7) * 34.) * .5 + vn((P.zy - P.xz * .6) * 71.) * .5; sh *= mix(1., .90 + .20 * r, clamp(1.4 - max(wq.x, wq.y) * 60., 0., 1.)); }
    else if (id < 30.5) { vec2 q = P.xz; vec3 k = cells(q * 4.6, .7); vec3 fc = mix(a, b, step(.5, fract(q.y * .33 + .15 * sin(q.x * 2.)))); c = mix(vec3(.13, .42, .10), fc * (.85 + .3 * k.z), smoothstep(.34, .28, k.x)); c = mix(c, vec3(1., .85, .3), smoothstep(.09, .06, k.x)); sh *= .72 + .42 * smoothstep(.45, .1, k.x); }   // 꽃밭
    else if (id < 31.5) { vec2 q = abs(n.y) > .6 ? P.xz : abs(n.x) > abs(n.z) ? P.zy : P.xy; vec3 k = cells(q * 7., .9); c = mix(a, b, smoothstep(.30, .10, k.x)); sh *= .84 + .24 * smoothstep(.0, .2, k.y); }   // 산호
    else { float y = fract(u.y); c = mix(a, b, step(.5, fract(u.y * .5))); sh *= .7 + .4 * sin(y * 3.1416); }
  }
  return c;
}`;
