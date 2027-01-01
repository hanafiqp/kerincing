// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "kebaya", label: "Kebaya", group: "Indonesia", story: "Grandmother wore it better", color: "#FF5C93", accent: "#FFBE2E",
  body: "cloth", size: 0.5,
  glass: { front: ["jacket"], back: [], top: ["flowers", "pin"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="jacket">
    <path class="sh" d="M17 4 L24 15 L31 4 L41 9 L45 30 L38 32 L36 21 V43 L24 37 L12 43 V21 L10 32 L3 30 L7 9 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M17 4 L24 15 L31 4 L41 9 L45 30 L38 32 L36 21 V43 L24 37 L12 43 V21 L10 32 L3 30 L7 9 Z" fill="#FF5C93"/>
    </g>
    <g data-part="flowers">
    <circle cx="16" cy="24" r="2" fill="#fff"/>
    <circle cx="32" cy="24" r="2" fill="#fff"/>
    <circle cx="17" cy="33" r="2" fill="#fff"/>
    <circle cx="31" cy="33" r="2" fill="#fff"/>
    </g>
    <g data-part="pin">
    <path class="sh" d="M20.6 21 A3.4 3.4 0 1 0 27.4 21 A3.4 3.4 0 1 0 20.6 21 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M20.6 21 A3.4 3.4 0 1 0 27.4 21 A3.4 3.4 0 1 0 20.6 21 Z" fill="#FFBE2E"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="jacket">
    <path class="gap" d="M17 4 L24 15 L31 4 L41 9 L45 30 L38 32 L36 21 V43 L24 37 L12 43 V21 L10 32 L3 30 L7 9 Z"/>
    <path d="M17 4 L24 15 L31 4 L41 9 L45 30 L38 32 L36 21 V43 L24 37 L12 43 V21 L10 32 L3 30 L7 9 Z"/>
    </g>
    <g data-part="flowers">
    <circle class="ko" cx="16" cy="24" r="2"/>
    <circle class="ko" cx="32" cy="24" r="2"/>
    <circle class="ko" cx="17" cy="33" r="2"/>
    <circle class="ko" cx="31" cy="33" r="2"/>
    </g>
    <g data-part="pin">
    <path class="gap" d="M20.6 21 A3.4 3.4 0 1 0 27.4 21 A3.4 3.4 0 1 0 20.6 21 Z"/>
    <path d="M20.6 21 A3.4 3.4 0 1 0 27.4 21 A3.4 3.4 0 1 0 20.6 21 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="jacket">
    <path class="s" d="M17 4 L24 15 L31 4 L41 9 L45 30 L38 32 L36 21 V43 L24 37 L12 43 V21 L10 32 L3 30 L7 9 Z"/>
    </g>
    <g data-part="flowers">
    <circle class="dot" cx="16" cy="24" r="1.7"/>
    <circle class="dot" cx="32" cy="24" r="1.7"/>
    <circle class="dot" cx="17" cy="33" r="1.7"/>
    <circle class="dot" cx="31" cy="33" r="1.7"/>
    </g>
    <g data-part="pin">
    <path class="s ac" d="M20.6 21 A3.4 3.4 0 1 0 27.4 21 A3.4 3.4 0 1 0 20.6 21 Z"/>
    </g>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { all: null, jacket: "all", flowers: "all", pin: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 5], amp: 5, cycles: 2, tone: "none", sfx: "rustle" },
  ],
};
