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
import { EXACT, LAYERED, presets } from "./sounds.js";
import { objectOf, objectSounds, placed, timeFor, isSign, wayOf, toward, SIDE } from "./bodies.js";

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

// The sounds of this step's object (bodies.js). runMotion sets them up; a verb run on its own gets a plain one.
const objSounds = (ctx) => (ctx.obj ??= objectSounds(ctx.sound, objectOf()));

// Which side the moving edge is on, for something that turns round a hinge.
const farSide = ([x]) => Math.max(-0.7, Math.min(0.7, (24 - x) / 18));

function rip(s, t) {
  s.noise(t, 0.3, { f: 1200, f2: 3200, q: 0.7, gain: 0.12, attack: 0.02, pan: -0.5, panTo: 0.5 });
  for (let i = 0; i < 18; i++) {
    const k = i / 18, d = t + k * 0.26 + Math.random() * 0.01;
    s.noise(d, 0.012 + Math.random() * 0.012, { f: 1800 + Math.random() * 2600, q: 1.5, gain: 0.12 + Math.random() * 0.28, pan: k - 0.5 });
  }
}

// What opening and closing sound like for each material. `hard` is the object's own body.
const materials = {
  hard: { open: (o, t, x) => o.rub(t, 0.24, { x0: x, x1: x * 0.4 }), close: (o, t, x) => o.hit(t, { x }) },
  soft: { open: (o, t, x) => o.rub(t, 0.24, { x0: x, x1: x * 0.4, gain: 0.8 }), close: (o, t, x) => o.hit(t, { x, gain: 0.55 }) },
  paper: { open: (o, t, x) => o.rustle(t, 0.24, { x0: x, x1: -x * 0.6 }), close: (o, t, x) => o.tap(t, { x, gain: 1.2, pitch: 0.6 }) },
  leather: { open: (o, t, x) => { o.tap(t, { x, pitch: 0.8 }); o.rub(t, 0.2, { x0: x, x1: x * 0.4 }); }, close: (o, t, x) => {
    o.hit(t, { x, gain: 0.5 });
    o.tap(t + 0.03, { x, pitch: 0.8 });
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
    const o = objSounds(ctx), side = farSide(hinge);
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
      o.tap(0.02, { pitch: 1.25, x: side });
      o.tap((tSlam + 30) / 1000, { pitch: 1.1, x: side });
    }

    latches.forEach((l, i) => {
      originAt(ctx, l, "50% 0%");
      timeline(ctx, l, [[0, "none"], [i * 70, "none", ease.out], [i * 70 + 110, "scaleY(-.45)"], [tSlam + 40 + i * 35, "scaleY(-.45)", ease.in], [tSlam + 120 + i * 35, "none"], [end, "none"]]);
      const x = latches.length > 1 ? (i / (latches.length - 1) - 0.5) * 1.1 : 0; // left latch left, right latch right
      o.tap((i * 70) / 1000, { pitch: 1 - i * 0.08, x });
      o.tap((tSlam + 110 + i * 35) / 1000, { pitch: 1.05 - i * 0.08, x });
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
    m.open(o, t0 / 1000, side);
    m.close(o, tSlam / 1000, side);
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

    const o = objSounds(ctx), t = tDown / 1000, x = hinge ? farSide(hinge) : 0;
    if (material === "stapler") {
      o.hit(t - 0.03, { x });
      o.tap(t, { x, pitch: 1.4 });
    } else {
      // Down on the bottom of the press, up again on the release.
      o.tap(t, { x });
      o.tap(hold ? tUp / 1000 + 0.02 : t + 0.11, { x, pitch: 1.18, gain: 0.45 });
    }
    if (ding) o.chime(t + 0.1, ding, { gain: 0.9 });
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
    const o = objSounds(ctx);
    o.cue({ t: at / 1000, dur: 0.3, x0: -0.5, x1: 0.5 });
    rip(ctx.sound, at / 1000);
    o.tap(rejoin / 1000 + 0.04, { x: 0.3, pitch: 0.6 });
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
      // Heard on the side it swings to, less far each time.
      const wide = Math.min(0.75, amp / 18);
      for (let i = 1; i <= n; i++) strikes.push([(i * half) / 1000 - 0.02, decay ** (i - 1), (i % 2 ? 1 : -1) * wide * decay ** ((i - 1) / 2) * (pivot[1] > 24 ? 1 : -1)]);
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
      strikes.push([0, 1, -0.25], [(burst + gap) / 1000, 1, 0.25]);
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

    const o = objSounds(ctx);
    for (const [t, g, x] of strikes) {
      const at = Math.max(0, t);
      if (tone === "none") {
        o.cue({ hit: true, t: at, x, gain: g }); // a silent swing (paper hanger, sign); a named sound can still follow it
      } else if (tone === "tick") {
        o.tap(at, { pitch: 0.9 + g * 0.3, gain: 0.8 * g, x });
      } else if (tone === "phone") {
        o.cue({ hit: true, t: at, x, gain: g });
        for (let k = 0; k < 12; k++) s.tone(t + k * 0.032, k % 2 ? 1400 : 1150, 0.04, { type: "triangle", gain: 0.09, pan: x });
      } else {
        o.chime(at, pitch, { gain: g, x });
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
    const s = ctx.sound, o = objSounds(ctx);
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
        o.tap((t - 200) / 1000, { pitch: i % 2 ? 1.5 : 1.25, gain: 0.8, x: 0.55 * Math.sin((dir * i * step * Math.PI) / 180) }); // tick, tock, round the dial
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
    // The sound goes round with the part: right, back, left, front.
    const secs = duration / 1000, circle = (d) => 0.65 * Math.sin(2 * Math.PI * turns * dir * Math.min(1, d / secs));
    const n = Math.max(4, Math.min(16, Math.round(turns * 4)));
    for (let i = 0; i < n; i++) o.cue({ t: (i / n) * secs, dur: secs / n, x0: circle((i / n) * secs), x1: circle(((i + 1) / n) * secs) });
    if (sound === "whoosh") {
      for (let i = 0; i < n; i++) o.rub((i / n) * secs, (secs / n) * 1.5, { gain: 1.1 * Math.sin((Math.PI * (i + 0.7)) / (n + 0.4)), x0: circle((i / n) * secs), x1: circle(((i + 1) / n) * secs), rise: 1.2 });
    } else if (sound === "whirr") {
      let d = 0;
      for (let i = 0; i < 14 && d < secs; i++) {
        o.tap(d, { pitch: 1.3, gain: 0.75 - i * 0.025, x: circle(d) });
        d += 0.022 + i * i * 0.0011;
      }
    }
    return end;
  },
};

// Pitch shift for liquids: a small vessel sounds higher.
const objectPitch = (ctx) => Math.max(0.7, Math.min(1.5, ctx.object?.pitch ?? 1));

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
    // At the spout, on the side it tips to. The glugs climb: a filling cup rings higher and higher.
    const o = objSounds(ctx), x = angle < 0 ? -0.45 : 0.45, small = objectPitch(ctx);
    o.rub(0, tUp / 1000, { x0: 0, x1: x, gain: 0.5 });
    o.cue({ t: tUp / 1000, dur: hold / 1000, x0: x, x1: x });
    s.noise(tUp / 1000, hold / 1000, { filter: "lowpass", f: 700 * small, f2: 1300 * small, gain: 0.12, attack: 0.1, pan: x });
    let seed = 3;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let t = tUp / 1000 + 0.05; t < tHold / 1000; t += 0.04 + rnd() * 0.05) {
      const k = (t - tUp / 1000) / (hold / 1000);
      s.noise(t, 0.03, { f: (420 + k * 700 + rnd() * 500) * small, q: 8, gain: 0.18, pan: x + (rnd() - 0.5) * 0.3 });
      if (rnd() > 0.55) s.tone(t, (330 + k * 420 + rnd() * 90) * small, 0.05, { to: (520 + k * 620) * small, gain: 0.07, pan: x });
    }
    o.tap(tHold / 1000 + 0.16, { gain: 0.7 }); // set down again
    return end;
  },
};

const light = {
  required: [],
  partKeys: ["glow", "rays", "sequence", "press"],
  run(ctx, p) {
    const { flicker = false, blink = 0, hold = 700, tone = "ping" } = p;
    const s = ctx.sound, o = objSounds(ctx);
    let t0 = 0;
    for (const sw of list(p.press)) {
      // A switch or button that turns the light on.
      timeline(ctx, sw, [[0, "none", ease.in], [70, "translateY(1.2px)", ease.out], [200, "none"]]);
      o.tap(0.03);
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
      const x = seq.length > 1 ? (i / (seq.length - 1) - 0.5) * 0.9 : 0; // the beeps walk from left to right
      if (tone !== "none") s.tone(a / 1000, (880 + i * 220) * (ctx.object?.tune ?? 1), 0.08, { gain: 0.12, pan: x });
      end = Math.max(end, off + 120);
    });
    if (tone === "ping") o.chime(t0 / 1000 + 0.04, 2093 * (ctx.object?.tune ?? 1), { gain: 0.5 });
    if (tone === "hum") s.tone(t0 / 1000, 120 * (ctx.object?.tune ?? 1), hold / 1000 + 0.3, { gain: 0.06, attack: 0.05 });
    if (flicker) on.forEach(([t]) => s.noise(t / 1000, 0.012, { filter: "highpass", f: 3000, gain: 0.12 }));
    if (!list(p.press).length && tone !== "none" && tone !== "beep") o.tap(0, { pitch: 1.1, gain: 0.6 });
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
    // Heard along the way: out to where the part goes, and back.
    const s = ctx.sound, o = objSounds(ctx), out = tOut / 1000, home = tBack / 1000;
    const far = ((SIDE * dx) / (Math.hypot(dx, dy) || 1)) * (ctx.apart ?? 1), up = dy < 0 ? 1.7 : 1 / 1.3; // up sounds like rising
    const travel = (gain, d = out) => { o.rub(0, d, { x1: far, x0: -far * 0.25, rise: up, gain }); o.rub(home, 0.22, { x0: far, x1: 0, rise: 1 / up, gain: gain * 0.8 }); };
    o.cue({ t: 0, dur: out, x0: -far * 0.25, x1: far, out: true }); // first, so a named sound follows this one
    o.cue({ t: home, dur: 0.22, x0: far, x1: 0 });
    if (material === "drawer") {
      travel(1.3);
      o.tap(out, { x: far, pitch: 0.7 });
      o.hit(home + 0.2, { gain: 0.6, x: far * 0.5 });
    } else if (material === "whoosh") {
      travel(1.7, out + 0.05);
    } else if (material === "none") {
      // Silent of its own, but a named sound can still follow the part.
    } else if (material === "zip") {
      for (let i = 0; i < 14; i++) s.noise((i / 14) * out, 0.008, { filter: "highpass", f: 2700 + i * 70, gain: 0.25, pan: far * (i / 10 - 0.3) });
      for (let i = 0; i < 14; i++) s.noise(home + (i / 14) * 0.25, 0.008, { filter: "highpass", f: 3600 - i * 60, gain: 0.2, pan: far * (1 - i / 7) });
    } else {
      o.tap(out * 0.8, { x: far });
      o.tap(home + 0.06, { x: far * 0.5, pitch: 0.88 });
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
    const frames = [[0, "none", ease.out]], starts = [];
    let t = 0;
    for (let i = 0; i < beats; i++) {
      // Only the last beat rings out; the others are down again in time for the next one.
      const start = i ? t + gap * 0.4 : 0, last = i === beats - 1;
      starts.push(start);
      if (i && gap) frames.push([start, "none", ease.out]);
      frames.push([start + up, `scale(${scale})`, last ? settle.easing : ease.out]);
      t = start + up + (last ? settle.duration : 140);
      frames.push([t, "none", ...(last ? [] : [ease.out])]);
    }
    const end = timeline(ctx, part, frames);
    const s = ctx.sound, o = objSounds(ctx);
    for (let i = 0; i < beats; i++) {
      const at = starts[i] / 1000;
      const tune = ctx.object?.tune ?? 1;
      if (tone === "pop") { s.tone(at, 520 * tune, 0.09, { to: 980 * tune, gain: 0.26 }); o.tap(at, { gain: 0.5 }); }
      else if (tone === "beat") { o.cue({ hit: true, t: at, x: 0, gain: 1 }); s.tone(at, 125, 0.2, { to: 78, gain: i % 2 ? 0.42 : 0.56, attack: 0.006 }); s.noise(at, 0.06, { filter: "lowpass", f: 420, gain: 0.22 }); }
      else o.cue({ hit: true, t: at, x: 0, gain: 1 });
    }
    return end;
  },
};

export const verbs = { open, press, tear, ring, spin, pour, light, slide, pop };

// Run every step; `delay` shifts a step's motion and sound together. Returns when the last one ends (ms).
// `icon` tells what the object is made of (body, size, group, name) and how long it should take; see bodies.js.
export function runMotion(ctx, motion, icon) {
  const object = objectOf(icon), most = timeFor(icon), way = wayOf(motion);
  const still = { part: () => null, anim() {}, sound: silent, object, obj: objectSounds(silent, object) };
  const length = (steps) => Math.max(0, ...steps.map((step) => (step.delay ?? 0) + verbs[step.verb].run({ ...still }, step)));
  // Too long? First the waiting gets shorter (hold, gap, delay). Only then, and only a little, does it
  // move faster: a smooth turn at double speed is no longer smooth. Sounds are never played faster.
  let steps = motion, whole = length(steps);
  for (const k of [0.75, 0.5, 0.3]) if (whole > most) { steps = motion.map((step) => less(step, k)); whole = length(steps); }
  const pace = Math.min(1, Math.max(SLOWEST, most / whole)), end = whole * pace;
  // Parts that move apart with one sound for all of them: it belongs to no side.
  const slides = motion.filter((m) => m.verb === "slide" && m.by?.[0]);
  const apart = slides.length > 1 && slides.filter((m) => (m.sfx ?? m.material) !== "none").length === 1 ? Math.abs(slides.reduce((a, m) => a + m.by[0], 0)) / slides.reduce((a, m) => a + Math.abs(m.by[0]), 0) : 1;
  const heard = listen(ctx.sound);
  for (const step of steps) {
    const d = (step.delay ?? 0) * pace, c = { part: ctx.part, object, apart, ...paced(ctx.anim, heard, d, pace) };
    if (step.sfx && presets[step.sfx]) {
      // The object's own sound replaces the verb's default sound, but follows its motion:
      // the verb runs silently and leaves cues (what lands when, what moves where).
      const cues = [], run = verbs[step.verb].run({ ...c, sound: silent, obj: objectSounds(silent, object, cues) }, step);
      const e = (run * pace) / 1000, t = ((step.sfxAt ?? 0) * pace) / 1000; // sfxAt: land the sound on a moment in the motion
      for (const q of cues) { q.t *= pace; if (q.dur) q.dur *= pace; }
      cues.sort((a, b) => a.t - b.t);
      const out = later(heard, d / 1000);
      const s = placed(out, step.sfx, object, cues, t, lengthOf(step.sfx, e), EXACT.has(step.sfx), way);
      // hits: where to land, unless the icon has set the moment itself.
      presets[step.sfx](s, t, e, { object, sample: icon?.sample, hits: step.sfxAt == null ? s.hits : [], obj: objectSounds(s, object) });
      if (LAYERED.has(step.sfx)) landing(objectSounds(out, object), cues, e);
    } else {
      const sound = way ? leaning(c.sound, way) : c.sound;
      verbs[step.verb].run({ ...c, sound, obj: objectSounds(sound, object) }, step);
    }
  }
  // A press is answered at once: when the story is only heard later (a coin on its way down), the thing is touched first.
  if (heard.first > 0.2 && heard.first < Infinity) objectSounds(heard, object).tap(0, { gain: 0.8, pitch: 0.7 });
  quiet(ctx.sound, heard, Math.max(most, end), icon);
  return end;
}
// A verb's own sounds, heard toward the side the whole icon goes to.
const leaning = (s, way) => {
  const side = (p = {}) => ({ ...p, pan: toward(p.pan ?? 0, way), panTo: toward(p.panTo ?? p.pan ?? 0, way) });
  return { tone: (sec, f, dur, p) => s.tone(sec, f, dur, side(p)), noise: (sec, dur, p) => s.noise(sec, dur, side(p)), voiced: (sec, dur, p) => s.voiced(sec, dur, side(p)) };
};
const SLOWEST = 0.8;
// The same step with less waiting in it.
const less = (step, k) => ({ ...step, ...Object.fromEntries(["hold", "gap", "delay"].filter((w) => step[w]).map((w) => [w, step[w] * k])) });
// A sound that goes on after the motion is not cut or squeezed: it fades out, like a hand turning it down.
const quiet = (sound, heard, end, icon) => { if (!icon?.sample && heard.last > end / 1000 + 0.1) sound.fade?.(end / 1000 - 0.15, end / 1000 + 0.35); };
// Passes sounds on, and remembers when the first one starts and the last one ends.
function listen(s) {
  const out = { first: Infinity, last: 0 }, note = (sec, dur) => { out.first = Math.min(out.first, sec); out.last = Math.max(out.last, sec + dur); };
  out.tone = (sec, f, dur, p) => { note(sec, dur); s.tone(sec, f, dur, p); };
  for (const kind of ["noise", "voiced"]) out[kind] = (sec, dur, p) => { note(sec, dur); s[kind](sec, dur, p); };
  return out;
}

// Plays any icon within its time: one that describes its motion, or one of the few with a play() of its own.
// A sign gets a low thump under its first note; a thing already has a body of its own.
export function runIcon(ctx, icon) {
  const end = icon.motion ? runMotion(ctx, icon.motion, icon) : runPlay(ctx, icon);
  if (isSign(icon.group)) ctx.sound.thump?.();
  return end;
}
function runPlay(ctx, icon) {
  let whole = 1;
  icon.play({ part: () => null, sound: silent, anim: (_, __, o = {}) => { whole = Math.max(whole, (o.delay ?? 0) + (o.duration ?? 0)); } });
  const most = timeFor(icon), pace = Math.min(1, Math.max(SLOWEST, most / whole)), heard = listen(ctx.sound);
  icon.play({ part: ctx.part, ...paced(ctx.anim, heard, 0, pace) });
  quiet(ctx.sound, heard, Math.max(most, whole * pace), icon);
  return whole * pace;
}

// How long a preset sounds: run it once without sound.
function lengthOf(name, dur) {
  let end = 0;
  const note = (d) => { end = Math.max(end, d); };
  presets[name]({ tone: (t, _, d) => note(t + d), noise: (t, d) => note(t + d), voiced: (t, d) => note(t + d) }, 0, dur);
  return end;
}

// The thing's own material under a named sound: a soft touch where it lands.
function landing(o, cues, len) {
  const hits = cues.filter((c) => c.hit).sort((a, b) => b.gain - a.gain).slice(0, 2);
  const last = cues.filter((c) => c.dur).pop();
  if (hits.length) for (const h of hits) o.tap(h.t, { x: h.x, pitch: 0.7, gain: 0.7 * h.gain });
  else if (last) o.tap(Math.min(len, last.t + last.dur), { x: last.x1, pitch: 0.7, gain: 0.6 });
}

// A step that starts d ms later and runs `pace` times as long: its motion, and the sounds the verb makes itself.
function paced(anim, sound, d, pace) {
  return {
    anim: (n, k, o = {}) => anim(n, k, { ...o, ...(o.duration != null && { duration: o.duration * pace }), delay: (o.delay ?? 0) * pace + d, stepDelay: d }),
    sound: later(sound, d / 1000, pace),
  };
}
// Sounds start where the quicker motion is, but keep their own length: squeezed, a soft swoosh becomes a scratch.
const later = (s, d, pace = 1) => ({
  tone: (sec, f, dur, p) => s.tone(sec * pace + d, f, dur, p),
  noise: (sec, dur, p) => s.noise(sec * pace + d, dur, p),
  voiced: (sec, dur, p) => s.voiced(sec * pace + d, dur, p),
});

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
