// The first screen: strings across the page, with icons and small bells hanging on them, and the
// headline standing on the lowest one. Brush a string and the wave runs along it; every bell it
// passes rings from where it hangs, and the letters ride it.
import { Voice } from "../../../studio/audio.js";
import { tally } from "./plays.js";
import { trigger } from "../../../studio/player.js";
import { Str, calm, sharp } from "./string.js";
import { canRing, onSound } from "./shared.js";

const RED = "#c8323a", THREAD = "#8f1f28";
// Five near-equal steps to the octave, as in slendro, a scale of Javanese gamelan.
const note = (t, base) => base * 2 ** (Math.round(t * 12) / 5);

export function chime(root, icons) {
  const canvas = root.querySelector("canvas"), hung = [...root.querySelectorAll(".hung")], letters = [...root.querySelectorAll("h1 i")];
  let g, W = 0, H = 0, strings = [], items = [], words = [], last = null, held = null, busy = 0, frame = 0, born = 0, seen = true;
  const base = (s, t) => s.y0 + (s.y1 - s.y0) * t + s.sag * 4 * t * (1 - t) + s.drop;
  const heightAt = (s, t) => base(s, t) + s.wave.at(t);

  function layout(w, h) {
    W = w;
    H = h;
    const phone = w < 700, old = strings, tall = Math.max(0, Math.min(1, (h - 640) / 280)); // room above the headline
    const rows = phone
      ? [{ y0: 74, y1: 96, sag: 14, size: 40, short: 22, long: 44, every: 82, from: 0.1 }, { y0: 196, y1: 176, sag: 18, size: 54, short: 26, long: 58, every: 104, from: 0.15 }]
      : [{ y0: 96, y1: 72, sag: 26, size: 50, short: 24, long: 60, every: 168, from: 0.08 }, { y0: 196, y1: 226, sag: 44, size: 78 + 18 * tall, short: 34 + 14 * tall, long: 112 + 78 * tall, every: 158, from: 0.045 }];
    strings = rows.map((r, i) => ({ ...r, wave: old[i]?.wave ?? new Str(Math.max(64, Math.min(150, Math.round(w / 11)))), drop: old[i]?.drop ?? (calm.matches ? 0 : -h * 0.7), fall: 0, base: i ? 587 : 880 }));
    items = [];
    let n = 0;
    strings.forEach((s) => {
      const count = Math.max(3, Math.round(w / s.every));
      for (let i = 0; i < count && n < hung.length; i++, n++) {
        const el = hung[n], t = s.from + (i / (count - 1)) * (1 - 2 * s.from), long = [0.15, 0.8, 0.45, 1, 0.3, 0.65][i % 6];
        el.style.width = el.style.height = `${s.size}px`;
        el.hidden = false; // hidden in the page itself: without a size and a place they would all lie on one big heap
        items.push({ el, svg: el.firstElementChild, icon: icons[el.dataset.icon], s, t, len: s.short + (s.long - s.short) * long, size: s.size, a: calm.matches ? 0 : (i % 2 ? 0.5 : -0.5), w: 0, phase: n * 1.7, rang: 0, hit: 0 });
      }
    });
    for (; n < hung.length; n++) hung[n].hidden = true;
    // The headline: one string under each of its lines.
    for (const l of letters) l.style.transform = "";
    const top = root.getBoundingClientRect().top, lines = new Map();
    words = letters.map((el) => {
      const r = el.getBoundingClientRect(), key = Math.round(r.top / 10);
      if (!lines.has(key)) {
        const size = parseFloat(getComputedStyle(el).fontSize), y = r.top - top + r.height / 2 + size * 0.36;
        const s = { y0: y, y1: y, sag: 0, drop: 0, fall: 0, base: 392, text: true, wave: new Str(Math.max(64, Math.min(150, Math.round(w / 11))), { loss: 0.016 }) };
        lines.set(key, s);
        strings.push(s);
      }
      return { el, s: lines.get(key), t: (r.left + r.width / 2) / w };
    });
    held = null;
    draw();
  }

  // ---- sound ----
  const voice = (x, volume) => {
    if (!canRing() || busy > 10) return null;
    busy++;
    setTimeout(() => busy--, 420);
    return new Voice((x / W) * 1.8 - 0.9, undefined, undefined, volume);
  };
  function twang(s, t, force) {
    const v = voice(t * W, 0.25 + 0.5 * force);
    v?.strike(0, note(t, s.base) / 2, 0.9, "string", { gain: 0.3, tick: 0.15 });
  }
  function bell(it, force) {
    const now = performance.now();
    if (now - it.rang < 700) return;
    it.rang = now;
    it.w += (it.phase % 2 > 1 ? 1 : -1) * 0.03 * force;
    const v = voice(it.t * W, 0.14 + 0.3 * force);
    v?.strike(0, note(it.t, it.s.base * 2), 0.8, "bell", { gain: 0.3, tick: 0.2 });
  }
  function touch(it, push, volume = 0.6) {
    const now = performance.now();
    if (now - it.hit < 380) return;
    it.hit = now;
    it.w += Math.max(-0.09, Math.min(0.09, push));
    it.s.wave.pluck(it.t, 5);
    trigger(it.svg, it.icon, { sound: canRing(), volume, pan: it.t * 1.8 - 0.9 });
  }
  function pluck(s, t, d) {
    if (calm.matches) return twang(s, t, 0.6);
    s.wave.pluck(t, d);
    twang(s, t, Math.min(1, Math.abs(d) / 30));
  }

  // ---- the pointer ----
  const letGo = () => {
    if (!held) return;
    twang(held.s, held.t, Math.min(1, Math.abs(held.d) / 40));
    held = null;
  };
  function moved(e) {
    const r = root.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, now = performance.now();
    const p = { x, y, now }, was = last;
    last = p;
    if (!was || now - was.now > 160 || y > H) return letGo();
    const vx = x - was.x;
    for (const it of items) if (Math.hypot(x - it.x, y - it.y) < it.size * 0.55) {
      if (!it.over) { it.over = true; touch(it, vx * 0.004 || 0.03); }
    } else it.over = false;
    if (calm.matches) return;
    // A string sticks to the pointer as it crosses, stretches, and slips off.
    if (held) {
      const d = y - base(held.s, x / W);
      if (Math.abs(d) > held.far) return letGo();
      held.t = x / W;
      held.d = d;
      return;
    }
    for (const s of strings) {
      const a = was.y - heightAt(s, was.x / W), b = y - heightAt(s, x / W);
      if (a * b < 0) {
        held = { s, t: x / W, d: y - base(s, x / W), far: s.text ? 26 : 44 };
        if (Math.abs(held.d) > held.far) { held = null; pluck(s, x / W, Math.sign(b) * 26); }
        break;
      }
    }
  }
  addEventListener("pointermove", moved, { passive: true });
  root.addEventListener("pointerleave", () => { letGo(); last = null; });
  root.addEventListener("pointerdown", (e) => {
    if (e.target.closest("a, button, code")) return;
    const r = root.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    const it = items.find((i) => Math.hypot(x - i.x, y - i.y) < i.size * 0.6);
    // Touch screens let sound start only when the tap ends, so ring then.
    const go = () => {
      if (it) { it.hit = 0; tally(it.icon.name); return touch(it, 0.05, 1); }
      const s = strings.reduce((a, b) => (Math.abs(y - heightAt(a, x / W)) < Math.abs(y - heightAt(b, x / W)) ? a : b));
      if (Math.abs(y - heightAt(s, x / W)) < 60) pluck(s, x / W, 26);
    };
    if (e.pointerType === "mouse") onSound(go);
    else root.addEventListener("click", () => onSound(go), { once: true });
  });

  // ---- each frame ----
  function draw(now = performance.now()) {
    if (!g) return;
    g.clearRect(0, 0, W, H);
    g.lineCap = "round";
    for (const it of items) {
      const x = it.t * W, y = heightAt(it.s, it.t);
      it.x = x + Math.sin(it.a) * (it.len + it.size / 2);
      it.y = y + Math.cos(it.a) * (it.len + it.size / 2);
      it.el.style.transform = `translate3d(${(it.x - it.size / 2).toFixed(2)}px, ${(it.y - it.size / 2).toFixed(2)}px, 0) rotate(${(-it.a).toFixed(4)}rad)`;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + Math.sin(it.a) * (it.len + 3), y + Math.cos(it.a) * (it.len + 3));
      g.strokeStyle = THREAD;
      g.lineWidth = 1.25;
      g.stroke();
    }
    for (const s of strings) {
      g.beginPath();
      for (let i = 0; i < s.wave.n; i++) { const t = i / (s.wave.n - 1); g.lineTo(t * W, base(s, t) + s.wave.u[i]); }
      g.strokeStyle = RED;
      g.lineWidth = s.text ? 2.5 : 2;
      g.stroke();
    }
    for (const it of items) { // the small slit bell at every knot
      const r = it.size > 60 ? 8.5 : 6.5, x = it.t * W, y = heightAt(it.s, it.t) + r * 0.7, glow = Math.max(0, 1 - (now - it.rang) / 600);
      if (glow && it.rang) {
        g.beginPath();
        g.arc(x, y, r + (1 - glow) * 26, 0, 7);
        g.strokeStyle = `rgb(242 169 34 / ${glow * 0.7})`;
        g.lineWidth = 1.5;
        g.stroke();
      }
      g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = "#f2a922"; g.fill();
      g.beginPath(); g.moveTo(x - r * 0.62, y + r * 0.2); g.lineTo(x + r * 0.62, y + r * 0.2); g.moveTo(x, y + r * 0.2); g.lineTo(x, y + r * 0.65);
      g.strokeStyle = "#6e3f06"; g.lineWidth = 1.5; g.stroke();
      g.beginPath(); g.arc(x - r * 0.35, y - r * 0.4, r * 0.2, 0, 7); g.fillStyle = "rgb(255 255 255 / .8)"; g.fill();
    }
    for (const l of words) {
      const y = l.s.wave.at(l.t), tilt = (l.s.wave.at(l.t + 0.012) - l.s.wave.at(l.t - 0.012)) / (0.024 * W);
      if (y || l.moved) l.el.style.transform = `translateY(${y.toFixed(2)}px) rotate(${Math.max(-0.35, Math.min(0.35, tilt)).toFixed(4)}rad)`;
      l.moved = y;
    }
  }
  function tick(now) {
    frame = 0;
    if (!seen || document.hidden) return;
    const age = (now - (born ||= now)) / 1000;
    for (const [i, s] of strings.entries()) {
      if (s.drop && age > i * 0.12) { // on arrival the strings drop into place and bounce once or twice
        s.fall = (s.fall - s.drop * 0.02) * 0.87;
        s.drop += s.fall;
        if (Math.abs(s.drop) < 0.2 && Math.abs(s.fall) < 0.2) { s.drop = 0; s.wave.pluck(0.3 + i * 0.4, 14); }
      }
      if (held?.s === s) s.wave.hold(held.t, held.d);
      else s.wave.step(2);
    }
    for (const it of items) {
      const h = it.s.wave.at(it.t), speed = h - (it.h ?? 0);
      it.h = h;
      if (Math.abs(speed) > 1.6 && !it.s.drop) bell(it, Math.min(1, Math.abs(speed) / 7));
      const slope = it.s.wave.at(it.t + 0.01) - it.s.wave.at(it.t - 0.01);
      it.w += -(1.05 / (it.len + it.size / 2)) * Math.sin(it.a) + slope * 0.0006 + Math.sin(now / 1500 + it.phase) * 0.00016; // the last part is a light breeze
      it.w *= 0.985;
      it.a += it.w;
    }
    draw(now);
    frame = requestAnimationFrame(tick);
  }
  const wake = () => { if (!frame && seen && !calm.matches) frame = requestAnimationFrame(tick); };

  g = sharp(canvas, layout);
  layout(canvas.clientWidth, canvas.clientHeight);
  document.fonts?.ready.then(() => layout(W, H));
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); }).observe(root);
  document.addEventListener("visibilitychange", wake);
  calm.addEventListener("change", () => { for (const s of strings) s.drop = 0; draw(); wake(); });
  wake();

  // Run a finger along everything, left to right.
  return () => {
    const s = strings[1];
    items.filter((i) => i.s === s).forEach((it, n) => setTimeout(() => { it.hit = 0; touch(it, 0.05, 0.55); }, n * 130));
    if (!calm.matches) strings.forEach((x, i) => setTimeout(() => x.wave.pluck(0.04, 30), i * 160));
  };
}
