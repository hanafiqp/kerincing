// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "hourglass-pause-simple",
  label: "Hourglass pause simple",
  group: "Desk & paper actions",
  story: "Sand runs, bars press in",
  color: "#C77D3A",
  accent: "#5B7CFF",
  body: "glass",
  size: 0.4,
  simple: "hourglass-pause",
  line: `<path class="s n" d="M12.2 5.12 H29.8 V11.72 C29.8 17.88 12.2 24.92 12.2 31.08 V37.68 H29.8 V31.08 C29.8 24.92 12.2 17.88 12.2 11.72 Z"/><g data-part="base"><path d="M9.12 5.12 L32.88 5.12 M9.12 37.68 L25.95 37.68 M12.2 5.12 L12.23 12.16 L12.36 12.75 L12.58 13.35 L12.89 13.95 L13.28 14.56 L13.87 15.32 L14.57 16.09 L16.4 17.8 L18.52 19.52 L24.28 23.91 L25.79 25.16 L26.97 26.25 M29.8 5.12 L29.77 12.16 L29.64 12.75 L29.42 13.35 L29.11 13.95 L28.72 14.56 L28.13 15.32 L27.43 16.09 L26.48 17.02 L25.42 17.95 L23.28 19.67 L18.11 23.6 L15.69 25.63 L14.72 26.55 L13.87 27.48 L13.28 28.24 L12.8 29 L12.4 29.9 L12.21 30.79 L12.2 37.68"/></g><g data-part="mark"><path class="liq" d="M32.4 30 V43 M40.6 30 V43"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M12.2 5.12 H29.8 V11.72 C29.8 17.88 12.2 24.92 12.2 31.08 V37.68 H29.8 V31.08 C29.8 24.92 12.2 17.88 12.2 11.72 Z"/><path class="i" d="M9.12 5.12 L12.59 5.12"/><path class="i" d="M29.91 5.12 L32.88 5.12"/><path class="i" d="M9.12 37.68 L32.88 37.68"/><path class="i" d="M12.2 5.12 V11.72 C12.2 17.88 29.8 24.92 29.8 31.08 V37.68"/><path class="i" d="M29.8 5.12 V11.72 C29.8 17.88 12.2 24.92 12.2 31.08 V37.68"/><path class="ko i" d="M12.59 5.12 L29.91 5.12"/></g><path class="gap b" d="M32.4 30 H40.6 V43 H32.4 Z"/><path class="gap i" d="M32.4 30 V43"/><path class="gap i" d="M40.6 30 V43"/><g data-part="mark"><path class="i" d="M32.4 30 V43"/><path class="i" d="M40.6 30 V43"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M12.2 5.12 H29.8 V11.72 C29.8 17.88 12.2 24.92 12.2 31.08 V37.68 H29.8 V31.08 C29.8 24.92 12.2 17.88 12.2 11.72 Z" fill="#C77D3A" stroke="#C77D3A"/><path d="M9.12 5.12 L12.59 5.12" fill="none" stroke="#C77D3A"/><path d="M29.91 5.12 L32.88 5.12" fill="none" stroke="#C77D3A"/><path d="M9.12 37.68 L32.88 37.68" fill="none" stroke="#C77D3A"/><path d="M12.2 5.12 V11.72 C12.2 17.88 29.8 24.92 29.8 31.08 V37.68" fill="none" stroke="#C77D3A"/><path d="M29.8 5.12 V11.72 C29.8 17.88 12.2 24.92 12.2 31.08 V37.68" fill="none" stroke="#C77D3A"/><path d="M12.59 5.12 L29.91 5.12" fill="none" stroke="#fff"/></g><path d="M32.4 30 H40.6 V43 H32.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M32.4 30 V43" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M40.6 30 V43" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M32.4 30 V43" fill="none" stroke="#5B7CFF"/><path d="M40.6 30 V43" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "countdown", part: "base"}, {part: "mark", verb: "press", depth: 1.8, beats: 2, sfx: "pause", delay: 150}],
};
