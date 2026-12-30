// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "anvil", label: "Anvil", group: "Tools", story: "Rings under the hammer", color: "#6C7BA8",
  body: "metal", size: 8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="anvil">
    <path class="sh" d="M3.4 10 H12 V8 H42 A2 2 0 0 1 44 10 V16 C36 17 32 21 32 27 H34 C37 30 39 33 39 37 V40 H13 V37 C13 33 15 30 18 27 H20 C20 24 18 21 14 20.4 C8 20 4 16 3.4 10 Z" fill="#546089" transform="translate(0 1.6)"/>
    <path d="M3.4 10 H12 V8 H42 A2 2 0 0 1 44 10 V16 C36 17 32 21 32 27 H34 C37 30 39 33 39 37 V40 H13 V37 C13 33 15 30 18 27 H20 C20 24 18 21 14 20.4 C8 20 4 16 3.4 10 Z" fill="#6C7BA8"/>
    <path d="M14 14.4 L36 14.4" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="anvil">
    <path class="gap" d="M3.4 10 H12 V8 H42 A2 2 0 0 1 44 10 V16 C36 17 32 21 32 27 H34 C37 30 39 33 39 37 V40 H13 V37 C13 33 15 30 18 27 H20 C20 24 18 21 14 20.4 C8 20 4 16 3.4 10 Z"/>
    <path d="M3.4 10 H12 V8 H42 A2 2 0 0 1 44 10 V16 C36 17 32 21 32 27 H34 C37 30 39 33 39 37 V40 H13 V37 C13 33 15 30 18 27 H20 C20 24 18 21 14 20.4 C8 20 4 16 3.4 10 Z"/>
    <path class="ko" d="M14 14.5 Q14 15.8 15.3 15.8 L34.7 15.8 Q36 15.8 36 14.5 L36 14.3 Q36 13 34.7 13 L15.3 13 Q14 13 14 14.3 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="anvil">
    <path class="s" d="M3.4 10 H12 V8 H42 A2 2 0 0 1 44 10 V16 C36 17 32 21 32 27 H34 C37 30 39 33 39 37 V40 H13 V37 C13 33 15 30 18 27 H20 C20 24 18 21 14 20.4 C8 20 4 16 3.4 10 Z"/>
    <path d="M14 14.4 L36 14.4"/>
    </g>
    </g>`,
  pen: { 0: [30.8, 7.4] },
  parts: { all: null, anvil: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2, sfx: "clink" },
  ],
};
