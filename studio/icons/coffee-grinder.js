// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "coffee-grinder", label: "Coffee grinder", group: "Kitchen things", story: "Crank, crank", color: "#C98A3A", accent: "#FF5263",
  body: "wood", size: 1.2,
  glass: { front: ["box"], back: ["crank"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="crank">
    <path class="sh" d="M24.4 14 Q26.2 14 26.2 12.2 L26.2 9.8 Q26.2 8.2 27.8 8.2 L36.2 8.2 Q38 8.2 38 6.4 L38 5.6 Q38 3.8 36.2 3.8 L23.4 3.8 Q21.8 3.8 21.8 5.4 L21.8 12.2 Q21.8 14 23.6 14 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M24.4 14 Q26.2 14 26.2 12.2 L26.2 9.8 Q26.2 8.2 27.8 8.2 L36.2 8.2 Q38 8.2 38 6.4 L38 5.6 Q38 3.8 36.2 3.8 L23.4 3.8 Q21.8 3.8 21.8 5.4 L21.8 12.2 Q21.8 14 23.6 14 Z" fill="#FF5263"/>
    <path class="sh" d="M35.6 9 A4 4 0 1 0 43.6 9 A4 4 0 1 0 35.6 9 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M35.6 9 A4 4 0 1 0 43.6 9 A4 4 0 1 0 35.6 9 Z" fill="#FF5263"/>
    </g>
    <g data-part="box">
    <path class="sh" d="M13 14 H35 L33 24 H15 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M13 14 H35 L33 24 H15 Z" fill="#C98A3A"/>
    <path class="sh" d="M12 23 H36 A3 3 0 0 1 39 26 V41 A3 3 0 0 1 36 44 H12 A3 3 0 0 1 9 41 V26 A3 3 0 0 1 12 23 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M12 23 H36 A3 3 0 0 1 39 26 V41 A3 3 0 0 1 36 44 H12 A3 3 0 0 1 9 41 V26 A3 3 0 0 1 12 23 Z" fill="#C98A3A"/>
    <path d="M20 34 L28 34" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="crank">
    <path class="gap" d="M24.4 14 Q26.2 14 26.2 12.2 L26.2 9.8 Q26.2 8.2 27.8 8.2 L36.2 8.2 Q38 8.2 38 6.4 L38 5.6 Q38 3.8 36.2 3.8 L23.4 3.8 Q21.8 3.8 21.8 5.4 L21.8 12.2 Q21.8 14 23.6 14 Z"/>
    <path d="M24.4 14 Q26.2 14 26.2 12.2 L26.2 9.8 Q26.2 8.2 27.8 8.2 L36.2 8.2 Q38 8.2 38 6.4 L38 5.6 Q38 3.8 36.2 3.8 L23.4 3.8 Q21.8 3.8 21.8 5.4 L21.8 12.2 Q21.8 14 23.6 14 Z"/>
    <path class="gap" d="M35.6 9 A4 4 0 1 0 43.6 9 A4 4 0 1 0 35.6 9 Z"/>
    <path d="M35.6 9 A4 4 0 1 0 43.6 9 A4 4 0 1 0 35.6 9 Z"/>
    </g>
    <g data-part="box">
    <path class="gap" d="M13 14 H35 L33 24 H15 Z"/>
    <path d="M13 14 H35 L33 24 H15 Z"/>
    <path class="gap" d="M12 23 H36 A3 3 0 0 1 39 26 V41 A3 3 0 0 1 36 44 H12 A3 3 0 0 1 9 41 V26 A3 3 0 0 1 12 23 Z"/>
    <path d="M12 23 H36 A3 3 0 0 1 39 26 V41 A3 3 0 0 1 36 44 H12 A3 3 0 0 1 9 41 V26 A3 3 0 0 1 12 23 Z"/>
    <path class="ko" d="M20 34.16 Q20 36.16 22 36.16 L26 36.16 Q28 36.16 28 34.16 L28 33.84 Q28 31.84 26 31.84 L22 31.84 Q20 31.84 20 33.84 Z"/>
    </g>`,
  line: `
    <g data-part="crank">
    <path class="s ac" d="M24.4 14 Q26.2 14 26.2 12.2 L26.2 9.8 Q26.2 8.2 27.8 8.2 L36.2 8.2 Q38 8.2 38 6.4 L38 5.6 Q38 3.8 36.2 3.8 L23.4 3.8 Q21.8 3.8 21.8 5.4 L21.8 12.2 Q21.8 14 23.6 14 Z"/>
    <path class="s ac" d="M35.6 9 A4 4 0 1 0 43.6 9 A4 4 0 1 0 35.6 9 Z"/>
    </g>
    <g data-part="box">
    <path class="s" d="M13 14 H35 L33 24 H15 Z"/>
    <path class="s" d="M12 23 H36 A3 3 0 0 1 39 26 V41 A3 3 0 0 1 36 44 H12 A3 3 0 0 1 9 41 V26 A3 3 0 0 1 12 23 Z"/>
    <path d="M20 34 L28 34"/>
    </g>`,
  pen: { 0: "M24 14 L24 8.6 Q24 6 26.6 6 L38 6", 3: [30.2, 6.8] },
  parts: { crank: null, box: null },
  motion: [
    { verb: "ring", part: "crank", pivot: [24, 12], amp: 12, cycles: 3, tone: "none", sfx: "crunch" },
  ],
};
