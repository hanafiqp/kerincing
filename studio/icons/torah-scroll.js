// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "torah-scroll", label: "Torah scroll", group: "Faith", story: "Read from right to left", color: "#C98A3A", accent: "#FFE3B0",
  body: "paper", size: 0.6,
  glass: { front: ["rolls"], back: ["paper"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="paper">
    <path class="sh" d="M13 8 H35 A2 2 0 0 1 37 10 V38 A2 2 0 0 1 35 40 H13 A2 2 0 0 1 11 38 V10 A2 2 0 0 1 13 8 Z" fill="#c1ad8f" transform="translate(0 1.6)"/>
    <path d="M13 8 H35 A2 2 0 0 1 37 10 V38 A2 2 0 0 1 35 40 H13 A2 2 0 0 1 11 38 V10 A2 2 0 0 1 13 8 Z" fill="#FFE3B0"/>
    <path d="M18 16 L30 16 M18 23 L30 23 M22 30 L30 30" fill="none" stroke="#A9683A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="rolls">
    <path class="sh" d="M8.6 5 H10.4 A3.6 3.6 0 0 1 14 8.6 V39.4 A3.6 3.6 0 0 1 10.4 43 H8.6 A3.6 3.6 0 0 1 5 39.4 V8.6 A3.6 3.6 0 0 1 8.6 5 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M8.6 5 H10.4 A3.6 3.6 0 0 1 14 8.6 V39.4 A3.6 3.6 0 0 1 10.4 43 H8.6 A3.6 3.6 0 0 1 5 39.4 V8.6 A3.6 3.6 0 0 1 8.6 5 Z" fill="#C98A3A"/>
    <path class="sh" d="M37.6 5 H39.4 A3.6 3.6 0 0 1 43 8.6 V39.4 A3.6 3.6 0 0 1 39.4 43 H37.6 A3.6 3.6 0 0 1 34 39.4 V8.6 A3.6 3.6 0 0 1 37.6 5 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M37.6 5 H39.4 A3.6 3.6 0 0 1 43 8.6 V39.4 A3.6 3.6 0 0 1 39.4 43 H37.6 A3.6 3.6 0 0 1 34 39.4 V8.6 A3.6 3.6 0 0 1 37.6 5 Z" fill="#C98A3A"/>
    <path class="sh" d="M7.7 3 A1.8 1.8 0 0 1 11.3 3 L11.3 45 A1.8 1.8 0 0 1 7.7 45 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M7.7 3 A1.8 1.8 0 0 1 11.3 3 L11.3 45 A1.8 1.8 0 0 1 7.7 45 Z" fill="#C98A3A"/>
    <path class="sh" d="M36.7 3 A1.8 1.8 0 0 1 40.3 3 L40.3 45 A1.8 1.8 0 0 1 36.7 45 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M36.7 3 A1.8 1.8 0 0 1 40.3 3 L40.3 45 A1.8 1.8 0 0 1 36.7 45 Z" fill="#C98A3A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="paper">
    <path class="gap" d="M13 8 H35 A2 2 0 0 1 37 10 V38 A2 2 0 0 1 35 40 H13 A2 2 0 0 1 11 38 V10 A2 2 0 0 1 13 8 Z"/>
    <path d="M13 8 H35 A2 2 0 0 1 37 10 V38 A2 2 0 0 1 35 40 H13 A2 2 0 0 1 11 38 V10 A2 2 0 0 1 13 8 Z"/>
    <path class="ko" d="M18 16.1 Q18 17.4 19.3 17.4 L28.7 17.4 Q30 17.4 30 16.1 L30 15.9 Q30 14.6 28.7 14.6 L19.3 14.6 Q18 14.6 18 15.9 Z"/>
    <path class="ko" d="M18 23.1 Q18 24.4 19.3 24.4 L28.7 24.4 Q30 24.4 30 23.1 L30 22.9 Q30 21.6 28.7 21.6 L19.3 21.6 Q18 21.6 18 22.9 Z"/>
    <path class="ko" d="M22 30.1 Q22 31.4 23.3 31.4 L28.7 31.4 Q30 31.4 30 30.1 L30 29.9 Q30 28.6 28.7 28.6 L23.3 28.6 Q22 28.6 22 29.9 Z"/>
    </g>
    <g data-part="rolls">
    <path class="gap" d="M8.6 5 H10.4 A3.6 3.6 0 0 1 14 8.6 V39.4 A3.6 3.6 0 0 1 10.4 43 H8.6 A3.6 3.6 0 0 1 5 39.4 V8.6 A3.6 3.6 0 0 1 8.6 5 Z"/>
    <path d="M8.6 5 H10.4 A3.6 3.6 0 0 1 14 8.6 V39.4 A3.6 3.6 0 0 1 10.4 43 H8.6 A3.6 3.6 0 0 1 5 39.4 V8.6 A3.6 3.6 0 0 1 8.6 5 Z"/>
    <path class="gap" d="M37.6 5 H39.4 A3.6 3.6 0 0 1 43 8.6 V39.4 A3.6 3.6 0 0 1 39.4 43 H37.6 A3.6 3.6 0 0 1 34 39.4 V8.6 A3.6 3.6 0 0 1 37.6 5 Z"/>
    <path d="M37.6 5 H39.4 A3.6 3.6 0 0 1 43 8.6 V39.4 A3.6 3.6 0 0 1 39.4 43 H37.6 A3.6 3.6 0 0 1 34 39.4 V8.6 A3.6 3.6 0 0 1 37.6 5 Z"/>
    <path class="gap" d="M7.7 3 A1.8 1.8 0 0 1 11.3 3 L11.3 45 A1.8 1.8 0 0 1 7.7 45 Z"/>
    <path d="M7.7 3 A1.8 1.8 0 0 1 11.3 3 L11.3 45 A1.8 1.8 0 0 1 7.7 45 Z"/>
    <path class="gap" d="M36.7 3 A1.8 1.8 0 0 1 40.3 3 L40.3 45 A1.8 1.8 0 0 1 36.7 45 Z"/>
    <path d="M36.7 3 A1.8 1.8 0 0 1 40.3 3 L40.3 45 A1.8 1.8 0 0 1 36.7 45 Z"/>
    </g>`,
  line: `
    <g data-part="paper">
    <path class="s ac" d="M13 8 H35 A2 2 0 0 1 37 10 V38 A2 2 0 0 1 35 40 H13 A2 2 0 0 1 11 38 V10 A2 2 0 0 1 13 8 Z"/>
    <path d="M18 16 L30 16 M18 23 L30 23 M22 30 L30 30"/>
    </g>
    <g data-part="rolls">
    <path class="s" d="M8.6 5 H10.4 A3.6 3.6 0 0 1 14 8.6 V39.4 A3.6 3.6 0 0 1 10.4 43 H8.6 A3.6 3.6 0 0 1 5 39.4 V8.6 A3.6 3.6 0 0 1 8.6 5 Z"/>
    <path class="s" d="M37.6 5 H39.4 A3.6 3.6 0 0 1 43 8.6 V39.4 A3.6 3.6 0 0 1 39.4 43 H37.6 A3.6 3.6 0 0 1 34 39.4 V8.6 A3.6 3.6 0 0 1 37.6 5 Z"/>
    <path class="s" d="M7.7 3 A1.8 1.8 0 0 1 11.3 3 L11.3 45 A1.8 1.8 0 0 1 7.7 45 Z"/>
    <path class="s" d="M36.7 3 A1.8 1.8 0 0 1 40.3 3 L40.3 45 A1.8 1.8 0 0 1 36.7 45 Z"/>
    </g>`,
  pen: { 0: [7.4, 7.4], 2: [12.2, 6.4], 4: "M9.5 2.7 L9.5 45.3", 5: "M38.5 2.7 L38.5 45.3" },
  parts: { paper: null, rolls: null },
  motion: [
    { verb: "pop", part: "rolls", scale: 1.06, sfx: "rustle" },
  ],
};
