// 파일 받기: 휴대폰 인터넷이 잠깐 끊겨도 몇 번 더 받아 본다
const GAP = [500, 1500, 3000];                                             // 못 받았을 때 다시 받기까지 쉬는 시간(천분의 1초)
export async function again(f) { for (let i = 0; ; i++) try { return await f(); } catch (e) { if (i >= GAP.length) throw e; await new Promise(r => setTimeout(r, GAP[i])); } }
export const grab = url => again(async () => { const r = await fetch(url); if (!r.ok) throw new Error(url + ' ' + r.status); return r.arrayBuffer(); });
export const picture = url => again(() => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error(url)); i.src = url; }));
// 한 번 받은 것은 기억하고, 끝내 못 받은 것은 잊어서 다음에 다시 받게 한다
export const keep = (box, k, f) => box[k] || (box[k] = f().catch(e => { delete box[k]; throw e; }));
