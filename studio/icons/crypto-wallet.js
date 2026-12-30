// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "crypto-wallet", label: "Crypto wallet", group: "Money", story: "Signs the transfer", color: "#8B5CF6", accent: "#FFBE2E",
  body: "leather", size: 0.3,
  glass: { front: ["wallet"], back: ["coin"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="coin">
    <path class="sh" d="M22 11 A8 8 0 1 0 38 11 A8 8 0 1 0 22 11 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M22 11 A8 8 0 1 0 38 11 A8 8 0 1 0 22 11 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="wallet">
    <path class="sh" d="M4 17 A4 4 0 0 1 8 13 H39 A4 4 0 0 1 43 17 V39 A4 4 0 0 1 39 43 H8 A4 4 0 0 1 4 39 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M4 17 A4 4 0 0 1 8 13 H39 A4 4 0 0 1 43 17 V39 A4 4 0 0 1 39 43 H8 A4 4 0 0 1 4 39 Z" fill="#8B5CF6"/>
    <path d="M31 23 H44.6 V33 H31 A5 5 0 0 1 31 23 Z" fill="#e5dbfd"/>
    <circle cx="33" cy="28" r="1.7" fill="#6b49c3"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="coin">
    <path class="gap" d="M22 11 A8 8 0 1 0 38 11 A8 8 0 1 0 22 11 Z"/>
    <path d="M22 11 A8 8 0 1 0 38 11 A8 8 0 1 0 22 11 Z"/>
    </g>
    <g data-part="wallet">
    <path class="gap" d="M4 17 A4 4 0 0 1 8 13 H39 A4 4 0 0 1 43 17 V39 A4 4 0 0 1 39 43 H8 A4 4 0 0 1 4 39 Z"/>
    <path d="M4 17 A4 4 0 0 1 8 13 H39 A4 4 0 0 1 43 17 V39 A4 4 0 0 1 39 43 H8 A4 4 0 0 1 4 39 Z"/>
    <path class="ko" d="M31 23 H44.6 V33 H31 A5 5 0 0 1 31 23 Z"/>
    <circle class="ko" cx="33" cy="28" r="1.7"/>
    </g>`,
  line: `
    <g data-part="coin">
    <path class="s ac" d="M22 11 A8 8 0 1 0 38 11 A8 8 0 1 0 22 11 Z"/>
    </g>
    <g data-part="wallet">
    <path class="s" d="M4 17 A4 4 0 0 1 8 13 H39 A4 4 0 0 1 43 17 V39 A4 4 0 0 1 39 43 H8 A4 4 0 0 1 4 39 Z"/>
    <path class="s lt" d="M31 23 H44.6 V33 H31 A5 5 0 0 1 31 23 Z"/>
    <circle class="dot" cx="33" cy="28" r="1.44"/>
    </g>`,
  pen: { 1: [73.4, 7.4] },
  parts: { coin: null, wallet: null },
  motion: [
    { verb: "slide", part: "coin", by: [0, 4], hold: 50, sfx: "coin" },
  ],
};
