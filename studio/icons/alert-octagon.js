// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "alert-octagon", label: "Alert octagon", group: "Alerts & status", story: "Stop sign shakes a warning", color: "#FF5263",
  body: "metal", size: 1.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sign">
    <path class="sh" d="M17.4 4 H30.6 A4.4 4.4 0 0 1 33.7 5.3 L42.7 14.3 A4.4 4.4 0 0 1 44 17.4 V30.6 A4.4 4.4 0 0 1 42.7 33.7 L33.7 42.7 A4.4 4.4 0 0 1 30.6 44 H17.4 A4.4 4.4 0 0 1 14.3 42.7 L5.3 33.7 A4.4 4.4 0 0 1 4 30.6 V17.4 A4.4 4.4 0 0 1 5.3 14.3 L14.3 5.3 A4.4 4.4 0 0 1 17.4 4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M17.4 4 H30.6 A4.4 4.4 0 0 1 33.7 5.3 L42.7 14.3 A4.4 4.4 0 0 1 44 17.4 V30.6 A4.4 4.4 0 0 1 42.7 33.7 L33.7 42.7 A4.4 4.4 0 0 1 30.6 44 H17.4 A4.4 4.4 0 0 1 14.3 42.7 L5.3 33.7 A4.4 4.4 0 0 1 4 30.6 V17.4 A4.4 4.4 0 0 1 5.3 14.3 L14.3 5.3 A4.4 4.4 0 0 1 17.4 4 Z" fill="#FF5263"/>
    <g data-part="mark">
    <path d="M22 14 A2 2 0 0 1 26 14 L26 25.4 A2 2 0 0 1 22 25.4 Z" fill="#fff"/>
    <path d="M21.5 33 A2.5 2.5 0 1 0 26.5 33 A2.5 2.5 0 1 0 21.5 33 Z" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sign">
    <path d="M17.4 4 H30.6 A4.4 4.4 0 0 1 33.7 5.3 L42.7 14.3 A4.4 4.4 0 0 1 44 17.4 V30.6 A4.4 4.4 0 0 1 42.7 33.7 L33.7 42.7 A4.4 4.4 0 0 1 30.6 44 H17.4 A4.4 4.4 0 0 1 14.3 42.7 L5.3 33.7 A4.4 4.4 0 0 1 4 30.6 V17.4 A4.4 4.4 0 0 1 5.3 14.3 L14.3 5.3 A4.4 4.4 0 0 1 17.4 4 Z"/>
    <g data-part="mark">
    <path class="ko" d="M22 14 A2 2 0 0 1 26 14 L26 25.4 A2 2 0 0 1 22 25.4 Z"/>
    <path class="ko" d="M21.5 33 A2.5 2.5 0 1 0 26.5 33 A2.5 2.5 0 1 0 21.5 33 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="sign">
    <path class="s" d="M17.4 4 H30.6 A4.4 4.4 0 0 1 33.7 5.3 L42.7 14.3 A4.4 4.4 0 0 1 44 17.4 V30.6 A4.4 4.4 0 0 1 42.7 33.7 L33.7 42.7 A4.4 4.4 0 0 1 30.6 44 H17.4 A4.4 4.4 0 0 1 14.3 42.7 L5.3 33.7 A4.4 4.4 0 0 1 4 30.6 V17.4 A4.4 4.4 0 0 1 5.3 14.3 L14.3 5.3 A4.4 4.4 0 0 1 17.4 4 Z"/>
    <g data-part="mark">
    <path d="M24 14 V25.4"/>
    <circle class="dot" cx="24" cy="33" r="1.7"/>
    </g>
    </g>`,
  pen: { 0: [20.6, 7.4] },
  parts: { sign: null, mark: "sign" },
  motion: [
    { verb: "ring", part: "sign", pivot: [24, 24], style: "rattle", amp: 7, cycles: 4, tone: "none", sfx: "alert" },
    { verb: "pop", part: "mark", scale: 1.25, delay: 90, sfx: "none" },
  ],
};
