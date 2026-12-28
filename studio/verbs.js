// Motion verbs: reusable stories. An icon names its parts in the SVG and
// lists verbs with parameters; the verb does the timing, easing and sound.
//
//   open   a part opens around a hinge and closes again (lids, flaps, screens)
//   press  a part is pushed down or in and springs back (buttons, staplers)
//   tear   two parts pull apart along a seam and rejoin (tickets, receipts)
//   ring   a part swings or rattles while it sounds (bells, phones)
//
// Every verb returns its end time in ms. All points are in the 48x48 grid.

import { spring, ease } from "./easing.js";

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
  click(s, t, pitch = 1, gain = 1) {
    s.noise(t, 0.012, { filter: "highpass", f: 3500, gain: 0.33 * gain });
    s.tone(t, 2300 * pitch, 0.025, { gain: 0.07 * gain });
  },
  thud(s, t, gain = 1) {
    s.tone(t, 135, 0.24, { to: 55, gain: 0.7 * gain });
    s.noise(t, 0.07, { filter: "lowpass", f: 700, gain: 0.32 * gain });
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
    [[1, 0.28, 1.5, 0], [1, 0.1, 1.2, 7], [2.76, 0.1, 0.9, 0], [5.4, 0.04, 0.4, 0]].forEach(([r, g, d, detune]) =>
      s.tone(t, f * r, d, { gain: g * gain, attack: 0.002, detune }),
    );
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
  partKeys: ["part", "back", "latches", "reveal", "squash", "flash"],
  run(ctx, p) {
    const { part, hinge, mode = "rotate", angle = -16, fold = 0.2, axis = "y", lift = [0, 0], material = "hard" } = p;
    const hold = Math.max(0, p.hold ?? 180);
    const latches = list(p.latches);
    const settle = spring({ stiffness: 300, damping: 13 });
    const t0 = latches.length ? (latches.length - 1) * 70 + 170 : 0; // every latch is open first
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
    } else {
      timeline(ctx, part, [[0, "none"], [t0, "none", ease.out], [tOpen, pose], [tClose, pose, ease.in], [tSlam, over, settle.easing], [end, "none"]]);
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
    const end = tDown + up.duration;
    let pose = `translateY(${depth}px)`;
    if (hinge) {
      pivotAt(ctx, part, hinge);
      pose = `rotate(${angle}deg)`;
    }
    timeline(ctx, part, [[0, "none", ease.in], [tDown, pose, up.easing], [end, "none"]]);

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
      if (tone === "phone") {
        for (let k = 0; k < 12; k++) s.tone(t + k * 0.032, k % 2 ? 1400 : 1150, 0.04, { type: "triangle", gain: 0.09 });
      } else {
        sfx.chime(s, Math.max(0, t), pitch, g);
      }
    }
    return end;
  },
};

export const verbs = { open, press, tear, ring };

export function runMotion(ctx, motion) {
  let end = 0;
  for (const step of motion) end = Math.max(end, verbs[step.verb].run(ctx, step));
  return end;
}

// ---------- checker ----------

// Rules that catch "it moves but it does not make sense" mistakes:
//  - every data-part declares what it is attached to (or null)
//  - a part attached to X must sit inside X in the SVG, so it moves with X
//  - a part nested inside X must say so
//  - every part a verb names exists; pivots are inside the grid
export function checkIcon(icon, svg) {
  const errs = [];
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
      }
    }
    for (const k of ["hinge", "pivot", "hingeA", "hingeB"]) if (step[k] != null) point(`${step.verb}.${k}`, step[k]);
    if (step.lag?.pivot != null) point(`${step.verb}.lag.pivot`, step.lag.pivot);
  }
  return errs;
}
