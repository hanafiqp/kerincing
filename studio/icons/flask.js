// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "flask", label: "Flask", group: "Science", story: "Swirls and bubbles", color: "#8B5CF6",
  body: "glass", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="glass">
    <path class="sh" d="M17 4 H31 A2.4 2.4 0 0 1 31 8.8 H30 V18 L42 38 A4.6 4.6 0 0 1 38 45 H10 A4.6 4.6 0 0 1 6 38 L18 18 V8.8 H17 A2.4 2.4 0 0 1 17 4 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M17 4 H31 A2.4 2.4 0 0 1 31 8.8 H30 V18 L42 38 A4.6 4.6 0 0 1 38 45 H10 A4.6 4.6 0 0 1 6 38 L18 18 V8.8 H17 A2.4 2.4 0 0 1 17 4 Z" fill="#8B5CF6"/>
    <path d="M16.6 28.4 H31.4 L37.6 38.6 A1.6 1.6 0 0 1 36.2 41 H11.8 A1.6 1.6 0 0 1 10.4 38.6 Z" fill="#e5dbfd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="glass">
    <path class="gap" d="M17 4 H31 A2.4 2.4 0 0 1 31 8.8 H30 V18 L42 38 A4.6 4.6 0 0 1 38 45 H10 A4.6 4.6 0 0 1 6 38 L18 18 V8.8 H17 A2.4 2.4 0 0 1 17 4 Z"/>
    <path d="M17 4 H31 A2.4 2.4 0 0 1 31 8.8 H30 V18 L42 38 A4.6 4.6 0 0 1 38 45 H10 A4.6 4.6 0 0 1 6 38 L18 18 V8.8 H17 A2.4 2.4 0 0 1 17 4 Z"/>
    <path class="ko" d="M16.6 28.4 H31.4 L37.6 38.6 A1.6 1.6 0 0 1 36.2 41 H11.8 A1.6 1.6 0 0 1 10.4 38.6 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="glass">
    <path class="s" d="M17 4 H31 A2.4 2.4 0 0 1 31 8.8 H30 V18 L42 38 A4.6 4.6 0 0 1 38 45 H10 A4.6 4.6 0 0 1 6 38 L18 18 V8.8 H17 A2.4 2.4 0 0 1 17 4 Z"/>
    <path class="s lt" d="M16.6 28.4 H31.4 L37.6 38.6 A1.6 1.6 0 0 1 36.2 41 H11.8 A1.6 1.6 0 0 1 10.4 38.6 Z"/>
    </g>
    </g>`,
  pen: { 0: [29, 7.4] },
  parts: { all: null, glass: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 44], amp: 10, cycles: 2, tone: "none", sfx: "bubble" },
  ],
};
