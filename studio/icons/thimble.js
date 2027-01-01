// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "thimble", label: "Thimble", group: "Wear & sew", story: "Ouch, never again", color: "#A3B1CC", accent: "#FF5263",
  body: "metal", size: 0.3,
  glass: { front: ["cup", "rim"], back: ["needle"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cup">
    <path class="sh" d="M15 34 L17 13 A7 7 0 0 1 31 13 L33 34 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M15 34 L17 13 A7 7 0 0 1 31 13 L33 34 Z" fill="#A3B1CC"/>
    <circle cx="21" cy="14" r="1.7" fill="#fff"/>
    <circle cx="27" cy="14" r="1.7" fill="#fff"/>
    <circle cx="20" cy="21" r="1.7" fill="#fff"/>
    <circle cx="24" cy="18" r="1.7" fill="#fff"/>
    <circle cx="28" cy="21" r="1.7" fill="#fff"/>
    <circle cx="24" cy="25" r="1.7" fill="#fff"/>
    </g>
    <g data-part="rim">
    <path class="sh" d="M14 33 H34 A4 4 0 0 1 38 37 V39 A4 4 0 0 1 34 43 H14 A4 4 0 0 1 10 39 V37 A4 4 0 0 1 14 33 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M14 33 H34 A4 4 0 0 1 38 37 V39 A4 4 0 0 1 34 43 H14 A4 4 0 0 1 10 39 V37 A4 4 0 0 1 14 33 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="needle">
    <path class="sh" d="M40.55 4.61 A1.5 1.5 0 0 1 43.45 5.39 L37.45 27.39 A1.5 1.5 0 0 1 34.55 26.61 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M40.55 4.61 A1.5 1.5 0 0 1 43.45 5.39 L37.45 27.39 A1.5 1.5 0 0 1 34.55 26.61 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cup">
    <path class="gap" d="M15 34 L17 13 A7 7 0 0 1 31 13 L33 34 Z"/>
    <path d="M15 34 L17 13 A7 7 0 0 1 31 13 L33 34 Z"/>
    <circle class="ko" cx="21" cy="14" r="1.7"/>
    <circle class="ko" cx="27" cy="14" r="1.7"/>
    <circle class="ko" cx="20" cy="21" r="1.7"/>
    <circle class="ko" cx="24" cy="18" r="1.7"/>
    <circle class="ko" cx="28" cy="21" r="1.7"/>
    <circle class="ko" cx="24" cy="25" r="1.7"/>
    </g>
    <g data-part="rim">
    <path class="gap" d="M14 33 H34 A4 4 0 0 1 38 37 V39 A4 4 0 0 1 34 43 H14 A4 4 0 0 1 10 39 V37 A4 4 0 0 1 14 33 Z"/>
    <path d="M14 33 H34 A4 4 0 0 1 38 37 V39 A4 4 0 0 1 34 43 H14 A4 4 0 0 1 10 39 V37 A4 4 0 0 1 14 33 Z"/>
    </g>
    <g data-part="needle">
    <path class="gap" d="M40.55 4.61 A1.5 1.5 0 0 1 43.45 5.39 L37.45 27.39 A1.5 1.5 0 0 1 34.55 26.61 Z"/>
    <path d="M40.55 4.61 A1.5 1.5 0 0 1 43.45 5.39 L37.45 27.39 A1.5 1.5 0 0 1 34.55 26.61 Z"/>
    </g>`,
  line: `
    <g data-part="cup">
    <path class="s" d="M15 34 L17 13 A7 7 0 0 1 31 13 L33 34 Z"/>
    <circle class="dot" cx="21" cy="14" r="1.44"/>
    <circle class="dot" cx="27" cy="14" r="1.44"/>
    <circle class="dot" cx="20" cy="21" r="1.44"/>
    <circle class="dot" cx="24" cy="18" r="1.44"/>
    <circle class="dot" cx="28" cy="21" r="1.44"/>
    <circle class="dot" cx="24" cy="25" r="1.44"/>
    </g>
    <g data-part="rim">
    <path class="s" d="M14 33 H34 A4 4 0 0 1 38 37 V39 A4 4 0 0 1 34 43 H14 A4 4 0 0 1 10 39 V37 A4 4 0 0 1 14 33 Z"/>
    </g>
    <g data-part="needle">
    <path class="s ac" d="M40.55 4.61 A1.5 1.5 0 0 1 43.45 5.39 L37.45 27.39 A1.5 1.5 0 0 1 34.55 26.61 Z"/>
    </g>`,
  pen: { 0: [33.2, 6.2], 7: [36.2, 6.2], 8: "M42 5 L36 27" },
  parts: { cup: null, rim: null, needle: null },
  motion: [
    { verb: "slide", part: "cup", by: [0, -3], hold: 50, sfx: "clink" },
  ],
};
