// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "lobster", label: "Lobster", group: "Sea animals", story: "Clicks its claws", color: "#E8492E", accent: "#FF8A3D",
  body: "creature", size: 0.8,
  glass: { front: ["tail", "body"], back: ["claws"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="tail">
    <path class="sh" d="M17 26 H31 L30 32 H18 Z" fill="#b03b2f" transform="translate(0 1.6)"/>
    <path d="M17 26 H31 L30 32 H18 Z" fill="#E8492E"/>
    <path class="sh" d="M18.4 33.6 H29.6 L28.6 38 H19.4 Z" fill="#b03b2f" transform="translate(0 1.6)"/>
    <path d="M18.4 33.6 H29.6 L28.6 38 H19.4 Z" fill="#E8492E"/>
    <path class="sh" d="M24 38 L33 45 H15 Z" fill="#b03b2f" transform="translate(0 1.6)"/>
    <path d="M24 38 L33 45 H15 Z" fill="#E8492E"/>
    </g>
    <g data-part="claws">
    <path class="sh" d="M17 19 L9 17 C3 13 3 6 8 3 L10.4 9 L15 5 C18.6 9 18 13 16 15 L19.6 16.4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M17 19 L9 17 C3 13 3 6 8 3 L10.4 9 L15 5 C18.6 9 18 13 16 15 L19.6 16.4 Z" fill="#FF8A3D"/>
    <path class="sh" d="M31 19 L39 17 C45 13 45 6 40 3 L37.6 9 L33 5 C29.4 9 30 13 32 15 L28.4 16.4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M31 19 L39 17 C45 13 45 6 40 3 L37.6 9 L33 5 C29.4 9 30 13 32 15 L28.4 16.4 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M24 10 C29 10 32.4 14 32.4 19 C32.4 22 32 24 31 26.6 H17 C16 24 15.6 22 15.6 19 C15.6 14 19 10 24 10 Z" fill="#b03b2f" transform="translate(0 1.6)"/>
    <path d="M24 10 C29 10 32.4 14 32.4 19 C32.4 22 32 24 31 26.6 H17 C16 24 15.6 22 15.6 19 C15.6 14 19 10 24 10 Z" fill="#E8492E"/>
    <circle cx="20.4" cy="15.6" r="1.8" fill="#b03b2f"/>
    <circle cx="27.6" cy="15.6" r="1.8" fill="#b03b2f"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="tail">
    <path class="gap" d="M17 26 H31 L30 32 H18 Z"/>
    <path d="M17 26 H31 L30 32 H18 Z"/>
    <path class="gap" d="M18.4 33.6 H29.6 L28.6 38 H19.4 Z"/>
    <path d="M18.4 33.6 H29.6 L28.6 38 H19.4 Z"/>
    <path class="gap" d="M24 38 L33 45 H15 Z"/>
    <path d="M24 38 L33 45 H15 Z"/>
    </g>
    <g data-part="claws">
    <path class="gap" d="M17 19 L9 17 C3 13 3 6 8 3 L10.4 9 L15 5 C18.6 9 18 13 16 15 L19.6 16.4 Z"/>
    <path d="M17 19 L9 17 C3 13 3 6 8 3 L10.4 9 L15 5 C18.6 9 18 13 16 15 L19.6 16.4 Z"/>
    <path class="gap" d="M31 19 L39 17 C45 13 45 6 40 3 L37.6 9 L33 5 C29.4 9 30 13 32 15 L28.4 16.4 Z"/>
    <path d="M31 19 L39 17 C45 13 45 6 40 3 L37.6 9 L33 5 C29.4 9 30 13 32 15 L28.4 16.4 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M24 10 C29 10 32.4 14 32.4 19 C32.4 22 32 24 31 26.6 H17 C16 24 15.6 22 15.6 19 C15.6 14 19 10 24 10 Z"/>
    <path d="M24 10 C29 10 32.4 14 32.4 19 C32.4 22 32 24 31 26.6 H17 C16 24 15.6 22 15.6 19 C15.6 14 19 10 24 10 Z"/>
    <circle class="ko" cx="20.4" cy="15.6" r="1.8"/>
    <circle class="ko" cx="27.6" cy="15.6" r="1.8"/>
    </g>`,
  line: `
    <g data-part="tail">
    <path class="s" d="M17 26 H31 L30 32 H18 Z"/>
    <path class="s" d="M18.4 33.6 H29.6 L28.6 38 H19.4 Z"/>
    <path class="s" d="M24 38 L33 45 H15 Z"/>
    </g>
    <g data-part="claws">
    <path class="s ac" d="M17 19 L9 17 C3 13 3 6 8 3 L10.4 9 L15 5 C18.6 9 18 13 16 15 L19.6 16.4 Z"/>
    <path class="s ac" d="M31 19 L39 17 C45 13 45 6 40 3 L37.6 9 L33 5 C29.4 9 30 13 32 15 L28.4 16.4 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M24 10 C29 10 32.4 14 32.4 19 C32.4 22 32 24 31 26.6 H17 C16 24 15.6 22 15.6 19 C15.6 14 19 10 24 10 Z"/>
    <circle class="dot" cx="20.4" cy="15.6" r="1.53"/>
    <circle class="dot" cx="27.6" cy="15.6" r="1.53"/>
    </g>`,
  pen: { 3: [17.6, 5.6], 4: [17.6, 5.6] },
  parts: { tail: null, claws: null, body: null },
  motion: [
    { verb: "ring", part: "claws", pivot: [24, 30], style: "rattle", amp: 7, cycles: 3, tone: "none", sfx: "snip" },
    { verb: "slide", part: "tail", by: [0, 1.6], hold: 50, sfx: "none" },
  ],
};
