// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "lamp-table", label: "Lamp table", group: "Home & furniture", story: "Clicks on", color: "#FFBE2E", accent: "#7C8DB5",
  body: "cloth", size: 0.8,
  glass: { front: ["shade"], back: ["stand"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="stand">
    <path class="sh" d="M21.5 26 A2.5 2.5 0 0 1 26.5 26 L26.5 41 A2.5 2.5 0 0 1 21.5 41 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M21.5 26 A2.5 2.5 0 0 1 26.5 26 L26.5 41 A2.5 2.5 0 0 1 21.5 41 Z" fill="#7C8DB5"/>
    <path class="sh" d="M15.6 39 H32.4 A2.6 2.6 0 0 1 35 41.6 V42 A2.6 2.6 0 0 1 32.4 44.6 H15.6 A2.6 2.6 0 0 1 13 42 V41.6 A2.6 2.6 0 0 1 15.6 39 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M15.6 39 H32.4 A2.6 2.6 0 0 1 35 41.6 V42 A2.6 2.6 0 0 1 32.4 44.6 H15.6 A2.6 2.6 0 0 1 13 42 V41.6 A2.6 2.6 0 0 1 15.6 39 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="shade">
    <path class="sh" d="M16.4 4 H31.6 A2 2 0 0 1 33.4 5.4 L40 24 A2 2 0 0 1 38 26.6 H10 A2 2 0 0 1 8 24 L14.6 5.4 A2 2 0 0 1 16.4 4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M16.4 4 H31.6 A2 2 0 0 1 33.4 5.4 L40 24 A2 2 0 0 1 38 26.6 H10 A2 2 0 0 1 8 24 L14.6 5.4 A2 2 0 0 1 16.4 4 Z" fill="#FFBE2E"/>
    <path d="M20 10 L17 20.6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="stand">
    <path class="gap" d="M21.5 26 A2.5 2.5 0 0 1 26.5 26 L26.5 41 A2.5 2.5 0 0 1 21.5 41 Z"/>
    <path d="M21.5 26 A2.5 2.5 0 0 1 26.5 26 L26.5 41 A2.5 2.5 0 0 1 21.5 41 Z"/>
    <path class="gap" d="M15.6 39 H32.4 A2.6 2.6 0 0 1 35 41.6 V42 A2.6 2.6 0 0 1 32.4 44.6 H15.6 A2.6 2.6 0 0 1 13 42 V41.6 A2.6 2.6 0 0 1 15.6 39 Z"/>
    <path d="M15.6 39 H32.4 A2.6 2.6 0 0 1 35 41.6 V42 A2.6 2.6 0 0 1 32.4 44.6 H15.6 A2.6 2.6 0 0 1 13 42 V41.6 A2.6 2.6 0 0 1 15.6 39 Z"/>
    </g>
    <g data-part="shade">
    <path class="gap" d="M16.4 4 H31.6 A2 2 0 0 1 33.4 5.4 L40 24 A2 2 0 0 1 38 26.6 H10 A2 2 0 0 1 8 24 L14.6 5.4 A2 2 0 0 1 16.4 4 Z"/>
    <path d="M16.4 4 H31.6 A2 2 0 0 1 33.4 5.4 L40 24 A2 2 0 0 1 38 26.6 H10 A2 2 0 0 1 8 24 L14.6 5.4 A2 2 0 0 1 16.4 4 Z"/>
    <path class="ko" d="M19.88 9.97 Q18.44 9.56 18.03 11 L15.85 18.72 Q15.44 20.16 16.88 20.57 L17.12 20.63 Q18.56 21.04 18.97 19.6 L21.15 11.88 Q21.56 10.44 20.12 10.03 Z"/>
    </g>`,
  line: `
    <g data-part="stand">
    <path class="s ac" d="M21.5 26 A2.5 2.5 0 0 1 26.5 26 L26.5 41 A2.5 2.5 0 0 1 21.5 41 Z"/>
    <path class="s ac" d="M15.6 39 H32.4 A2.6 2.6 0 0 1 35 41.6 V42 A2.6 2.6 0 0 1 32.4 44.6 H15.6 A2.6 2.6 0 0 1 13 42 V41.6 A2.6 2.6 0 0 1 15.6 39 Z"/>
    </g>
    <g data-part="shade">
    <path class="s" d="M16.4 4 H31.6 A2 2 0 0 1 33.4 5.4 L40 24 A2 2 0 0 1 38 26.6 H10 A2 2 0 0 1 8 24 L14.6 5.4 A2 2 0 0 1 16.4 4 Z"/>
    <path d="M20 10 L17 20.6"/>
    </g>`,
  pen: { 0: "M24 25 L24 42", 1: "M33.7 41.8 L14.3 41.8", 2: [19.4, 6.8] },
  parts: { stand: null, shade: null },
  motion: [
    { verb: "pop", part: "shade", scale: 1.08, sfx: "click" },
  ],
};
