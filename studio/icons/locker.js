// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "locker", label: "Locker", group: "School & office", story: "Slams shut", color: "#16B8C4",
  body: "metal", size: 3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="body">
    <path class="sh" d="M11.6 3.4 H36.4 A3.6 3.6 0 0 1 40 7 V40.8 A3.6 3.6 0 0 1 36.4 44.4 H11.6 A3.6 3.6 0 0 1 8 40.8 V7 A3.6 3.6 0 0 1 11.6 3.4 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M11.6 3.4 H36.4 A3.6 3.6 0 0 1 40 7 V40.8 A3.6 3.6 0 0 1 36.4 44.4 H11.6 A3.6 3.6 0 0 1 8 40.8 V7 A3.6 3.6 0 0 1 11.6 3.4 Z" fill="#16B8C4"/>
    <path d="M15 11 L33 11 M15 16.4 L33 16.4 M15 38 L33 38" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="31.6" cy="26" r="2.6" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="body">
    <path class="gap" d="M11.6 3.4 H36.4 A3.6 3.6 0 0 1 40 7 V40.8 A3.6 3.6 0 0 1 36.4 44.4 H11.6 A3.6 3.6 0 0 1 8 40.8 V7 A3.6 3.6 0 0 1 11.6 3.4 Z"/>
    <path d="M11.6 3.4 H36.4 A3.6 3.6 0 0 1 40 7 V40.8 A3.6 3.6 0 0 1 36.4 44.4 H11.6 A3.6 3.6 0 0 1 8 40.8 V7 A3.6 3.6 0 0 1 11.6 3.4 Z"/>
    <path class="ko" d="M15 11.1 Q15 12.4 16.3 12.4 L31.7 12.4 Q33 12.4 33 11.1 L33 10.9 Q33 9.6 31.7 9.6 L16.3 9.6 Q15 9.6 15 10.9 Z"/>
    <path class="ko" d="M15 16.5 Q15 17.8 16.3 17.8 L31.7 17.8 Q33 17.8 33 16.5 L33 16.3 Q33 15 31.7 15 L16.3 15 Q15 15 15 16.3 Z"/>
    <path class="ko" d="M15 38.1 Q15 39.4 16.3 39.4 L31.7 39.4 Q33 39.4 33 38.1 L33 37.9 Q33 36.6 31.7 36.6 L16.3 36.6 Q15 36.6 15 37.9 Z"/>
    <circle class="ko" cx="31.6" cy="26" r="2.6"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="body">
    <path class="s" d="M11.6 3.4 H36.4 A3.6 3.6 0 0 1 40 7 V40.8 A3.6 3.6 0 0 1 36.4 44.4 H11.6 A3.6 3.6 0 0 1 8 40.8 V7 A3.6 3.6 0 0 1 11.6 3.4 Z"/>
    <path d="M15 11 L33 11 M15 16.4 L33 16.4 M15 38 L33 38"/>
    <circle class="dot" cx="31.6" cy="26" r="2.21"/>
    </g>
    </g>`,
  pen: { 0: [32, 7.4] },
  parts: { all: null, body: "all" },
  motion: [
    { verb: "press", part: "all", depth: 1.8, sfx: "crash" },
  ],
};
