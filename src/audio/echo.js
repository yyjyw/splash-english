// 따라 말하기: 문장을 듣고 → 내 목소리를 녹음하고 → 내 목소리와 본보기를 이어서 듣는다.
// 녹음은 이 기기 안에서 한 번 들려주고 버린다. 어디에도 저장하거나 보내지 않는다.
export const canEcho = () => !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
const wait = (ms, ctl) => new Promise(r => { const t0 = performance.now(), f = () => (ctl?.quit || performance.now() - t0 >= ms) ? r() : setTimeout(f, 60); f(); });
// on(무엇, 얼마나 0~1, 소리 크기 0~1): listen → rec → mine → model.  ctl.stop 그만 녹음, ctl.quit 모두 그만
export async function echo(audio, text, who, on, ctl = {}) {
  const d = audio.dur(text, who), c = audio.c; if (!c) { on('nomic'); return { ok: false }; }
  on('listen'); audio.say(text, { who, now: 1 }); await wait(d * 1000 + 250, ctl); if (ctl.quit) { audio.hush(); return { ok: false }; }
  let st; try { st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); } catch (e) { on('nomic'); return { ok: false }; }
  const off = () => st.getTracks().forEach(t => t.stop()); if (ctl.quit) { off(); return { ok: false }; }
  const rec = new MediaRecorder(st), parts = []; rec.ondataavailable = e => e.data.size && parts.push(e.data); const src = c.createMediaStreamSource(st), an = c.createAnalyser(); an.fftSize = 1024; src.connect(an); const buf = new Float32Array(an.fftSize);
  const T = Math.min(10, Math.max(2.8, d * 1.5 + 1.4)) * 1000, t0 = performance.now(); let spoke = 0, quiet = 0, last = t0; rec.start();
  await new Promise(res => { const tick = () => { const now = performance.now(), t = now - t0, dt = now - last; last = now; an.getFloatTimeDomainData(buf); let s = 0; for (let i = 0; i < buf.length; i++) s += buf[i] * buf[i]; const lv = Math.sqrt(s / buf.length); if (lv > .018) { spoke += dt; quiet = 0; } else quiet += dt; on('rec', t / T, Math.min(1, lv * 8)); if (t >= T || ctl.stop || ctl.quit || (spoke > Math.max(450, d * 350) && quiet > 1100)) res(); else setTimeout(tick, 50); }; tick(); });
  const done = new Promise(r => { rec.onstop = r; }); try { rec.stop(); } catch (e) {} await done; src.disconnect(); off(); if (ctl.quit) return { ok: false };
  const ok = spoke > Math.max(300, d * 220); let a = null; try { a = await c.decodeAudioData(await new Blob(parts, { type: rec.mimeType }).arrayBuffer()); } catch (e) {}
  if (a && ok) { on('mine'); const s = c.createBufferSource(), g = c.createGain(); g.gain.value = 1.5; s.buffer = a; s.connect(g); g.connect(audio.gv); s.start(); ctl.kill = () => { try { s.stop(); } catch (e) {} }; await wait(a.duration * 1000 + 200, ctl); ctl.kill(); if (ctl.quit) return { ok: false }; on('model'); audio.say(text, { who, now: 1 }); await wait(d * 1000 + 200, ctl); if (ctl.quit) { audio.hush(); return { ok: false }; } }
  return { ok: true, spoke: ok };
}
