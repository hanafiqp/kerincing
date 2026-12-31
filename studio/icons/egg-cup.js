// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "egg-cup", label: "Egg cup", group: "Snacks & sweets", story: "Tap the top off", color: "#4A90FF", accent: "#F2B880",
  body: "ceramic", size: 0.2,
  glass: { front: ["cup"], back: ["egg"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="egg">
    <path class="sh" d="M24 3 C32 3 37 13 37 23 H11 C11 13 16 3 24 3 Z" fill="#b78d6b" transform="translate(0 1.6)"/>
    <path d="M24 3 C32 3 37 13 37 23 H11 C11 13 16 3 24 3 Z" fill="#F2B880"/>
    <path d="M14.6 15.58 L15.2 14.25 L15.98 13.03 L16.93 11.93 L18.03 10.98 L19.25 10.2 L20.58 9.6" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="cup">
    <path class="sh" d="M8 22 H40 C40 31 34 35 28 36 V40 H34 V44.6 H14 V40 H20 V36 C14 35 8 31 8 22 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M8 22 H40 C40 31 34 35 28 36 V40 H34 V44.6 H14 V40 H20 V36 C14 35 8 31 8 22 Z" fill="#4A90FF"/>
    <path d="M15 27.6 L33 27.6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="egg">
    <path class="gap" d="M24 3 C32 3 37 13 37 23 H11 C11 13 16 3 24 3 Z"/>
    <path d="M24 3 C32 3 37 13 37 23 H11 C11 13 16 3 24 3 Z"/>
    <path class="ko" d="M15.37 15.92 Q15.98 16.2 16.26 15.59 L16.28 15.54 Q16.53 14.97 16.86 14.45 L16.86 14.45 Q17.19 13.93 17.6 13.47 L17.6 13.47 Q18 13 18.47 12.6 L18.47 12.6 Q18.93 12.19 19.45 11.86 L19.45 11.86 Q19.97 11.53 20.54 11.28 L20.59 11.26 Q21.2 10.98 20.92 10.37 L20.28 8.94 Q19.96 8.22 19.25 8.54 L19.25 8.54 Q18.53 8.86 17.88 9.28 L17.8 9.33 Q17.12 9.76 16.52 10.29 L16.46 10.33 Q15.86 10.86 15.33 11.46 L15.29 11.52 Q14.76 12.12 14.33 12.8 L14.28 12.88 Q13.86 13.53 13.54 14.25 L13.54 14.25 Q13.22 14.96 13.94 15.28 Z"/>
    </g>
    <g data-part="cup">
    <path class="gap" d="M8 22 H40 C40 31 34 35 28 36 V40 H34 V44.6 H14 V40 H20 V36 C14 35 8 31 8 22 Z"/>
    <path d="M8 22 H40 C40 31 34 35 28 36 V40 H34 V44.6 H14 V40 H20 V36 C14 35 8 31 8 22 Z"/>
    <path class="ko" d="M15 27.72 Q15 29.22 16.5 29.22 L31.5 29.22 Q33 29.22 33 27.72 L33 27.48 Q33 25.98 31.5 25.98 L16.5 25.98 Q15 25.98 15 27.48 Z"/>
    </g>`,
  line: `
    <g data-part="egg">
    <path class="s ac" d="M24 3 C32 3 37 13 37 23 H11 C11 13 16 3 24 3 Z"/>
    <path d="M14.6 15.58 L15.2 14.25 L15.98 13.03 L16.93 11.93 L18.03 10.98 L19.25 10.2 L20.58 9.6"/>
    </g>
    <g data-part="cup">
    <path class="s" d="M8 22 H40 C40 31 34 35 28 36 V40 H34 V44.6 H14 V40 H20 V36 C14 35 8 31 8 22 Z"/>
    <path d="M15 27.6 L33 27.6"/>
    </g>`,
  pen: { 0: [8, 6.2], 2: [39.8, 7.4] },
  parts: { egg: null, cup: null },
  motion: [
    { verb: "slide", part: "egg", by: [0, -3], hold: 50, sfx: "clink" },
  ],
};
