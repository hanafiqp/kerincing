// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "wine-glass-search", label: "Wine glass search", group: "Kitchen & dining actions", story: "Glass clinks, lens looks round", color: "#C2255C", accent: "#46C8FF",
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
    <path class="sh" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#46C8FF"/>
    <path class="sh" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#46C8FF"/>
    <path d="M30.17 33 A3.83 3.83 0 1 0 37.83 33 A3.83 3.83 0 1 0 30.17 33 Z" fill="#fff"/>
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
    <path class="gap" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path class="gap" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path class="ko" d="M30.37 33 A3.63 3.63 0 1 0 37.63 33 A3.63 3.63 0 1 0 30.37 33 Z"/>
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
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: "M24 26.3 L24 38.7", 1: "M15.33 41.33 L19.66 41.01 Q24 40.7 28.34 41.01 L32.67 41.33", 2: [11.6, 6.2], 5: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, glass: "base", glint: "glass", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "clink", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
