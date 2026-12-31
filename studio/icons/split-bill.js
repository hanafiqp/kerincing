// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "split-bill", label: "Split bill", group: "Trips", story: "Everyone pays a part", color: "#FF5C93", accent: "#8B5CF6",
  body: "paper", size: 0.2,
  glass: { front: ["left"], back: ["right"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="left">
    <path class="sh" d="M7 4 H21.6 V44 L17.6 40.4 L13.4 44 L9.4 40.4 L4.4 44 V6.6 A2.6 2.6 0 0 1 7 4 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M7 4 H21.6 V44 L17.6 40.4 L13.4 44 L9.4 40.4 L4.4 44 V6.6 A2.6 2.6 0 0 1 7 4 Z" fill="#FF5C93"/>
    <path d="M10.4 13 L16.4 13 M10.4 21 L16.4 21 M10.4 29 L14 29" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="right">
    <path class="sh" d="M41 4 H26.4 V44 L30.4 40.4 L34.6 44 L38.6 40.4 L43.6 44 V6.6 A2.6 2.6 0 0 0 41 4 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M41 4 H26.4 V44 L30.4 40.4 L34.6 44 L38.6 40.4 L43.6 44 V6.6 A2.6 2.6 0 0 0 41 4 Z" fill="#8B5CF6"/>
    <path d="M31.6 13 L37.6 13 M31.6 21 L37.6 21 M31.6 29 L35 29" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="left">
    <path class="gap" d="M7 4 H21.6 V44 L17.6 40.4 L13.4 44 L9.4 40.4 L4.4 44 V6.6 A2.6 2.6 0 0 1 7 4 Z"/>
    <path d="M7 4 H21.6 V44 L17.6 40.4 L13.4 44 L9.4 40.4 L4.4 44 V6.6 A2.6 2.6 0 0 1 7 4 Z"/>
    <path class="ko" d="M10.4 13.12 Q10.4 14.62 11.9 14.62 L14.9 14.62 Q16.4 14.62 16.4 13.12 L16.4 12.88 Q16.4 11.38 14.9 11.38 L11.9 11.38 Q10.4 11.38 10.4 12.88 Z"/>
    <path class="ko" d="M10.4 21.12 Q10.4 22.62 11.9 22.62 L14.9 22.62 Q16.4 22.62 16.4 21.12 L16.4 20.88 Q16.4 19.38 14.9 19.38 L11.9 19.38 Q10.4 19.38 10.4 20.88 Z"/>
    <path class="ko" d="M10.4 29.12 Q10.4 30.62 11.9 30.62 L12.5 30.62 Q14 30.62 14 29.12 L14 28.88 Q14 27.38 12.5 27.38 L11.9 27.38 Q10.4 27.38 10.4 28.88 Z"/>
    </g>
    <g data-part="right">
    <path class="gap" d="M41 4 H26.4 V44 L30.4 40.4 L34.6 44 L38.6 40.4 L43.6 44 V6.6 A2.6 2.6 0 0 0 41 4 Z"/>
    <path d="M41 4 H26.4 V44 L30.4 40.4 L34.6 44 L38.6 40.4 L43.6 44 V6.6 A2.6 2.6 0 0 0 41 4 Z"/>
    <path class="ko" d="M31.6 13.12 Q31.6 14.62 33.1 14.62 L36.1 14.62 Q37.6 14.62 37.6 13.12 L37.6 12.88 Q37.6 11.38 36.1 11.38 L33.1 11.38 Q31.6 11.38 31.6 12.88 Z"/>
    <path class="ko" d="M31.6 21.12 Q31.6 22.62 33.1 22.62 L36.1 22.62 Q37.6 22.62 37.6 21.12 L37.6 20.88 Q37.6 19.38 36.1 19.38 L33.1 19.38 Q31.6 19.38 31.6 20.88 Z"/>
    <path class="ko" d="M31.6 29.12 Q31.6 30.62 33.1 30.62 L33.5 30.62 Q35 30.62 35 29.12 L35 28.88 Q35 27.38 33.5 27.38 L33.1 27.38 Q31.6 27.38 31.6 28.88 Z"/>
    </g>`,
  line: `
    <g data-part="left">
    <path class="s" d="M7 4 H21.6 V44 L17.6 40.4 L13.4 44 L9.4 40.4 L4.4 44 V6.6 A2.6 2.6 0 0 1 7 4 Z"/>
    <path d="M10.4 13 L16.4 13 M10.4 21 L16.4 21 M10.4 29 L14 29"/>
    </g>
    <g data-part="right">
    <path class="s ac" d="M41 4 H26.4 V44 L30.4 40.4 L34.6 44 L38.6 40.4 L43.6 44 V6.6 A2.6 2.6 0 0 0 41 4 Z"/>
    <path d="M31.6 13 L37.6 13 M31.6 21 L37.6 21 M31.6 29 L35 29"/>
    </g>`,
  pen: { 0: [17, 7.4], 2: [105.2, 7.4] },
  parts: { left: null, right: null },
  motion: [
    { verb: "slide", part: "left", by: [-2.4, 0], hold: 50, sfx: "snip" },
    { verb: "slide", part: "right", by: [2.4, 0], hold: 50, sfx: "none" },
  ],
};
