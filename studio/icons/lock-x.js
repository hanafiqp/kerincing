// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "lock-x", label: "Lock x", group: "Access", story: "Shackle springs, x shakes no", color: "#F43F5E",
  body: "metal", size: 0.7,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bow">
    <path class="sh" d="M13.4 30 V15.4 A10.6 10.6 0 0 1 34.6 15.4 V30 H29.6 V15.4 A5.6 5.6 0 0 0 18.4 15.4 V30 Z" fill="#8C99AA" transform="translate(0 1.4)"/>
    <path d="M13.4 30 V15.4 A10.6 10.6 0 0 1 34.6 15.4 V30 H29.6 V15.4 A5.6 5.6 0 0 0 18.4 15.4 V30 Z" fill="#C3CCD8"/>
    </g>
    <g data-part="lock">
    <path class="sh" d="M12.5 20 H35.5 A5 5 0 0 1 40.5 25 V39 A5 5 0 0 1 35.5 44 H12.5 A5 5 0 0 1 7.5 39 V25 A5 5 0 0 1 12.5 20 Z" fill="#b93452" transform="translate(0 1.8)"/>
    <path d="M12.5 20 H35.5 A5 5 0 0 1 40.5 25 V39 A5 5 0 0 1 35.5 44 H12.5 A5 5 0 0 1 7.5 39 V25 A5 5 0 0 1 12.5 20 Z" fill="#F43F5E"/>
    <g data-part="mark">
    <path d="M17.89 28.37 A1.75 1.75 0 0 1 20.37 25.89 L30.11 35.63 A1.75 1.75 0 0 1 27.63 38.11 Z" fill="#fdd5dc"/>
    <path d="M27.63 25.89 A1.75 1.75 0 0 1 30.11 28.37 L20.37 38.11 A1.75 1.75 0 0 1 17.89 35.63 Z" fill="#fdd5dc"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bow">
    <path d="M13.4 30 V15.4 A10.6 10.6 0 0 1 34.6 15.4 V30 H29.6 V15.4 A5.6 5.6 0 0 0 18.4 15.4 V30 Z"/>
    </g>
    <g data-part="lock">
    <path class="gap" d="M12.5 20 H35.5 A5 5 0 0 1 40.5 25 V39 A5 5 0 0 1 35.5 44 H12.5 A5 5 0 0 1 7.5 39 V25 A5 5 0 0 1 12.5 20 Z"/>
    <path d="M12.5 20 H35.5 A5 5 0 0 1 40.5 25 V39 A5 5 0 0 1 35.5 44 H12.5 A5 5 0 0 1 7.5 39 V25 A5 5 0 0 1 12.5 20 Z"/>
    <g data-part="mark">
    <path class="ko" d="M17.89 28.37 A1.75 1.75 0 0 1 20.37 25.89 L30.11 35.63 A1.75 1.75 0 0 1 27.63 38.11 Z"/>
    <path class="ko" d="M27.63 25.89 A1.75 1.75 0 0 1 30.11 28.37 L20.37 38.11 A1.75 1.75 0 0 1 17.89 35.63 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="bow">
    <path class="s lt" d="M13.4 30 V15.4 A10.6 10.6 0 0 1 34.6 15.4 V30 H29.6 V15.4 A5.6 5.6 0 0 0 18.4 15.4 V30 Z"/>
    </g>
    <g data-part="lock">
    <path class="s" d="M12.5 20 H35.5 A5 5 0 0 1 40.5 25 V39 A5 5 0 0 1 35.5 44 H12.5 A5 5 0 0 1 7.5 39 V25 A5 5 0 0 1 12.5 20 Z"/>
    <g data-part="mark">
    <path d="M19.13 27.13 L28.87 36.87 M28.87 27.13 L19.13 36.87"/>
    </g>
    </g>`,
  pen: { 0: "M15.9 28.7 L15.9 16.54 Q15.9 15.18 16.17 13.85 L16.21 13.62 Q16.43 12.51 16.98 11.52 Q17.53 10.53 18.34 9.74 L18.42 9.66 Q19.31 8.79 20.43 8.24 Q21.54 7.68 22.77 7.49 Q24 7.3 25.23 7.49 Q26.46 7.68 27.57 8.24 Q28.69 8.79 29.58 9.66 L29.66 9.74 Q30.47 10.53 31.02 11.52 Q31.57 12.51 31.79 13.62 L31.83 13.85 Q32.1 15.18 32.1 16.54 L32.1 28.7", 1: [32, 7.3] },
  parts: { bow: null, lock: null, mark: "lock" },
  motion: [
    { verb: "slide", part: "bow", by: [0, -3.6], hold: 260, material: "switch" },
    { verb: "ring", part: "mark", pivot: [24, 32], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
