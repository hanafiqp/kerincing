// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shield-eye-simple",
  label: "Shield eye simple",
  group: "Locks & keys",
  story: "Shield takes a hit, eye blinks",
  color: "#6C8CFF",
  body: "metal",
  size: 1.5,
  simple: "shield-eye",
  line: `<g data-part="shield"><path class="s n" d="M21.35 38.33 L20 38.88 L18.21 38.13 L16.92 37.49 L14.89 36.27 L13.38 35.18 L11.98 33.97 L10.71 32.66 L9.58 31.25 L8.82 30.12 L7.93 28.54 L7.37 27.28 L6.77 25.53 L6.44 24.16 L6.15 22.25 L6.06 20.76 L6.05 9.45 L20 4.32 L33.95 9.45 L33.94 20.76 L33.85 22.25 L33.65 23.69 L32.94 24 L31.45 24.41 L29.35 25.4 L28.04 26.24 L26.82 27.24 L25.09 28.92 L23.07 31.58 L22.2 33.1 L21.83 33.91 L21.5 34.76 L21.32 35.64 L21.33 37.43 Z"/><path d="M21.35 38.33 L20 38.88 L18.43 38.23 L16.92 37.49 L15.48 36.66 L14.31 35.88 L13.2 35.03 L12.32 34.29 L11.49 33.5 L10.71 32.66 L9.99 31.79 L9.31 30.88 L8.7 29.93 L8.14 28.94 L7.37 27.28 L6.84 25.75 L6.44 24.16 L6.17 22.49 L6.05 20.5 L6.05 9.45 L20 4.32 L33.95 9.45 L33.94 20.76 L33.85 22.25 L33.65 23.69"/></g><g data-part="mark"><path class="s ac" d="M27.6 36.5 C30 32 33 29.9 36.5 29.9 S43 32 45.4 36.5 C43 41 40 43.1 36.5 43.1 S30 41 27.6 36.5 Z"/><circle class="pt" cx="36.5" cy="36.5" r="2.2"/></g>`,
  glyph: `<g data-part="shield"><path class="b" d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z"/></g><path class="gap b" d="M27.6 36.5 C30 32 33 29.9 36.5 29.9 S43 32 45.4 36.5 C43 41 40 43.1 36.5 43.1 S30 41 27.6 36.5 Z"/><path class="gap b" d="M38.7 36.5 A2.2 2.2 0 0 1 36.5 38.7 A2.2 2.2 0 0 1 34.3 36.5 A2.2 2.2 0 0 1 36.5 34.3 A2.2 2.2 0 0 1 38.7 36.5 Z"/><g data-part="mark"><path class="i" d="M27.6 36.5 C30 32 33 29.9 36.5 29.9 S43 32 45.4 36.5 C43 41 40 43.1 36.5 43.1 S30 41 27.6 36.5 Z"/><circle class="pt" cx="36.5" cy="36.5" r="2.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="shield"><path d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z" fill="#6C8CFF" stroke="#6C8CFF"/></g><path d="M27.6 36.5 C30 32 33 29.9 36.5 29.9 S43 32 45.4 36.5 C43 41 40 43.1 36.5 43.1 S30 41 27.6 36.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.7 36.5 A2.2 2.2 0 0 1 36.5 38.7 A2.2 2.2 0 0 1 34.3 36.5 A2.2 2.2 0 0 1 36.5 34.3 A2.2 2.2 0 0 1 38.7 36.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M27.6 36.5 C30 32 33 29.9 36.5 29.9 S43 32 45.4 36.5 C43 41 40 43.1 36.5 43.1 S30 41 27.6 36.5 Z" fill="none" stroke="#6C8CFF"/><circle cx="36.5" cy="36.5" r="2.2" fill="#6C8CFF"/></g></g></svg>`,
  parts: {shield: null, mark: null},
  motion: [{verb: "press", part: "shield", depth: 2, sfx: "clink"}, {part: "mark", verb: "pop", scale: 1.2, sfx: "view", delay: 150}],
};
