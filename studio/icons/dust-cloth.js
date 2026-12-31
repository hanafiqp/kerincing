// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "dust-cloth", label: "Dust cloth", group: "Everyday things", story: "Not a speck left", color: "#FFBE2E", accent: "#4A90FF",
  body: "cloth", size: 0.3,
  glass: { front: ["cloth"], back: ["shine"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shine">
    <path class="sh" d="M38 2 C39.12 6.9 40.1 7.88 45 9 C40.1 10.120000000000001 39.12 11.1 38 16 C36.88 11.1 35.9 10.120000000000001 31 9 C35.9 7.88 36.88 6.9 38 2 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M38 2 C39.12 6.9 40.1 7.88 45 9 C40.1 10.120000000000001 39.12 11.1 38 16 C36.88 11.1 35.9 10.120000000000001 31 9 C35.9 7.88 36.88 6.9 38 2 Z" fill="#4A90FF"/>
    <path class="sh" d="M9 6 C9.8 9.5 10.5 10.2 14 11 C10.5 11.8 9.8 12.5 9 16 C8.2 12.5 7.5 11.8 4 11 C7.5 10.2 8.2 9.5 9 6 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M9 6 C9.8 9.5 10.5 10.2 14 11 C10.5 11.8 9.8 12.5 9 16 C8.2 12.5 7.5 11.8 4 11 C7.5 10.2 8.2 9.5 9 6 Z" fill="#4A90FF"/>
    </g>
    <g data-part="cloth">
    <path class="sh" d="M6 23 C14 17 21 24 28 18 C34 14 40 18 43 22 C40 28 45 35 41 42 C33 45 27 39 20 43 C14 45 9 43 6 40 C9 34 4 29 6 23 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M6 23 C14 17 21 24 28 18 C34 14 40 18 43 22 C40 28 45 35 41 42 C33 45 27 39 20 43 C14 45 9 43 6 40 C9 34 4 29 6 23 Z" fill="#FFBE2E"/>
    <path d="M15 28 L22 31 L29 27 M17 36 L24 37" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shine">
    <path class="gap" d="M38 2 C39.12 6.9 40.1 7.88 45 9 C40.1 10.120000000000001 39.12 11.1 38 16 C36.88 11.1 35.9 10.120000000000001 31 9 C35.9 7.88 36.88 6.9 38 2 Z"/>
    <path d="M38 2 C39.12 6.9 40.1 7.88 45 9 C40.1 10.120000000000001 39.12 11.1 38 16 C36.88 11.1 35.9 10.120000000000001 31 9 C35.9 7.88 36.88 6.9 38 2 Z"/>
    <path class="gap" d="M9 6 C9.8 9.5 10.5 10.2 14 11 C10.5 11.8 9.8 12.5 9 16 C8.2 12.5 7.5 11.8 4 11 C7.5 10.2 8.2 9.5 9 6 Z"/>
    <path d="M9 6 C9.8 9.5 10.5 10.2 14 11 C10.5 11.8 9.8 12.5 9 16 C8.2 12.5 7.5 11.8 4 11 C7.5 10.2 8.2 9.5 9 6 Z"/>
    </g>
    <g data-part="cloth">
    <path class="gap" d="M6 23 C14 17 21 24 28 18 C34 14 40 18 43 22 C40 28 45 35 41 42 C33 45 27 39 20 43 C14 45 9 43 6 40 C9 34 4 29 6 23 Z"/>
    <path d="M6 23 C14 17 21 24 28 18 C34 14 40 18 43 22 C40 28 45 35 41 42 C33 45 27 39 20 43 C14 45 9 43 6 40 C9 34 4 29 6 23 Z"/>
    <path class="ko" d="M14.95 28.11 Q14.36 29.49 15.74 30.08 L21.37 32.49 Q22.1 32.81 22.8 32.41 L28.5 29.15 Q29.8 28.41 29.06 27.1 L28.94 26.9 Q28.2 25.59 26.89 26.34 L22.59 28.8 Q21.9 29.19 21.16 28.88 L17.02 27.1 Q15.64 26.51 15.05 27.89 Z"/>
    <path class="ko" d="M16.98 36.12 Q16.77 37.6 18.26 37.82 L22.29 38.39 Q23.77 38.6 23.98 37.12 L24.02 36.88 Q24.23 35.4 22.74 35.18 L18.71 34.61 Q17.23 34.4 17.02 35.88 Z"/>
    </g>`,
  line: `
    <g data-part="shine">
    <path class="s ac" d="M38 2 C39.12 6.9 40.1 7.88 45 9 C40.1 10.120000000000001 39.12 11.1 38 16 C36.88 11.1 35.9 10.120000000000001 31 9 C35.9 7.88 36.88 6.9 38 2 Z"/>
    <path class="s ac" d="M9 6 C9.8 9.5 10.5 10.2 14 11 C10.5 11.8 9.8 12.5 9 16 C8.2 12.5 7.5 11.8 4 11 C7.5 10.2 8.2 9.5 9 6 Z"/>
    </g>
    <g data-part="cloth">
    <path class="s" d="M6 23 C14 17 21 24 28 18 C34 14 40 18 43 22 C40 28 45 35 41 42 C33 45 27 39 20 43 C14 45 9 43 6 40 C9 34 4 29 6 23 Z"/>
    <path d="M15 28 L22 31 L29 27 M17 36 L24 37"/>
    </g>`,
  pen: { 2: [42.2, 7.4] },
  parts: { shine: null, cloth: null },
  motion: [
    { verb: "slide", part: "cloth", by: [4, 0], hold: 50, sfx: "erase" },
  ],
};
