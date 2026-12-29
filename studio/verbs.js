// Motion verbs: reusable stories. An icon names its parts in the SVG and
// lists verbs with parameters; the verb does the timing, easing and sound.
//
//   open   a part opens around a hinge and closes again (lids, flaps, screens)
//   press  a part is pushed down or in and springs back (buttons, staplers)
//   tear   two parts pull apart along a seam and rejoin (tickets, receipts)
//   ring   a part swings or rattles while it sounds (bells, phones)
//   spin   a part turns around a pivot, smoothly or in ticks (fans, clock hands)
//   pour   a part tilts, a stream flows, a level rises (pots, bottles, cans)
//   light  parts glow on, maybe flicker or blink, then fade (bulbs, lamps)
//   slide  a part slides out along a line and back (drawers, zips, switches)
//   pop    a part swells from its centre and springs back, per beat (hearts, badges)
//
// Any step can take `delay` (ms) to start later, so steps can follow each other,
// and `sfx` (a preset in sounds.js) to play the object's own sound instead of the verb's.
//
// Every verb returns its end time in ms. All points are in the 48x48 grid.

import { spring, ease } from "./easing.js";
import { presets } from "./sounds.js";

const silent = new Proxy({}, { get: () => () => {} });

// ---------- helpers ----------

// Turn around a fixed grid point, independent of the part's own box.
function pivotAt(ctx, name, [x, y]) {
  const el = ctx.part(name);
  if (el) {
    el.style.transformBox = "view-box";
    el.style.transformOrigin = `${x}px ${y}px`;
  }
}

// Turn around a point of the part's own box, e.g. "50% 100%".
function originAt(ctx, name, origin) {
  const el = ctx.part(name);
  if (el) {
    el.style.transformBox = "fill-box";
    el.style.transformOrigin = origin;
  }
}

// frames: [[ms, value, easingToNext?], ...]; value is a transform string
// or an object of CSS properties.
function timeline(ctx, name, frames) {
  const end = frames[frames.length - 1][0];
  ctx.anim(
    name,
    frames.map(([ms, v, easing]) => ({
      offset: end ? ms / end : 1,
      ...(typeof v === "string" ? { transform: v } : v),
      ...(easing && { easing }),
    })),
    { duration: Math.max(end, 1) },
  );
  return end;
}

const list = (v) => (v == null ? [] : Array.isArray(v) ? v : [v]);

// ---------- sounds ----------

const sfx = {
  // A latch: it catches, then settles a moment later.
  click(s, t, pitch = 1, gain = 1) {
    s.noise(t, 0.01, { filter: "highpass", f: 3500, gain: 0.28 * gain, attack: 0.0005 });
    s.strike(t, 1450 * pitch, 0.045, "wood", { gain: 0.12 * gain, tick: 0 });
    s.noise(t + 0.024, 0.008, { filter: "bandpass", f: 2400 * pitch, q: 1.5, gain: 0.12 * gain, attack: 0.0005 });
  },
  // Something heavy landing: the drop in pitch is the weight, the knock is the surface.
  thud(s, t, gain = 1) {
    s.tone(t, 135, 0.22, { to: 52, gain: 0.62 * gain, attack: 0.002 });
    s.strike(t, 188, 0.13, "skin", { gain: 0.2 * gain, tick: 0 });
    s.noise(t, 0.06, { filter: "lowpass", f: 750, gain: 0.3 * gain });
  },
  swish(s, t) {
    s.noise(t, 0.22, { f: 500, f2: 1300, q: 0.8, gain: 0.05, attack: 0.08 });
  },
  rustle(s, t) {
    [0, 0.045, 0.1].forEach((d, i) => s.noise(t + d, 0.05, { f: 2200 + i * 500, q: 0.8, gain: 0.16 }));
  },
  pat(s, t) {
    s.noise(t, 0.05, { filter: "lowpass", f: 1600, gain: 0.22 });
  },
  rip(s, t) {
    s.noise(t, 0.3, { f: 1200, f2: 3200, q: 0.7, gain: 0.12, attack: 0.02 });
    for (let i = 0; i < 18; i++) {
      const d = t + (i / 18) * 0.26 + Math.random() * 0.01;
      s.noise(d, 0.012 + Math.random() * 0.012, { f: 1800 + Math.random() * 2600, q: 1.5, gain: 0.12 + Math.random() * 0.28 });
    }
  },
  chime(s, t, f, gain = 1) {
    s.strike(t, f, 1.5, "bell", { gain: 0.26 * gain, tick: 0.35 });
    s.tone(t, f, 1.2, { gain: 0.08 * gain, attack: 0.002, detune: 7 }); // beats slowly against the first
  },
};

