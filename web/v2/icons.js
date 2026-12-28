// v2 icons: hand-built solid icons on a 48 grid. Each icon has named
// parts and its own little story when clicked, not a generic wiggle.
//
// Look: one main color, a darker "shade" copy 2.5px below for depth,
// and a light color for highlights and details.

import { spring } from "./spring.js";
import { sfx } from "./audio.js";

const SHADOW = "translate(0 2.5)";

// Origin for a part, in the icon's own 48-unit space.
const o = (x, y) => `style="transform-origin:${x}px ${y}px"`;

// Playback speed for review: 1 = normal, 0.2 = slow motion.
export const playback = { speed: 1 };

const wait = (ms) => new Promise((r) => setTimeout(r, ms / playback.speed));

// Animate el and resolve when done. Keeps the end state (fill: forwards).
function go(el, frames, opts) {
  const a = el.animate(frames, { fill: "forwards", ...opts });
  a.playbackRate = playback.speed;
  return a.finished.catch(() => {});
}

// Spring an element from its current transform back to rest.
function settle(el, from, { stiffness = 220, damping = 14, delay = 0 } = {}) {
  const s = spring({ stiffness, damping });
  return go(el, [{ transform: from }, { transform: "none" }], { duration: s.duration, easing: s.easing, delay });
}

/* ------------------------------------------------------------------ */
/* Ticket: tears along the perforation, then mends.                    */
/* ------------------------------------------------------------------ */
const T = { main: "#F43F75", shade: "#C81E57", light: "#FFD1DF" };
// The two halves share one jagged edge along x=30, so they interlock at
// rest and show a real torn edge when they come apart.
const jag = [16, 17.3, 18.9, 20.2, 21.8, 23.1, 24.6, 26, 27.5, 28.9, 30.4, 32].map((y, i, a) =>
  [i === 0 || i === a.length - 1 ? 30 : i % 2 ? 30.8 : 29.3, y]);
const down = jag.slice(1).map(([x, y]) => `L${x} ${y}`).join(" ");
const up = jag.slice(0, -1).reverse().map(([x, y]) => `L${x} ${y}`).join(" ");
const ticketMain =
  `M10 13 H27 A3 3 0 0 0 30 16 ${down} A3 3 0 0 0 27 35 H10 A4 4 0 0 1 6 31 V17 A4 4 0 0 1 10 13 Z`;
const ticketStub =
  `M30 16 A3 3 0 0 0 33 13 H38 A4 4 0 0 1 42 17 V31 A4 4 0 0 1 38 35 H33 A3 3 0 0 0 30 32 ${up} Z`;
const sparkle = (cx, cy, r) =>
  `M${cx} ${cy - r} C${cx + r * 0.17} ${cy - r * 0.29} ${cx + r * 0.29} ${cy - r * 0.17} ${cx + r} ${cy} ` +
  `C${cx + r * 0.29} ${cy + r * 0.17} ${cx + r * 0.17} ${cy + r * 0.29} ${cx} ${cy + r} ` +
  `C${cx - r * 0.17} ${cy + r * 0.29} ${cx - r * 0.29} ${cy + r * 0.17} ${cx - r} ${cy} ` +
  `C${cx - r * 0.29} ${cy - r * 0.17} ${cx - r * 0.17} ${cy - r * 0.29} ${cx} ${cy - r} Z`;

