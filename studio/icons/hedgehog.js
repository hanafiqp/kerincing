// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hedgehog", label: "Hedgehog", group: "Wild animals", story: "Curls into spikes", color: "#8A6A5A", accent: "#F0C08A",
  body: "creature", size: 0.8,
  glass: { front: ["spikes"], back: ["face", "feet"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="spikes">
    <path class="sh" d="M4 33 L6.6 28 L3.6 24 L9 21.4 L8 16 L13.6 15.4 L14.4 9.6 L20 11.4 L23.4 6.6 L27.4 11.4 L33 10 L34 16 C37 20 38 28 34 36 H8 Z" fill="#6a544f" transform="translate(0 1.6)"/>
    <path d="M4 33 L6.6 28 L3.6 24 L9 21.4 L8 16 L13.6 15.4 L14.4 9.6 L20 11.4 L23.4 6.6 L27.4 11.4 L33 10 L34 16 C37 20 38 28 34 36 H8 Z" fill="#8A6A5A"/>
    </g>
    <g data-part="face">
    <path class="sh" d="M30 18.6 C38 19 41.4 26 45 30 A2 2 0 0 1 44 33.4 L37 37.4 H12 A3.4 3.4 0 0 1 12 30.6 C22 30.6 27 27 30 18.6 Z" fill="#b69373" transform="translate(0 1.6)"/>
    <path d="M30 18.6 C38 19 41.4 26 45 30 A2 2 0 0 1 44 33.4 L37 37.4 H12 A3.4 3.4 0 0 1 12 30.6 C22 30.6 27 27 30 18.6 Z" fill="#F0C08A"/>
    <circle cx="35.4" cy="26.4" r="1.8" fill="#b69373"/>
    <circle cx="43.4" cy="31" r="2" fill="#b69373"/>
    </g>
    <g data-part="feet">
    <path class="sh" d="M14 42.3 A2.3 2.3 0 0 1 14 37.7 L19 37.7 A2.3 2.3 0 0 1 19 42.3 Z" fill="#b69373" transform="translate(0 1.6)"/>
    <path d="M14 42.3 A2.3 2.3 0 0 1 14 37.7 L19 37.7 A2.3 2.3 0 0 1 19 42.3 Z" fill="#F0C08A"/>
    <path class="sh" d="M29 42.3 A2.3 2.3 0 0 1 29 37.7 L34 37.7 A2.3 2.3 0 0 1 34 42.3 Z" fill="#b69373" transform="translate(0 1.6)"/>
    <path d="M29 42.3 A2.3 2.3 0 0 1 29 37.7 L34 37.7 A2.3 2.3 0 0 1 34 42.3 Z" fill="#F0C08A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="spikes">
    <path class="gap" d="M4 33 L6.6 28 L3.6 24 L9 21.4 L8 16 L13.6 15.4 L14.4 9.6 L20 11.4 L23.4 6.6 L27.4 11.4 L33 10 L34 16 C37 20 38 28 34 36 H8 Z"/>
    <path d="M4 33 L6.6 28 L3.6 24 L9 21.4 L8 16 L13.6 15.4 L14.4 9.6 L20 11.4 L23.4 6.6 L27.4 11.4 L33 10 L34 16 C37 20 38 28 34 36 H8 Z"/>
    </g>
    <g data-part="face">
    <path class="gap" d="M30 18.6 C38 19 41.4 26 45 30 A2 2 0 0 1 44 33.4 L37 37.4 H12 A3.4 3.4 0 0 1 12 30.6 C22 30.6 27 27 30 18.6 Z"/>
    <path d="M30 18.6 C38 19 41.4 26 45 30 A2 2 0 0 1 44 33.4 L37 37.4 H12 A3.4 3.4 0 0 1 12 30.6 C22 30.6 27 27 30 18.6 Z"/>
    <circle class="ko" cx="35.4" cy="26.4" r="1.8"/>
    <circle class="ko" cx="43.4" cy="31" r="2"/>
    </g>
    <g data-part="feet">
    <path class="gap" d="M14 42.3 A2.3 2.3 0 0 1 14 37.7 L19 37.7 A2.3 2.3 0 0 1 19 42.3 Z"/>
    <path d="M14 42.3 A2.3 2.3 0 0 1 14 37.7 L19 37.7 A2.3 2.3 0 0 1 19 42.3 Z"/>
    <path class="gap" d="M29 42.3 A2.3 2.3 0 0 1 29 37.7 L34 37.7 A2.3 2.3 0 0 1 34 42.3 Z"/>
    <path d="M29 42.3 A2.3 2.3 0 0 1 29 37.7 L34 37.7 A2.3 2.3 0 0 1 34 42.3 Z"/>
    </g>`,
  line: `
    <g data-part="spikes">
    <path class="s" d="M4 33 L6.6 28 L3.6 24 L9 21.4 L8 16 L13.6 15.4 L14.4 9.6 L20 11.4 L23.4 6.6 L27.4 11.4 L33 10 L34 16 C37 20 38 28 34 36 H8 Z"/>
    </g>
    <g data-part="face">
    <path class="s ac" d="M30 18.6 C38 19 41.4 26 45 30 A2 2 0 0 1 44 33.4 L37 37.4 H12 A3.4 3.4 0 0 1 12 30.6 C22 30.6 27 27 30 18.6 Z"/>
    <circle class="dot" cx="35.4" cy="26.4" r="1.53"/>
    <circle class="dot" cx="43.4" cy="31" r="1.7"/>
    </g>
    <g data-part="feet">
    <path class="s ac" d="M14 42.3 A2.3 2.3 0 0 1 14 37.7 L19 37.7 A2.3 2.3 0 0 1 19 42.3 Z"/>
    <path class="s ac" d="M29 42.3 A2.3 2.3 0 0 1 29 37.7 L34 37.7 A2.3 2.3 0 0 1 34 42.3 Z"/>
    </g>`,
  pen: { 1: [82.4, 6.6], 4: "M13.2 40 L19.8 40", 5: "M28.2 40 L34.8 40" },
  parts: { spikes: null, face: null, feet: null },
  motion: [
    { verb: "pop", part: "spikes", scale: 1.1, sfx: "rasp" },
  ],
};
