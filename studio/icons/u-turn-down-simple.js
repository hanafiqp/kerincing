// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "u-turn-down-simple",
  label: "U turn down simple",
  group: "Basic arrows",
  story: "Swings all the way round and heads down",
  color: "#FF8A3D",
  body: "ui",
  size: 0.8,
  simple: "u-turn-down",
  line: `<g data-part="arrow"><path class="liq" d="M36 42 L36 22.57 Q36 21 35.86 19.43 L35.83 19.13 Q35.71 17.86 35.29 16.66 Q34.87 15.45 34.19 14.37 Q33.51 13.29 32.61 12.39 Q31.71 11.49 30.63 10.81 Q29.55 10.13 28.34 9.71 Q27.14 9.29 25.87 9.14 Q24.6 9 23.33 9.14 Q22.06 9.29 20.86 9.71 Q19.65 10.13 18.57 10.81 Q17.49 11.49 16.59 12.39 Q15.69 13.29 15.01 14.37 Q14.33 15.45 13.91 16.66 Q13.49 17.86 13.37 19.13 L13.34 19.43 Q13.2 21 13.2 22.57 L13.2 41.4 M1.1 29.3 L13.2 41.4 L25.3 29.3"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M36 42 L36 22.57 Q36 21 35.86 19.43 L35.83 19.13 Q35.71 17.86 35.29 16.66 Q34.87 15.45 34.19 14.37 Q33.51 13.29 32.61 12.39 Q31.71 11.49 30.63 10.81 Q29.55 10.13 28.34 9.71 Q27.14 9.29 25.87 9.14 Q24.6 9 23.33 9.14 Q22.06 9.29 20.86 9.71 Q19.65 10.13 18.57 10.81 Q17.49 11.49 16.59 12.39 Q15.69 13.29 15.01 14.37 Q14.33 15.45 13.91 16.66 Q13.49 17.86 13.37 19.13 L13.34 19.43 Q13.2 21 13.2 22.57 L13.2 41.4"/><path class="i o" d="M1.1 29.3 L13.2 41.4 L25.3 29.3"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M36 42 L36 22.57 Q36 21 35.86 19.43 L35.83 19.13 Q35.71 17.86 35.29 16.66 Q34.87 15.45 34.19 14.37 Q33.51 13.29 32.61 12.39 Q31.71 11.49 30.63 10.81 Q29.55 10.13 28.34 9.71 Q27.14 9.29 25.87 9.14 Q24.6 9 23.33 9.14 Q22.06 9.29 20.86 9.71 Q19.65 10.13 18.57 10.81 Q17.49 11.49 16.59 12.39 Q15.69 13.29 15.01 14.37 Q14.33 15.45 13.91 16.66 Q13.49 17.86 13.37 19.13 L13.34 19.43 Q13.2 21 13.2 22.57 L13.2 41.4" fill="none" stroke="#FF8A3D" stroke-width="4.8"/><path d="M1.1 29.3 L13.2 41.4 L25.3 29.3" fill="none" stroke="#FF8A3D" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "ring", part: "arrow", pivot: [24, 24], amp: 13, cycles: 2, tone: "none", sfx: "uturn"}],
};
