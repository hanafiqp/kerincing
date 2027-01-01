// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "transformer-box", label: "Transformer box", group: "Energy", story: "Hums all night", color: "#2FC274", accent: "#FFBE2E",
  body: "metal", size: 2,
  glass: { front: ["box", "feet"], back: ["tops"], top: ["bolt"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="tops">
    <path class="sh" d="M12 4 H14 A2 2 0 0 1 16 6 V14 A2 2 0 0 1 14 16 H12 A2 2 0 0 1 10 14 V6 A2 2 0 0 1 12 4 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M12 4 H14 A2 2 0 0 1 16 6 V14 A2 2 0 0 1 14 16 H12 A2 2 0 0 1 10 14 V6 A2 2 0 0 1 12 4 Z" fill="#7C8DB5"/>
    <path class="sh" d="M23 4 H25 A2 2 0 0 1 27 6 V14 A2 2 0 0 1 25 16 H23 A2 2 0 0 1 21 14 V6 A2 2 0 0 1 23 4 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M23 4 H25 A2 2 0 0 1 27 6 V14 A2 2 0 0 1 25 16 H23 A2 2 0 0 1 21 14 V6 A2 2 0 0 1 23 4 Z" fill="#7C8DB5"/>
    <path class="sh" d="M34 4 H36 A2 2 0 0 1 38 6 V14 A2 2 0 0 1 36 16 H34 A2 2 0 0 1 32 14 V6 A2 2 0 0 1 34 4 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M34 4 H36 A2 2 0 0 1 38 6 V14 A2 2 0 0 1 36 16 H34 A2 2 0 0 1 32 14 V6 A2 2 0 0 1 34 4 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="box">
    <path class="sh" d="M9 13 H39 A4 4 0 0 1 43 17 V36 A4 4 0 0 1 39 40 H9 A4 4 0 0 1 5 36 V17 A4 4 0 0 1 9 13 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M9 13 H39 A4 4 0 0 1 43 17 V36 A4 4 0 0 1 39 40 H9 A4 4 0 0 1 5 36 V17 A4 4 0 0 1 9 13 Z" fill="#2FC274"/>
    </g>
    <g data-part="bolt">
    <path class="sh" d="M26.4 18.34 Q26.82 17 25.94 18.09 L18.3 27.57 Q17.42 28.66 18.82 28.66 L22.04 28.66 Q23.44 28.66 23.01 29.99 L21.6 34.46 Q21.18 35.8 22.06 34.71 L29.7 25.23 Q30.58 24.14 29.18 24.14 L25.96 24.14 Q24.56 24.14 24.99 22.81 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M26.4 18.34 Q26.82 17 25.94 18.09 L18.3 27.57 Q17.42 28.66 18.82 28.66 L22.04 28.66 Q23.44 28.66 23.01 29.99 L21.6 34.46 Q21.18 35.8 22.06 34.71 L29.7 25.23 Q30.58 24.14 29.18 24.14 L25.96 24.14 Q24.56 24.14 24.99 22.81 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="feet">
    <path class="sh" d="M12 44.6 A2 2 0 0 1 12 40.6 L16 40.6 A2 2 0 0 1 16 44.6 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M12 44.6 A2 2 0 0 1 12 40.6 L16 40.6 A2 2 0 0 1 16 44.6 Z" fill="#7C8DB5"/>
    <path class="sh" d="M32 44.6 A2 2 0 0 1 32 40.6 L36 40.6 A2 2 0 0 1 36 44.6 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M32 44.6 A2 2 0 0 1 32 40.6 L36 40.6 A2 2 0 0 1 36 44.6 Z" fill="#7C8DB5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="tops">
    <path class="gap" d="M12 4 H14 A2 2 0 0 1 16 6 V14 A2 2 0 0 1 14 16 H12 A2 2 0 0 1 10 14 V6 A2 2 0 0 1 12 4 Z"/>
    <path d="M12 4 H14 A2 2 0 0 1 16 6 V14 A2 2 0 0 1 14 16 H12 A2 2 0 0 1 10 14 V6 A2 2 0 0 1 12 4 Z"/>
    <path class="gap" d="M23 4 H25 A2 2 0 0 1 27 6 V14 A2 2 0 0 1 25 16 H23 A2 2 0 0 1 21 14 V6 A2 2 0 0 1 23 4 Z"/>
    <path d="M23 4 H25 A2 2 0 0 1 27 6 V14 A2 2 0 0 1 25 16 H23 A2 2 0 0 1 21 14 V6 A2 2 0 0 1 23 4 Z"/>
    <path class="gap" d="M34 4 H36 A2 2 0 0 1 38 6 V14 A2 2 0 0 1 36 16 H34 A2 2 0 0 1 32 14 V6 A2 2 0 0 1 34 4 Z"/>
    <path d="M34 4 H36 A2 2 0 0 1 38 6 V14 A2 2 0 0 1 36 16 H34 A2 2 0 0 1 32 14 V6 A2 2 0 0 1 34 4 Z"/>
    </g>
    <g data-part="box">
    <path class="gap" d="M9 13 H39 A4 4 0 0 1 43 17 V36 A4 4 0 0 1 39 40 H9 A4 4 0 0 1 5 36 V17 A4 4 0 0 1 9 13 Z"/>
    <path d="M9 13 H39 A4 4 0 0 1 43 17 V36 A4 4 0 0 1 39 40 H9 A4 4 0 0 1 5 36 V17 A4 4 0 0 1 9 13 Z"/>
    </g>
    <g data-part="bolt">
    <path class="gap" d="M26.4 18.34 Q26.82 17 25.94 18.09 L18.3 27.57 Q17.42 28.66 18.82 28.66 L22.04 28.66 Q23.44 28.66 23.01 29.99 L21.6 34.46 Q21.18 35.8 22.06 34.71 L29.7 25.23 Q30.58 24.14 29.18 24.14 L25.96 24.14 Q24.56 24.14 24.99 22.81 Z"/>
    <path d="M26.4 18.34 Q26.82 17 25.94 18.09 L18.3 27.57 Q17.42 28.66 18.82 28.66 L22.04 28.66 Q23.44 28.66 23.01 29.99 L21.6 34.46 Q21.18 35.8 22.06 34.71 L29.7 25.23 Q30.58 24.14 29.18 24.14 L25.96 24.14 Q24.56 24.14 24.99 22.81 Z"/>
    </g>
    <g data-part="feet">
    <path class="gap" d="M12 44.6 A2 2 0 0 1 12 40.6 L16 40.6 A2 2 0 0 1 16 44.6 Z"/>
    <path d="M12 44.6 A2 2 0 0 1 12 40.6 L16 40.6 A2 2 0 0 1 16 44.6 Z"/>
    <path class="gap" d="M32 44.6 A2 2 0 0 1 32 40.6 L36 40.6 A2 2 0 0 1 36 44.6 Z"/>
    <path d="M32 44.6 A2 2 0 0 1 32 40.6 L36 40.6 A2 2 0 0 1 36 44.6 Z"/>
    </g>`,
  line: `
    <g data-part="tops">
    <path class="s ac" d="M12 4 H14 A2 2 0 0 1 16 6 V14 A2 2 0 0 1 14 16 H12 A2 2 0 0 1 10 14 V6 A2 2 0 0 1 12 4 Z"/>
    <path class="s ac" d="M23 4 H25 A2 2 0 0 1 27 6 V14 A2 2 0 0 1 25 16 H23 A2 2 0 0 1 21 14 V6 A2 2 0 0 1 23 4 Z"/>
    <path class="s ac" d="M34 4 H36 A2 2 0 0 1 38 6 V14 A2 2 0 0 1 36 16 H34 A2 2 0 0 1 32 14 V6 A2 2 0 0 1 34 4 Z"/>
    </g>
    <g data-part="box">
    <path class="s" d="M9 13 H39 A4 4 0 0 1 43 17 V36 A4 4 0 0 1 39 40 H9 A4 4 0 0 1 5 36 V17 A4 4 0 0 1 9 13 Z"/>
    </g>
    <g data-part="bolt">
    <path class="s ac" d="M26.4 18.34 Q26.82 17 25.94 18.09 L18.3 27.57 Q17.42 28.66 18.82 28.66 L22.04 28.66 Q23.44 28.66 23.01 29.99 L21.6 34.46 Q21.18 35.8 22.06 34.71 L29.7 25.23 Q30.58 24.14 29.18 24.14 L25.96 24.14 Q24.56 24.14 24.99 22.81 Z"/>
    </g>
    <g data-part="feet">
    <path class="s ac" d="M12 44.6 A2 2 0 0 1 12 40.6 L16 40.6 A2 2 0 0 1 16 44.6 Z"/>
    <path class="s ac" d="M32 44.6 A2 2 0 0 1 32 40.6 L36 40.6 A2 2 0 0 1 36 44.6 Z"/>
    </g>`,
  pen: { 3: [38, 7.4], 5: "M11.5 42.6 L16.5 42.6", 6: "M31.5 42.6 L36.5 42.6" },
  parts: { tops: null, box: null, bolt: null, feet: null },
  motion: [
    { verb: "pop", part: "bolt", scale: 1.14, sfx: "hum" },
  ],
};
