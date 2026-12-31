// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "city-gate", label: "City gate", group: "Sights", story: "The old way in", color: "#D9794B", accent: "#4A90FF",
  body: "stone", size: 6,
  glass: { front: ["gate"], back: ["flags"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="flags">
    <path class="sh" d="M9 3 H17 L14.6 6.4 L17 9.6 H9 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M9 3 H17 L14.6 6.4 L17 9.6 H9 Z" fill="#4A90FF"/>
    <path class="sh" d="M35 3 H43 L40.6 6.4 L43 9.6 H35 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M35 3 H43 L40.6 6.4 L43 9.6 H35 Z" fill="#4A90FF"/>
    </g>
    <g data-part="gate">
    <path class="sh" d="M3.6 14 H9 V17 H14 V14 H19 V22 H29 V14 H34 V17 H39 V14 H44.4 V44 H31.6 V34 A7.6 7.6 0 0 0 16.4 34 V44 H3.6 Z" fill="#a55f44" transform="translate(0 1.6)"/>
    <path d="M3.6 14 H9 V17 H14 V14 H19 V22 H29 V14 H34 V17 H39 V14 H44.4 V44 H31.6 V34 A7.6 7.6 0 0 0 16.4 34 V44 H3.6 Z" fill="#D9794B"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="flags">
    <path class="gap" d="M9 3 H17 L14.6 6.4 L17 9.6 H9 Z"/>
    <path d="M9 3 H17 L14.6 6.4 L17 9.6 H9 Z"/>
    <path class="gap" d="M35 3 H43 L40.6 6.4 L43 9.6 H35 Z"/>
    <path d="M35 3 H43 L40.6 6.4 L43 9.6 H35 Z"/>
    </g>
    <g data-part="gate">
    <path class="gap" d="M3.6 14 H9 V17 H14 V14 H19 V22 H29 V14 H34 V17 H39 V14 H44.4 V44 H31.6 V34 A7.6 7.6 0 0 0 16.4 34 V44 H3.6 Z"/>
    <path d="M3.6 14 H9 V17 H14 V14 H19 V22 H29 V14 H34 V17 H39 V14 H44.4 V44 H31.6 V34 A7.6 7.6 0 0 0 16.4 34 V44 H3.6 Z"/>
    </g>`,
  line: `
    <g data-part="flags">
    <path class="s ac" d="M9 3 H17 L14.6 6.4 L17 9.6 H9 Z"/>
    <path class="s ac" d="M35 3 H43 L40.6 6.4 L43 9.6 H35 Z"/>
    </g>
    <g data-part="gate">
    <path class="s" d="M3.6 14 H9 V17 H14 V14 H19 V22 H29 V14 H34 V17 H39 V14 H44.4 V44 H31.6 V34 A7.6 7.6 0 0 0 16.4 34 V44 H3.6 Z"/>
    </g>`,
  pen: { 2: [72.2, 7.4] },
  parts: { flags: null, gate: null },
  motion: [
    { verb: "press", part: "gate", depth: 2, sfx: "chop" },
    { verb: "ring", part: "flags", pivot: [9, 10], amp: 6, cycles: 2, tone: "none", sfx: "none" },
  ],
};
