// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "hourglass-simple",
  label: "Hourglass simple",
  group: "Front desk",
  story: "Turns over, sand trickles down",
  color: "#C77D3A",
  simple: "hourglass",
  line: `<path class="s n" d="M14 5.5 H34 V13 C34 20 14 28 14 35 V42.5 H34 V35 C34 28 14 20 14 13 Z"/><g data-part="hourglass"><path d="M10.5 5.5 H37.5 M10.5 42.5 H37.5 M14 5.5 V13 C14 20 34 28 34 35 V42.5 M34 5.5 V13 C34 20 14 28 14 35 V42.5"/></g>`,
  glyph: `<g data-part="hourglass"><path class="b" d="M14 5.5 H34 V13 C34 20 14 28 14 35 V42.5 H34 V35 C34 28 14 20 14 13 Z"/><path class="i" d="M10.5 5.5 L14 5.5"/><path class="i" d="M34 5.5 L37.5 5.5"/><path class="i" d="M10.5 42.5 L37.5 42.5"/><path class="i" d="M14 5.5 V13 C14 20 34 28 34 35 V42.5"/><path class="i" d="M34 5.5 V13 C34 20 14 28 14 35 V42.5"/><path class="ko i" d="M14 5.5 L34 5.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="hourglass"><path d="M14 5.5 H34 V13 C34 20 14 28 14 35 V42.5 H34 V35 C34 28 14 20 14 13 Z" fill="#C77D3A" stroke="#C77D3A"/><path d="M10.5 5.5 L14 5.5" fill="none" stroke="#C77D3A"/><path d="M34 5.5 L37.5 5.5" fill="none" stroke="#C77D3A"/><path d="M10.5 42.5 L37.5 42.5" fill="none" stroke="#C77D3A"/><path d="M14 5.5 V13 C14 20 34 28 34 35 V42.5" fill="none" stroke="#C77D3A"/><path d="M34 5.5 V13 C34 20 14 28 14 35 V42.5" fill="none" stroke="#C77D3A"/><path d="M14 5.5 L34 5.5" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {hourglass: null},
  motion: [{verb: "spin", part: "hourglass", pivot: [24, 24], turns: 1, duration: 1000, sound: "whoosh"}],
};
