// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "face-annoyed", label: "Face annoyed", group: "Faces", story: "Rolls its eyes", color: "#FFA940",
  body: "creature", size: 1.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="head">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#c1823c" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#FFA940"/>
    </g>
    <g data-part="eyes">
    <path d="M12.4 17.4 L20.4 17.4 M27.6 17.4 L35.6 17.4" fill="none" stroke="#5B3306" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="17.6" cy="20.6" r="2.6" fill="#5B3306"/>
    <circle cx="32.8" cy="20.6" r="2.6" fill="#5B3306"/>
    </g>
    <g data-part="mouth">
    <path d="M18 33 L30 31" fill="none" stroke="#5B3306" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="head">
    <path class="gap" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    <path class="ko" d="M12.4 17.54 Q12.4 19.24 14.1 19.24 L18.7 19.24 Q20.4 19.24 20.4 17.54 L20.4 17.26 Q20.4 15.56 18.7 15.56 L14.1 15.56 Q12.4 15.56 12.4 17.26 Z"/>
    <path class="ko" d="M27.6 17.54 Q27.6 19.24 29.3 19.24 L33.9 19.24 Q35.6 19.24 35.6 17.54 L35.6 17.26 Q35.6 15.56 33.9 15.56 L29.3 15.56 Q27.6 15.56 27.6 17.26 Z"/>
    <circle class="ko" cx="17.6" cy="20.6" r="2.6"/>
    <circle class="ko" cx="32.8" cy="20.6" r="2.6"/>
    </g>
    <g data-part="mouth">
    <path class="ko" d="M18.02 33.13 Q18.3 34.81 19.98 34.53 L28.62 33.09 Q30.3 32.81 30.02 31.13 L29.98 30.87 Q29.7 29.19 28.02 29.47 L19.38 30.91 Q17.7 31.19 17.98 32.87 Z"/>
    </g>`,
  line: `
    <g data-part="head">
    <path class="s" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    <path d="M12.4 17.4 L20.4 17.4 M27.6 17.4 L35.6 17.4"/>
    <circle class="dot" cx="17.6" cy="20.6" r="2.21"/>
    <circle class="dot" cx="32.8" cy="20.6" r="2.21"/>
    </g>
    <g data-part="mouth">
    <path d="M18 33 L30 31"/>
    </g>`,
  pen: { 0: [72.2, 7.4] },
  parts: { head: null, eyes: null, mouth: null },
  motion: [
    { verb: "slide", part: "eyes", by: [2.6, 0], hold: 300, sfx: "shrink" },
  ],
};
