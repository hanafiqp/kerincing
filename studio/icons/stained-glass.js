// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "stained-glass", label: "Stained glass", group: "Faith", story: "The sun paints the floor", color: "#8B5CF6", accent: "#FFBE2E",
  body: "glass", size: 2,
  glass: { front: ["frame"], back: [], top: ["panes", "panes2"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M8 45 V19 A16 16 0 0 1 40 19 V45 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M8 45 V19 A16 16 0 0 1 40 19 V45 Z" fill="#8B5CF6"/>
    </g>
    <g data-part="panes">
    <path class="sh" d="M22 9 V20 H12.4 A11.8 11.8 0 0 1 22 9 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M22 9 V20 H12.4 A11.8 11.8 0 0 1 22 9 Z" fill="#FFBE2E"/>
    <path class="sh" d="M26 27 H35.6 V40.6 H26 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M26 27 H35.6 V40.6 H26 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="panes2">
    <path class="sh" d="M26 9 V20 H35.6 A11.8 11.8 0 0 0 26 9 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M26 9 V20 H35.6 A11.8 11.8 0 0 0 26 9 Z" fill="#FF5263"/>
    <path class="sh" d="M12.4 27 H22 V40.6 H12.4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M12.4 27 H22 V40.6 H12.4 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M8 45 V19 A16 16 0 0 1 40 19 V45 Z"/>
    <path d="M8 45 V19 A16 16 0 0 1 40 19 V45 Z"/>
    </g>
    <g data-part="panes">
    <path class="gap" d="M22 9 V20 H12.4 A11.8 11.8 0 0 1 22 9 Z"/>
    <path d="M22 9 V20 H12.4 A11.8 11.8 0 0 1 22 9 Z"/>
    <path class="gap" d="M26 27 H35.6 V40.6 H26 Z"/>
    <path d="M26 27 H35.6 V40.6 H26 Z"/>
    </g>
    <g data-part="panes2">
    <path class="gap" d="M26 9 V20 H35.6 A11.8 11.8 0 0 0 26 9 Z"/>
    <path d="M26 9 V20 H35.6 A11.8 11.8 0 0 0 26 9 Z"/>
    <path class="gap" d="M12.4 27 H22 V40.6 H12.4 Z"/>
    <path d="M12.4 27 H22 V40.6 H12.4 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M8 45 V19 A16 16 0 0 1 40 19 V45 Z"/>
    </g>
    <g data-part="panes">
    <path class="s ac" d="M22 9 V20 H12.4 A11.8 11.8 0 0 1 22 9 Z"/>
    <path class="s ac" d="M26 27 H35.6 V40.6 H26 Z"/>
    </g>
    <g data-part="panes2">
    <path class="s ac" d="M26 9 V20 H35.6 A11.8 11.8 0 0 0 26 9 Z"/>
    <path class="s ac" d="M12.4 27 H22 V40.6 H12.4 Z"/>
    </g>`,
  pen: { 0: [64.4, 7.4] },
  parts: { frame: null, panes: null, panes2: null },
  motion: [
    { verb: "pop", part: "panes", scale: 1.06, sfx: "glow" },
  ],
};
