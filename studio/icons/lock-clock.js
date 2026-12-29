// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "lock-clock", label: "Lock clock", group: "Access", story: "Shackle springs, hands tick", color: "#F43F5E",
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
    <path d="M16.21 32 A7.79 7.79 0 1 0 31.79 32 A7.79 7.79 0 1 0 16.21 32 Z" fill="#fdd5dc"/>
    <g data-part="hands">
    <path d="M25.1 32 A1.1 1.1 0 0 1 22.9 32 L22.9 27.95 A1.1 1.1 0 0 1 25.1 27.95 Z" fill="#b93452"/>
    <path d="M23.49 32.97 A1.1 1.1 0 0 1 24.51 31.03 L27.47 32.58 A1.1 1.1 0 0 1 26.45 34.53 Z" fill="#b93452"/>
    </g>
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
    <path class="ko" d="M16.21 32 A7.79 7.79 0 1 0 31.79 32 A7.79 7.79 0 1 0 16.21 32 Z"/>
    <g data-part="hands">
    <path d="M25.5 32 A1.5 1.5 0 0 1 22.5 32 L22.5 27.95 A1.5 1.5 0 0 1 25.5 27.95 Z"/>
    <path d="M23.3 33.33 A1.5 1.5 0 0 1 24.7 30.67 L27.66 32.23 A1.5 1.5 0 0 1 26.26 34.88 Z"/>
    </g>
    </g>
    </g>`,
  line: `
    <g data-part="bow">
    <path class="s lt" d="M13.4 30 V15.4 A10.6 10.6 0 0 1 34.6 15.4 V30 H29.6 V15.4 A5.6 5.6 0 0 0 18.4 15.4 V30 Z"/>
    </g>
    <g data-part="lock">
    <path class="s" d="M12.5 20 H35.5 A5 5 0 0 1 40.5 25 V39 A5 5 0 0 1 35.5 44 H12.5 A5 5 0 0 1 7.5 39 V25 A5 5 0 0 1 12.5 20 Z"/>
    <g data-part="mark">
    <circle class="s lt" cx="24" cy="32" r="7.79"/>
    <g data-part="hands">
    <path d="M24 27.95 V32 L26.96 33.56"/>
    </g>
    </g>
    </g>`,
  parts: { bow: null, lock: null, mark: "lock", hands: "mark" },
  motion: [
    { verb: "slide", part: "bow", by: [0, -3.6], hold: 260, material: "switch" },
    { verb: "spin", part: "hands", pivot: [24, 32], style: "tick", step: 90, steps: 4, delay: 150 },
  ],
};
