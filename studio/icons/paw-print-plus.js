// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "paw-print-plus", label: "Paw print plus", group: "Everyday actions", story: "Paw pads, plus spins in", color: "#F59E42", accent: "#5B7CFF",
  body: "creature", size: 0.2,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="toe1">
    <ellipse fill="#F59E42" cx="9.6" cy="22.8" rx="3.9" ry="5" transform="rotate(-28 9.6 22.8)"/>
    </g>
    <g data-part="toe2">
    <ellipse fill="#F59E42" cx="18.2" cy="12.8" rx="4" ry="5.3" transform="rotate(-8 18.2 12.8)"/>
    </g>
    <g data-part="toe3">
    <ellipse fill="#F59E42" cx="29.8" cy="12.8" rx="4" ry="5.3" transform="rotate(8 29.8 12.8)"/>
    </g>
    <g data-part="toe4">
    <ellipse fill="#F59E42" cx="38.4" cy="22.8" rx="3.9" ry="5" transform="rotate(28 38.4 22.8)"/>
    </g>
    <g data-part="pad">
    <path class="sh" d="M24 26 C29.8 26 34.5 31 34.5 36.2 C34.5 40.4 31.4 42.6 28.2 42 C26.6 41.7 25.3 41 24 41 C22.7 41 21.4 41.7 19.8 42 C16.6 42.6 13.5 40.4 13.5 36.2 C13.5 31 18.2 26 24 26 Z" fill="#C9741C" transform="translate(0 1.4)"/>
    <path d="M24 26 C29.8 26 34.5 31 34.5 36.2 C34.5 40.4 31.4 42.6 28.2 42 C26.6 41.7 25.3 41 24 41 C22.7 41 21.4 41.7 19.8 42 C16.6 42.6 13.5 40.4 13.5 36.2 C13.5 31 18.2 26 24 26 Z" fill="#F59E42"/>
    <ellipse class="hl" cx="20" cy="31" rx="2.6" ry="1.4" fill="#fff" opacity=".35" transform="rotate(-30 20 31)"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#5B7CFF"/>
    <path d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z" fill="#fff"/>
    <path d="M34.15 30.7 A1.45 1.45 0 0 1 37.05 30.7 L37.05 38.5 A1.45 1.45 0 0 1 34.15 38.5 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="toe1">
    <ellipse cx="9.6" cy="22.8" rx="3.9" ry="5" transform="rotate(-28 9.6 22.8)"/>
    </g>
    <g data-part="toe2">
    <ellipse cx="18.2" cy="12.8" rx="4" ry="5.3" transform="rotate(-8 18.2 12.8)"/>
    </g>
    <g data-part="toe3">
    <ellipse cx="29.8" cy="12.8" rx="4" ry="5.3" transform="rotate(8 29.8 12.8)"/>
    </g>
    <g data-part="toe4">
    <ellipse cx="38.4" cy="22.8" rx="3.9" ry="5" transform="rotate(28 38.4 22.8)"/>
    </g>
    <g data-part="pad">
    <path d="M24 26 C29.8 26 34.5 31 34.5 36.2 C34.5 40.4 31.4 42.6 28.2 42 C26.6 41.7 25.3 41 24 41 C22.7 41 21.4 41.7 19.8 42 C16.6 42.6 13.5 40.4 13.5 36.2 C13.5 31 18.2 26 24 26 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z"/>
    <path class="ko" d="M34.15 30.7 A1.45 1.45 0 0 1 37.05 30.7 L37.05 38.5 A1.45 1.45 0 0 1 34.15 38.5 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="toe1">
    <ellipse class="s" cx="9.6" cy="22.8" rx="3.6999999999999997" ry="4.8" transform="rotate(-28 9.6 22.8)"/>
    </g>
    <g data-part="toe2">
    <ellipse class="s" cx="18.2" cy="12.8" rx="3.8" ry="5.1" transform="rotate(-8 18.2 12.8)"/>
    </g>
    <g data-part="toe3">
    <ellipse class="s" cx="29.8" cy="12.8" rx="3.8" ry="5.1" transform="rotate(8 29.8 12.8)"/>
    </g>
    <g data-part="toe4">
    <ellipse class="s" cx="38.4" cy="22.8" rx="3.6999999999999997" ry="4.8" transform="rotate(28 38.4 22.8)"/>
    </g>
    <g data-part="pad">
    <path class="s" d="M24 26 C29.8 26 34.5 31 34.5 36.2 C34.5 40.4 31.4 42.6 28.2 42 C26.6 41.7 25.3 41 24 41 C22.7 41 21.4 41.7 19.8 42 C16.6 42.6 13.5 40.4 13.5 36.2 C13.5 31 18.2 26 24 26 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M31.7 34.6 L39.5 34.6 M35.6 30.7 L35.6 38.5"/>
    </g>`,
  pen: { 4: [54.2, 6.2], 5: [0.2, 6.2] },
  parts: { base: null, toe1: "base", toe2: "base", toe3: "base", toe4: "base", pad: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, -2.4], hold: 50, sfx: "step", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 520, sfx: "add", delay: 150 },
  ],
};