const ticket = {
  name: "ticket",
  label: "Ticket — tears",
  color: T.main,
  svg: `
  <g class="p-all" ${o(24, 24)}>
    <g class="p-main" ${o(30, 35)}>
      <path d="${ticketMain}" fill="${T.shade}" transform="${SHADOW}"/>
      <path d="${ticketMain}" fill="${T.main}"/>
      <rect x="11" y="19.5" width="13" height="3.6" rx="1.8" fill="${T.light}"/>
      <rect x="11" y="25.5" width="8" height="3.6" rx="1.8" fill="${T.light}" opacity=".55"/>
    </g>
    <g class="p-stub" ${o(30, 35)}>
      <path d="${ticketStub}" fill="${T.shade}" transform="${SHADOW}"/>
      <path d="${ticketStub}" fill="${T.main}"/>
      <path d="${sparkle(36, 24, 3.6)}" fill="${T.light}"/>
    </g>
    <g class="p-perf" fill="${T.shade}">
      <circle cx="30" cy="19.5" r="1"/><circle cx="30" cy="23" r="1"/>
      <circle cx="30" cy="26.5" r="1"/><circle cx="30" cy="30" r="1"/>
    </g>
    <g fill="${T.light}">
      <rect class="p-bit" x="29.2" y="15.5" width="1.8" height="1.8" rx=".5" opacity="0" ${o(30, 16)}/>
      <rect class="p-bit" x="29.4" y="20" width="1.4" height="1.4" rx=".4" opacity="0" ${o(30, 21)}/>
      <rect class="p-bit" x="29.2" y="24.5" width="1.6" height="1.6" rx=".5" opacity="0" ${o(30, 25)}/>
    </g>
  </g>`,
  async play(svg, pan) {
    const q = (s) => svg.querySelector(s);
    const all = q(".p-all"), main = q(".p-main"), stub = q(".p-stub"), perf = q(".p-perf");
    const bits = [...svg.querySelectorAll(".p-bit")];

    // 1. Grip: a small pull, like fingers taking hold.
    await go(all, [{ transform: "none" }, { transform: "rotate(-2deg) scale(.97)" }], { duration: 140, easing: "cubic-bezier(.3,0,.3,1)" });

    // 2. Tear: the stub swings away from the top down, the main part leans back.
    sfx.tear(pan + 0.15);
    const ease = "cubic-bezier(.15,.85,.25,1)";
    go(all, [{ transform: "rotate(-2deg) scale(.97)" }, { transform: "none" }], { duration: 260, easing: ease });
    go(main, [{ transform: "none" }, { transform: "rotate(-6deg) translate(-1px,0)" }], { duration: 300, easing: ease });
    go(stub, [{ transform: "none" }, { transform: "translate(3px,3px) rotate(24deg)" }], { duration: 300, easing: ease });
    go(perf, [{ opacity: 1 }, { opacity: 0 }], { duration: 90 });
    bits.forEach((b, i) => {
      const dx = 4 + i * 2.5, dy = -6 + i * 3;
      go(b, [
        { opacity: 1, transform: "none" },
        { opacity: 1, transform: `translate(${dx * 0.6}px,${dy * 0.6}px) rotate(${90 + i * 40}deg)`, offset: 0.5 },
        { opacity: 0, transform: `translate(${dx}px,${dy + 6}px) rotate(${180 + i * 60}deg)` },
      ], { duration: 520 + i * 60, easing: "cubic-bezier(.2,.7,.4,1)", delay: 40 + i * 30 });
    });
    await wait(300);

    // 3. Hang there for a moment, swaying a little.
    await go(stub, [
      { transform: "translate(3px,3px) rotate(24deg)" },
      { transform: "translate(3px,3.5px) rotate(20deg)" },
      { transform: "translate(3px,3.2px) rotate(22deg)" },
    ], { duration: 420, easing: "ease-in-out" });

    // 4. Mend: both halves spring back together with a soft tap.
    sfx.tap(pan, 0.12);
    settle(main, "rotate(-6deg) translate(-1px,0)", { stiffness: 260, damping: 16 });
    await settle(stub, "translate(3px,3.2px) rotate(22deg)", { stiffness: 260, damping: 15 });
    go(perf, [{ opacity: 0 }, { opacity: 1 }], { duration: 200 });
  },
};