// What opening and closing sound like for each material.
const materials = {
  hard: { open: sfx.swish, close: (s, t) => sfx.thud(s, t) },
  soft: { open: (s, t) => s.noise(t, 0.15, { f: 800, q: 0.7, gain: 0.08 }), close: (s, t) => {
    s.tone(t, 110, 0.18, { to: 60, gain: 0.45 });
    s.noise(t, 0.06, { filter: "lowpass", f: 400, gain: 0.3 });
  } },
  paper: { open: sfx.rustle, close: sfx.pat },
  leather: { open: (s, t) => sfx.click(s, t, 0.5, 1.2), close: (s, t) => {
    sfx.pat(s, t);
    sfx.click(s, t + 0.03, 0.5, 1.2);
  } },
};

// ---------- verbs ----------

const open = {
  required: ["part", "hinge"],
  partKeys: ["part", "back", "latches", "pop", "reveal", "squash", "flash"],
  run(ctx, p) {
    const { part, hinge, mode = "rotate", angle = -16, fold = 0.2, axis = "y", lift = [0, 0], material = "hard" } = p;
    const hold = Math.max(0, p.hold ?? 180);
    const latches = list(p.latches);
    const pops = list(p.pop);
    const settle = spring({ stiffness: 300, damping: 13 });
    // Every latch is open, and every snap has popped, before the part moves.
    const t0 = latches.length ? (latches.length - 1) * 70 + 170 : pops.length ? 130 : 0;
    const tOpen = t0 + 240;
    const tClose = tOpen + hold;
    const tSlam = tClose + 120;
    const end = tSlam + settle.duration;
    const sc = (v) => (axis === "x" ? `scaleX(${v})` : `scaleY(${v})`);
    const pose = mode === "fold" ? sc(fold) : `translate(${lift[0]}px, ${lift[1]}px) rotate(${angle}deg)`;
    const over = mode === "fold" ? sc(1.05) : `rotate(${-angle * 0.09}deg)`;

    pivotAt(ctx, part, hinge);
    if (p.back) {
      // Two-faced fold (envelope flap): the front face folds to nothing,
      // then the back face, drawn behind the contents, folds out.
      pivotAt(ctx, p.back, hinge);
      const mid = t0 + 110;
      const midC = tClose + 60;
      timeline(ctx, part, [[0, sc(1)], [t0, sc(1), ease.in], [mid, sc(0)], [midC, sc(0), ease.out], [tSlam, over, settle.easing], [end, "none"]]);
      timeline(ctx, p.back, [[0, sc(0)], [mid, sc(0), ease.out], [tOpen, sc(fold)], [tClose, sc(fold), ease.in], [midC, sc(0)], [end, sc(0)]]);
      ctx.anim(p.back, [
        { opacity: 0 }, { opacity: 0, offset: mid / end }, { opacity: 1, offset: (mid + 1) / end },
        { opacity: 1, offset: (midC - 1) / end }, { opacity: 0, offset: midC / end }, { opacity: 0 },
      ], { duration: end });
    } else if (p.flop) {
      // Soft things (leather, cloth) overshoot the open pose and flop back.
      const k = 1 + p.flop;
      const far = mode === "fold" ? sc(fold * k) : `translate(${lift[0]}px, ${lift[1]}px) rotate(${angle * k}deg)`;
      const flopEnd = Math.min(tOpen + 150, tClose);
      const soft = spring({ stiffness: 260, damping: 11 });
      timeline(ctx, part, [[0, "none"], [t0, "none", ease.out], [tOpen, far, soft.easing], [flopEnd, pose], [tClose, pose, ease.in], [tSlam, over, settle.easing], [end, "none"]]);
    } else {
      timeline(ctx, part, [[0, "none"], [t0, "none", ease.out], [tOpen, pose], [tClose, pose, ease.in], [tSlam, over, settle.easing], [end, "none"]]);
    }

    for (const sn of pops) {
      // A press stud: pops up as it lets go, and clicks home again on the slam.
      originAt(ctx, sn, "50% 50%");
      timeline(ctx, sn, [[0, "none"], [50, "scale(1.35)", ease.out], [130, "scale(.92)", ease.inOut], [200, "none"],
        [tSlam, "none", ease.out], [tSlam + 40, "scale(.85)", settle.easing], [end, "none"]]);
      sfx.click(ctx.sound, 0.02, 1.25);
      sfx.click(ctx.sound, (tSlam + 30) / 1000, 1.1);
    }

    latches.forEach((l, i) => {
      originAt(ctx, l, "50% 0%");
      timeline(ctx, l, [[0, "none"], [i * 70, "none", ease.out], [i * 70 + 110, "scaleY(-.45)"], [tSlam + 40 + i * 35, "scaleY(-.45)", ease.in], [tSlam + 120 + i * 35, "none"], [end, "none"]]);
      sfx.click(ctx.sound, (i * 70) / 1000, 1 - i * 0.08);
      sfx.click(ctx.sound, (tSlam + 110 + i * 35) / 1000, 1.05 - i * 0.08);
    });

    for (const r of list(p.reveal)) {
      const by = p.revealBy ?? -6;
      // Clamped so a short hold cannot put these keyframes out of order.
      const top = Math.min(tOpen + 40, tClose);
      const down = Math.max(top, tClose - 40);
      timeline(ctx, r, [[0, "none"], [t0 + 60, "none", ease.out], [top, `translateY(${by}px)`], [down, `translateY(${by}px)`, ease.in], [tClose + 80, "none"], [end, "none"]]);
    }
    for (const sq of list(p.squash)) {
      originAt(ctx, sq, "50% 100%");
      timeline(ctx, sq, [[0, "none"], [tSlam, "none", ease.out], [tSlam + 50, "scale(1.04, .94)", settle.easing], [end, "none"]]);
    }
    for (const f of list(p.flash)) {
      const e = Math.max(end, tSlam + 420);
      timeline(ctx, f, [[0, { opacity: 0 }], [tSlam, { opacity: 0 }, ease.out], [tSlam + 80, { opacity: 0.75 }, ease.out], [tSlam + 420, { opacity: 0 }], [e, { opacity: 0 }]]);
    }

    const m = materials[material] ?? materials.hard;
    m.open(ctx.sound, t0 / 1000);
    m.close(ctx.sound, tSlam / 1000);
    return end;
  },
};

