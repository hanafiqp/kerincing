// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chess-king", label: "Chess king", group: "Dice & chess", story: "Tips over: checkmate", color: "#8B5CF6", accent: "#C98A3A",
  body: "wood", size: 0.5,
  glass: { front: ["top"], back: ["foot"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="foot">
    <path class="sh" d="M12 37 H36 A3 3 0 0 1 39 40 V41.6 A3 3 0 0 1 36 44.6 H12 A3 3 0 0 1 9 41.6 V40 A3 3 0 0 1 12 37 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M12 37 H36 A3 3 0 0 1 39 40 V41.6 A3 3 0 0 1 36 44.6 H12 A3 3 0 0 1 9 41.6 V40 A3 3 0 0 1 12 37 Z" fill="#C98A3A"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M22.1 3.4 A1.9 1.9 0 0 1 25.9 3.4 L25.9 13 A1.9 1.9 0 0 1 22.1 13 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M22.1 3.4 A1.9 1.9 0 0 1 25.9 3.4 L25.9 13 A1.9 1.9 0 0 1 22.1 13 Z" fill="#8B5CF6"/>
    <path class="sh" d="M19.6 9.3 A1.9 1.9 0 0 1 19.6 5.5 L28.4 5.5 A1.9 1.9 0 0 1 28.4 9.3 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M19.6 9.3 A1.9 1.9 0 0 1 19.6 5.5 L28.4 5.5 A1.9 1.9 0 0 1 28.4 9.3 Z" fill="#8B5CF6"/>
    <path class="sh" d="M24 13.4 C27 10.6 40 10 41 19 C41.4 25.6 36.4 29 34.4 36.4 H13.6 C11.6 29 6.6 25.6 7 19 C8 10 21 10.6 24 13.4 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M24 13.4 C27 10.6 40 10 41 19 C41.4 25.6 36.4 29 34.4 36.4 H13.6 C11.6 29 6.6 25.6 7 19 C8 10 21 10.6 24 13.4 Z" fill="#8B5CF6"/>
    <path d="M24 19 L24 31" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="foot">
    <path class="gap" d="M12 37 H36 A3 3 0 0 1 39 40 V41.6 A3 3 0 0 1 36 44.6 H12 A3 3 0 0 1 9 41.6 V40 A3 3 0 0 1 12 37 Z"/>
    <path d="M12 37 H36 A3 3 0 0 1 39 40 V41.6 A3 3 0 0 1 36 44.6 H12 A3 3 0 0 1 9 41.6 V40 A3 3 0 0 1 12 37 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M22.1 3.4 A1.9 1.9 0 0 1 25.9 3.4 L25.9 13 A1.9 1.9 0 0 1 22.1 13 Z"/>
    <path d="M22.1 3.4 A1.9 1.9 0 0 1 25.9 3.4 L25.9 13 A1.9 1.9 0 0 1 22.1 13 Z"/>
    <path class="gap" d="M19.6 9.3 A1.9 1.9 0 0 1 19.6 5.5 L28.4 5.5 A1.9 1.9 0 0 1 28.4 9.3 Z"/>
    <path d="M19.6 9.3 A1.9 1.9 0 0 1 19.6 5.5 L28.4 5.5 A1.9 1.9 0 0 1 28.4 9.3 Z"/>
    <path class="gap" d="M24 13.4 C27 10.6 40 10 41 19 C41.4 25.6 36.4 29 34.4 36.4 H13.6 C11.6 29 6.6 25.6 7 19 C8 10 21 10.6 24 13.4 Z"/>
    <path d="M24 13.4 C27 10.6 40 10 41 19 C41.4 25.6 36.4 29 34.4 36.4 H13.6 C11.6 29 6.6 25.6 7 19 C8 10 21 10.6 24 13.4 Z"/>
    <path class="ko" d="M23.9 19 Q22.6 19 22.6 20.3 L22.6 29.7 Q22.6 31 23.9 31 L24.1 31 Q25.4 31 25.4 29.7 L25.4 20.3 Q25.4 19 24.1 19 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="foot">
    <path class="s ac" d="M12 37 H36 A3 3 0 0 1 39 40 V41.6 A3 3 0 0 1 36 44.6 H12 A3 3 0 0 1 9 41.6 V40 A3 3 0 0 1 12 37 Z"/>
    </g>
    <g data-part="top">
    <path class="s" d="M22.1 3.4 A1.9 1.9 0 0 1 25.9 3.4 L25.9 13 A1.9 1.9 0 0 1 22.1 13 Z"/>
    <path class="s" d="M19.6 9.3 A1.9 1.9 0 0 1 19.6 5.5 L28.4 5.5 A1.9 1.9 0 0 1 28.4 9.3 Z"/>
    <path class="s" d="M24 13.4 C27 10.6 40 10 41 19 C41.4 25.6 36.4 29 34.4 36.4 H13.6 C11.6 29 6.6 25.6 7 19 C8 10 21 10.6 24 13.4 Z"/>
    <path d="M24 19 L24 31"/>
    </g>
    </g>`,
  pen: { 0: "M37.7 40.8 L10.3 40.8", 1: "M24 3 L24 13.4", 2: "M19.2 7.4 L28.8 7.4", 3: [14.6, 7] },
  parts: { all: null, foot: "all", top: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [12, 42], amp: 14, cycles: 1, tone: "none", sfx: "brass" },
  ],
};
