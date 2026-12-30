// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "biceps", label: "Biceps", group: "Body", story: "Flexes", color: "#FFB067",
  body: "creature", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="arm">
    <path class="sh" d="M8 5.4 C12 3 17.6 3.6 19.6 7 C21 9.6 19 13.6 15.6 14 L16.4 23.4 C20 19.4 26 17.6 31 19 C39 21.4 44.4 28 44.4 35 C44.4 42 38 44.4 29 44.4 C16 44.4 6 42 4.4 34 C3 26 4.4 14 5.4 9 C5.8 7.2 6.6 6.2 8 5.4 Z" fill="#c18759" transform="translate(0 1.6)"/>
    <path d="M8 5.4 C12 3 17.6 3.6 19.6 7 C21 9.6 19 13.6 15.6 14 L16.4 23.4 C20 19.4 26 17.6 31 19 C39 21.4 44.4 28 44.4 35 C44.4 42 38 44.4 29 44.4 C16 44.4 6 42 4.4 34 C3 26 4.4 14 5.4 9 C5.8 7.2 6.6 6.2 8 5.4 Z" fill="#FFB067"/>
    <path d="M19 31.4 L23.4 34 L28.4 33.4" fill="none" stroke="#c18759" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="arm">
    <path class="gap" d="M8 5.4 C12 3 17.6 3.6 19.6 7 C21 9.6 19 13.6 15.6 14 L16.4 23.4 C20 19.4 26 17.6 31 19 C39 21.4 44.4 28 44.4 35 C44.4 42 38 44.4 29 44.4 C16 44.4 6 42 4.4 34 C3 26 4.4 14 5.4 9 C5.8 7.2 6.6 6.2 8 5.4 Z"/>
    <path d="M8 5.4 C12 3 17.6 3.6 19.6 7 C21 9.6 19 13.6 15.6 14 L16.4 23.4 C20 19.4 26 17.6 31 19 C39 21.4 44.4 28 44.4 35 C44.4 42 38 44.4 29 44.4 C16 44.4 6 42 4.4 34 C3 26 4.4 14 5.4 9 C5.8 7.2 6.6 6.2 8 5.4 Z"/>
    <path class="ko" d="M18.93 31.51 Q18.12 32.89 19.5 33.7 L22.34 35.38 Q23.02 35.79 23.82 35.69 L27.02 35.31 Q28.61 35.12 28.42 33.53 L28.38 33.27 Q28.19 31.68 26.61 31.87 L24.57 32.12 Q23.78 32.21 23.09 31.81 L21.26 30.73 Q19.88 29.91 19.07 31.29 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="arm">
    <path class="s" d="M8 5.4 C12 3 17.6 3.6 19.6 7 C21 9.6 19 13.6 15.6 14 L16.4 23.4 C20 19.4 26 17.6 31 19 C39 21.4 44.4 28 44.4 35 C44.4 42 38 44.4 29 44.4 C16 44.4 6 42 4.4 34 C3 26 4.4 14 5.4 9 C5.8 7.2 6.6 6.2 8 5.4 Z"/>
    <path d="M19 31.4 L23.4 34 L28.4 33.4"/>
    </g>
    </g>`,
  pen: { 0: [44.6, 7.4] },
  parts: { all: null, arm: "all" },
  motion: [
    { verb: "pop", part: "all", scale: 1.1, sfx: "boing" },
  ],
};
