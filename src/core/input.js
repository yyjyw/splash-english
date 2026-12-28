// 손짓: 쓸기(왼·오·위·아래)와 톡. 한 번 대고 이어서 여러 번 쓸어도 된다. 글쇠판도 된다
export class Input {
  constructor(el) {
    this.on = null; this.p = null; const go = (k, e) => { if (this.on) this.on(k, e); };
    el.addEventListener('pointerdown', e => { if (e.button) return; this.p = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), n: 0 }; go('down', e); });
    addEventListener('pointermove', e => { const p = this.p; if (!p || p.id !== e.pointerId) return; const x = e.clientX - p.x, y = e.clientY - p.y, m = Math.max(22, Math.min(38, Math.min(innerWidth, innerHeight) * .06)); if (Math.max(Math.abs(x), Math.abs(y)) < m) return; go(Math.abs(x) > Math.abs(y) ? (x < 0 ? 'left' : 'right') : y < 0 ? 'up' : 'dive', e); p.x = e.clientX; p.y = e.clientY; p.n++; });
    addEventListener('pointerup', e => { const p = this.p; if (!p || p.id !== e.pointerId) return; this.p = null; if (!p.n && performance.now() - p.t < 450) go('tap', e); go('upp', e); }); addEventListener('pointercancel', () => { this.p = null; });
    addEventListener('keydown', e => { if (e.repeat) return; const k = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up', ArrowDown: 'dive', KeyS: 'dive', Space: 'tap', Enter: 'tap' }[e.code]; if (k && this.on) { e.preventDefault(); go(k, e); } });
  }
}