const press = {
  required: ["part"],
  partKeys: ["part", "glow", "squash"],
  run(ctx, p) {
    const { part, depth = 1.5, hinge, angle = 6, material = "button", ding } = p;
    const up = spring({ stiffness: 420, damping: 15 });
    const tDown = material === "stapler" ? 90 : 70;
    const hold = Math.max(0, p.hold ?? 0); // keep it pressed (a foot on a pedal)
    const tUp = tDown + hold;
    const end = tUp + up.duration;
    let pose = `translateY(${depth}px)`;
    if (hinge) {
      pivotAt(ctx, part, hinge);
      pose = `rotate(${angle}deg)`;
    }
    timeline(ctx, part, hold
      ? [[0, "none", ease.in], [tDown, pose], [tUp, pose, up.easing], [end, "none"]]
      : [[0, "none", ease.in], [tDown, pose, up.easing], [end, "none"]]);

    let end2 = end;
    for (const g of list(p.glow)) {
      end2 = Math.max(end2, tDown + 1000);
      timeline(ctx, g, [[0, { opacity: 0 }], [tDown, { opacity: 0 }, ease.out], [tDown + 60, { opacity: 1 }], [tDown + 700, { opacity: 1 }, ease.inOut], [tDown + 1000, { opacity: 0 }]]);
    }
    for (const sq of list(p.squash)) {
      originAt(ctx, sq, "50% 100%");
      timeline(ctx, sq, [[0, "none"], [tDown, "none", ease.out], [tDown + 40, "scale(1.03, .95)", up.easing], [end, "none"]]);
    }

    const s = ctx.sound, t = tDown / 1000;
    if (material === "stapler") {
      s.noise(t - 0.03, 0.06, { filter: "lowpass", f: 900, gain: 0.35 });
      s.tone(t - 0.03, 180, 0.12, { to: 90, gain: 0.55 });
      s.tone(t, 2600, 0.03, { gain: 0.1 });
      s.noise(t, 0.01, { filter: "highpass", f: 4000, gain: 0.35 });
    } else {
      sfx.click(s, 0);
      sfx.click(s, t + 0.11, 1.15, 0.5);
    }
    if (ding) sfx.chime(s, t + 0.1, ding, 0.9);
    if (hold && material !== "stapler") sfx.click(s, tUp / 1000 + 0.02, 1.1, 0.4);
    return end2;
  },
};

