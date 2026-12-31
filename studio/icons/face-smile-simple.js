// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "face-smile-simple",
  label: "Face smile simple",
  group: "Faces",
  story: "Blinks and beams",
  color: "#FFC533",
  body: "creature",
  size: 1,
  simple: "face-smile",
  line: `<g data-part="all"><g data-part="head"><path class="s" d="M42.5 24 A18.5 18.5 0 0 1 24 42.5 A18.5 18.5 0 0 1 5.5 24 A18.5 18.5 0 0 1 24 5.5 A18.5 18.5 0 0 1 42.5 24 Z"/></g><g data-part="eyes"><circle class="pt" cx="17.5" cy="19.5" r="2.6"/><circle class="pt" cx="30.5" cy="19.5" r="2.6"/></g><g data-part="mouth"><path d="M15.5 28.5 C17.5 32.3 20.4 34 24 34 S30.5 32.3 32.5 28.5"/></g></g>`,
  glyph: `<g data-part="all"><g data-part="head"><path class="b" d="M42.5 24 A18.5 18.5 0 0 1 24 42.5 A18.5 18.5 0 0 1 5.5 24 A18.5 18.5 0 0 1 24 5.5 A18.5 18.5 0 0 1 42.5 24 Z"/></g><g data-part="eyes"><circle class="ko pt" cx="17.5" cy="19.5" r="2.6"/><circle class="ko pt" cx="30.5" cy="19.5" r="2.6"/></g><g data-part="mouth"><path class="ko i" d="M15.5 28.5 C17.5 32.3 20.4 34 24 34 S30.5 32.3 32.5 28.5"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><g data-part="head"><path d="M42.5 24 A18.5 18.5 0 0 1 24 42.5 A18.5 18.5 0 0 1 5.5 24 A18.5 18.5 0 0 1 24 5.5 A18.5 18.5 0 0 1 42.5 24 Z" fill="#FFC533" stroke="#FFC533"/></g><g data-part="eyes"><circle cx="17.5" cy="19.5" r="2.6" fill="#fff"/><circle cx="30.5" cy="19.5" r="2.6" fill="#fff"/></g><g data-part="mouth"><path d="M15.5 28.5 C17.5 32.3 20.4 34 24 34 S30.5 32.3 32.5 28.5" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {all: null, head: "all", eyes: "all", mouth: "all"},
  motion: [{verb: "ring", part: "all", pivot: [24, 24], amp: 7, cycles: 2, tone: "none", sfx: "success"}, {verb: "open", part: "eyes", hinge: [24, 19.4], mode: "fold", fold: 0.15, hold: 30, material: "soft", sfx: "none", delay: 120}],
};
