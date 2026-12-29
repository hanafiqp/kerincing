// The files an icon needs to move and sound, relative to the studio folder.
// Copied as they are, so the relative imports between them stay valid.
export const RUNTIME = ["mount.js", "player.js", "variants.js", "audio.js", "throat.js", "sample.js", "easing.js", "verbs.js", "sounds.js", "bodies.js", "glass.js", "icons/kit.js"];

// The recordings an icon brings along, from its source: import { x } from "../samples/x.js".
export const samplesOf = (source) => [...source.matchAll(/from "\.\.\/(samples\/[\w-]+\.js)"/g)].map((m) => m[1]);
