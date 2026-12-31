// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "package-x-simple",
  label: "Package x simple",
  group: "Build & deploy",
  story: "The x shakes its head: no box",
  color: "#F0A04B",
  accent: "#FF5A5F",
  body: "paper",
  size: 1.2,
  simple: "package-x",
  line: `<g data-part="box"><path class="s n" d="M34.62 25.5 L34.62 12.13 L5.38 12.13 L5.38 28.47 L20 36.64 L25.16 33.76 L25.37 33.26 L25.14 31.37 L25.46 29.53 L26.32 27.87 L26.66 27.34 L27.09 26.89 L28.09 26.14 L29.19 25.56 L30.43 25.28 L31.65 25.12 L32.29 25.18 L32.91 25.28 L34.15 25.75 Z"/><g data-part="lid"><path class="s" d="M20 3.96 L34.62 12.13 L20 20.3 L5.38 12.13 Z"/></g><path d="M5.38 12.13 L5.38 28.47 L20 36.64 L25.24 33.71 M34.62 25.75 L34.62 12.13 M20 20.3 L20 36.64"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="box"><path class="b" d="M5.38 12.13 L5.38 28.47 L20 36.64 L34.62 28.47 L34.62 12.13"/><g data-part="lid"><path class="gap b" d="M20 3.96 L34.62 12.13 L20 20.3 L5.38 12.13 Z"/><path class="b" d="M20 3.96 L34.62 12.13 L20 20.3 L5.38 12.13 Z"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><path class="ko i" d="M20 20.3 L20 36.64"/></g><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="box"><path d="M5.38 12.13 L5.38 28.47 L20 36.64 L34.62 28.47 L34.62 12.13" fill="#F0A04B" stroke="#F0A04B"/><g data-part="lid"><path d="M20 3.96 L34.62 12.13 L20 20.3 L5.38 12.13 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M20 3.96 L34.62 12.13 L20 20.3 L5.38 12.13 Z" fill="#F0A04B" stroke="#F0A04B"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M20 20.3 L20 36.64" fill="none" stroke="#fff"/></g><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5A5F"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5A5F"/></g></g></svg>`,
  parts: {box: null, lid: "box", mark: null},
  motion: [{verb: "ring", part: "mark", pivot: [36.75, 36.75], amp: 24, cycles: 2, tone: "none", sfx: "deny"}, {verb: "pop", part: "box", scale: 0.94, origin: "50% 100%", tone: "beat"}],
};
