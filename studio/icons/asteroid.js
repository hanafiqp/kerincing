// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "asteroid", label: "Asteroid", group: "Space", story: "Tumbles past", color: "#9A7B6A",
  body: "stone", size: 2.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="rock">
    <path class="sh" d="M12.99 9.46 Q17 5 22.98 4.57 L25.02 4.43 Q31 4 35.54 7.92 L38.06 10.08 Q42.6 14 43.2 19.97 L43.4 22.03 Q44 28 40.58 32.93 L38.42 36.07 Q35 41 29.12 42.18 L25.88 42.82 Q20 44 15.02 40.65 L11.58 38.35 Q6.6 35 5.78 29.06 L5.22 24.94 Q4.4 19 8.41 14.54 Z" fill="#76605b" transform="translate(0 1.6)"/>
    <path d="M12.99 9.46 Q17 5 22.98 4.57 L25.02 4.43 Q31 4 35.54 7.92 L38.06 10.08 Q42.6 14 43.2 19.97 L43.4 22.03 Q44 28 40.58 32.93 L38.42 36.07 Q35 41 29.12 42.18 L25.88 42.82 Q20 44 15.02 40.65 L11.58 38.35 Q6.6 35 5.78 29.06 L5.22 24.94 Q4.4 19 8.41 14.54 Z" fill="#9A7B6A"/>
    <circle cx="17" cy="17" r="4.2" fill="#76605b"/>
    <circle cx="31.6" cy="24" r="3.2" fill="#76605b"/>
    <circle cx="19" cy="33" r="2.8" fill="#76605b"/>
    <circle cx="30" cy="12.6" r="1.8" fill="#76605b"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="rock">
    <path class="gap" d="M12.99 9.46 Q17 5 22.98 4.57 L25.02 4.43 Q31 4 35.54 7.92 L38.06 10.08 Q42.6 14 43.2 19.97 L43.4 22.03 Q44 28 40.58 32.93 L38.42 36.07 Q35 41 29.12 42.18 L25.88 42.82 Q20 44 15.02 40.65 L11.58 38.35 Q6.6 35 5.78 29.06 L5.22 24.94 Q4.4 19 8.41 14.54 Z"/>
    <path d="M12.99 9.46 Q17 5 22.98 4.57 L25.02 4.43 Q31 4 35.54 7.92 L38.06 10.08 Q42.6 14 43.2 19.97 L43.4 22.03 Q44 28 40.58 32.93 L38.42 36.07 Q35 41 29.12 42.18 L25.88 42.82 Q20 44 15.02 40.65 L11.58 38.35 Q6.6 35 5.78 29.06 L5.22 24.94 Q4.4 19 8.41 14.54 Z"/>
    <circle class="ko" cx="17" cy="17" r="4.2"/>
    <circle class="ko" cx="31.6" cy="24" r="3.2"/>
    <circle class="ko" cx="19" cy="33" r="2.8"/>
    <circle class="ko" cx="30" cy="12.6" r="1.8"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="rock">
    <path class="s" d="M12.99 9.46 Q17 5 22.98 4.57 L25.02 4.43 Q31 4 35.54 7.92 L38.06 10.08 Q42.6 14 43.2 19.97 L43.4 22.03 Q44 28 40.58 32.93 L38.42 36.07 Q35 41 29.12 42.18 L25.88 42.82 Q20 44 15.02 40.65 L11.58 38.35 Q6.6 35 5.78 29.06 L5.22 24.94 Q4.4 19 8.41 14.54 Z"/>
    <circle class="dot" cx="17" cy="17" r="3.57"/>
    <circle class="dot" cx="31.6" cy="24" r="2.72"/>
    <circle class="dot" cx="19" cy="33" r="2.38"/>
    <circle class="dot" cx="30" cy="12.6" r="1.53"/>
    </g>
    </g>`,
  pen: { 0: [27.8, 7.4] },
  parts: { all: null, rock: "all" },
  motion: [
    { verb: "spin", part: "all", pivot: [24, 24], turns: 1, duration: 1100, sfx: "crunch" },
  ],
};
