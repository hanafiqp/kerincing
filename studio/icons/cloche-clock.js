// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cloche-clock", label: "Room service clock", group: "Kitchen & dining actions", story: "Lid lifts, hands tick", color: "#F5B82E", accent: "#B98CFF",
  body: "metal", size: 0.8,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M6 36.5 H42 A2 2 0 0 1 42 40.5 H6 A2 2 0 0 1 6 36.5 Z" fill="#C3CBD6" transform="translate(0 1.6)"/>
    <path d="M6 36.5 H42 A2 2 0 0 1 42 40.5 H6 A2 2 0 0 1 6 36.5 Z" fill="#EEF1F5"/>
    <g data-part="steam" fill="none" stroke="#CBD3DD" stroke-width="2.4" stroke-linecap="round">
    <path d="M18 31 C16 28.5 20 27 18 24"/>
    <path d="M24 30 C22 27.5 26 26 24 23"/>
    <path d="M30 31 C28 28.5 32 27 30 24"/>
    </g>
    <path d="M13 37 C13 30.5 18 27.5 24 27.5 C30 27.5 35 30.5 35 37 Z" fill="#C0642F"/>
    <rect class="dt" x="16" y="31" width="16" height="2" rx="1" fill="#E58A4E"/>
    <g data-part="lid">
    <path class="sh" d="M8 37 A16 16 0 0 1 40 37 Z" fill="#C68A10" transform="translate(0 1.4)"/>
    <path d="M8 37 A16 16 0 0 1 40 37 Z" fill="#F5B82E"/>
    <rect x="22.5" y="19" width="3" height="3" fill="#C68A10"/>
    <circle cx="24" cy="18" r="3" fill="#F5B82E"/>
    <path class="hl" d="M13 31 A12 12 0 0 1 19 24" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2.2" stroke-linecap="round"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M36.7 34.6 A1.1 1.1 0 0 1 34.5 34.6 L34.5 29.92 A1.1 1.1 0 0 1 36.7 29.92 Z" fill="#fff"/>
    <path d="M35.09 35.57 A1.1 1.1 0 0 1 36.11 33.63 L39.53 35.43 A1.1 1.1 0 0 1 38.51 37.37 Z" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M6 36.5 H42 A2 2 0 0 1 42 40.5 H6 A2 2 0 0 1 6 36.5 Z"/>
    <g data-part="steam">
    <path d="M16.8 31 C14.8 28.666666666666668 18.8 27.29 16.8 24 A1.2 1.2 0 0 1 19.2 24 C21.2 27.29 17.2 28.666666666666668 19.2 31 A1.2 1.2 0 0 1 16.8 31 Z"/>
    <path d="M22.8 30 C20.8 27.666666666666668 24.8 26.29 22.8 23 A1.2 1.2 0 0 1 25.2 23 C27.2 26.29 23.2 27.666666666666668 25.2 30 A1.2 1.2 0 0 1 22.8 30 Z"/>
    <path d="M28.8 31 C26.8 28.666666666666668 30.8 27.29 28.8 24 A1.2 1.2 0 0 1 31.2 24 C33.2 27.29 29.2 28.666666666666668 31.2 31 A1.2 1.2 0 0 1 28.8 31 Z"/>
    </g>
    <path class="gap" d="M13 37 C13 30.5 18 27.5 24 27.5 C30 27.5 35 30.5 35 37 Z"/>
    <path d="M13 37 C13 30.5 18 27.5 24 27.5 C30 27.5 35 30.5 35 37 Z"/>
    <g data-part="lid">
    <rect x="22.5" y="19" width="3" height="3"/>
    <circle cx="24" cy="18" r="3"/>
    <path class="gap" d="M8 37 A16 16 0 0 1 40 37 Z"/>
    <path d="M8 37 A16 16 0 0 1 40 37 Z"/>
    <path class="ko dt" d="M12.2 31.2 A12.6 12.6 0 0 1 18.5 23.6 A1.1 1.1 0 0 1 19.5 25.4 A10.4 10.4 0 0 0 14.2 31.6 A1.1 1.1 0 0 1 12.2 31.2 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <g data-part="hands">
    <path class="ko" d="M36.9 34.6 A1.3 1.3 0 0 1 34.3 34.6 L34.3 29.92 A1.3 1.3 0 0 1 36.9 29.92 Z"/>
    <path class="ko" d="M34.99 35.75 A1.3 1.3 0 0 1 36.21 33.45 L39.63 35.25 A1.3 1.3 0 0 1 38.41 37.55 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s lt" d="M6.5 36 H41.5 A2.5 2.5 0 0 1 41.5 41 H6.5 A2.5 2.5 0 0 1 6.5 36 Z"/>
    <g data-part="steam">
    <path d="M18 31 C16 28.666666666666668 20 27.29 18 24"/>
    <path d="M24 30 C22 27.666666666666668 26 26.29 24 23"/>
    <path d="M30 31 C28 28.666666666666668 32 27.29 30 24"/>
    </g>
    <path class="s" d="M13 36 C13 30.5 18 27.5 24 27.5 C30 27.5 35 30.5 35 36 Z"/>
    <g data-part="lid">
    <circle class="s" cx="24" cy="18" r="2.8"/>
    <path class="s" d="M8 36 A16 16 0 0 1 40 36 Z"/>
    <path d="M13 31 A12 12 0 0 1 19 24"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: "M42.7 38.5 L5.3 38.5", 6: [5, 6.2], 8: [50, 6.2] },
  parts: { base: null, steam: "base", lid: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "slide", by: [0, -2.4], hold: 50, sfx: "glow", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