/* ------------------------------------------------------------------ */
/* Concierge bell: the button is pressed, the dome rings.             */
/* ------------------------------------------------------------------ */
const B = { main: "#F7B500", shade: "#C98600", light: "#FFF1B8", plate: "#7A4E1D", plateShade: "#583510" };
const dome = "M10 33 A14 14 0 0 1 38 33 Z";
const bell = {
  name: "concierge-bell",
  label: "Desk bell — rings",
  color: B.main,
  svg: `
  <g class="p-all">
    <g class="p-waves" fill="none" stroke="${B.main}" stroke-width="2.6" stroke-linecap="round">
      <path class="p-wave" d="M36 12.5 A10 10 0 0 1 38.5 20" opacity="0" ${o(24, 19)}/>
      <path class="p-wave" d="M40.5 9 A14 14 0 0 1 43.5 20" opacity="0" ${o(24, 19)}/>
      <path class="p-wave" d="M12 12.5 A10 10 0 0 0 9.5 20" opacity="0" ${o(24, 19)}/>
      <path class="p-wave" d="M7.5 9 A14 14 0 0 0 4.5 20" opacity="0" ${o(24, 19)}/>
    </g>
    <g class="p-dome" ${o(24, 34)}>
      <g class="p-btn">
        <rect x="22.3" y="13" width="3.4" height="8" rx="1" fill="${B.shade}"/>
        <rect x="18" y="11.5" width="12" height="4.2" rx="2.1" fill="${B.shade}" transform="translate(0 1.6)"/>
        <rect x="18" y="11.5" width="12" height="4.2" rx="2.1" fill="${B.main}"/>
      </g>
      <path d="${dome}" fill="${B.shade}" transform="${SHADOW}"/>
      <path d="${dome}" fill="${B.main}"/>
      <path d="M15.2 28.5 A9.5 9.5 0 0 1 19.5 22.4" fill="none" stroke="${B.light}" stroke-width="2.6" stroke-linecap="round"/>
    </g>
    <rect x="6" y="35.5" width="36" height="5.5" rx="2.75" fill="${B.plateShade}" transform="translate(0 2)"/>
    <rect x="6" y="34.5" width="36" height="5.5" rx="2.75" fill="${B.plate}"/>
    <rect x="9" y="35.6" width="14" height="1.6" rx=".8" fill="#fff" opacity=".18"/>
  </g>`,
  async play(svg, pan) {
    const q = (s) => svg.querySelector(s);
    const btn = q(".p-btn"), domeG = q(".p-dome");
    const waves = [...svg.querySelectorAll(".p-wave")];

    // 1. Finger presses the button; the dome dips a touch.
    go(domeG, [{ transform: "none" }, { transform: "scale(1.03,.95)" }], { duration: 70, easing: "cubic-bezier(.5,0,.8,.4)" });
    await go(btn, [{ transform: "none" }, { transform: "translateY(3.5px)" }], { duration: 70, easing: "cubic-bezier(.5,0,.8,.4)" });

    // 2. Ding: button springs up, dome shivers, sound waves leave.
    sfx.chime(pan);
    settle(btn, "translateY(3.5px)", { stiffness: 420, damping: 13 });
    go(domeG, [
      { transform: "scale(1.03,.95)" },
      { transform: "rotate(2.6deg)" }, { transform: "rotate(-2.2deg)" }, { transform: "rotate(1.7deg)" },
      { transform: "rotate(-1.2deg)" }, { transform: "rotate(.7deg)" }, { transform: "rotate(-.3deg)" },
      { transform: "none" },
    ], { duration: 720, easing: "ease-out" });
    waves.forEach((w, i) => {
      const near = i % 2 === 0;
      go(w, [
        { opacity: 0, transform: "scale(.8)" },
        { opacity: 1, transform: "scale(.95)", offset: 0.25 },
        { opacity: 0, transform: "scale(1.2)" },
      ], { duration: 640, easing: "cubic-bezier(.2,.7,.3,1)", delay: near ? 0 : 110 });
    });
    await wait(760);
  },
};

