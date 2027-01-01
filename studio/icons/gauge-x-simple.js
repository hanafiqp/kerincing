// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "gauge-x-simple",
  label: "Gauge x simple",
  group: "Chart actions",
  story: "Needle swings, x shakes no",
  color: "#FF5F57",
  body: "metal",
  size: 0.5,
  simple: "gauge-x",
  line: `<g data-part="base"><path class="liq" d="M7.36 33.72 L6.49 32.21 L6.06 31.3 L5.69 30.37 L5.38 29.42 L5.13 28.46 L4.94 27.48 L4.8 26.49 L4.73 25.49 L4.72 24.49 L4.78 23.49 L4.89 22.5 L5.06 21.52 L5.29 20.55 L5.59 19.59 L5.94 18.65 L6.35 17.74 L6.81 16.86 L7.32 16 L7.89 15.18 L8.51 14.39 L9.17 13.65 L9.88 12.94 L10.63 12.28 L11.42 11.67 L12.25 11.11 L13.1 10.6 L13.99 10.14 L14.91 9.74 L15.84 9.39 L17.53 8.93 L19.25 8.65 L20.25 8.57 L21.25 8.55 L22.25 8.6 L23.24 8.71 L24.23 8.88 L25.2 9.1 L26.16 9.39 L27.09 9.74 L28.01 10.14 L28.9 10.6 L29.75 11.11 L30.58 11.67 L31.37 12.28 L32.12 12.94 L32.83 13.65 L33.49 14.39 L34.11 15.18 L34.68 16 L35.19 16.86 L35.65 17.74 L36.06 18.65 L36.41 19.59 L36.71 20.55 L36.94 21.52 L37.11 22.5 L37.22 23.49 L37.27 25.24 L37.22 26.24 L37.1 27.23"/><path class="liq" d="M21 24.92 L28.48 16.56"/><circle class="pt" cx="21" cy="24.92" r="3.4"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="base"><path class="i o" d="M7.36 33.72 A16.28 16.28 0 1 1 34.64 33.72"/><path class="i o" d="M21 24.92 L28.48 16.56"/><circle class="pt" cx="21" cy="24.92" r="3.4"/></g><g data-part="mark"><path class="i o" d="M31.5 31.5 L42 42"/><path class="i o" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="base"><path d="M7.36 33.72 A16.28 16.28 0 1 1 34.64 33.72" fill="none" stroke="#FF5F57" stroke-width="4.8"/><path d="M21 24.92 L28.48 16.56" fill="none" stroke="#FF5F57" stroke-width="4.8"/><circle cx="21" cy="24.92" r="3.4" fill="#FF5F57"/></g><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5F57" stroke-width="4.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5F57" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "level", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
