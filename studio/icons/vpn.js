// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "vpn", label: "VPN", group: "Infrastructure", story: "Tunnels through", color: "#8B5CF6", accent: "#FFBE2E",
  body: "metal", size: 0.8,
  glass: { front: ["shield"], back: ["key"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shield">
    <path class="sh" d="M24 3 L42 9 V22 C42 33 34 41 24 45 C14 41 6 33 6 22 V9 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M24 3 L42 9 V22 C42 33 34 41 24 45 C14 41 6 33 6 22 V9 Z" fill="#8B5CF6"/>
    </g>
    <g data-part="key">
    <path class="sh" d="M17.6 17.6 A6.4 6.4 0 1 0 30.4 17.6 A6.4 6.4 0 1 0 17.6 17.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M17.6 17.6 A6.4 6.4 0 1 0 30.4 17.6 A6.4 6.4 0 1 0 17.6 17.6 Z" fill="#FFBE2E"/>
    <path class="sh" d="M22.8 21 H25.2 A1.8 1.8 0 0 1 27 22.8 V34.2 A1.8 1.8 0 0 1 25.2 36 H22.8 A1.8 1.8 0 0 1 21 34.2 V22.8 A1.8 1.8 0 0 1 22.8 21 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M22.8 21 H25.2 A1.8 1.8 0 0 1 27 22.8 V34.2 A1.8 1.8 0 0 1 25.2 36 H22.8 A1.8 1.8 0 0 1 21 34.2 V22.8 A1.8 1.8 0 0 1 22.8 21 Z" fill="#FFBE2E"/>
    <path class="sh" d="M26.4 28 H30.6 A1.4 1.4 0 0 1 32 29.4 V31.6 A1.4 1.4 0 0 1 30.6 33 H26.4 A1.4 1.4 0 0 1 25 31.6 V29.4 A1.4 1.4 0 0 1 26.4 28 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M26.4 28 H30.6 A1.4 1.4 0 0 1 32 29.4 V31.6 A1.4 1.4 0 0 1 30.6 33 H26.4 A1.4 1.4 0 0 1 25 31.6 V29.4 A1.4 1.4 0 0 1 26.4 28 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shield">
    <path class="gap" d="M24 3 L42 9 V22 C42 33 34 41 24 45 C14 41 6 33 6 22 V9 Z"/>
    <path d="M24 3 L42 9 V22 C42 33 34 41 24 45 C14 41 6 33 6 22 V9 Z"/>
    </g>
    <g data-part="key">
    <path class="gap" d="M17.6 17.6 A6.4 6.4 0 1 0 30.4 17.6 A6.4 6.4 0 1 0 17.6 17.6 Z"/>
    <path d="M17.6 17.6 A6.4 6.4 0 1 0 30.4 17.6 A6.4 6.4 0 1 0 17.6 17.6 Z"/>
    <path class="gap" d="M22.8 21 H25.2 A1.8 1.8 0 0 1 27 22.8 V34.2 A1.8 1.8 0 0 1 25.2 36 H22.8 A1.8 1.8 0 0 1 21 34.2 V22.8 A1.8 1.8 0 0 1 22.8 21 Z"/>
    <path d="M22.8 21 H25.2 A1.8 1.8 0 0 1 27 22.8 V34.2 A1.8 1.8 0 0 1 25.2 36 H22.8 A1.8 1.8 0 0 1 21 34.2 V22.8 A1.8 1.8 0 0 1 22.8 21 Z"/>
    <path class="gap" d="M26.4 28 H30.6 A1.4 1.4 0 0 1 32 29.4 V31.6 A1.4 1.4 0 0 1 30.6 33 H26.4 A1.4 1.4 0 0 1 25 31.6 V29.4 A1.4 1.4 0 0 1 26.4 28 Z"/>
    <path d="M26.4 28 H30.6 A1.4 1.4 0 0 1 32 29.4 V31.6 A1.4 1.4 0 0 1 30.6 33 H26.4 A1.4 1.4 0 0 1 25 31.6 V29.4 A1.4 1.4 0 0 1 26.4 28 Z"/>
    </g>`,
  line: `
    <g data-part="shield">
    <path class="s" d="M24 3 L42 9 V22 C42 33 34 41 24 45 C14 41 6 33 6 22 V9 Z"/>
    </g>
    <g data-part="key">
    <path class="s ac" d="M17.6 17.6 A6.4 6.4 0 1 0 30.4 17.6 A6.4 6.4 0 1 0 17.6 17.6 Z"/>
    <path class="s ac" d="M22.8 21 H25.2 A1.8 1.8 0 0 1 27 22.8 V34.2 A1.8 1.8 0 0 1 25.2 36 H22.8 A1.8 1.8 0 0 1 21 34.2 V22.8 A1.8 1.8 0 0 1 22.8 21 Z"/>
    <path class="s ac" d="M26.4 28 H30.6 A1.4 1.4 0 0 1 32 29.4 V31.6 A1.4 1.4 0 0 1 30.6 33 H26.4 A1.4 1.4 0 0 1 25 31.6 V29.4 A1.4 1.4 0 0 1 26.4 28 Z"/>
    </g>`,
  pen: { 0: [20.6, 7.4], 2: "M24 22.3 L24 34.7" },
  parts: { shield: null, key: null },
  motion: [
    { verb: "ring", part: "key", pivot: [24, 18], amp: 11, cycles: 2, tone: "none", sfx: "click" },
  ],
};
