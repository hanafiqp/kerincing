// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "baby-bath", label: "Baby bath", group: "Baby", story: "Splash, splash", color: "#16B8C4", accent: "#FFBE2E",
  body: "plastic", size: 0.6,
  glass: { front: ["bubbles", "tub", "feet"], back: ["duck"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="duck">
    <path class="sh" d="M13 20 C10 20 8 17 9 13.6 C10 10 15 9 17.6 12 C19 14 18.6 17 21 17.6 C23 18 25 17 27 15 C28 20 26 24 22 24 H14 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M13 20 C10 20 8 17 9 13.6 C10 10 15 9 17.6 12 C19 14 18.6 17 21 17.6 C23 18 25 17 27 15 C28 20 26 24 22 24 H14 Z" fill="#FFBE2E"/>
    <circle cx="14" cy="14" r="1.5" fill="#26315C"/>
    </g>
    <g data-part="bubbles">
    <path class="sh" d="M28.6 15 A4.4 4.4 0 1 0 37.4 15 A4.4 4.4 0 1 0 28.6 15 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M28.6 15 A4.4 4.4 0 1 0 37.4 15 A4.4 4.4 0 1 0 28.6 15 Z" fill="#4A90FF"/>
    <path class="sh" d="M36 8 A3 3 0 1 0 42 8 A3 3 0 1 0 36 8 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M36 8 A3 3 0 1 0 42 8 A3 3 0 1 0 36 8 Z" fill="#4A90FF"/>
    </g>
    <g data-part="tub">
    <path class="sh" d="M3 23 H45 C45 34 40 40 33 40 H15 C8 40 3 34 3 23 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M3 23 H45 C45 34 40 40 33 40 H15 C8 40 3 34 3 23 Z" fill="#16B8C4"/>
    <path d="M11 30 L20 30" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="feet">
    <path class="sh" d="M12 43 A2 2 0 0 1 16 43 L16 44 A2 2 0 0 1 12 44 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M12 43 A2 2 0 0 1 16 43 L16 44 A2 2 0 0 1 12 44 Z" fill="#FFBE2E"/>
    <path class="sh" d="M32 43 A2 2 0 0 1 36 43 L36 44 A2 2 0 0 1 32 44 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M32 43 A2 2 0 0 1 36 43 L36 44 A2 2 0 0 1 32 44 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="duck">
    <path class="gap" d="M13 20 C10 20 8 17 9 13.6 C10 10 15 9 17.6 12 C19 14 18.6 17 21 17.6 C23 18 25 17 27 15 C28 20 26 24 22 24 H14 Z"/>
    <path d="M13 20 C10 20 8 17 9 13.6 C10 10 15 9 17.6 12 C19 14 18.6 17 21 17.6 C23 18 25 17 27 15 C28 20 26 24 22 24 H14 Z"/>
    <circle class="ko" cx="14" cy="14" r="1.5"/>
    </g>
    <g data-part="bubbles">
    <path class="gap" d="M28.6 15 A4.4 4.4 0 1 0 37.4 15 A4.4 4.4 0 1 0 28.6 15 Z"/>
    <path d="M28.6 15 A4.4 4.4 0 1 0 37.4 15 A4.4 4.4 0 1 0 28.6 15 Z"/>
    <path class="gap" d="M36 8 A3 3 0 1 0 42 8 A3 3 0 1 0 36 8 Z"/>
    <path d="M36 8 A3 3 0 1 0 42 8 A3 3 0 1 0 36 8 Z"/>
    </g>
    <g data-part="tub">
    <path class="gap" d="M3 23 H45 C45 34 40 40 33 40 H15 C8 40 3 34 3 23 Z"/>
    <path d="M3 23 H45 C45 34 40 40 33 40 H15 C8 40 3 34 3 23 Z"/>
    <path class="ko" d="M11 30.13 Q11 31.73 12.6 31.73 L18.4 31.73 Q20 31.73 20 30.13 L20 29.87 Q20 28.27 18.4 28.27 L12.6 28.27 Q11 28.27 11 29.87 Z"/>
    </g>
    <g data-part="feet">
    <path class="gap" d="M12 43 A2 2 0 0 1 16 43 L16 44 A2 2 0 0 1 12 44 Z"/>
    <path d="M12 43 A2 2 0 0 1 16 43 L16 44 A2 2 0 0 1 12 44 Z"/>
    <path class="gap" d="M32 43 A2 2 0 0 1 36 43 L36 44 A2 2 0 0 1 32 44 Z"/>
    <path d="M32 43 A2 2 0 0 1 36 43 L36 44 A2 2 0 0 1 32 44 Z"/>
    </g>`,
  line: `
    <g data-part="duck">
    <path class="s ac" d="M13 20 C10 20 8 17 9 13.6 C10 10 15 9 17.6 12 C19 14 18.6 17 21 17.6 C23 18 25 17 27 15 C28 20 26 24 22 24 H14 Z"/>
    <circle class="dot" cx="14" cy="14" r="1.3"/>
    </g>
    <g data-part="bubbles">
    <path class="s ac" d="M28.6 15 A4.4 4.4 0 1 0 37.4 15 A4.4 4.4 0 1 0 28.6 15 Z"/>
    <path class="s ac" d="M36 8 A3 3 0 1 0 42 8 A3 3 0 1 0 36 8 Z"/>
    </g>
    <g data-part="tub">
    <path class="s" d="M3 23 H45 C45 34 40 40 33 40 H15 C8 40 3 34 3 23 Z"/>
    <path d="M11 30 L20 30"/>
    </g>
    <g data-part="feet">
    <path class="s ac" d="M12 43 A2 2 0 0 1 16 43 L16 44 A2 2 0 0 1 12 44 Z"/>
    <path class="s ac" d="M32 43 A2 2 0 0 1 36 43 L36 44 A2 2 0 0 1 32 44 Z"/>
    </g>`,
  pen: { 4: [44, 7.3], 6: "M14 42.5 L14 44.5", 7: "M34 42.5 L34 44.5" },
  parts: { duck: null, bubbles: null, tub: null, feet: null },
  motion: [
    { verb: "slide", part: "bubbles", by: [0, -3], hold: 50, sfx: "bubble" },
    { verb: "ring", part: "duck", pivot: [18, 24], amp: 7, cycles: 2, tone: "none", sfx: "none" },
  ],
};
