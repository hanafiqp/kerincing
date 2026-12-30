// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "fire-hydrant", label: "Fire hydrant", group: "Signs & safety", story: "Bursts open", color: "#FF5263", accent: "#FFBE2E",
  body: "metal", size: 6,
  glass: { front: ["body"], back: ["caps"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="caps">
    <path class="sh" d="M6.4 18 H9.6 A2.4 2.4 0 0 1 12 20.4 V25.6 A2.4 2.4 0 0 1 9.6 28 H6.4 A2.4 2.4 0 0 1 4 25.6 V20.4 A2.4 2.4 0 0 1 6.4 18 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M6.4 18 H9.6 A2.4 2.4 0 0 1 12 20.4 V25.6 A2.4 2.4 0 0 1 9.6 28 H6.4 A2.4 2.4 0 0 1 4 25.6 V20.4 A2.4 2.4 0 0 1 6.4 18 Z" fill="#FFBE2E"/>
    <path class="sh" d="M38.4 18 H41.6 A2.4 2.4 0 0 1 44 20.4 V25.6 A2.4 2.4 0 0 1 41.6 28 H38.4 A2.4 2.4 0 0 1 36 25.6 V20.4 A2.4 2.4 0 0 1 38.4 18 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M38.4 18 H41.6 A2.4 2.4 0 0 1 44 20.4 V25.6 A2.4 2.4 0 0 1 41.6 28 H38.4 A2.4 2.4 0 0 1 36 25.6 V20.4 A2.4 2.4 0 0 1 38.4 18 Z" fill="#FFBE2E"/>
    <path class="sh" d="M22.6 2.8 H25.4 A2 2 0 0 1 27.4 4.8 V6.8 A2 2 0 0 1 25.4 8.8 H22.6 A2 2 0 0 1 20.6 6.8 V4.8 A2 2 0 0 1 22.6 2.8 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M22.6 2.8 H25.4 A2 2 0 0 1 27.4 4.8 V6.8 A2 2 0 0 1 25.4 8.8 H22.6 A2 2 0 0 1 20.6 6.8 V4.8 A2 2 0 0 1 22.6 2.8 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M13 15 A11 9 0 0 1 35 15 V37 H38 A2 2 0 0 1 40 39 V44.4 H8 V39 A2 2 0 0 1 10 37 H13 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M13 15 A11 9 0 0 1 35 15 V37 H38 A2 2 0 0 1 40 39 V44.4 H8 V39 A2 2 0 0 1 10 37 H13 Z" fill="#FF5263"/>
    <path d="M19 24 A5 5 0 1 0 29 24 A5 5 0 1 0 19 24 Z" fill="#ffd9dd"/>
    <path d="M14.4 16 L33.6 16" fill="none" stroke="#c14256" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="caps">
    <path class="gap" d="M6.4 18 H9.6 A2.4 2.4 0 0 1 12 20.4 V25.6 A2.4 2.4 0 0 1 9.6 28 H6.4 A2.4 2.4 0 0 1 4 25.6 V20.4 A2.4 2.4 0 0 1 6.4 18 Z"/>
    <path d="M6.4 18 H9.6 A2.4 2.4 0 0 1 12 20.4 V25.6 A2.4 2.4 0 0 1 9.6 28 H6.4 A2.4 2.4 0 0 1 4 25.6 V20.4 A2.4 2.4 0 0 1 6.4 18 Z"/>
    <path class="gap" d="M38.4 18 H41.6 A2.4 2.4 0 0 1 44 20.4 V25.6 A2.4 2.4 0 0 1 41.6 28 H38.4 A2.4 2.4 0 0 1 36 25.6 V20.4 A2.4 2.4 0 0 1 38.4 18 Z"/>
    <path d="M38.4 18 H41.6 A2.4 2.4 0 0 1 44 20.4 V25.6 A2.4 2.4 0 0 1 41.6 28 H38.4 A2.4 2.4 0 0 1 36 25.6 V20.4 A2.4 2.4 0 0 1 38.4 18 Z"/>
    <path class="gap" d="M22.6 2.8 H25.4 A2 2 0 0 1 27.4 4.8 V6.8 A2 2 0 0 1 25.4 8.8 H22.6 A2 2 0 0 1 20.6 6.8 V4.8 A2 2 0 0 1 22.6 2.8 Z"/>
    <path d="M22.6 2.8 H25.4 A2 2 0 0 1 27.4 4.8 V6.8 A2 2 0 0 1 25.4 8.8 H22.6 A2 2 0 0 1 20.6 6.8 V4.8 A2 2 0 0 1 22.6 2.8 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M13 15 A11 9 0 0 1 35 15 V37 H38 A2 2 0 0 1 40 39 V44.4 H8 V39 A2 2 0 0 1 10 37 H13 Z"/>
    <path d="M13 15 A11 9 0 0 1 35 15 V37 H38 A2 2 0 0 1 40 39 V44.4 H8 V39 A2 2 0 0 1 10 37 H13 Z"/>
    <path class="ko" d="M19 24 A5 5 0 1 0 29 24 A5 5 0 1 0 19 24 Z"/>
    <path class="ko" d="M14.4 16.1 Q14.4 17.4 15.7 17.4 L32.3 17.4 Q33.6 17.4 33.6 16.1 L33.6 15.9 Q33.6 14.6 32.3 14.6 L15.7 14.6 Q14.4 14.6 14.4 15.9 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="caps">
    <path class="s ac" d="M6.4 18 H9.6 A2.4 2.4 0 0 1 12 20.4 V25.6 A2.4 2.4 0 0 1 9.6 28 H6.4 A2.4 2.4 0 0 1 4 25.6 V20.4 A2.4 2.4 0 0 1 6.4 18 Z"/>
    <path class="s ac" d="M38.4 18 H41.6 A2.4 2.4 0 0 1 44 20.4 V25.6 A2.4 2.4 0 0 1 41.6 28 H38.4 A2.4 2.4 0 0 1 36 25.6 V20.4 A2.4 2.4 0 0 1 38.4 18 Z"/>
    <path class="s ac" d="M22.6 2.8 H25.4 A2 2 0 0 1 27.4 4.8 V6.8 A2 2 0 0 1 25.4 8.8 H22.6 A2 2 0 0 1 20.6 6.8 V4.8 A2 2 0 0 1 22.6 2.8 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M13 15 A11 9 0 0 1 35 15 V37 H38 A2 2 0 0 1 40 39 V44.4 H8 V39 A2 2 0 0 1 10 37 H13 Z"/>
    <path class="s lt" d="M19 24 A5 5 0 1 0 29 24 A5 5 0 1 0 19 24 Z"/>
    <path d="M14.4 16 L33.6 16"/>
    </g>
    </g>`,
  pen: { 3: [66.8, 7.4] },
  parts: { all: null, caps: "all", body: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 44], style: "rattle", amp: 4, cycles: 3, tone: "none", sfx: "water" },
  ],
};
