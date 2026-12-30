// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "foot", label: "Foot", group: "Body", story: "Toes wiggle", color: "#FFB067",
  body: "creature", size: 0.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="foot">
    <path class="sh" d="M17 13.4 C24 10.4 31 13.4 31 21 C31 26 28.6 28 28.6 33 C28.6 39.6 26.4 44.6 21.4 44.6 C16 44.6 14.4 40 15 35 C15.6 29 9.4 27 9.4 21 C9.4 17 12.6 15 17 13.4 Z" fill="#c18759" transform="translate(0 1.6)"/>
    <path d="M17 13.4 C24 10.4 31 13.4 31 21 C31 26 28.6 28 28.6 33 C28.6 39.6 26.4 44.6 21.4 44.6 C16 44.6 14.4 40 15 35 C15.6 29 9.4 27 9.4 21 C9.4 17 12.6 15 17 13.4 Z" fill="#FFB067"/>
    </g>
    <g data-part="toes">
    <path class="sh" d="M8.4 8.4 A5 5 0 1 0 18.4 8.4 A5 5 0 1 0 8.4 8.4 Z" fill="#c18759" transform="translate(0 1.6)"/>
    <path d="M8.4 8.4 A5 5 0 1 0 18.4 8.4 A5 5 0 1 0 8.4 8.4 Z" fill="#FFB067"/>
    <path class="sh" d="M18.6 6 A3.4 3.4 0 1 0 25.4 6 A3.4 3.4 0 1 0 18.6 6 Z" fill="#c18759" transform="translate(0 1.6)"/>
    <path d="M18.6 6 A3.4 3.4 0 1 0 25.4 6 A3.4 3.4 0 1 0 18.6 6 Z" fill="#FFB067"/>
    <path class="sh" d="M25.6 7.6 A3 3 0 1 0 31.6 7.6 A3 3 0 1 0 25.6 7.6 Z" fill="#c18759" transform="translate(0 1.6)"/>
    <path d="M25.6 7.6 A3 3 0 1 0 31.6 7.6 A3 3 0 1 0 25.6 7.6 Z" fill="#FFB067"/>
    <path class="sh" d="M30.9 11.4 A2.7 2.7 0 1 0 36.3 11.4 A2.7 2.7 0 1 0 30.9 11.4 Z" fill="#c18759" transform="translate(0 1.6)"/>
    <path d="M30.9 11.4 A2.7 2.7 0 1 0 36.3 11.4 A2.7 2.7 0 1 0 30.9 11.4 Z" fill="#FFB067"/>
    <path class="sh" d="M34 16.4 A2.4 2.4 0 1 0 38.8 16.4 A2.4 2.4 0 1 0 34 16.4 Z" fill="#c18759" transform="translate(0 1.6)"/>
    <path d="M34 16.4 A2.4 2.4 0 1 0 38.8 16.4 A2.4 2.4 0 1 0 34 16.4 Z" fill="#FFB067"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="foot">
    <path class="gap" d="M17 13.4 C24 10.4 31 13.4 31 21 C31 26 28.6 28 28.6 33 C28.6 39.6 26.4 44.6 21.4 44.6 C16 44.6 14.4 40 15 35 C15.6 29 9.4 27 9.4 21 C9.4 17 12.6 15 17 13.4 Z"/>
    <path d="M17 13.4 C24 10.4 31 13.4 31 21 C31 26 28.6 28 28.6 33 C28.6 39.6 26.4 44.6 21.4 44.6 C16 44.6 14.4 40 15 35 C15.6 29 9.4 27 9.4 21 C9.4 17 12.6 15 17 13.4 Z"/>
    </g>
    <g data-part="toes">
    <path class="gap" d="M8.4 8.4 A5 5 0 1 0 18.4 8.4 A5 5 0 1 0 8.4 8.4 Z"/>
    <path d="M8.4 8.4 A5 5 0 1 0 18.4 8.4 A5 5 0 1 0 8.4 8.4 Z"/>
    <path class="gap" d="M18.6 6 A3.4 3.4 0 1 0 25.4 6 A3.4 3.4 0 1 0 18.6 6 Z"/>
    <path d="M18.6 6 A3.4 3.4 0 1 0 25.4 6 A3.4 3.4 0 1 0 18.6 6 Z"/>
    <path class="gap" d="M25.6 7.6 A3 3 0 1 0 31.6 7.6 A3 3 0 1 0 25.6 7.6 Z"/>
    <path d="M25.6 7.6 A3 3 0 1 0 31.6 7.6 A3 3 0 1 0 25.6 7.6 Z"/>
    <path class="gap" d="M30.9 11.4 A2.7 2.7 0 1 0 36.3 11.4 A2.7 2.7 0 1 0 30.9 11.4 Z"/>
    <path d="M30.9 11.4 A2.7 2.7 0 1 0 36.3 11.4 A2.7 2.7 0 1 0 30.9 11.4 Z"/>
    <path class="gap" d="M34 16.4 A2.4 2.4 0 1 0 38.8 16.4 A2.4 2.4 0 1 0 34 16.4 Z"/>
    <path d="M34 16.4 A2.4 2.4 0 1 0 38.8 16.4 A2.4 2.4 0 1 0 34 16.4 Z"/>
    </g>`,
  line: `
    <g data-part="foot">
    <path class="s" d="M17 13.4 C24 10.4 31 13.4 31 21 C31 26 28.6 28 28.6 33 C28.6 39.6 26.4 44.6 21.4 44.6 C16 44.6 14.4 40 15 35 C15.6 29 9.4 27 9.4 21 C9.4 17 12.6 15 17 13.4 Z"/>
    </g>
    <g data-part="toes">
    <path class="s" d="M8.4 8.4 A5 5 0 1 0 18.4 8.4 A5 5 0 1 0 8.4 8.4 Z"/>
    <path class="s" d="M18.6 6 A3.4 3.4 0 1 0 25.4 6 A3.4 3.4 0 1 0 18.6 6 Z"/>
    <path class="s" d="M25.6 7.6 A3 3 0 1 0 31.6 7.6 A3 3 0 1 0 25.6 7.6 Z"/>
    <path class="s" d="M30.9 11.4 A2.7 2.7 0 1 0 36.3 11.4 A2.7 2.7 0 1 0 30.9 11.4 Z"/>
    <path class="s" d="M34 16.4 A2.4 2.4 0 1 0 38.8 16.4 A2.4 2.4 0 1 0 34 16.4 Z"/>
    </g>`,
  pen: { 0: [22.4, 6.4] },
  parts: { foot: null, toes: null },
  motion: [
    { verb: "slide", part: "toes", by: [0, -2.4], hold: 50, sfx: "squish" },
  ],
};
