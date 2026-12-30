// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "theater-masks", label: "Theater masks", group: "Parks & fairs", story: "Laughs, then cries", color: "#8B5CF6", accent: "#FF5C93",
  body: "ceramic", size: 0.4,
  glass: { front: ["happy"], back: ["sad"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sad">
    <path class="sh" d="M23 13 C30 15 37 15 44 12.4 C46 24 43 37 33 40.4 C25 39 20 31 20 24 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M23 13 C30 15 37 15 44 12.4 C46 24 43 37 33 40.4 C25 39 20 31 20 24 Z" fill="#FF5C93"/>
    <path d="M29.4 33.4 L33 30.4 L37.4 31.6" fill="none" stroke="#c14979" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="29.4" cy="23.4" r="2" fill="#c14979"/>
    <circle cx="38.4" cy="21.6" r="2" fill="#c14979"/>
    </g>
    <g data-part="happy">
    <path class="sh" d="M4 6 C11 8.6 19 8.6 27 6 C29 18 25 30.6 16 34.4 C7 31 2 18 4 6 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M4 6 C11 8.6 19 8.6 27 6 C29 18 25 30.6 16 34.4 C7 31 2 18 4 6 Z" fill="#8B5CF6"/>
    <path d="M10.4 22 L15.6 25.4 L20.6 22" fill="none" stroke="#6b49c3" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="11" cy="15" r="2" fill="#6b49c3"/>
    <circle cx="20" cy="15" r="2" fill="#6b49c3"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sad">
    <path class="gap" d="M23 13 C30 15 37 15 44 12.4 C46 24 43 37 33 40.4 C25 39 20 31 20 24 Z"/>
    <path d="M23 13 C30 15 37 15 44 12.4 C46 24 43 37 33 40.4 C25 39 20 31 20 24 Z"/>
    <path class="ko" d="M29.47 33.48 Q30.3 34.48 31.3 33.65 L32.72 32.46 Q33.34 31.95 34.11 32.16 L35.78 32.61 Q37.03 32.95 37.37 31.7 L37.43 31.5 Q37.77 30.25 36.52 29.9 L33.44 29.06 Q32.66 28.85 32.05 29.37 L29.5 31.49 Q28.5 32.32 29.33 33.32 Z"/>
    <circle class="ko" cx="29.4" cy="23.4" r="2"/>
    <circle class="ko" cx="38.4" cy="21.6" r="2"/>
    </g>
    <g data-part="happy">
    <path class="gap" d="M4 6 C11 8.6 19 8.6 27 6 C29 18 25 30.6 16 34.4 C7 31 2 18 4 6 Z"/>
    <path d="M4 6 C11 8.6 19 8.6 27 6 C29 18 25 30.6 16 34.4 C7 31 2 18 4 6 Z"/>
    <path class="ko" d="M10.34 22.09 Q9.63 23.18 10.72 23.89 L14.95 26.65 Q15.62 27.09 16.28 26.64 L20.31 23.89 Q21.39 23.16 20.66 22.09 L20.54 21.91 Q19.81 20.84 18.74 21.57 L16.25 23.26 Q15.58 23.71 14.92 23.27 L12.26 21.54 Q11.17 20.82 10.46 21.91 Z"/>
    <circle class="ko" cx="11" cy="15" r="2"/>
    <circle class="ko" cx="20" cy="15" r="2"/>
    </g>`,
  line: `
    <g data-part="sad">
    <path class="s ac" d="M23 13 C30 15 37 15 44 12.4 C46 24 43 37 33 40.4 C25 39 20 31 20 24 Z"/>
    <path d="M29.4 33.4 L33 30.4 L37.4 31.6"/>
    <circle class="dot" cx="29.4" cy="23.4" r="1.7"/>
    <circle class="dot" cx="38.4" cy="21.6" r="1.7"/>
    </g>
    <g data-part="happy">
    <path class="s" d="M4 6 C11 8.6 19 8.6 27 6 C29 18 25 30.6 16 34.4 C7 31 2 18 4 6 Z"/>
    <path d="M10.4 22 L15.6 25.4 L20.6 22"/>
    <circle class="dot" cx="11" cy="15" r="1.7"/>
    <circle class="dot" cx="20" cy="15" r="1.7"/>
    </g>`,
  pen: { 0: [23, 6.4], 4: [15.2, 6.5] },
  parts: { sad: null, happy: null },
  motion: [
    { verb: "ring", part: "happy", pivot: [16, 34], amp: 8, cycles: 2, tone: "none", sfx: "cheer" },
    { verb: "ring", part: "sad", pivot: [33, 40], amp: -7, cycles: 2, tone: "none", sfx: "none", delay: 120 },
  ],
};