/* ------------------------------------------------------------------ */
/* Suitcase: latches flip open, the lid peeks up, then it shuts.       */
/* ------------------------------------------------------------------ */
const S = { main: "#FF7A1A", shade: "#D45A00", light: "#FFE2C6", strap: "#FFB57A", inside: "#7A2E00", wheel: "#4A3426" };
const lid = "M12 15 H36 A5 5 0 0 1 41 20 V23.2 H7 V20 A5 5 0 0 1 12 15 Z";
const body = "M7 22.5 H41 V35 A5 5 0 0 1 36 40 H12 A5 5 0 0 1 7 35 Z";
const suitcase = {
  name: "suitcase",
  label: "Suitcase — opens",
  color: S.main,
  svg: `
  <g class="p-all" ${o(24, 43)}>
    <circle cx="13" cy="41.6" r="2.3" fill="${S.wheel}"/>
    <circle cx="35" cy="41.6" r="2.3" fill="${S.wheel}"/>
    <rect x="9" y="19.5" width="30" height="5" rx="1" fill="${S.inside}"/>
    <g class="p-body">
      <path d="${body}" fill="${S.shade}" transform="${SHADOW}"/>
      <path d="${body}" fill="${S.main}"/>
      <rect x="7" y="22.5" width="34" height="1.8" fill="${S.shade}"/>
      <rect x="14" y="24.3" width="3.6" height="15.7" fill="${S.strap}" opacity=".7"/>
      <rect x="30.4" y="24.3" width="3.6" height="15.7" fill="${S.strap}" opacity=".7"/>
    </g>
    <g class="p-lid" ${o(7, 23)}>
      <path d="M18 15.5 V12.5 A2.5 2.5 0 0 1 20.5 10 H27.5 A2.5 2.5 0 0 1 30 12.5 V15.5" fill="none" stroke="${S.shade}" stroke-width="3.2" stroke-linecap="round"/>
      <path d="${lid}" fill="${S.main}"/>
      <rect x="14" y="15" width="3.6" height="7.5" fill="${S.strap}" opacity=".7"/>
      <rect x="30.4" y="15" width="3.6" height="7.5" fill="${S.strap}" opacity=".7"/>
      <path d="M12.5 17.6 H22" stroke="#fff" stroke-opacity=".35" stroke-width="1.6" stroke-linecap="round"/>
    </g>
    <rect class="p-latch" x="13.8" y="20.6" width="4" height="5" rx="1.2" fill="${S.light}" ${o(15.8, 20.6)}/>
    <rect class="p-latch" x="30.2" y="20.6" width="4" height="5" rx="1.2" fill="${S.light}" ${o(32.2, 20.6)}/>
  </g>`,
  async play(svg, pan) {
    const q = (s) => svg.querySelector(s);
    const all = q(".p-all"), lidG = q(".p-lid");
    const latches = [...svg.querySelectorAll(".p-latch")];

    // 1. Latches flip up, one after the other: click, click.
    for (const [i, l] of latches.entries()) {
      sfx.click(pan - 0.1 + i * 0.2);
      go(l, [{ transform: "none" }, { transform: "translateY(-1px) scaleY(.35)" }], { duration: 110, easing: "cubic-bezier(.3,1.4,.5,1)" });
      await wait(120);
    }

    // 2. Lid lifts and peeks, hinged on the left.
    sfx.swish(pan + 0.1);
    const open = "translate(0,-2px) rotate(-12deg)";
    const s = spring({ stiffness: 200, damping: 13 });
    await go(lidG, [{ transform: "none" }, { transform: open }], { duration: s.duration, easing: s.easing });

    // 3. Snaps shut; the whole case squashes on the landing.
    await go(lidG, [{ transform: open }, { transform: "none" }], { duration: 130, easing: "cubic-bezier(.6,0,.9,.5)" });
    sfx.thud(pan);
    settle(all, "scale(1.05,.92)", { stiffness: 340, damping: 12 });
    latches.forEach((l, i) => settle(l, "translateY(-1px) scaleY(.35)", { stiffness: 500, damping: 18, delay: 60 + i * 50 }));
    await wait(450);
  },
};

export const icons = [ticket, bell, suitcase];
