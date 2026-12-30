// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "server-rack", label: "Server rack", group: "Infrastructure", story: "Lights blink in the rack", color: "#5B6BD6", accent: "#A3B1CC",
  body: "metal", size: 7,
  glass: { front: ["rack"], back: ["feet"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="feet">
    <path class="sh" d="M10.4 40 H14.6 A1.4 1.4 0 0 1 16 41.4 V43.6 A1.4 1.4 0 0 1 14.6 45 H10.4 A1.4 1.4 0 0 1 9 43.6 V41.4 A1.4 1.4 0 0 1 10.4 40 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M10.4 40 H14.6 A1.4 1.4 0 0 1 16 41.4 V43.6 A1.4 1.4 0 0 1 14.6 45 H10.4 A1.4 1.4 0 0 1 9 43.6 V41.4 A1.4 1.4 0 0 1 10.4 40 Z" fill="#A3B1CC"/>
    <path class="sh" d="M33.4 40 H37.6 A1.4 1.4 0 0 1 39 41.4 V43.6 A1.4 1.4 0 0 1 37.6 45 H33.4 A1.4 1.4 0 0 1 32 43.6 V41.4 A1.4 1.4 0 0 1 33.4 40 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M33.4 40 H37.6 A1.4 1.4 0 0 1 39 41.4 V43.6 A1.4 1.4 0 0 1 37.6 45 H33.4 A1.4 1.4 0 0 1 32 43.6 V41.4 A1.4 1.4 0 0 1 33.4 40 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="rack">
    <path class="sh" d="M9 3.4 H39 A4 4 0 0 1 43 7.4 V37.4 A4 4 0 0 1 39 41.4 H9 A4 4 0 0 1 5 37.4 V7.4 A4 4 0 0 1 9 3.4 Z" fill="#4854ab" transform="translate(0 1.6)"/>
    <path d="M9 3.4 H39 A4 4 0 0 1 43 7.4 V37.4 A4 4 0 0 1 39 41.4 H9 A4 4 0 0 1 5 37.4 V7.4 A4 4 0 0 1 9 3.4 Z" fill="#5B6BD6"/>
    <path d="M6.4 16 L41.6 16 M6.4 28.6 L41.6 28.6 M24 10 L36 10 M24 22.4 L36 22.4 M24 35 L36 35" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="13" cy="10" r="2.1" fill="#fff"/>
    <circle cx="13" cy="22.4" r="2.1" fill="#fff"/>
    <circle cx="13" cy="35" r="2.1" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="feet">
    <path class="gap" d="M10.4 40 H14.6 A1.4 1.4 0 0 1 16 41.4 V43.6 A1.4 1.4 0 0 1 14.6 45 H10.4 A1.4 1.4 0 0 1 9 43.6 V41.4 A1.4 1.4 0 0 1 10.4 40 Z"/>
    <path d="M10.4 40 H14.6 A1.4 1.4 0 0 1 16 41.4 V43.6 A1.4 1.4 0 0 1 14.6 45 H10.4 A1.4 1.4 0 0 1 9 43.6 V41.4 A1.4 1.4 0 0 1 10.4 40 Z"/>
    <path class="gap" d="M33.4 40 H37.6 A1.4 1.4 0 0 1 39 41.4 V43.6 A1.4 1.4 0 0 1 37.6 45 H33.4 A1.4 1.4 0 0 1 32 43.6 V41.4 A1.4 1.4 0 0 1 33.4 40 Z"/>
    <path d="M33.4 40 H37.6 A1.4 1.4 0 0 1 39 41.4 V43.6 A1.4 1.4 0 0 1 37.6 45 H33.4 A1.4 1.4 0 0 1 32 43.6 V41.4 A1.4 1.4 0 0 1 33.4 40 Z"/>
    </g>
    <g data-part="rack">
    <path class="gap" d="M9 3.4 H39 A4 4 0 0 1 43 7.4 V37.4 A4 4 0 0 1 39 41.4 H9 A4 4 0 0 1 5 37.4 V7.4 A4 4 0 0 1 9 3.4 Z"/>
    <path d="M9 3.4 H39 A4 4 0 0 1 43 7.4 V37.4 A4 4 0 0 1 39 41.4 H9 A4 4 0 0 1 5 37.4 V7.4 A4 4 0 0 1 9 3.4 Z"/>
    <path class="ko" d="M6.4 16.1 Q6.4 17.3 7.6 17.3 L40.4 17.3 Q41.6 17.3 41.6 16.1 L41.6 15.9 Q41.6 14.7 40.4 14.7 L7.6 14.7 Q6.4 14.7 6.4 15.9 Z"/>
    <path class="ko" d="M6.4 28.7 Q6.4 29.9 7.6 29.9 L40.4 29.9 Q41.6 29.9 41.6 28.7 L41.6 28.5 Q41.6 27.3 40.4 27.3 L7.6 27.3 Q6.4 27.3 6.4 28.5 Z"/>
    <path class="ko" d="M24 10.1 Q24 11.3 25.2 11.3 L34.8 11.3 Q36 11.3 36 10.1 L36 9.9 Q36 8.7 34.8 8.7 L25.2 8.7 Q24 8.7 24 9.9 Z"/>
    <path class="ko" d="M24 22.5 Q24 23.7 25.2 23.7 L34.8 23.7 Q36 23.7 36 22.5 L36 22.3 Q36 21.1 34.8 21.1 L25.2 21.1 Q24 21.1 24 22.3 Z"/>
    <path class="ko" d="M24 35.1 Q24 36.3 25.2 36.3 L34.8 36.3 Q36 36.3 36 35.1 L36 34.9 Q36 33.7 34.8 33.7 L25.2 33.7 Q24 33.7 24 34.9 Z"/>
    <circle class="ko" cx="13" cy="10" r="2.1"/>
    <circle class="ko" cx="13" cy="22.4" r="2.1"/>
    <circle class="ko" cx="13" cy="35" r="2.1"/>
    </g>`,
  line: `
    <g data-part="feet">
    <path class="s ac" d="M10.4 40 H14.6 A1.4 1.4 0 0 1 16 41.4 V43.6 A1.4 1.4 0 0 1 14.6 45 H10.4 A1.4 1.4 0 0 1 9 43.6 V41.4 A1.4 1.4 0 0 1 10.4 40 Z"/>
    <path class="s ac" d="M33.4 40 H37.6 A1.4 1.4 0 0 1 39 41.4 V43.6 A1.4 1.4 0 0 1 37.6 45 H33.4 A1.4 1.4 0 0 1 32 43.6 V41.4 A1.4 1.4 0 0 1 33.4 40 Z"/>
    </g>
    <g data-part="rack">
    <path class="s" d="M9 3.4 H39 A4 4 0 0 1 43 7.4 V37.4 A4 4 0 0 1 39 41.4 H9 A4 4 0 0 1 5 37.4 V7.4 A4 4 0 0 1 9 3.4 Z"/>
    <path d="M6.4 16 L41.6 16 M6.4 28.6 L41.6 28.6 M24 10 L36 10 M24 22.4 L36 22.4 M24 35 L36 35"/>
    <circle class="dot" cx="13" cy="10" r="1.78"/>
    <circle class="dot" cx="13" cy="22.4" r="1.78"/>
    <circle class="dot" cx="13" cy="35" r="1.78"/>
    </g>`,
  pen: { 2: [20.6, 7.4] },
  parts: { feet: null, rack: null },
  motion: [
    { verb: "press", part: "rack", depth: 1.6, sfx: "beep" },
  ],
};