const tear = {
  required: ["a", "b", "hingeA", "hingeB"],
  partKeys: ["a", "b", "whole", "flecks"],
  run(ctx, p) {
    const { a, b, hingeA, hingeB, angleA = -6, angleB = 16, driftB = [3, 2], at = 150 } = p;
    const back = spring({ stiffness: 260, damping: 16 });
    const rejoin = at + 570;
    const end = rejoin + back.duration;
    const [dx, dy] = driftB;

    if (p.whole) {
      originAt(ctx, p.whole, "50% 50%");
      timeline(ctx, p.whole, [[0, "none", ease.out], [at, "scale(.97) rotate(-1deg)", ease.out], [at + 220, "none"], [end, "none"]]);
    }
    pivotAt(ctx, a, hingeA);
    timeline(ctx, a, [[0, "none"], [at, "none", ease.out], [at + 260, `rotate(${angleA}deg)`], [rejoin, `rotate(${angleA}deg)`, back.easing], [end, "none"]]);
    pivotAt(ctx, b, hingeB);
    timeline(ctx, b, [
      [0, "none"], [at, "none", ease.out],
      [at + 220, `translate(${dx * 0.8}px, ${dy * 0.4}px) rotate(${angleB * 0.75}deg)`, ease.inOut],
      [at + 420, `translate(${dx}px, ${dy}px) rotate(${angleB}deg)`, ease.inOut],
      [rejoin, `translate(${dx}px, ${dy * 0.85}px) rotate(${angleB * 0.88}deg)`, back.easing],
      [end, "none"],
    ]);
    const dirs = [[-5, -6, -40], [6, -3, 60], [3, 6, 120]];
    list(p.flecks).forEach((f, i) => {
      const [x, y, r] = dirs[i % dirs.length];
      ctx.anim(f, [
        { opacity: 0, transform: "none" },
        { opacity: 1, transform: `translate(${x * 0.3}px, ${y * 0.3}px)`, offset: 0.15 },
        { opacity: 0, transform: `translate(${x}px, ${y}px) rotate(${r}deg)` },
      ], { duration: 520, delay: at + 40 + i * 25, easing: ease.out });
    });
    sfx.rip(ctx.sound, at / 1000);
    sfx.pat(ctx.sound, rejoin / 1000 + 0.04);
    return end;
  },
};

const ring = {
  required: ["part", "pivot"],
  partKeys: ["part", "lag", "waves"],
  run(ctx, p) {
    const { part, pivot, style = "swing", amp = 14, cycles = 4, tone = "bell", pitch = 1046 } = p;
    const s = ctx.sound;
    pivotAt(ctx, part, pivot);
    let end;
    const strikes = [];

    if (style === "swing") {
      const half = 170, decay = 0.72, n = cycles * 2;
      const swing = (a, delay = 0, sign = 1) => {
        const f = [[0, "none"], [delay, "none", ease.out]];
        for (let i = 1; i <= n; i++) f.push([delay + i * half, `rotate(${sign * a * (i % 2 ? 1 : -1) * decay ** (i - 1)}deg)`, ease.inOut]);
        f.push([delay + (n + 1) * half, "none"]);
        return f;
      };
      end = timeline(ctx, part, swing(amp));
      if (p.lag) {
        pivotAt(ctx, p.lag.part, p.lag.pivot);
        end = Math.max(end, timeline(ctx, p.lag.part, swing(p.lag.amp ?? amp * 1.3, 60, -1)));
      }
      for (let i = 1; i <= n; i++) strikes.push([(i * half) / 1000 - 0.02, decay ** (i - 1)]);
    } else {
      // rattle: two short bursts, like an old desk phone
      const burst = 380, gap = 160;
      let seed = 7;
      const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      const f = [[0, "none"]];
      for (const b0 of [0, burst + gap]) {
        for (let i = 1; i <= 14; i++) f.push([b0 + (i * burst) / 15, `rotate(${amp * (i % 2 ? 1 : -1) * (0.6 + 0.4 * rnd())}deg)`]);
        f.push([b0 + burst, "none"]);
      }
      f.push([2 * burst + gap + 200, "none"]);
      end = timeline(ctx, part, f);
      strikes.push([0, 1], [(burst + gap) / 1000, 1]);
    }

    for (const [w, i] of list(p.waves).map((w, i) => [w, i])) {
      const dx = i % 2 ? 3 : -3;
      originAt(ctx, w, i % 2 ? "0% 50%" : "100% 50%");
      ctx.anim(w, [
        { opacity: 0, transform: "scale(.8)" },
        { opacity: 1, transform: `translateX(${dx * 0.4}px) scale(1)`, offset: 0.2 },
        { opacity: 0, transform: `translateX(${dx}px) scale(1.15)` },
      ], { duration: Math.min(end, 900), delay: 60, easing: ease.out });
    }

    for (const [t, g] of strikes) {
      if (tone === "none") continue; // a silent swing (paper hanger, sign)
      if (tone === "tick") {
        sfx.click(s, Math.max(0, t), 0.9 + g * 0.3, 0.5 * g);
        continue;
      }
      if (tone === "phone") {
        for (let k = 0; k < 12; k++) s.tone(t + k * 0.032, k % 2 ? 1400 : 1150, 0.04, { type: "triangle", gain: 0.09 });
      } else {
        sfx.chime(s, Math.max(0, t), pitch, g);
      }
    }
    return end;
  },
};

