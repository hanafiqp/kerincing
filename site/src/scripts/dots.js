// The floor under the chosen icon: a field of dots. Playing the icon sends a ring through it,
// and the dots lean away from the pointer.
import { calm, sharp } from "./string.js";

export function dots(canvas, gap = 17) {
  let g, W = 0, H = 0, rings = [], mouse = null, near = 0, running = false;
  const draw = (now) => {
    g.clearRect(0, 0, W, H);
    rings = rings.filter((r) => now - r.at < 1100);
    near += ((mouse ? 1 : 0) - near) * 0.14;
    const cx = W / 2, cy = H / 2, x0 = (W % gap) / 2, y0 = (H % gap) / 2;
    for (let y = y0; y <= H; y += gap) for (let x = x0; x <= W; x += gap) {
      let dx = 0, dy = 0, hot = 0;
      for (const r of rings) {
        const ax = x - cx, ay = y - cy, far = Math.hypot(ax, ay) || 1, age = (now - r.at) / 1100, k = Math.exp(-(((far - age * W * 0.75) / 26) ** 2)) * (1 - age);
        dx += (ax / far) * k * 13;
        dy += (ay / far) * k * 13;
        hot = Math.max(hot, k);
      }
      if (near > 0.01 && mouse) {
        const ax = x - mouse[0], ay = y - mouse[1], far = Math.hypot(ax, ay) || 1, k = Math.exp(-((far / 52) ** 2)) * near;
        dx += (ax / far) * k * 10;
        dy += (ay / far) * k * 10;
      }
      g.beginPath();
      g.arc(x + dx, y + dy, 1.15 + hot * 1.7, 0, 7);
      g.fillStyle = hot > 0.08 ? `rgb(200 50 58 / ${0.25 + hot * 0.75})` : "#c5c8d1";
      g.fill();
    }
  };
  const tick = (now) => {
    draw(now);
    if (rings.length || mouse || near > 0.01) requestAnimationFrame(tick);
    else running = false;
  };
  const wake = () => { if (!running && !calm.matches) { running = true; requestAnimationFrame(tick); } };
  g = sharp(canvas, (w, h) => { W = w; H = h; if (g) draw(performance.now()); });
  W = canvas.clientWidth;
  H = canvas.clientHeight;
  draw(performance.now());
  return {
    ring() { rings.push({ at: performance.now() }); wake(); },
    point(at) { if (at) mouse = at; else mouse = null; wake(); },
  };
}
