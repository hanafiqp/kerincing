// The pairs of app-pairs.mjs: each takes the icon we already have and adds a sign.
import { APP, LONG } from "./app-pairs.mjs";
export default async ({ add, BASES, from }) => {
  const MOVE = {
    push: (far, sfx) => ({ verb: "press", depth: far, sfx }), hop: (far, sfx) => ({ verb: "slide", by: [0, far], hold: 50, sfx }), slide: (far, sfx) => ({ verb: "slide", by: [-far, 0], hold: 50, sfx }),
    tilt: (amp, sfx) => ({ verb: "ring", pivot: [24, 42], amp, cycles: 1, tone: "none", sfx }),
  };
  for (const [group, things] of Object.entries(APP)) for (const [thing, [[verb, far, sfx, body, size, noun], signs]] of Object.entries(things)) {
    BASES[`${thing}+`] = await from(thing, { body, size, noun, step: MOVE[verb](far, sfx) });
    for (const w of signs.split(" ")) { const [called, kind = called] = w.split(":"); add(`${thing}-${LONG[called] ?? called}`, group, `${thing}+`, kind); }
  }
};