const spin = {
  required: ["part", "pivot"],
  partKeys: ["part"],
  run(ctx, p) {
    const { part, pivot, turns = 1, dir = 1, style = "spin", step = 30, steps = 3, duration = 900, sound = "whirr" } = p;
    const s = ctx.sound;
    pivotAt(ctx, part, pivot);
    if (style === "tick") {
      // Clock hand: jumps one step at a time with a tiny overshoot, then springs home.
      const gap = 260, back = spring({ stiffness: 170, damping: 14 });
      const f = [[0, "none"]];
      for (let i = 1; i <= steps; i++) {
        const t = i * gap;
        f.push([t - 200, `rotate(${dir * (i - 1) * step}deg)`, ease.out]);
        f.push([t - 120, `rotate(${dir * (i * step + 4)}deg)`, ease.out]);
        f.push([t, `rotate(${dir * i * step}deg)`]);
        s.noise((t - 200) / 1000, 0.015, { f: 3800, q: 6, gain: 0.35 });
      }
      const tHome = steps * gap + 150;
      f.push([tHome, `rotate(${dir * steps * step}deg)`, back.easing], [tHome + back.duration, "none"]);
      return timeline(ctx, part, f);
    }
    const settle = spring({ stiffness: 200, damping: 14 });
    const full = dir * 360 * turns;
    const end = timeline(ctx, part, [
      [0, "none", "cubic-bezier(.45,0,.2,1)"],
      [duration, `rotate(${full + dir * 10}deg)`, settle.easing],
      [duration + settle.duration, `rotate(${full}deg)`],
    ]);
    if (sound === "whoosh") {
      s.noise(0, duration / 1000 + 0.2, { f: 300, f2: 900, q: 0.9, gain: 0.14, attack: duration / 2500 });
    } else if (sound === "whirr") {
      let d = 0;
      for (let i = 0; i < 14 && d < duration / 1000; i++) {
        s.noise(d, 0.016, { f: 3600, q: 5, gain: 0.4 });
        d += 0.022 + i * i * 0.0011;
      }
    }
    return end;
  },
};

const pour = {
  required: ["part", "pivot"],
  partKeys: ["part", "stream", "fill"],
  run(ctx, p) {
    const { part, pivot, angle = -40, hold = 550 } = p;
    const back = spring({ stiffness: 220, damping: 15 });
    const tUp = 280, tHold = tUp + hold, end = tHold + back.duration;
    pivotAt(ctx, part, pivot);
    timeline(ctx, part, [[0, "none", ease.inOut], [tUp, `rotate(${angle}deg)`], [tHold, `rotate(${angle}deg)`, back.easing], [end, "none"]]);
    for (const st of list(p.stream)) {
      // The stream grows down from the spout, then breaks off and falls.
      originAt(ctx, st, "50% 0%");
      timeline(ctx, st, [
        [0, { opacity: 0, transform: "scaleY(0)" }],
        [tUp - 60, { opacity: 0, transform: "scaleY(0)" }, ease.out],
        [tUp + 120, { opacity: 1, transform: "scaleY(1)" }],
        [tHold - 40, { opacity: 1, transform: "scaleY(1)" }, ease.in],
        [tHold + 120, { opacity: 0, transform: "translateY(3px) scaleY(.4)" }],
        [end, { opacity: 0, transform: "scaleY(0)" }],
      ]);
    }
    for (const f of list(p.fill)) {
      originAt(ctx, f, "50% 100%");
      timeline(ctx, f, [[0, "scaleY(.3)"], [tUp + 100, "scaleY(.3)", ease.inOut], [tHold + 80, "scaleY(1)"], [end, "scaleY(1)"]]);
    }
    const s = ctx.sound;
    s.noise(tUp / 1000, hold / 1000, { filter: "lowpass", f: 900, gain: 0.12, attack: 0.1 });
    let seed = 3;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let t = tUp / 1000 + 0.05; t < tHold / 1000; t += 0.04 + rnd() * 0.05) {
      s.noise(t, 0.03, { f: 500 + rnd() * 700, q: 8, gain: 0.18 });
    }
    return end;
  },
};

