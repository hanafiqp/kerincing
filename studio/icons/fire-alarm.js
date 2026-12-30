// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "fire-alarm", label: "Fire alarm", group: "Signs & safety", story: "Rings: everybody out", color: "#FF5263", accent: "#FFBE2E",
  body: "metal", size: 1,
  glass: { front: ["plate"], back: ["bell"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="plate">
    <path class="sh" d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z" fill="#FF5263"/>
    </g>
    <g data-part="bell">
    <path class="sh" d="M12.6 22 A11.4 11.4 0 1 0 35.4 22 A11.4 11.4 0 1 0 12.6 22 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M12.6 22 A11.4 11.4 0 1 0 35.4 22 A11.4 11.4 0 1 0 12.6 22 Z" fill="#FFBE2E"/>
    <circle cx="24" cy="22" r="3.4" fill="#c1922f"/>
    </g>
    <g data-part="light">
    <path d="M14 38.6 L34 38.6" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="plate">
    <path class="gap" d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z"/>
    <path d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z"/>
    </g>
    <g data-part="bell">
    <path class="gap" d="M12.6 22 A11.4 11.4 0 1 0 35.4 22 A11.4 11.4 0 1 0 12.6 22 Z"/>
    <path d="M12.6 22 A11.4 11.4 0 1 0 35.4 22 A11.4 11.4 0 1 0 12.6 22 Z"/>
    <circle class="ko" cx="24" cy="22" r="3.4"/>
    </g>
    <g data-part="light">
    <path class="ko" d="M14 38.74 Q14 40.44 15.7 40.44 L32.3 40.44 Q34 40.44 34 38.74 L34 38.46 Q34 36.76 32.3 36.76 L15.7 36.76 Q14 36.76 14 38.46 Z"/>
    </g>`,
  line: `
    <g data-part="plate">
    <path class="s" d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z"/>
    </g>
    <g data-part="bell">
    <path class="s ac" d="M12.6 22 A11.4 11.4 0 1 0 35.4 22 A11.4 11.4 0 1 0 12.6 22 Z"/>
    <circle class="dot" cx="24" cy="22" r="2.89"/>
    </g>
    <g data-part="light">
    <path d="M14 38.6 L34 38.6"/>
    </g>`,
  pen: { 0: [38.6, 7.4] },
  parts: { plate: null, bell: null, light: null },
  motion: [
    { verb: "ring", part: "bell", pivot: [24, 22], style: "rattle", amp: 9, cycles: 5, tone: "none", sfx: "alert" },
  ],
};
