// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "stack-trace", label: "Stack trace", group: "Program flow", story: "Here is where it broke", color: "#4A90FF", accent: "#FF5263",
  body: "ui", size: 0.5,
  glass: { front: ["calls"], back: ["fault"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="calls">
    <path class="sh" d="M6 10.7 A2.7 2.7 0 0 1 6 5.3 L32 5.3 A2.7 2.7 0 0 1 32 10.7 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M6 10.7 A2.7 2.7 0 0 1 6 5.3 L32 5.3 A2.7 2.7 0 0 1 32 10.7 Z" fill="#4A90FF"/>
    <path class="sh" d="M12 21.3 A2.7 2.7 0 0 1 12 15.9 L38 15.9 A2.7 2.7 0 0 1 38 21.3 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M12 21.3 A2.7 2.7 0 0 1 12 15.9 L38 15.9 A2.7 2.7 0 0 1 38 21.3 Z" fill="#4A90FF"/>
    <path class="sh" d="M18 31.9 A2.7 2.7 0 0 1 18 26.5 L28 26.5 A2.7 2.7 0 0 1 28 31.9 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M18 31.9 A2.7 2.7 0 0 1 18 26.5 L28 26.5 A2.7 2.7 0 0 1 28 31.9 Z" fill="#4A90FF"/>
    </g>
    <g data-part="fault">
    <path class="sh" d="M25.4 35 A9.6 9.6 0 1 0 44.6 35 A9.6 9.6 0 1 0 25.4 35 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M25.4 35 A9.6 9.6 0 1 0 44.6 35 A9.6 9.6 0 1 0 25.4 35 Z" fill="#FF5263"/>
    <path d="M31.8 31.8 L38.2 38.2 M38.2 31.8 L31.8 38.2" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="calls">
    <path class="gap" d="M6 10.7 A2.7 2.7 0 0 1 6 5.3 L32 5.3 A2.7 2.7 0 0 1 32 10.7 Z"/>
    <path d="M6 10.7 A2.7 2.7 0 0 1 6 5.3 L32 5.3 A2.7 2.7 0 0 1 32 10.7 Z"/>
    <path class="gap" d="M12 21.3 A2.7 2.7 0 0 1 12 15.9 L38 15.9 A2.7 2.7 0 0 1 38 21.3 Z"/>
    <path d="M12 21.3 A2.7 2.7 0 0 1 12 15.9 L38 15.9 A2.7 2.7 0 0 1 38 21.3 Z"/>
    <path class="gap" d="M18 31.9 A2.7 2.7 0 0 1 18 26.5 L28 26.5 A2.7 2.7 0 0 1 28 31.9 Z"/>
    <path d="M18 31.9 A2.7 2.7 0 0 1 18 26.5 L28 26.5 A2.7 2.7 0 0 1 28 31.9 Z"/>
    </g>
    <g data-part="fault">
    <path class="gap" d="M25.4 35 A9.6 9.6 0 1 0 44.6 35 A9.6 9.6 0 1 0 25.4 35 Z"/>
    <path d="M25.4 35 A9.6 9.6 0 1 0 44.6 35 A9.6 9.6 0 1 0 25.4 35 Z"/>
    <path class="ko" d="M31.7 31.9 Q30.5 33.1 31.7 34.3 L35.7 38.3 Q36.9 39.5 38.1 38.3 L38.3 38.1 Q39.5 36.9 38.3 35.7 L34.3 31.7 Q33.1 30.5 31.9 31.7 Z"/>
    <path class="ko" d="M38.1 31.7 Q36.9 30.5 35.7 31.7 L31.7 35.7 Q30.5 36.9 31.7 38.1 L31.9 38.3 Q33.1 39.5 34.3 38.3 L38.3 34.3 Q39.5 33.1 38.3 31.9 Z"/>
    </g>`,
  line: `
    <g data-part="calls">
    <path class="s" d="M6 10.7 A2.7 2.7 0 0 1 6 5.3 L32 5.3 A2.7 2.7 0 0 1 32 10.7 Z"/>
    <path class="s" d="M12 21.3 A2.7 2.7 0 0 1 12 15.9 L38 15.9 A2.7 2.7 0 0 1 38 21.3 Z"/>
    <path class="s" d="M18 31.9 A2.7 2.7 0 0 1 18 26.5 L28 26.5 A2.7 2.7 0 0 1 28 31.9 Z"/>
    </g>
    <g data-part="fault">
    <path class="s ac" d="M25.4 35 A9.6 9.6 0 1 0 44.6 35 A9.6 9.6 0 1 0 25.4 35 Z"/>
    <path d="M31.8 31.8 L38.2 38.2 M38.2 31.8 L31.8 38.2"/>
    </g>`,
  pen: { 0: "M4.8 8 L33.2 8", 1: "M10.8 18.6 L39.2 18.6", 2: "M16.8 29.2 L29.2 29.2", 3: [32.6, 6.2] },
  parts: { calls: null, fault: null },
  motion: [
    { verb: "slide", part: "calls", by: [2, 0], hold: 50, sfx: "rows" },
    { verb: "pop", part: "fault", scale: 1.16, sfx: "none", delay: 130 },
  ],
};