const light = {
  required: [],
  partKeys: ["glow", "rays", "sequence", "press"],
  run(ctx, p) {
    const { flicker = false, blink = 0, hold = 700, tone = "ping" } = p;
    const s = ctx.sound;
    let t0 = 0;
    for (const sw of list(p.press)) {
      // A switch or button that turns the light on.
      timeline(ctx, sw, [[0, "none", ease.in], [70, "translateY(1.2px)", ease.out], [200, "none"]]);
      sfx.click(s, 0);
      t0 = 90;
    }
    // Light-on curve, shared by glow parts.
    const on = flicker
      ? [[t0, 0], [t0 + 40, 0.9], [t0 + 80, 0.1], [t0 + 140, 1], [t0 + 190, 0.3], [t0 + 260, 1]]
      : [[t0, 0], [t0 + 120, 1]];
    let tOn = on[on.length - 1][0];
    const blinks = [];
    for (let i = 0; i < blink; i++) {
      blinks.push([tOn + 80, 0], [tOn + 160, 1]);
      tOn += 160;
    }
    const tOff = tOn + hold;
    // Glow parts are usually hidden at rest (opacity="0"). One that is visible at rest
    // (steam that is always there) dips out, lights up, and ends visible again.
    const rest = (name) => { const el = ctx.part(name); const o = el?.getAttribute?.("opacity"); return el?.getAttribute ? (o == null ? 1 : +o) : 0; };
    for (const g of list(p.glow)) {
      const r = rest(g);
      timeline(ctx, g, [[0, { opacity: r }], ...on.map(([t, o]) => [t, { opacity: o }]), ...blinks.map(([t, o]) => [t, { opacity: o }]), [tOff, { opacity: 1 }, ease.inOut], [tOff + 350, { opacity: r }]]);
    }
    for (const r of list(p.rays)) {
      originAt(ctx, r, "50% 50%");
      // Clamped so a short hold cannot put the rays' keyframes out of order.
      const tFull = Math.min(tOn + 200, tOff);
      timeline(ctx, r, [
        [0, { opacity: 0, transform: "scale(.7)" }], [Math.max(0, tOn - 60), { opacity: 0, transform: "scale(.7)" }, ease.out],
        [tFull, { opacity: 1, transform: "scale(1)" }], [tOff, { opacity: 1, transform: "scale(1.04)" }, ease.in],
        rest(r) > 0 ? [tOff + 300, { opacity: rest(r), transform: "none" }] : [tOff + 300, { opacity: 0, transform: "scale(1.1)" }],
      ]);
    }
    let end = tOff + 350;
    const seq = list(p.sequence);
    const allOff = (seq.length - 1) * 380 + 380 + hold;
    seq.forEach((part, i) => {
      // Lit one after another (traffic light); the last one stays on longest.
      // With fill, each stays lit as the next comes on (battery charging).
      const a = i * 380, last = i === seq.length - 1;
      const off = last || p.fill ? allOff : a + 380;
      const r = rest(part);
      timeline(ctx, part, [[0, { opacity: r }], [a, { opacity: r }], [a + 60, { opacity: 1 }], [off, { opacity: 1 }], [off + 120, { opacity: r }]]);
      if (tone !== "none") s.tone(a / 1000, 880 + i * 220, 0.08, { gain: 0.12 });
      end = Math.max(end, off + 120);
    });
    if (tone === "ping") sfx.chime(s, t0 / 1000 + 0.04, 2093, 0.5);
    if (tone === "hum") s.tone(t0 / 1000, 120, hold / 1000 + 0.3, { gain: 0.06, attack: 0.05 });
    if (flicker) on.forEach(([t]) => s.noise(t / 1000, 0.012, { filter: "highpass", f: 3000, gain: 0.12 }));
    if (!list(p.press).length && tone !== "none" && tone !== "beep") sfx.click(s, 0, 1.1, 0.6);
    return end;
  },
};

