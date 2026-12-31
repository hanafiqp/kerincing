// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "airplane-seat-simple",
  label: "Airplane seat simple",
  group: "Trips",
  story: "Leans back",
  color: "#4A90FF",
  accent: "#7C8DB5",
  body: "cloth",
  size: 2.4,
  simple: "airplane-seat",
  line: `<g data-part="all"><g data-part="seat"><path class="s" d="M12.5 4.5 C9 4.5 6.8 7.3 7.6 10.6 L13.4 37 C14.2 40.8 16.6 43 20.5 43 H36.5 A4.5 4.5 0 0 0 36.5 34 H23.5 L18 9 C17.3 6.2 15.4 4.5 12.5 4.5 Z"/></g><g data-part="arm"><path d="M27 23.5 H39.5"/></g></g>`,
  glyph: `<g data-part="all"><g data-part="seat"><path class="b" d="M12.5 4.5 C9 4.5 6.8 7.3 7.6 10.6 L13.4 37 C14.2 40.8 16.6 43 20.5 43 H36.5 A4.5 4.5 0 0 0 36.5 34 H23.5 L18 9 C17.3 6.2 15.4 4.5 12.5 4.5 Z"/></g><g data-part="arm"><path class="i" d="M27 23.5 H39.5"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><g data-part="seat"><path d="M12.5 4.5 C9 4.5 6.8 7.3 7.6 10.6 L13.4 37 C14.2 40.8 16.6 43 20.5 43 H36.5 A4.5 4.5 0 0 0 36.5 34 H23.5 L18 9 C17.3 6.2 15.4 4.5 12.5 4.5 Z" fill="#4A90FF" stroke="#4A90FF"/></g><g data-part="arm"><path d="M27 23.5 H39.5" fill="none" stroke="#4A90FF"/></g></g></g></svg>`,
  parts: {all: null, seat: "all", arm: "all"},
  motion: [{verb: "ring", part: "all", pivot: [22, 43], amp: 4, cycles: 2, tone: "none", sfx: "motor"}],
};
