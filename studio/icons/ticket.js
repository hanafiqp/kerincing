// Ticket: tears along the perforation, the stub flutters off, flecks fly,
// then both halves snap back together.
import { spring, ease } from "../player.js";

const C = { base: "#FF5C93", shade: "#D63A72", light: "#FFD3E2" };

// The two halves share a zigzag edge, so at rest they fit with no seam;
// the zigzag only shows once they pull apart.
const MAIN =
  "M9 12 H29 A3 3 0 0 0 32 15 L33 17 L31 19 L33 21 L31 23 L33 25 L31 27 L33 29 L31 31 L32 33 A3 3 0 0 0 29 36 H9 A5 5 0 0 1 4 31 V17 A5 5 0 0 1 9 12 Z";
const STUB =
  "M32 15 A3 3 0 0 0 35 12 H39 A5 5 0 0 1 44 17 V31 A5 5 0 0 1 39 36 H35 A3 3 0 0 0 32 33 L31 31 L33 29 L31 27 L33 25 L31 23 L33 21 L31 19 L33 17 Z";

const box = (origin) => `style="transform-box:fill-box;transform-origin:${origin}"`;

export default {
  name: "ticket", group: "Travel",
  label: "Ticket",
  story: "Tears along the perforation",
  color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g transform="rotate(-8 24 24)">
    <g data-part="ticket" ${box("50% 50%")}>
      <g data-part="main" ${box("100% 100%")}>
        <path class="sh" d="${MAIN}" fill="${C.shade}" transform="translate(0 2.2)"/>
        <path d="${MAIN}" fill="${C.base}"/>
        <rect class="hl" x="9" y="14.2" width="17" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
        <rect class="dt" x="9" y="19.5" width="14" height="3.2" rx="1.6" fill="${C.light}"/>
        <rect class="dt" x="9" y="25.5" width="9" height="3.2" rx="1.6" fill="${C.light}" opacity=".7"/>
      </g>
      <g data-part="stub" ${box("0% 100%")}>
        <path class="sh" d="${STUB}" fill="${C.shade}" transform="translate(0 2.2)"/>
        <path d="${STUB}" fill="${C.base}"/>
        <circle cx="38.2" cy="24" r="2.7" fill="${C.light}"/>
      </g>
      <rect data-part="fleck1" x="31.2" y="19" width="1.8" height="1.8" rx=".4" fill="${C.light}" opacity="0"/>
      <rect data-part="fleck2" x="31.6" y="25" width="1.5" height="1.5" rx=".4" fill="${C.base}" opacity="0"/>
      <rect data-part="fleck3" x="31" y="29.5" width="1.6" height="1.6" rx=".4" fill="${C.light}" opacity="0"/>
    </g>
  </g>
</svg>`,
  glyph: `
  <g transform="rotate(-8 24 24)">
    <g data-part="ticket" ${box("50% 50%")}>
      <g data-part="main" ${box("100% 100%")}><path d="${MAIN}"/>
        <rect class="ko" x="9" y="19" width="14" height="3.4" rx="1.7"/><rect class="ko dt" x="9" y="26" width="9" height="3" rx="1.5"/></g>
      <g data-part="stub" ${box("0% 100%")}><path class="gap" d="M32.5 16 L33 17 L31 19 L33 21 L31 23 L33 25 L31 27 L33 29 L31 31 L31.5 32"/><path d="${STUB}"/><circle class="ko" cx="38.6" cy="24" r="2.6"/></g>
      <rect data-part="fleck1" x="31.2" y="19" width="1.8" height="1.8" rx=".4" opacity="0"/>
      <rect data-part="fleck2" x="31.6" y="25" width="1.5" height="1.5" rx=".4" opacity="0"/>
      <rect data-part="fleck3" x="31" y="29.5" width="1.6" height="1.6" rx=".4" opacity="0"/>
    </g>
  </g>`,
  line: `
  <g transform="rotate(-8 24 24)">
    <g data-part="ticket" ${box("50% 50%")}>
      <g data-part="main" ${box("100% 100%")}><path class="s" d="${MAIN}"/><path d="M10 20.5 H21"/><path class="dt" d="M10 27 H16"/></g>
      <g data-part="stub" ${box("0% 100%")}><path class="s" d="${STUB}"/><circle class="s lt" cx="38.6" cy="24" r="2.4"/></g>
      <rect data-part="fleck1" class="dot" x="31.2" y="19" width="1.8" height="1.8" rx=".4" opacity="0"/>
      <rect data-part="fleck2" class="dot" x="31.6" y="25" width="1.5" height="1.5" rx=".4" opacity="0"/>
      <rect data-part="fleck3" class="dot" x="31" y="29.5" width="1.6" height="1.6" rx=".4" opacity="0"/>
    </g>
  </g>`,

  play({ anim, sound }) {
    const back = spring({ stiffness: 260, damping: 16 });
    const tearAt = 150; // ms
    const rejoinAt = 720;
    const end = rejoinAt + back.duration;
    const tl = (frames) => frames.map(([ms, transform, easing]) => ({ offset: ms / end, transform, ...(easing && { easing }) }));

    // Tension: the whole ticket pinches before it gives.
    anim("ticket", tl([
      [0, "none", ease.out],
      [tearAt, "scale(.96) rotate(-1.5deg)", ease.out],
      [tearAt + 220, "none"],
      [end, "none"],
    ]), { duration: end });

    // The halves pull apart from the top, hinging at the bottom.
    anim("main", tl([
      [0, "none"],
      [tearAt, "none", ease.out],
      [tearAt + 260, "translate(-1.5px, .5px) rotate(-7deg)"],
      [rejoinAt, "translate(-1.5px, .5px) rotate(-7deg)", back.easing],
      [end, "none"],
    ]), { duration: end });

    anim("stub", tl([
      [0, "none"],
      [tearAt, "none", ease.out],
      [tearAt + 220, "translate(2.5px, 1px) rotate(16deg)", ease.inOut],
      [tearAt + 420, "translate(3px, 3px) rotate(22deg)", ease.inOut],
      [rejoinAt, "translate(3px, 2.4px) rotate(19deg)", back.easing],
      [end, "none"],
    ]), { duration: end });

    // Little paper flecks fly out of the tear.
    [["fleck1", -5, -6, -40], ["fleck2", 6, -3, 60], ["fleck3", 3, 6, 120]].forEach(([p, x, y, r], i) =>
      anim(p, [
        { opacity: 0, transform: "none" },
        { opacity: 1, transform: `translate(${x * 0.3}px, ${y * 0.3}px)`, offset: 0.15 },
        { opacity: 0, transform: `translate(${x}px, ${y}px) rotate(${r}deg)` },
      ], { duration: 520, delay: tearAt + 40 + i * 25, easing: ease.out }),
    );

    // Sound: a crackly paper rip, then a soft tuck when the halves meet.
    const t = tearAt / 1000;
    sound.noise(t, 0.3, { f: 1200, f2: 3200, q: 0.7, gain: 0.12, attack: 0.02 });
    for (let i = 0; i < 18; i++) {
      const d = t + (i / 18) * 0.26 + Math.random() * 0.01;
      sound.noise(d, 0.012 + Math.random() * 0.012, { f: 1800 + Math.random() * 2600, q: 1.5, gain: 0.12 + Math.random() * 0.28 });
    }
    sound.noise(rejoinAt / 1000 + 0.04, 0.06, { filter: "lowpass", f: 1400, gain: 0.22 });
  },
  pen: { 0: [9.2, 7.2], 3: [14.6, 5.6] },
};
