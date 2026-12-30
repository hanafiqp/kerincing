// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "lava-lamp", label: "Lava lamp", group: "Home & furniture", story: "Blobs rise and fall", color: "#FF5C93", accent: "#8B5CF6",
  body: "glass", size: 1,
  glass: { front: ["glass"], back: ["ends"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="ends">
    <path class="sh" d="M19 3.6 H29 L31 11 H17 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M19 3.6 H29 L31 11 H17 Z" fill="#8B5CF6"/>
    <path class="sh" d="M14 34 H34 L37 44.4 H11 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M14 34 H34 L37 44.4 H11 Z" fill="#8B5CF6"/>
    </g>
    <g data-part="glass">
    <path class="sh" d="M16.6 12.6 H31.4 L35 32.4 H13 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M16.6 12.6 H31.4 L35 32.4 H13 Z" fill="#FF5C93"/>
    <circle cx="24" cy="18" r="2.4" fill="#fff"/>
    <circle cx="21" cy="26.4" r="3" fill="#fff"/>
    <circle cx="28.4" cy="24.4" r="1.8" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="ends">
    <path class="gap" d="M19 3.6 H29 L31 11 H17 Z"/>
    <path d="M19 3.6 H29 L31 11 H17 Z"/>
    <path class="gap" d="M14 34 H34 L37 44.4 H11 Z"/>
    <path d="M14 34 H34 L37 44.4 H11 Z"/>
    </g>
    <g data-part="glass">
    <path class="gap" d="M16.6 12.6 H31.4 L35 32.4 H13 Z"/>
    <path d="M16.6 12.6 H31.4 L35 32.4 H13 Z"/>
    <circle class="ko" cx="24" cy="18" r="2.4"/>
    <circle class="ko" cx="21" cy="26.4" r="3"/>
    <circle class="ko" cx="28.4" cy="24.4" r="1.8"/>
    </g>`,
  line: `
    <g data-part="ends">
    <path class="s ac" d="M19 3.6 H29 L31 11 H17 Z"/>
    <path class="s ac" d="M14 34 H34 L37 44.4 H11 Z"/>
    </g>
    <g data-part="glass">
    <path class="s" d="M16.6 12.6 H31.4 L35 32.4 H13 Z"/>
    <circle class="dot" cx="24" cy="18" r="2.04"/>
    <circle class="dot" cx="21" cy="26.4" r="2.55"/>
    <circle class="dot" cx="28.4" cy="24.4" r="1.53"/>
    </g>`,
  pen: { 1: [32.6, 6.2], 2: [18.2, 6.2] },
  parts: { ends: null, glass: null },
  motion: [
    { verb: "pop", part: "glass", scale: 1.04, sfx: "bubble", duration: 900 },
  ],
};