const slide = {
  required: ["part", "by"],
  partKeys: ["part"],
  run(ctx, p) {
    const { part, by: [dx, dy], grow = 1, hold = 320, material = "drawer" } = p;
    const back = spring({ stiffness: 260, damping: 15 });
    const tOut = material === "switch" ? 90 : 300;
    const tBack = tOut + hold, end = tBack + back.duration;
    const pose = `translate(${dx}px, ${dy}px)${grow !== 1 ? ` scale(${grow})` : ""}`;
    if (grow !== 1) originAt(ctx, part, "50% 100%");
    timeline(ctx, part, [[0, "none", ease.out], [tOut, pose], [tBack, pose, back.easing], [end, "none"]]);
    const s = ctx.sound;
    if (material === "drawer") {
      s.noise(0, tOut / 1000, { filter: "lowpass", f: 500, f2: 900, gain: 0.12, attack: 0.05 });
      s.tone(tOut / 1000, 150, 0.08, { gain: 0.25 });
      s.noise(tBack / 1000, 0.2, { filter: "lowpass", f: 900, f2: 500, gain: 0.1, attack: 0.04 });
      sfx.thud(s, tBack / 1000 + 0.2, 0.5);
    } else if (material === "whoosh") {
      s.noise(0, tOut / 1000 + 0.05, { filter: "bandpass", f: 700, f2: 1800, q: 0.8, gain: 0.12, attack: 0.04 });
      s.noise(tBack / 1000, 0.25, { filter: "bandpass", f: 1500, f2: 600, q: 0.8, gain: 0.08, attack: 0.04 });
    } else if (material === "none") {
      // silent: the part moves without a sound of its own
    } else if (material === "zip") {
      for (let i = 0; i < 14; i++) s.noise((i / 14) * (tOut / 1000), 0.008, { filter: "highpass", f: 3000, gain: 0.25 });
      for (let i = 0; i < 14; i++) s.noise(tBack / 1000 + (i / 14) * 0.25, 0.008, { filter: "highpass", f: 3200, gain: 0.2 });
    } else {
      sfx.click(s, 0);
      sfx.click(s, tBack / 1000, 0.9);
    }
    return end;
  },
};

// pop: a part swells from its own centre and springs back, once per beat
// (hearts, badges, stickers, bubbles). `scale` is the peak size.
const pop = {
  required: ["part"],
  partKeys: ["part"],
  run(ctx, p) {
    const { part, scale = 1.25, tone = "pop" } = p;
    const beats = Math.max(1, Math.round(+p.beats || 1)), gap = Math.max(0, +p.gap || (p.gap === 0 ? 0 : 180));
    originAt(ctx, part, p.origin ?? "50% 50%");
    const up = 110, settle = spring({ stiffness: 420, damping: 13 });
    const frames = [[0, "none", ease.out]];
    let t = 0;
    for (let i = 0; i < beats; i++) {
      const start = i ? t + gap : 0;
      if (i) frames.push([start, "none", ease.out]);
      frames.push([start + up, `scale(${scale})`, settle.easing]);
      t = start + up + settle.duration;
      frames.push([t, "none"]);
    }
    const end = timeline(ctx, part, frames);
    const s = ctx.sound;
    for (let i = 0; i < beats; i++) {
      const at = (i * (up + settle.duration + gap)) / 1000;
      if (tone === "pop") s.tone(at, 520, 0.09, { to: 980, gain: 0.3 });
      else if (tone === "beat") sfx.thud(s, at, i ? 0.6 : 0.8);
    }
    return end;
  },
};

export const verbs = { open, press, tear, ring, spin, pour, light, slide, pop };

// Run every step; `delay` shifts a step's motion and sound together.
export function runMotion(ctx, motion) {
  let end = 0;
  for (const step of motion) {
    const d = step.delay ?? 0;
    const c = d ? delayed(ctx, d) : ctx;
    if (step.sfx && presets[step.sfx]) {
      // The object's own sound replaces the verb's default sound.
      const e = verbs[step.verb].run({ ...c, sound: silent }, step);
      presets[step.sfx](c.sound, (step.sfxAt ?? 0) / 1000, e / 1000); // sfxAt: land the sound on a moment in the motion
      end = Math.max(end, d + e);
    } else end = Math.max(end, d + verbs[step.verb].run(c, step));
  }
  return end;
}

