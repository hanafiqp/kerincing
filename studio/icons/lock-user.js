// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "lock-user", label: "Lock user", group: "Access", story: "Shackle springs, face nods", color: "#F43F5E",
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
    <path d="M16.07 40.18 V38.94 A5.95 5.95 0 0 1 22.02 33.49 H25.98 A5.95 5.95 0 0 1 31.93 38.94 V40.18 Z" fill="#fdd5dc"/>
    <g data-part="face">
    <path d="M19.91 27.79 A4.09 4.09 0 1 0 28.09 27.79 A4.09 4.09 0 1 0 19.91 27.79 Z" fill="#fdd5dc"/>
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
    <path class="ko" d="M16.07 40.18 V38.94 A5.95 5.95 0 0 1 22.02 33.49 H25.98 A5.95 5.95 0 0 1 31.93 38.94 V40.18 Z"/>
    <g data-part="face">
    <path class="ko" d="M19.91 27.79 A4.09 4.09 0 1 0 28.09 27.79 A4.09 4.09 0 1 0 19.91 27.79 Z"/>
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
    <path class="s lt" d="M16.07 40.18 V38.94 A5.95 5.95 0 0 1 22.02 33.49 H25.98 A5.95 5.95 0 0 1 31.93 38.94 V40.18 Z"/>
    <g data-part="face">
    <path class="s lt" d="M19.91 27.79 A4.09 4.09 0 1 0 28.09 27.79 A4.09 4.09 0 1 0 19.91 27.79 Z"/>
    </g>
    </g>
    </g>`,
  parts: { bow: null, lock: null, mark: "lock", face: "mark" },
  motion: [
    { verb: "slide", part: "bow", by: [0, -3.6], hold: 260, material: "switch" },
    { verb: "ring", part: "face", pivot: [24, 32], amp: 16, cycles: 2, tone: "none", sfx: "query", delay: 150 },
  ],
};
