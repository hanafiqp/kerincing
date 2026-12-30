// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "snap-to-grid", label: "Snap to grid", group: "Align & arrange", story: "Snaps into the corner", color: "#2FA85A", accent: "#4B5BD6",
  body: "metal", size: 0.4,
  glass: { front: ["block"], back: ["dots"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="dots">
    <path class="sh" d="M3 7 A4 4 0 1 0 11 7 A4 4 0 1 0 3 7 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M3 7 A4 4 0 1 0 11 7 A4 4 0 1 0 3 7 Z" fill="#4B5BD6"/>
    <path class="sh" d="M37 7 A4 4 0 1 0 45 7 A4 4 0 1 0 37 7 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M37 7 A4 4 0 1 0 45 7 A4 4 0 1 0 37 7 Z" fill="#4B5BD6"/>
    <path class="sh" d="M3 41 A4 4 0 1 0 11 41 A4 4 0 1 0 3 41 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M3 41 A4 4 0 1 0 11 41 A4 4 0 1 0 3 41 Z" fill="#4B5BD6"/>
    <path class="sh" d="M37 41 A4 4 0 1 0 45 41 A4 4 0 1 0 37 41 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M37 41 A4 4 0 1 0 45 41 A4 4 0 1 0 37 41 Z" fill="#4B5BD6"/>
    </g>
    <g data-part="block">
    <path class="sh" d="M17 13 H31 A4 4 0 0 1 35 17 V31 A4 4 0 0 1 31 35 H17 A4 4 0 0 1 13 31 V17 A4 4 0 0 1 17 13 Z" fill="#27824f" transform="translate(0 1.6)"/>
    <path d="M17 13 H31 A4 4 0 0 1 35 17 V31 A4 4 0 0 1 31 35 H17 A4 4 0 0 1 13 31 V17 A4 4 0 0 1 17 13 Z" fill="#2FA85A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="dots">
    <path class="gap" d="M3 7 A4 4 0 1 0 11 7 A4 4 0 1 0 3 7 Z"/>
    <path d="M3 7 A4 4 0 1 0 11 7 A4 4 0 1 0 3 7 Z"/>
    <path class="gap" d="M37 7 A4 4 0 1 0 45 7 A4 4 0 1 0 37 7 Z"/>
    <path d="M37 7 A4 4 0 1 0 45 7 A4 4 0 1 0 37 7 Z"/>
    <path class="gap" d="M3 41 A4 4 0 1 0 11 41 A4 4 0 1 0 3 41 Z"/>
    <path d="M3 41 A4 4 0 1 0 11 41 A4 4 0 1 0 3 41 Z"/>
    <path class="gap" d="M37 41 A4 4 0 1 0 45 41 A4 4 0 1 0 37 41 Z"/>
    <path d="M37 41 A4 4 0 1 0 45 41 A4 4 0 1 0 37 41 Z"/>
    </g>
    <g data-part="block">
    <path class="gap" d="M17 13 H31 A4 4 0 0 1 35 17 V31 A4 4 0 0 1 31 35 H17 A4 4 0 0 1 13 31 V17 A4 4 0 0 1 17 13 Z"/>
    <path d="M17 13 H31 A4 4 0 0 1 35 17 V31 A4 4 0 0 1 31 35 H17 A4 4 0 0 1 13 31 V17 A4 4 0 0 1 17 13 Z"/>
    </g>`,
  line: `
    <g data-part="dots">
    <path class="s ac" d="M3 7 A4 4 0 1 0 11 7 A4 4 0 1 0 3 7 Z"/>
    <path class="s ac" d="M37 7 A4 4 0 1 0 45 7 A4 4 0 1 0 37 7 Z"/>
    <path class="s ac" d="M3 41 A4 4 0 1 0 11 41 A4 4 0 1 0 3 41 Z"/>
    <path class="s ac" d="M37 41 A4 4 0 1 0 45 41 A4 4 0 1 0 37 41 Z"/>
    </g>
    <g data-part="block">
    <path class="s" d="M17 13 H31 A4 4 0 0 1 35 17 V31 A4 4 0 0 1 31 35 H17 A4 4 0 0 1 13 31 V17 A4 4 0 0 1 17 13 Z"/>
    </g>`,
  pen: { 4: [21.8, 6.2] },
  parts: { dots: null, block: null },
  motion: [
    { verb: "slide", part: "block", by: [-3, -3], hold: 90, material: "stapler", sfx: "latch" },
  ],
};
