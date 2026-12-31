// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ramen", label: "Ramen", group: "More food", story: "Too hot to wait", color: "#FF5263", accent: "#FFBE2E",
  body: "ceramic", size: 0.6,
  glass: { front: ["bowl"], back: ["egg"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="egg">
    <path class="sh" d="M27 21 A7.6 8.4 0 0 1 42 21 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M27 21 A7.6 8.4 0 0 1 42 21 Z" fill="#FFBE2E"/>
    <path class="sh" d="M8 21 V10 H17 V21 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M8 21 V10 H17 V21 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="bowl">
    <path class="sh" d="M3.6 20.6 H44.4 C44 32 38 38 32 40 V44 H16 V40 C10 38 4 32 3.6 20.6 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M3.6 20.6 H44.4 C44 32 38 38 32 40 V44 H16 V40 C10 38 4 32 3.6 20.6 Z" fill="#FF5263"/>
    <path d="M12 27.6 L36 27.6" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="egg">
    <path class="gap" d="M27 21 A7.6 8.4 0 0 1 42 21 Z"/>
    <path d="M27 21 A7.6 8.4 0 0 1 42 21 Z"/>
    <path class="gap" d="M8 21 V10 H17 V21 Z"/>
    <path d="M8 21 V10 H17 V21 Z"/>
    </g>
    <g data-part="bowl">
    <path class="gap" d="M3.6 20.6 H44.4 C44 32 38 38 32 40 V44 H16 V40 C10 38 4 32 3.6 20.6 Z"/>
    <path d="M3.6 20.6 H44.4 C44 32 38 38 32 40 V44 H16 V40 C10 38 4 32 3.6 20.6 Z"/>
    <path class="ko" d="M12 27.74 Q12 29.44 13.7 29.44 L34.3 29.44 Q36 29.44 36 27.74 L36 27.46 Q36 25.76 34.3 25.76 L13.7 25.76 Q12 25.76 12 27.46 Z"/>
    </g>`,
  line: `
    <g data-part="egg">
    <path class="s ac" d="M27 21 A7.6 8.4 0 0 1 42 21 Z"/>
    <path class="s ac" d="M8 21 V10 H17 V21 Z"/>
    </g>
    <g data-part="bowl">
    <path class="s" d="M3.6 20.6 H44.4 C44 32 38 38 32 40 V44 H16 V40 C10 38 4 32 3.6 20.6 Z"/>
    <path d="M12 27.6 L36 27.6"/>
    </g>`,
  pen: { 2: [48.2, 7.4] },
  parts: { egg: null, bowl: null },
  motion: [
    { verb: "slide", part: "egg", by: [0, -2.4], hold: 50, sfx: "slurp" },
    { verb: "press", part: "bowl", depth: 1.4, sfx: "none" },
  ],
};
