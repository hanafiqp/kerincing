// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "heat-pump", label: "Heat pump", group: "Energy", story: "Warm in, cold out", color: "#16B8C4", accent: "#FF8A3D",
  body: "metal", size: 2,
  glass: { front: ["box", "feet"], back: [], top: ["fan", "blades", "heat"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="box">
    <path class="sh" d="M8 7 H40 A5 5 0 0 1 45 12 V34 A5 5 0 0 1 40 39 H8 A5 5 0 0 1 3 34 V12 A5 5 0 0 1 8 7 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M8 7 H40 A5 5 0 0 1 45 12 V34 A5 5 0 0 1 40 39 H8 A5 5 0 0 1 3 34 V12 A5 5 0 0 1 8 7 Z" fill="#16B8C4"/>
    </g>
    <g data-part="fan">
    <path class="sh" d="M7.4 23 A10.6 10.6 0 1 0 28.6 23 A10.6 10.6 0 1 0 7.4 23 Z M18 15.8 A7.2 7.2 0 1 1 18 30.2 A7.2 7.2 0 1 1 18 15.8 Z" fill="#c110NaN" transform="translate(0 1.6)"/>
    <path d="M7.4 23 A10.6 10.6 0 1 0 28.6 23 A10.6 10.6 0 1 0 7.4 23 Z M18 15.8 A7.2 7.2 0 1 1 18 30.2 A7.2 7.2 0 1 1 18 15.8 Z" fill="#fff"/>
    </g>
    <g data-part="blades">
    <path class="sh" d="M16.5 17.6 A1.5 1.5 0 0 1 19.5 17.6 L19.5 28.4 A1.5 1.5 0 0 1 16.5 28.4 Z" fill="#c110NaN" transform="translate(0 1.6)"/>
    <path d="M16.5 17.6 A1.5 1.5 0 0 1 19.5 17.6 L19.5 28.4 A1.5 1.5 0 0 1 16.5 28.4 Z" fill="#fff"/>
    <path class="sh" d="M12.6 24.5 A1.5 1.5 0 0 1 12.6 21.5 L23.4 21.5 A1.5 1.5 0 0 1 23.4 24.5 Z" fill="#c110NaN" transform="translate(0 1.6)"/>
    <path d="M12.6 24.5 A1.5 1.5 0 0 1 12.6 21.5 L23.4 21.5 A1.5 1.5 0 0 1 23.4 24.5 Z" fill="#fff"/>
    </g>
    <g data-part="heat">
    <path d="M35 15 L35 18 M35 23 L35 31" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="feet">
    <path class="sh" d="M11 45 A2 2 0 0 1 11 41 L15 41 A2 2 0 0 1 15 45 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M11 45 A2 2 0 0 1 11 41 L15 41 A2 2 0 0 1 15 45 Z" fill="#7C8DB5"/>
    <path class="sh" d="M33 45 A2 2 0 0 1 33 41 L37 41 A2 2 0 0 1 37 45 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M33 45 A2 2 0 0 1 33 41 L37 41 A2 2 0 0 1 37 45 Z" fill="#7C8DB5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="box">
    <path class="gap" d="M8 7 H40 A5 5 0 0 1 45 12 V34 A5 5 0 0 1 40 39 H8 A5 5 0 0 1 3 34 V12 A5 5 0 0 1 8 7 Z"/>
    <path d="M8 7 H40 A5 5 0 0 1 45 12 V34 A5 5 0 0 1 40 39 H8 A5 5 0 0 1 3 34 V12 A5 5 0 0 1 8 7 Z"/>
    </g>
    <g data-part="fan">
    <path class="gap" d="M7.4 23 A10.6 10.6 0 1 0 28.6 23 A10.6 10.6 0 1 0 7.4 23 Z M18 15.8 A7.2 7.2 0 1 1 18 30.2 A7.2 7.2 0 1 1 18 15.8 Z"/>
    <path d="M7.4 23 A10.6 10.6 0 1 0 28.6 23 A10.6 10.6 0 1 0 7.4 23 Z M18 15.8 A7.2 7.2 0 1 1 18 30.2 A7.2 7.2 0 1 1 18 15.8 Z"/>
    </g>
    <g data-part="blades">
    <path class="gap" d="M16.5 17.6 A1.5 1.5 0 0 1 19.5 17.6 L19.5 28.4 A1.5 1.5 0 0 1 16.5 28.4 Z"/>
    <path d="M16.5 17.6 A1.5 1.5 0 0 1 19.5 17.6 L19.5 28.4 A1.5 1.5 0 0 1 16.5 28.4 Z"/>
    <path class="gap" d="M12.6 24.5 A1.5 1.5 0 0 1 12.6 21.5 L23.4 21.5 A1.5 1.5 0 0 1 23.4 24.5 Z"/>
    <path d="M12.6 24.5 A1.5 1.5 0 0 1 12.6 21.5 L23.4 21.5 A1.5 1.5 0 0 1 23.4 24.5 Z"/>
    </g>
    <g data-part="heat">
    <path class="ko" d="M34.56 15 Q33.06 15 33.06 16.5 L33.06 16.5 Q33.06 18 34.56 18 L35.44 18 Q36.94 18 36.94 16.5 L36.94 16.5 Q36.94 15 35.44 15 Z"/>
    <path class="ko" d="M34.86 23 Q33.06 23 33.06 24.8 L33.06 29.2 Q33.06 31 34.86 31 L35.14 31 Q36.94 31 36.94 29.2 L36.94 24.8 Q36.94 23 35.14 23 Z"/>
    </g>
    <g data-part="feet">
    <path class="gap" d="M11 45 A2 2 0 0 1 11 41 L15 41 A2 2 0 0 1 15 45 Z"/>
    <path d="M11 45 A2 2 0 0 1 11 41 L15 41 A2 2 0 0 1 15 45 Z"/>
    <path class="gap" d="M33 45 A2 2 0 0 1 33 41 L37 41 A2 2 0 0 1 37 45 Z"/>
    <path d="M33 45 A2 2 0 0 1 33 41 L37 41 A2 2 0 0 1 37 45 Z"/>
    </g>`,
  line: `
    <g data-part="box">
    <path class="s" d="M8 7 H40 A5 5 0 0 1 45 12 V34 A5 5 0 0 1 40 39 H8 A5 5 0 0 1 3 34 V12 A5 5 0 0 1 8 7 Z"/>
    </g>
    <g data-part="fan">
    <path class="s ac" d="M7.4 23 A10.6 10.6 0 1 0 28.6 23 A10.6 10.6 0 1 0 7.4 23 Z M18 15.8 A7.2 7.2 0 1 1 18 30.2 A7.2 7.2 0 1 1 18 15.8 Z"/>
    </g>
    <g data-part="blades">
    <path class="s ac" d="M16.5 17.6 A1.5 1.5 0 0 1 19.5 17.6 L19.5 28.4 A1.5 1.5 0 0 1 16.5 28.4 Z"/>
    <path class="s ac" d="M12.6 24.5 A1.5 1.5 0 0 1 12.6 21.5 L23.4 21.5 A1.5 1.5 0 0 1 23.4 24.5 Z"/>
    </g>
    <g data-part="heat">
    <path d="M35 15 L35 18 M35 23 L35 31"/>
    </g>
    <g data-part="feet">
    <path class="s ac" d="M11 45 A2 2 0 0 1 11 41 L15 41 A2 2 0 0 1 15 45 Z"/>
    <path class="s ac" d="M33 45 A2 2 0 0 1 33 41 L37 41 A2 2 0 0 1 37 45 Z"/>
    </g>`,
  pen: { 0: [41.6, 7.4], 1: "M19.18 14.23 L19.47 14.27 Q20.21 14.38 20.91 14.62 Q21.61 14.87 22.26 15.23 L22.38 15.31 Q23.16 15.75 23.83 16.33 Q24.5 16.92 25.03 17.63 L25.21 17.87 Q25.66 18.46 25.98 19.13 Q26.31 19.8 26.5 20.52 L26.54 20.66 Q26.78 21.52 26.84 22.41 Q26.89 23.3 26.77 24.18 L26.73 24.47 Q26.62 25.21 26.38 25.91 Q26.13 26.61 25.77 27.26 L25.69 27.38 Q25.25 28.16 24.67 28.83 Q24.08 29.5 23.37 30.03 L23.13 30.21 Q22.54 30.66 21.87 30.98 Q21.2 31.31 20.48 31.5 L20.34 31.54 Q19.48 31.78 18.59 31.84 Q17.7 31.89 16.82 31.77 L16.53 31.73 Q15.79 31.62 15.09 31.38 Q14.39 31.13 13.74 30.77 L13.62 30.69 Q12.84 30.25 12.17 29.67 Q11.5 29.08 10.97 28.37 L10.79 28.13 Q10.34 27.54 10.02 26.87 Q9.69 26.2 9.5 25.48 L9.46 25.34 Q9.22 24.48 9.16 23.59 Q9.11 22.7 9.23 21.82 L9.27 21.53 Q9.38 20.79 9.62 20.09 Q9.87 19.39 10.23 18.74 L10.31 18.62 Q10.75 17.84 11.33 17.17 Q11.92 16.5 12.63 15.97 L12.87 15.79 Q13.46 15.34 14.13 15.02 Q14.8 14.69 15.52 14.5 L15.66 14.46 Q16.52 14.22 17.41 14.16 Q18.3 14.11 19.18 14.23 Z", 2: "M18 17.6 L18 28.4", 3: "M12.6 23 L23.4 23", 5: "M10.5 43 L15.5 43", 6: "M32.5 43 L37.5 43" },
  parts: { box: null, fan: null, blades: null, heat: null, feet: null },
  motion: [
    { verb: "spin", part: "blades", pivot: [18, 23], turns: 1, duration: 800, sfx: "wind" },
  ],
};
