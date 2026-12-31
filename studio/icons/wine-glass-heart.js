// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "wine-glass-heart", label: "Wine glass heart", group: "Everyday actions", story: "Glass rings, heart beats", color: "#C2255C", accent: "#FFC83D",
  body: "glass", size: 0.3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="glass">
    <path class="sh" d="M14 41 C14 39.2 18 38.4 24 38.4 C30 38.4 34 39.2 34 41 A2 2 0 0 1 32 43 H16 A2 2 0 0 1 14 41 Z" fill="#BCD2DF" transform="translate(0 1.2)"/>
    <path d="M14 41 C14 39.2 18 38.4 24 38.4 C30 38.4 34 39.2 34 41 A2 2 0 0 1 32 43 H16 A2 2 0 0 1 14 41 Z" fill="#EEF6FB"/>
    <rect x="22" y="25" width="4" height="15" rx="1" fill="#EEF6FB"/>
    <rect class="sh" x="24.5" y="27" width="1.5" height="12" fill="#BCD2DF"/>
    <path class="sh" d="M14 5 H34 C35 8.5 35.6 12 35.6 15 C35.6 21.5 31 26 24 27 C17 26 12.4 21.5 12.4 15 C12.4 12 13 8.5 14 5 Z" fill="#BCD2DF" transform="translate(0 1.2)"/>
    <path d="M14 5 H34 C35 8.5 35.6 12 35.6 15 C35.6 21.5 31 26 24 27 C17 26 12.4 21.5 12.4 15 C12.4 12 13 8.5 14 5 Z" fill="#EEF6FB"/>
    <path d="M12.4 15 H35.6 C35.6 21.5 31 26 24 27 C17 26 12.4 21.5 12.4 15 Z" fill="#C2255C"/>
    <path class="sh" d="M14 21 C16 24.5 19.5 26.3 24 27 C28.5 26.3 32 24.5 34 21 C31 24 28 25 24 25 C20 25 17 24 14 21 Z" fill="#8F1440"/>
    <rect class="hl" x="15.5" y="7" width="1.8" height="6" rx=".9" fill="#fff" opacity=".8"/>
    <path data-part="glint" d="M39 4 Q39.6 7.4 43 8 Q39.6 8.6 39 12 Q38.4 8.6 35 8 Q38.4 7.4 39 4 Z" fill="#FFE08A" opacity="0"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z" fill="#FFC83D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="glass">
    <path d="M14 41 C14 39.2 18 38.4 24 38.4 C30 38.4 34 39.2 34 41 A2 2 0 0 1 32 43 H16 A2 2 0 0 1 14 41 Z"/>
    <rect x="22" y="25" width="4" height="15" rx="1"/>
    <path d="M14 5 H34 C35 8.5 35.6 12 35.6 15 C35.6 21.5 31 26 24 27 C17 26 12.4 21.5 12.4 15 C12.4 12 13 8.5 14 5 Z"/>
    <path class="ko" d="M16.2 8 H31.8 C32.5 10.5 32.8 12.5 32.8 15 H15.2 C15.2 12.5 15.5 10.5 16.2 8 Z"/>
    <path data-part="glint" class="lit" d="M39 4 Q39.6 7.4 43 8 Q39.6 8.6 39 12 Q38.4 8.6 35 8 Q38.4 7.4 39 4 Z" opacity="0"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z"/>
    <path d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="glass">
    <rect class="s lt" x="22" y="25" width="4" height="15" rx="1"/>
    <path class="s lt" d="M14 41 C14 39.2 18 38.4 24 38.4 C30 38.4 34 39.2 34 41 A2 2 0 0 1 32 43 H16 A2 2 0 0 1 14 41 Z"/>
    <path class="s lt" d="M14 5 H34 C35 8.5 35.6 12 35.6 15 C35.6 21.5 31 26 24 27 C17 26 12.4 21.5 12.4 15 C12.4 12 13 8.5 14 5 Z"/>
    <path class="s" d="M12.4 15 H35.6 C35.6 21.5 31 26 24 27 C17 26 12.4 21.5 12.4 15 Z"/>
    <path data-part="glint" class="lit" d="M39 4 Q39.6 7.4 43 8 Q39.6 8.6 39 12 Q38.4 8.6 35 8 Q38.4 7.4 39 4 Z" opacity="0"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z"/>
    </g>`,
  pen: { 0: "M24 26.3 L24 38.7", 1: "M15.33 41.33 L19.66 41.01 Q24 40.7 28.34 41.01 L32.67 41.33", 2: [11.6, 6.2], 5: [39.2, 6.2] },
  parts: { base: null, glass: "base", glint: "glass", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 7, cycles: 1, tone: "none", sfx: "clink", part: "base" },
    { verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150 },
  ],
};
