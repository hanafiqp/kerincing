// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "puppet-strings", label: "Puppet strings", group: "Play & wonders", story: "Dances on a thread", color: "#FF5263", accent: "#C98A3A",
  body: "wood", size: 0.3,
  glass: { front: ["doll"], back: ["bar"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bar">
    <path class="sh" d="M8 8.8 A2.8 2.8 0 0 1 8 3.2 L40 3.2 A2.8 2.8 0 0 1 40 8.8 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M8 8.8 A2.8 2.8 0 0 1 8 3.2 L40 3.2 A2.8 2.8 0 0 1 40 8.8 Z" fill="#C98A3A"/>
    </g>
    <g data-part="doll">
    <path class="sh" d="M18.4 20 A5.6 5.6 0 1 0 29.6 20 A5.6 5.6 0 1 0 18.4 20 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M18.4 20 A5.6 5.6 0 1 0 29.6 20 A5.6 5.6 0 1 0 18.4 20 Z" fill="#FF5263"/>
    <path class="sh" d="M18 27 H30 L32 37 H16 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M18 27 H30 L32 37 H16 Z" fill="#FF5263"/>
    <path class="sh" d="M18.3 27.48 A2 2 0 0 1 15.7 30.52 L8.7 24.52 A2 2 0 0 1 11.3 21.48 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M18.3 27.48 A2 2 0 0 1 15.7 30.52 L8.7 24.52 A2 2 0 0 1 11.3 21.48 Z" fill="#FF5263"/>
    <path class="sh" d="M32.3 30.52 A2 2 0 0 1 29.7 27.48 L36.7 21.48 A2 2 0 0 1 39.3 24.52 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M32.3 30.52 A2 2 0 0 1 29.7 27.48 L36.7 21.48 A2 2 0 0 1 39.3 24.52 Z" fill="#FF5263"/>
    <path class="sh" d="M17.88 36.4 A2.2 2.2 0 0 1 22.12 37.6 L20.12 44.6 A2.2 2.2 0 0 1 15.88 43.4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M17.88 36.4 A2.2 2.2 0 0 1 22.12 37.6 L20.12 44.6 A2.2 2.2 0 0 1 15.88 43.4 Z" fill="#FF5263"/>
    <path class="sh" d="M25.88 37.6 A2.2 2.2 0 0 1 30.12 36.4 L32.12 43.4 A2.2 2.2 0 0 1 27.88 44.6 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M25.88 37.6 A2.2 2.2 0 0 1 30.12 36.4 L32.12 43.4 A2.2 2.2 0 0 1 27.88 44.6 Z" fill="#FF5263"/>
    </g>
    <g data-part="strings">
    <path d="M11 8 L10 20 M37 8 L38 20" fill="none" stroke="#7C8DB5" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bar">
    <path class="gap" d="M8 8.8 A2.8 2.8 0 0 1 8 3.2 L40 3.2 A2.8 2.8 0 0 1 40 8.8 Z"/>
    <path d="M8 8.8 A2.8 2.8 0 0 1 8 3.2 L40 3.2 A2.8 2.8 0 0 1 40 8.8 Z"/>
    </g>
    <g data-part="doll">
    <path class="gap" d="M18.4 20 A5.6 5.6 0 1 0 29.6 20 A5.6 5.6 0 1 0 18.4 20 Z"/>
    <path d="M18.4 20 A5.6 5.6 0 1 0 29.6 20 A5.6 5.6 0 1 0 18.4 20 Z"/>
    <path class="gap" d="M18 27 H30 L32 37 H16 Z"/>
    <path d="M18 27 H30 L32 37 H16 Z"/>
    <path class="gap" d="M18.3 27.48 A2 2 0 0 1 15.7 30.52 L8.7 24.52 A2 2 0 0 1 11.3 21.48 Z"/>
    <path d="M18.3 27.48 A2 2 0 0 1 15.7 30.52 L8.7 24.52 A2 2 0 0 1 11.3 21.48 Z"/>
    <path class="gap" d="M32.3 30.52 A2 2 0 0 1 29.7 27.48 L36.7 21.48 A2 2 0 0 1 39.3 24.52 Z"/>
    <path d="M32.3 30.52 A2 2 0 0 1 29.7 27.48 L36.7 21.48 A2 2 0 0 1 39.3 24.52 Z"/>
    <path class="gap" d="M17.88 36.4 A2.2 2.2 0 0 1 22.12 37.6 L20.12 44.6 A2.2 2.2 0 0 1 15.88 43.4 Z"/>
    <path d="M17.88 36.4 A2.2 2.2 0 0 1 22.12 37.6 L20.12 44.6 A2.2 2.2 0 0 1 15.88 43.4 Z"/>
    <path class="gap" d="M25.88 37.6 A2.2 2.2 0 0 1 30.12 36.4 L32.12 43.4 A2.2 2.2 0 0 1 27.88 44.6 Z"/>
    <path d="M25.88 37.6 A2.2 2.2 0 0 1 30.12 36.4 L32.12 43.4 A2.2 2.2 0 0 1 27.88 44.6 Z"/>
    </g>
    <g data-part="strings">
    <path class="ko" d="M10.9 7.99 Q9.6 7.88 9.49 9.18 L8.71 18.59 Q8.6 19.88 9.9 19.99 L10.1 20.01 Q11.4 20.12 11.51 18.82 L12.29 9.41 Q12.4 8.12 11.1 8.01 Z"/>
    <path class="ko" d="M36.9 8.01 Q35.6 8.12 35.71 9.41 L36.49 18.82 Q36.6 20.12 37.9 20.01 L38.1 19.99 Q39.4 19.88 39.29 18.59 L38.51 9.18 Q38.4 7.88 37.1 7.99 Z"/>
    </g>`,
  line: `
    <g data-part="bar">
    <path class="s ac" d="M8 8.8 A2.8 2.8 0 0 1 8 3.2 L40 3.2 A2.8 2.8 0 0 1 40 8.8 Z"/>
    </g>
    <g data-part="doll">
    <path class="s" d="M18.4 20 A5.6 5.6 0 1 0 29.6 20 A5.6 5.6 0 1 0 18.4 20 Z"/>
    <path class="s" d="M18 27 H30 L32 37 H16 Z"/>
    <path class="s" d="M18.3 27.48 A2 2 0 0 1 15.7 30.52 L8.7 24.52 A2 2 0 0 1 11.3 21.48 Z"/>
    <path class="s" d="M32.3 30.52 A2 2 0 0 1 29.7 27.48 L36.7 21.48 A2 2 0 0 1 39.3 24.52 Z"/>
    <path class="s" d="M17.88 36.4 A2.2 2.2 0 0 1 22.12 37.6 L20.12 44.6 A2.2 2.2 0 0 1 15.88 43.4 Z"/>
    <path class="s" d="M25.88 37.6 A2.2 2.2 0 0 1 30.12 36.4 L32.12 43.4 A2.2 2.2 0 0 1 27.88 44.6 Z"/>
    </g>
    <g data-part="strings">
    <path d="M11 8 L10 20 M37 8 L38 20"/>
    </g>`,
  pen: { 0: "M6.7 6 L41.3 6", 3: "M17.38 29.33 L9.62 22.67", 4: "M30.62 29.33 L38.38 22.67", 5: "M20.19 36.33 L17.81 44.67", 6: "M27.81 36.33 L30.19 44.67" },
  parts: { bar: null, doll: null, strings: null },
  motion: [
    { verb: "slide", part: "doll", by: [0, -3], hold: 50, sfx: "click", beats: 2 },
  ],
};
