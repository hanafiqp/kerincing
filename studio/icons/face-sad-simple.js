// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "face-sad-simple",
  label: "Face sad simple",
  group: "Faces",
  story: "Sinks and sighs",
  color: "#6FB1FF",
  body: "creature",
  size: 1,
  simple: "face-sad",
  line: `<g data-part="all"><g data-part="head"><path class="s" d="M42.5 24 A18.5 18.5 0 0 1 24 42.5 A18.5 18.5 0 0 1 5.5 24 A18.5 18.5 0 0 1 24 5.5 A18.5 18.5 0 0 1 42.5 24 Z"/></g><g data-part="eyes"><circle class="pt" cx="17.5" cy="19.5" r="2.6"/><circle class="pt" cx="30.5" cy="19.5" r="2.6"/></g><g data-part="mouth"><path d="M16 34 C18 30.6 20.6 29 24 29 S30 30.6 32 34"/></g></g>`,
  glyph: `<g data-part="all"><g data-part="head"><path class="b" d="M42.5 24 A18.5 18.5 0 0 1 24 42.5 A18.5 18.5 0 0 1 5.5 24 A18.5 18.5 0 0 1 24 5.5 A18.5 18.5 0 0 1 42.5 24 Z"/></g><g data-part="eyes"><circle class="ko pt" cx="17.5" cy="19.5" r="2.6"/><circle class="ko pt" cx="30.5" cy="19.5" r="2.6"/></g><g data-part="mouth"><path class="ko i" d="M16 34 C18 30.6 20.6 29 24 29 S30 30.6 32 34"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><g data-part="head"><path d="M42.5 24 A18.5 18.5 0 0 1 24 42.5 A18.5 18.5 0 0 1 5.5 24 A18.5 18.5 0 0 1 24 5.5 A18.5 18.5 0 0 1 42.5 24 Z" fill="#6FB1FF" stroke="#6FB1FF"/></g><g data-part="eyes"><circle cx="17.5" cy="19.5" r="2.6" fill="#fff"/><circle cx="30.5" cy="19.5" r="2.6" fill="#fff"/></g><g data-part="mouth"><path d="M16 34 C18 30.6 20.6 29 24 29 S30 30.6 32 34" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {all: null, head: "all", eyes: "all", mouth: "all"},
  motion: [{verb: "slide", part: "all", by: [0, 3], hold: 260, sfx: "wind"}],
};
