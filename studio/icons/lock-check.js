// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "lock-check", label: "Lock check", group: "Access", story: "Shackle springs, check lands", color: "#F43F5E",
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
    <path d="M16.21 33.74 A1.75 1.75 0 0 1 18.69 31.27 L23.05 35.63 A1.75 1.75 0 0 1 20.58 38.11 Z" fill="#fdd5dc"/>
    <path d="M23.11 38.05 A1.75 1.75 0 0 1 20.52 35.69 L29.26 26.12 A1.75 1.75 0 0 1 31.84 28.48 Z" fill="#fdd5dc"/>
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
    <path class="ko" d="M16.21 33.74 A1.75 1.75 0 0 1 18.69 31.27 L23.05 35.63 A1.75 1.75 0 0 1 20.58 38.11 Z"/>
    <path class="ko" d="M23.11 38.05 A1.75 1.75 0 0 1 20.52 35.69 L29.26 26.12 A1.75 1.75 0 0 1 31.84 28.48 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="bow">
    <path class="s lt" d="M13.4 30 V15.4 A10.6 10.6 0 0 1 34.6 15.4 V30 H29.6 V15.4 A5.6 5.6 0 0 0 18.4 15.4 V30 Z"/>
    </g>
    <g data-part="lock">
    <path class="s" d="M12.5 20 H35.5 A5 5 0 0 1 40.5 25 V39 A5 5 0 0 1 35.5 44 H12.5 A5 5 0 0 1 7.5 39 V25 A5 5 0 0 1 12.5 20 Z"/>
    <g data-part="mark">
    <path d="M17.45 32.5 L21.82 36.87 L30.55 27.3"/>
    </g>
    </g>`,
  parts: { bow: null, lock: null, mark: "lock" },
  motion: [
    { verb: "slide", part: "bow", by: [0, -3.6], hold: 260, material: "switch" },
    { verb: "pop", part: "mark", scale: 1.25, sfx: "success", delay: 150 },
  ],
};
