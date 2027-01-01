// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "baby-monitor", label: "Baby monitor", group: "Baby", story: "Shh, she is asleep", color: "#4A90FF", accent: "#FFBE2E",
  body: "plastic", size: 0.6,
  glass: { front: ["face"], back: ["aerial", "body"], top: ["lights"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="aerial">
    <path class="sh" d="M12 4 A2 2 0 0 1 16 4 L16 15 A2 2 0 0 1 12 15 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M12 4 A2 2 0 0 1 16 4 L16 15 A2 2 0 0 1 12 15 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M16 12 H32 A8 8 0 0 1 40 20 V37 A8 8 0 0 1 32 45 H16 A8 8 0 0 1 8 37 V20 A8 8 0 0 1 16 12 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M16 12 H32 A8 8 0 0 1 40 20 V37 A8 8 0 0 1 32 45 H16 A8 8 0 0 1 8 37 V20 A8 8 0 0 1 16 12 Z" fill="#4A90FF"/>
    </g>
    <g data-part="face">
    <path class="sh" d="M15.6 25 A8.4 8.4 0 1 0 32.4 25 A8.4 8.4 0 1 0 15.6 25 Z" fill="#c110NaN" transform="translate(0 1.6)"/>
    <path d="M15.6 25 A8.4 8.4 0 1 0 32.4 25 A8.4 8.4 0 1 0 15.6 25 Z" fill="#fff"/>
    <path d="M21.4 28 L24 29.6 L26.6 28" fill="none" stroke="#26315C" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="21" cy="24" r="1.5" fill="#26315C"/>
    <circle cx="27" cy="24" r="1.5" fill="#26315C"/>
    </g>
    <g data-part="lights">
    <circle cx="17" cy="39" r="1.9" fill="#fff"/>
    <circle cx="24" cy="39" r="1.9" fill="#fff"/>
    <circle cx="31" cy="39" r="1.9" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="aerial">
    <path class="gap" d="M12 4 A2 2 0 0 1 16 4 L16 15 A2 2 0 0 1 12 15 Z"/>
    <path d="M12 4 A2 2 0 0 1 16 4 L16 15 A2 2 0 0 1 12 15 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M16 12 H32 A8 8 0 0 1 40 20 V37 A8 8 0 0 1 32 45 H16 A8 8 0 0 1 8 37 V20 A8 8 0 0 1 16 12 Z"/>
    <path d="M16 12 H32 A8 8 0 0 1 40 20 V37 A8 8 0 0 1 32 45 H16 A8 8 0 0 1 8 37 V20 A8 8 0 0 1 16 12 Z"/>
    </g>
    <g data-part="face">
    <path class="gap" d="M15.6 25 A8.4 8.4 0 1 0 32.4 25 A8.4 8.4 0 1 0 15.6 25 Z"/>
    <path d="M15.6 25 A8.4 8.4 0 1 0 32.4 25 A8.4 8.4 0 1 0 15.6 25 Z"/>
    <path class="ko" d="M21.35 28.08 Q20.72 29.1 21.74 29.73 L23.32 30.7 Q24 31.12 24.68 30.7 L26.26 29.73 Q27.28 29.1 26.65 28.08 L26.51 27.86 Q25.92 26.9 24.96 27.49 L24.68 27.66 Q24 28.08 23.32 27.66 L23.04 27.49 Q22.08 26.9 21.49 27.86 Z"/>
    <circle class="ko" cx="21" cy="24" r="1.5"/>
    <circle class="ko" cx="27" cy="24" r="1.5"/>
    </g>
    <g data-part="lights">
    <circle class="ko" cx="17" cy="39" r="1.9"/>
    <circle class="ko" cx="24" cy="39" r="1.9"/>
    <circle class="ko" cx="31" cy="39" r="1.9"/>
    </g>`,
  line: `
    <g data-part="aerial">
    <path class="s ac" d="M12 4 A2 2 0 0 1 16 4 L16 15 A2 2 0 0 1 12 15 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M16 12 H32 A8 8 0 0 1 40 20 V37 A8 8 0 0 1 32 45 H16 A8 8 0 0 1 8 37 V20 A8 8 0 0 1 16 12 Z"/>
    </g>
    <g data-part="face">
    <path class="s ac" d="M15.6 25 A8.4 8.4 0 1 0 32.4 25 A8.4 8.4 0 1 0 15.6 25 Z"/>
    <path d="M21.4 28 L24 29.6 L26.6 28"/>
    <circle class="dot" cx="21" cy="24" r="1.3"/>
    <circle class="dot" cx="27" cy="24" r="1.3"/>
    </g>
    <g data-part="lights">
    <circle class="dot" cx="17" cy="39" r="1.61"/>
    <circle class="dot" cx="24" cy="39" r="1.61"/>
    <circle class="dot" cx="31" cy="39" r="1.61"/>
    </g>`,
  pen: { 0: "M14 3.5 L14 15.5", 1: [29.6, 7.4] },
  parts: { aerial: null, body: null, face: null, lights: null },
  motion: [
    { verb: "pop", part: "face", scale: 1.08, sfx: "signal" },
  ],
};
