// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pajamas", label: "Pajamas", group: "Clothing", story: "Ready for bed", color: "#8B5CF6", accent: "#FF5C93",
  body: "cloth", size: 0.4,
  glass: { front: ["top"], back: ["pants"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="top">
    <path class="sh" d="M16 4 L24 9 L32 4 L42 9 L44 21 L36 23 V28 H12 V23 L4 21 L6 9 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M16 4 L24 9 L32 4 L42 9 L44 21 L36 23 V28 H12 V23 L4 21 L6 9 Z" fill="#8B5CF6"/>
    <circle cx="24" cy="15" r="1.7" fill="#fff"/>
    <circle cx="24" cy="21" r="1.7" fill="#fff"/>
    </g>
    <g data-part="pants">
    <path class="sh" d="M12 30 H36 L37 44.4 H27 L24 36 L21 44.4 H11 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M12 30 H36 L37 44.4 H27 L24 36 L21 44.4 H11 Z" fill="#FF5C93"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="top">
    <path class="gap" d="M16 4 L24 9 L32 4 L42 9 L44 21 L36 23 V28 H12 V23 L4 21 L6 9 Z"/>
    <path d="M16 4 L24 9 L32 4 L42 9 L44 21 L36 23 V28 H12 V23 L4 21 L6 9 Z"/>
    <circle class="ko" cx="24" cy="15" r="1.7"/>
    <circle class="ko" cx="24" cy="21" r="1.7"/>
    </g>
    <g data-part="pants">
    <path class="gap" d="M12 30 H36 L37 44.4 H27 L24 36 L21 44.4 H11 Z"/>
    <path d="M12 30 H36 L37 44.4 H27 L24 36 L21 44.4 H11 Z"/>
    </g>`,
  line: `
    <g data-part="top">
    <path class="s" d="M16 4 L24 9 L32 4 L42 9 L44 21 L36 23 V28 H12 V23 L4 21 L6 9 Z"/>
    <circle class="dot" cx="24" cy="15" r="1.44"/>
    <circle class="dot" cx="24" cy="21" r="1.44"/>
    </g>
    <g data-part="pants">
    <path class="s ac" d="M12 30 H36 L37 44.4 H27 L24 36 L21 44.4 H11 Z"/>
    </g>`,
  pen: { 0: [20.6, 7.4] },
  parts: { top: null, pants: null },
  motion: [
    { verb: "slide", part: "top", by: [0, 2], hold: 50, sfx: "music" },
    { verb: "slide", part: "pants", by: [0, 1.4], hold: 50, sfx: "none", delay: 70 },
  ],
};
