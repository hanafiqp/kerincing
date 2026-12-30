// Suitcase: both latches click open, the lid pops up (latches ride with
// it, keepers stay on the body), then slams shut and the latches snap closed.
import { spring, ease } from "../player.js";

const C = { base: "#FF8A3D", shade: "#D9631F", light: "#FFD6BA" };
const box = (origin) => `style="transform-box:fill-box;transform-origin:${origin}"`;

const BODY = "M6 22 H42 V35 A5 5 0 0 1 37 40 H11 A5 5 0 0 1 6 35 Z";
const LID = "M11 14 H37 A5 5 0 0 1 42 19 V22.5 H6 V19 A5 5 0 0 1 11 14 Z";
const latch = (x, part) => `<g data-part="${part}" ${box("50% 0%")}>
      <rect x="${x}" y="19.5" width="5.5" height="6" rx="1.6" fill="${C.light}"/>
      <rect class="dt" x="${x + 1.9}" y="22.4" width="1.7" height="1.7" rx=".6" fill="${C.shade}"/>
    </g>`;

export default {
  name: "suitcase", group: "Travel",
  label: "Suitcase",
  story: "Latches open, lid pops, slams shut",
  color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="case" ${box("50% 100%")}>
    <g data-part="body">
      <path class="sh" d="${BODY}" fill="${C.shade}" transform="translate(0 2)"/>
      <path d="${BODY}" fill="${C.base}"/>
      <rect class="dt" x="14" y="26.5" width="3.2" height="10" rx="1.6" fill="${C.light}" opacity=".85"/>
      <rect class="dt" x="30.8" y="26.5" width="3.2" height="10" rx="1.6" fill="${C.light}" opacity=".85"/>
      <rect class="dt" x="13.6" y="23" width="3.3" height="2.2" rx=".8" fill="${C.shade}"/>
      <rect class="dt" x="31.1" y="23" width="3.3" height="2.2" rx=".8" fill="${C.shade}"/>
    </g>
    <g data-part="lid" style="transform-box:view-box;transform-origin:6px 22.5px">
      <path d="M19 14 V10.8 A2.8 2.8 0 0 1 21.8 8 H26.2 A2.8 2.8 0 0 1 29 10.8 V14" fill="none" stroke="${C.shade}" stroke-width="3.4" stroke-linecap="round"/>
      <path class="sh" d="${LID}" fill="${C.shade}" transform="translate(0 1.6)"/>
      <path d="${LID}" fill="${C.base}"/>
      <rect class="hl" x="10" y="16" width="14" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
      ${latch(12.5, "latchL")}
      ${latch(30, "latchR")}
    </g>
  </g>
</svg>`,
  glyph: `
  <g data-part="case" ${box("50% 100%")}>
    <g data-part="body"><path d="${BODY}"/>
      <rect class="ko dt" x="14" y="27" width="3" height="9.5" rx="1.5"/><rect class="ko dt" x="31" y="27" width="3" height="9.5" rx="1.5"/></g>
    <g data-part="lid" style="transform-box:view-box;transform-origin:6px 22.5px">
      <path d="M17.5 15 V10.5 A4.5 4.5 0 0 1 22 6 H26 A4.5 4.5 0 0 1 30.5 10.5 V15 H27 V11 A1.5 1.5 0 0 0 25.5 9.5 H22.5 A1.5 1.5 0 0 0 21 11 V15 Z"/>
      <rect class="gap" x="6" y="22.5" width="36" height=".01"/><path d="${LID}"/>
      <g data-part="latchL" ${box("50% 0%")}><rect class="gap" x="12.5" y="19.5" width="5.5" height="6" rx="2.2"/><rect x="12.5" y="19.5" width="5.5" height="6" rx="2.2"/></g>
      <g data-part="latchR" ${box("50% 0%")}><rect class="gap" x="30" y="19.5" width="5.5" height="6" rx="2.2"/><rect x="30" y="19.5" width="5.5" height="6" rx="2.2"/></g></g></g>`,
  line: `
  <g data-part="case" ${box("50% 100%")}>
    <g data-part="body"><path class="s" d="${BODY}"/><path class="dt" d="M15.6 28 V35 M32.4 28 V35"/></g>
    <g data-part="lid" style="transform-box:view-box;transform-origin:6px 22.5px">
      <path class="s" d="M17.5 15 V10.5 A4.5 4.5 0 0 1 22 6 H26 A4.5 4.5 0 0 1 30.5 10.5 V15 H27 V11 A1.5 1.5 0 0 0 25.5 9.5 H22.5 A1.5 1.5 0 0 0 21 11 V15 Z"/><path class="s" d="${LID}"/>
      <g data-part="latchL" ${box("50% 0%")}><rect class="s lt" x="12.5" y="19.5" width="5.5" height="6" rx="2.2"/></g>
      <g data-part="latchR" ${box("50% 0%")}><rect class="s lt" x="30" y="19.5" width="5.5" height="6" rx="2.2"/></g></g></g>`,

  play({ anim, sound }) {
    const settle = spring({ stiffness: 300, damping: 13 });
    const slamAt = 680;
    const end = slamAt + settle.duration;
    const tl = (frames) => frames.map(([ms, transform, easing]) => ({ offset: ms / end, transform, ...(easing && { easing }) }));

    // Latches flip up (scaleY through 0 reads as a flip), then snap shut.
    for (const [p, start] of [["latchL", 0], ["latchR", 70]]) {
      anim(p, tl([
        [0, "none"],
        [start, "none", ease.out],
        [start + 110, "scaleY(-.45)"],
        [slamAt + 40 + start / 2, "scaleY(-.45)", ease.in],
        [slamAt + 120 + start / 2, "none"],
        [end, "none"],
      ]), { duration: end });
    }

    // Lid pops open around its left hinge, hangs, then slams.
    anim("lid", tl([
      [0, "none"],
      [170, "none", ease.out],
      [400, "translateY(-1.5px) rotate(-16deg)"],
      [560, "translateY(-1.5px) rotate(-15deg)", ease.in],
      [slamAt, "rotate(1.5deg)", settle.easing],
      [end, "none"],
    ]), { duration: end });

    // The whole case squashes on the slam.
    anim("case", tl([
      [0, "none"],
      [slamAt, "none", ease.out],
      [slamAt + 50, "scale(1.04, .94)", settle.easing],
      [end, "none"],
    ]), { duration: end });

    // Sound: two latch clicks, a soft lid swish, a thud, two snaps.
    const click = (t, pitch = 1) => {
      sound.noise(t, 0.012, { filter: "highpass", f: 3500, gain: 0.35 });
      sound.tone(t, 2300 * pitch, 0.025, { gain: 0.07 });
    };
    click(0);
    click(0.07, 0.92);
    sound.noise(0.17, 0.22, { f: 500, f2: 1300, q: 0.8, gain: 0.05, attack: 0.08 });
    const s = slamAt / 1000;
    sound.tone(s, 135, 0.24, { to: 55, gain: 0.7 });
    sound.noise(s, 0.07, { filter: "lowpass", f: 700, gain: 0.32 });
    click(s + 0.1, 1.05);
    click(s + 0.14, 0.97);
  },
  pen: { 0: [41.6, 7.2], 2: "M19.25 13.72 L19.27 11.28 Q19.28 10.56 19.49 9.87 Q19.71 9.18 20.23 8.68 L20.27 8.65 Q20.83 8.12 21.58 7.96 L21.7 7.93 Q22.57 7.75 23.46 7.76 L25.21 7.79 Q26.16 7.8 27.02 8.22 L27.1 8.26 Q27.87 8.63 28.27 9.39 Q28.66 10.15 28.69 11.01 L28.76 13.74", 3: [24.2, 6.2] },
};
