// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "margin", label: "Margin", group: "Align & arrange", story: "Room grows outside", color: "#FF8F4A", accent: "#4B5BD6",
  body: "rubber", size: 0.7,
  glass: { front: ["inner"], back: ["edge"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="edge">
    <path class="sh" d="M2.8 11 A2.2 2.2 0 0 1 7.2 11 L7.2 19 A2.2 2.2 0 0 1 2.8 19 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M2.8 11 A2.2 2.2 0 0 1 7.2 11 L7.2 19 A2.2 2.2 0 0 1 2.8 19 Z" fill="#4B5BD6"/>
    <path class="sh" d="M2.8 29 A2.2 2.2 0 0 1 7.2 29 L7.2 37 A2.2 2.2 0 0 1 2.8 37 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M2.8 29 A2.2 2.2 0 0 1 7.2 29 L7.2 37 A2.2 2.2 0 0 1 2.8 37 Z" fill="#4B5BD6"/>
    <path class="sh" d="M40.8 11 A2.2 2.2 0 0 1 45.2 11 L45.2 19 A2.2 2.2 0 0 1 40.8 19 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M40.8 11 A2.2 2.2 0 0 1 45.2 11 L45.2 19 A2.2 2.2 0 0 1 40.8 19 Z" fill="#4B5BD6"/>
    <path class="sh" d="M40.8 29 A2.2 2.2 0 0 1 45.2 29 L45.2 37 A2.2 2.2 0 0 1 40.8 37 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M40.8 29 A2.2 2.2 0 0 1 45.2 29 L45.2 37 A2.2 2.2 0 0 1 40.8 37 Z" fill="#4B5BD6"/>
    <path class="sh" d="M11 7.2 A2.2 2.2 0 0 1 11 2.8 L19 2.8 A2.2 2.2 0 0 1 19 7.2 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M11 7.2 A2.2 2.2 0 0 1 11 2.8 L19 2.8 A2.2 2.2 0 0 1 19 7.2 Z" fill="#4B5BD6"/>
    <path class="sh" d="M29 7.2 A2.2 2.2 0 0 1 29 2.8 L37 2.8 A2.2 2.2 0 0 1 37 7.2 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M29 7.2 A2.2 2.2 0 0 1 29 2.8 L37 2.8 A2.2 2.2 0 0 1 37 7.2 Z" fill="#4B5BD6"/>
    <path class="sh" d="M11 45.2 A2.2 2.2 0 0 1 11 40.8 L19 40.8 A2.2 2.2 0 0 1 19 45.2 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M11 45.2 A2.2 2.2 0 0 1 11 40.8 L19 40.8 A2.2 2.2 0 0 1 19 45.2 Z" fill="#4B5BD6"/>
    <path class="sh" d="M29 45.2 A2.2 2.2 0 0 1 29 40.8 L37 40.8 A2.2 2.2 0 0 1 37 45.2 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M29 45.2 A2.2 2.2 0 0 1 29 40.8 L37 40.8 A2.2 2.2 0 0 1 37 45.2 Z" fill="#4B5BD6"/>
    </g>
    <g data-part="inner">
    <path class="sh" d="M17.6 12.6 H30.4 A5 5 0 0 1 35.4 17.6 V30.4 A5 5 0 0 1 30.4 35.4 H17.6 A5 5 0 0 1 12.6 30.4 V17.6 A5 5 0 0 1 17.6 12.6 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M17.6 12.6 H30.4 A5 5 0 0 1 35.4 17.6 V30.4 A5 5 0 0 1 30.4 35.4 H17.6 A5 5 0 0 1 12.6 30.4 V17.6 A5 5 0 0 1 17.6 12.6 Z" fill="#FF8F4A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="edge">
    <path class="gap" d="M2.8 11 A2.2 2.2 0 0 1 7.2 11 L7.2 19 A2.2 2.2 0 0 1 2.8 19 Z"/>
    <path d="M2.8 11 A2.2 2.2 0 0 1 7.2 11 L7.2 19 A2.2 2.2 0 0 1 2.8 19 Z"/>
    <path class="gap" d="M2.8 29 A2.2 2.2 0 0 1 7.2 29 L7.2 37 A2.2 2.2 0 0 1 2.8 37 Z"/>
    <path d="M2.8 29 A2.2 2.2 0 0 1 7.2 29 L7.2 37 A2.2 2.2 0 0 1 2.8 37 Z"/>
    <path class="gap" d="M40.8 11 A2.2 2.2 0 0 1 45.2 11 L45.2 19 A2.2 2.2 0 0 1 40.8 19 Z"/>
    <path d="M40.8 11 A2.2 2.2 0 0 1 45.2 11 L45.2 19 A2.2 2.2 0 0 1 40.8 19 Z"/>
    <path class="gap" d="M40.8 29 A2.2 2.2 0 0 1 45.2 29 L45.2 37 A2.2 2.2 0 0 1 40.8 37 Z"/>
    <path d="M40.8 29 A2.2 2.2 0 0 1 45.2 29 L45.2 37 A2.2 2.2 0 0 1 40.8 37 Z"/>
    <path class="gap" d="M11 7.2 A2.2 2.2 0 0 1 11 2.8 L19 2.8 A2.2 2.2 0 0 1 19 7.2 Z"/>
    <path d="M11 7.2 A2.2 2.2 0 0 1 11 2.8 L19 2.8 A2.2 2.2 0 0 1 19 7.2 Z"/>
    <path class="gap" d="M29 7.2 A2.2 2.2 0 0 1 29 2.8 L37 2.8 A2.2 2.2 0 0 1 37 7.2 Z"/>
    <path d="M29 7.2 A2.2 2.2 0 0 1 29 2.8 L37 2.8 A2.2 2.2 0 0 1 37 7.2 Z"/>
    <path class="gap" d="M11 45.2 A2.2 2.2 0 0 1 11 40.8 L19 40.8 A2.2 2.2 0 0 1 19 45.2 Z"/>
    <path d="M11 45.2 A2.2 2.2 0 0 1 11 40.8 L19 40.8 A2.2 2.2 0 0 1 19 45.2 Z"/>
    <path class="gap" d="M29 45.2 A2.2 2.2 0 0 1 29 40.8 L37 40.8 A2.2 2.2 0 0 1 37 45.2 Z"/>
    <path d="M29 45.2 A2.2 2.2 0 0 1 29 40.8 L37 40.8 A2.2 2.2 0 0 1 37 45.2 Z"/>
    </g>
    <g data-part="inner">
    <path class="gap" d="M17.6 12.6 H30.4 A5 5 0 0 1 35.4 17.6 V30.4 A5 5 0 0 1 30.4 35.4 H17.6 A5 5 0 0 1 12.6 30.4 V17.6 A5 5 0 0 1 17.6 12.6 Z"/>
    <path d="M17.6 12.6 H30.4 A5 5 0 0 1 35.4 17.6 V30.4 A5 5 0 0 1 30.4 35.4 H17.6 A5 5 0 0 1 12.6 30.4 V17.6 A5 5 0 0 1 17.6 12.6 Z"/>
    </g>`,
  line: `
    <g data-part="edge">
    <path class="s ac" d="M2.8 11 A2.2 2.2 0 0 1 7.2 11 L7.2 19 A2.2 2.2 0 0 1 2.8 19 Z"/>
    <path class="s ac" d="M2.8 29 A2.2 2.2 0 0 1 7.2 29 L7.2 37 A2.2 2.2 0 0 1 2.8 37 Z"/>
    <path class="s ac" d="M40.8 11 A2.2 2.2 0 0 1 45.2 11 L45.2 19 A2.2 2.2 0 0 1 40.8 19 Z"/>
    <path class="s ac" d="M40.8 29 A2.2 2.2 0 0 1 45.2 29 L45.2 37 A2.2 2.2 0 0 1 40.8 37 Z"/>
    <path class="s ac" d="M11 7.2 A2.2 2.2 0 0 1 11 2.8 L19 2.8 A2.2 2.2 0 0 1 19 7.2 Z"/>
    <path class="s ac" d="M29 7.2 A2.2 2.2 0 0 1 29 2.8 L37 2.8 A2.2 2.2 0 0 1 37 7.2 Z"/>
    <path class="s ac" d="M11 45.2 A2.2 2.2 0 0 1 11 40.8 L19 40.8 A2.2 2.2 0 0 1 19 45.2 Z"/>
    <path class="s ac" d="M29 45.2 A2.2 2.2 0 0 1 29 40.8 L37 40.8 A2.2 2.2 0 0 1 37 45.2 Z"/>
    </g>
    <g data-part="inner">
    <path class="s" d="M17.6 12.6 H30.4 A5 5 0 0 1 35.4 17.6 V30.4 A5 5 0 0 1 30.4 35.4 H17.6 A5 5 0 0 1 12.6 30.4 V17.6 A5 5 0 0 1 17.6 12.6 Z"/>
    </g>`,
  pen: { 0: "M5 10.3 L5 19.7", 1: "M5 28.3 L5 37.7", 2: "M43 10.3 L43 19.7", 3: "M43 28.3 L43 37.7", 4: "M10.3 5 L19.7 5", 5: "M28.3 5 L37.7 5", 6: "M10.3 43 L19.7 43", 7: "M28.3 43 L37.7 43", 8: [21.8, 6.1] },
  parts: { edge: null, inner: null },
  motion: [
    { verb: "pop", part: "inner", scale: 0.88, sfx: "grow" },
  ],
};