function delayed(ctx, d) {
  const shift = new Set(["tone", "noise"]);
  return {
    part: ctx.part,
    anim: (n, k, o = {}) => ctx.anim(n, k, { ...o, delay: (o.delay ?? 0) + d, stepDelay: (o.stepDelay ?? 0) + d }),
    sound: new Proxy(ctx.sound, {
      get: (t, m) => (shift.has(m) ? (sec, ...rest) => t[m](sec + d / 1000, ...rest) : t[m]),
    }),
  };
}

// ---------- checker ----------

// Rules that catch "it moves but it does not make sense" mistakes:
//  - every data-part declares what it is attached to (or null)
//  - a part attached to X must sit inside X in the SVG, so it moves with X
//  - a part nested inside X must say so
//  - every part a verb names exists; pivots are inside the grid
export function checkIcon(icon, svg) {
  const errs = [];
  if (!icon.group) errs.push("missing group (the category the icon is listed under)");
  if (!icon.motion) return errs; // hero icon with its own play()
  const els = [...svg.querySelectorAll("[data-part]")];
  const parts = new Map();
  for (const el of els) {
    // ctx.part() finds the first match, so a second one would be checked but never moved.
    if (parts.has(el.dataset.part)) errs.push(`part "${el.dataset.part}" is used more than once`);
    else parts.set(el.dataset.part, el);
  }
  const point = (label, v) => {
    if (!Array.isArray(v) || v.length !== 2 || v.some((c) => typeof c !== "number" || !(c >= 0 && c <= 48)))
      errs.push(`${label} must be [x, y] inside the 48 grid, got ${JSON.stringify(v)}`);
  };
  const decl = icon.parts ?? {};
  if (!icon.parts) errs.push("missing parts map: every data-part must say what it is attached to");

  for (const name of parts.keys()) if (!(name in decl)) errs.push(`part "${name}" is not declared in parts`);
  for (const [name, attach] of Object.entries(decl)) {
    const el = parts.get(name);
    if (!el) {
      errs.push(`declared part "${name}" is not in the SVG`);
      continue;
    }
    if (attach) {
      const parent = parts.get(attach);
      if (!parent) errs.push(`"${name}" is attached to "${attach}", which does not exist`);
      else if (parent === el || !parent.contains(el)) errs.push(`"${name}" says it is attached to "${attach}" but is not inside it, so it will not move with it`);
    }
    const nest = el.parentElement?.closest("[data-part]");
    if (nest && decl[name] !== nest.dataset.part) errs.push(`"${name}" sits inside "${nest.dataset.part}" but declares attach: ${decl[name]}`);
  }

  for (const step of icon.motion) {
    const v = verbs[step.verb];
    if (!v) {
      errs.push(`unknown verb "${step.verb}"`);
      continue;
    }
    for (const r of v.required) if (step[r] == null) errs.push(`${step.verb}: missing "${r}"`);
    for (const k of v.partKeys) {
      for (const n of list(step[k])) {
        const name = typeof n === "object" ? n.part : n;
        if (!parts.has(name)) errs.push(`${step.verb}.${k}: part "${name}" not found`);
        // Decoration is hidden in line styles and at small sizes; the story must not vanish with it.
        else if (parts.get(name).closest(".dt")) errs.push(`${step.verb}.${k}: part "${name}" is marked dt (decoration), so it disappears in outline and at 24px`);
      }
    }
    for (const k of ["hinge", "pivot", "hingeA", "hingeB"]) if (step[k] != null) point(`${step.verb}.${k}`, step[k]);
    if (step.lag?.pivot != null) point(`${step.verb}.lag.pivot`, step.lag.pivot);
    if (step.delay != null && !(typeof step.delay === "number" && step.delay >= 0)) errs.push(`${step.verb}.delay must be a number >= 0`);
    if (step.by != null && !(Array.isArray(step.by) && step.by.length === 2 && step.by.every((c) => typeof c === "number"))) errs.push(`${step.verb}.by must be [dx, dy]`);
    if (step.flop != null && !(typeof step.flop === "number" && step.flop > 0 && step.flop <= 0.5)) errs.push(`${step.verb}.flop must be a number in (0, 0.5]`);
    if (step.sfxAt != null && !(typeof step.sfxAt === "number" && step.sfxAt >= 0)) errs.push(`${step.verb}.sfxAt must be a number >= 0 (ms into the step)`);
    if (step.sfx != null && !presets[step.sfx]) errs.push(`${step.verb}.sfx: unknown sound "${step.sfx}" (see sounds.js)`);
    if (step.verb === "light" && !list(step.glow).length && !list(step.sequence).length) errs.push("light: needs glow or sequence");
  }
  return errs;
}
