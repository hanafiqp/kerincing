// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hexagon", label: "Hexagon", group: "Basics", story: "Turns like a nut", color: "#FFC021",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sign">
    <path class="sh" d="M19.67 5.1 Q24 2.6 28.33 5.1 L38.2 10.8 Q42.53 13.3 42.53 18.3 L42.53 29.7 Q42.53 34.7 38.2 37.2 L28.33 42.9 Q24 45.4 19.67 42.9 L9.8 37.2 Q5.47 34.7 5.47 29.7 L5.47 18.3 Q5.47 13.3 9.8 10.8 Z" fill="#c19325" transform="translate(0 1.6)"/>
    <path d="M19.67 5.1 Q24 2.6 28.33 5.1 L38.2 10.8 Q42.53 13.3 42.53 18.3 L42.53 29.7 Q42.53 34.7 38.2 37.2 L28.33 42.9 Q24 45.4 19.67 42.9 L9.8 37.2 Q5.47 34.7 5.47 29.7 L5.47 18.3 Q5.47 13.3 9.8 10.8 Z" fill="#FFC021"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sign">
    <path class="gap" d="M19.67 5.1 Q24 2.6 28.33 5.1 L38.2 10.8 Q42.53 13.3 42.53 18.3 L42.53 29.7 Q42.53 34.7 38.2 37.2 L28.33 42.9 Q24 45.4 19.67 42.9 L9.8 37.2 Q5.47 34.7 5.47 29.7 L5.47 18.3 Q5.47 13.3 9.8 10.8 Z"/>
    <path d="M19.67 5.1 Q24 2.6 28.33 5.1 L38.2 10.8 Q42.53 13.3 42.53 18.3 L42.53 29.7 Q42.53 34.7 38.2 37.2 L28.33 42.9 Q24 45.4 19.67 42.9 L9.8 37.2 Q5.47 34.7 5.47 29.7 L5.47 18.3 Q5.47 13.3 9.8 10.8 Z"/>
    </g>`,
  line: `
    <g data-part="sign">
    <path class="s" d="M19.67 5.1 Q24 2.6 28.33 5.1 L38.2 10.8 Q42.53 13.3 42.53 18.3 L42.53 29.7 Q42.53 34.7 38.2 37.2 L28.33 42.9 Q24 45.4 19.67 42.9 L9.8 37.2 Q5.47 34.7 5.47 29.7 L5.47 18.3 Q5.47 13.3 9.8 10.8 Z"/>
    </g>`,
  pen: { 0: [13.4, 7.4] },
  parts: { sign: null },
  motion: [
    { verb: "spin", part: "sign", pivot: [24, 24], turns: 1, duration: 800, sfx: "corners" },
  ],
};
