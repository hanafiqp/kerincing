// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "hourglass-x-simple",
  label: "Hourglass x simple",
  group: "Desk & paper actions",
  story: "Sand runs, x shakes no",
  color: "#C77D3A",
  accent: "#FF5263",
  body: "glass",
  size: 0.4,
  simple: "hourglass-x",
  line: `<path class="s n" d="M12.2 5.12 H29.8 V11.72 C29.8 17.88 12.2 24.92 12.2 31.08 V37.68 H29.8 V31.08 C29.8 24.92 12.2 17.88 12.2 11.72 Z"/><g data-part="base"><path d="M9.12 5.12 L32.88 5.12 M9.12 37.68 L26.69 37.68 M12.2 5.12 L12.23 12.16 L12.36 12.75 L12.58 13.35 L12.89 13.95 L13.28 14.56 L13.87 15.32 L14.57 16.09 L16.4 17.8 L18.52 19.52 L24.48 24.07 L25.96 25.31 L27.28 26.55 M29.8 5.12 L29.77 12.16 L29.64 12.75 L29.42 13.35 L29.11 13.95 L28.72 14.56 L28.13 15.32 L27.43 16.09 L26.48 17.02 L25.42 17.95 L23.28 19.67 L18.11 23.6 L15.69 25.63 L14.72 26.55 L13.87 27.48 L13.28 28.24 L12.8 29 L12.4 29.9 L12.21 30.79 L12.2 37.68"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M12.2 5.12 H29.8 V11.72 C29.8 17.88 12.2 24.92 12.2 31.08 V37.68 H29.8 V31.08 C29.8 24.92 12.2 17.88 12.2 11.72 Z"/><path class="i" d="M9.12 5.12 L12.59 5.12"/><path class="i" d="M29.91 5.12 L32.88 5.12"/><path class="i" d="M9.12 37.68 L32.88 37.68"/><path class="i" d="M12.2 5.12 V11.72 C12.2 17.88 29.8 24.92 29.8 31.08 V37.68"/><path class="i" d="M29.8 5.12 V11.72 C29.8 17.88 12.2 24.92 12.2 31.08 V37.68"/><path class="ko i" d="M12.59 5.12 L29.91 5.12"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M12.2 5.12 H29.8 V11.72 C29.8 17.88 12.2 24.92 12.2 31.08 V37.68 H29.8 V31.08 C29.8 24.92 12.2 17.88 12.2 11.72 Z" fill="#C77D3A" stroke="#C77D3A"/><path d="M9.12 5.12 L12.59 5.12" fill="none" stroke="#C77D3A"/><path d="M29.91 5.12 L32.88 5.12" fill="none" stroke="#C77D3A"/><path d="M9.12 37.68 L32.88 37.68" fill="none" stroke="#C77D3A"/><path d="M12.2 5.12 V11.72 C12.2 17.88 29.8 24.92 29.8 31.08 V37.68" fill="none" stroke="#C77D3A"/><path d="M29.8 5.12 V11.72 C29.8 17.88 12.2 24.92 12.2 31.08 V37.68" fill="none" stroke="#C77D3A"/><path d="M12.59 5.12 L29.91 5.12" fill="none" stroke="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "countdown", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
