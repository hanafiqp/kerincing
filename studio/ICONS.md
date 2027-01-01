# Writing a studio icon

One icon = one file, `studio/icons/<name>.js`. Write only that file.
After adding files, run `go run ./cmd/kerincing index` (it rewrites `icons/index.js`; never edit that by hand).

Look at these first; they are the reference for look and data shape:
`icons/box.js`, `icons/chest.js`, `icons/wallet.js`, `icons/laptop.js`, `icons/handbell.js`, `icons/receipt.js`, `icons/elevator.js`.

## File shape

```js
import { solid, gloss, waves } from "./kit.js";
const C = { base: "#E3A469", shade: "#B9783F", light: "#F7D9B3" };   // 1 hue + its shade + a light tint, 1 accent at most
export default {
  name: "gift-box",            // = file name, lower-case words joined by "-"
  label: "Gift box",           // shown under the tile
  group: "Room",               // one of the groups in app.js ORDER; new groups come from studio/plan/manifest.json
  story: "Lid lifts, a heart pops out",   // the motion as a 3-7 word story
  color: C.base,               // main color; outline/line/duotone/tonal use it
  accent: "#5bbf5a",           // optional second color for fun `class="s ac"` shapes (leaves, stems, a strap)
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"> ... </svg>`,
  parts: { body: null, lid: null, latch: "lid" },   // every data-part -> the part it is attached to (null = none)
  motion: [{ verb: "open", part: "lid", hinge: [6, 22], ... }],
};
```

## Drawing rules (these decide if it looks good at 24px and in outline)

1. **48 grid, live area 4..44.** The silhouette must reach at least 36 units on its long side. Small icons look like dots.
2. **Silhouette first.** The object must be recognisable from its filled outline alone. 1 to 3 big shapes.
3. **Detail budget: at most 3 small shapes without `class="dt"`.** Everything else that is decoration (text lines, stitching, straps, stripes, tiny screws, barcode bars, dial dots) gets `class="dt"`. `dt` is hidden in outline, duotone and at 24px and under.
4. **Minimum sizes**: a kept detail is at least 3 units wide; gaps between shapes are at least 3 units. Two shapes 1 unit apart become one blob in outline.
5. **Depth = `solid(d, C, dy)`** from kit.js (a shade copy offset down, class `sh`). Any other offset copy or rim shadow you draw yourself must have `class="sh"`. Gloss strips: `gloss(x, y, w)` or `class="hl"`.
6. **Style**: flat, rounded (rx 1.5 to 4), friendly. No gradients, no strokes thinner than 1.6, no text, no outlines in the solid drawing (except waves/streams drawn as lines). Colors: pick a clear hue per icon; light details use the tint, not white, except paper or glass.
7. **Don't copy** any existing icon set. Draw from the real object.

## Glyph and line layers (hand-drawn; required for new icons)

Besides `svg` (the full-color drawing, shown as style "color"), every icon carries two more drawings,
as inner SVG markup (no `<svg>` wrapper). They use **the same data-parts at the same places** as `svg`,
so the same motion animates them. Reference: `icons/wallet.js`, `icons/laptop.js`, `icons/chest.js`.

- `glyph`: one-color silhouette, Diggicons-like. Paint comes from the style, so write **no fill/stroke attributes**.
  - Details are **knockouts**: `class="ko"` shapes (holes in the background color), e.g. a keyhole, a screen, a snap.
  - A part that sits on top of another same-color part needs a separating gap: draw a copy of its outline first with
    `class="gap"` (a 2.5-unit background-colored edge), then the shape. Example: wallet flap, chest latch, laptop deck.
  - `class="t2"`: secondary areas shown in the full color in tonal style (optional).
  - `class="lit"`: glow/flash parts (start `opacity="0"`).
- `line`: strokes only, thin and even: the style sets 2 grid units (1px at 24px, 2px at 48px). No fill/stroke attributes.
  Styles fun, outline and duotone show it as drawn; style "line" shows it with the changes in `pen` (below).
  Never draw two parallel lines closer than 3 units (that reads as a double line); one line per edge.
  - Closed main shapes get `class="s"`: they hide what is behind them, and get the tint in duotone.
  - Inner details are short open paths (`d="M10 18.5 H21"`); tiny solid dots (headlights, rivets, a keyhole) use `class="dot"`:
    their size is set by the style (a little thicker than the line), so only their position matters. Anything bigger than a dot is a `class="s"` shape.
  - Keep 1-3 inner details. Shapes closer than 3 units merge; leave room.
  - Style "fun" (the default, cartoon look) is drawn from this layer: `s` shapes are filled with the icon color, outlined in navy ink.
    Mark light inner shapes (clock face, screen, page, paper, label, window) `class="s lt"`: they fill cream instead.
    Mark a second-material shape (leaf, stem, husk, cap, strap) `class="s ac"`: it fills with the icon's `accent`
    (falls back to `color`; a user-picked color paints both the same). One accent per icon at most.
    A liquid line (pour stream, drip) gets `class="liq"`: in fun it is drawn in the accent color instead of navy.
    `lit` parts glow warm yellow in fun; set `glowColor: "#hex"` on the icon for another glow (a blue drop, a white puff).
    Pick icon colors that stay bright under a navy outline (no near-black bodies).
    **Ink budget:** from a distance a fun icon must read as its color, not as navy. Every outline and open line is navy,
    so many small shapes or many detail lines turn the icon dark. Keep navy at or below 45% of painted pixels at 32px:
    `tools/ink/run.sh fun 32 <name1>,<name2>` prints the share per icon (mean of 30, 32 and 34px, so do not tune to one size). To get under budget: merge small pieces into one
    bigger shape, drop detail lines (rays, spokes, sparks: 3 at most, short), and let color fill do the work.
- `class="dt"` works in every layer: hidden at 24px and under.
- `pen`: style "line", as one pen would draw it: a check is a single stroke, not the outline of a fat check, and a closed
  shape has a gap, so its line has two ends (the few with no room for one are in `tools/pen/full.txt`). You do not write it by hand. Finish `line`, then run
  `node tools/pen/run.mjs <name>`, look at `node tools/draw/draw.mjs --style line out.png <name>`, and if a stroke is wrong give
  the right one in `tools/pen/signs.mjs` (`SIGNS` for a stroke of your own, `KEEP` for a thin body that must stay an outline).
  What the values mean: `penned()` in `variants.js`. `node --test tools/pen/pen.test.mjs` checks that it is up to date.

## Simple icons

`bell-simple` stands beside `bell`: the sign for the thing, for menus and tables of real apps. Those files (`studio/icons/*-simple.js`) are written by
`node tools/plain/run.mjs` from one line drawing in `tools/plain/sets`; every style is made from that drawing. Do not change them by hand. How to draw one: `tools/plain/README.md`.

## Parts and attachment (the checker enforces this)

- Anything that moves is a `<g data-part="name">` (or a single element with data-part).
- A part that is attached to another part must be **inside it in the SVG** and declared, e.g. `latch: "lid"`. Example: suitcase latches sit on the lid, so they are inside the lid group and move with it.
- Part names are unique. Every data-part is in `parts`; every name in `parts` exists.
- A part used by a verb must not be (or be inside) `class="dt"`, or the story vanishes at small size.
- Hidden-until-played parts (glow, stream, waves, back faces) start with `opacity="0"`.

## Physical sense (the checker cannot see these; reviewers can)

- Lids and screens fold **forward, over the body**, never back through it. A hinge sits on the edge where the real hinge is.
- Things fall down, streams pour down from the spout, steam goes up.
- A part that moves carries everything mounted on it.
- The end pose must equal the start pose (every motion returns to rest).
- The motion tells the object's story (ticket tears, bell rings, drawer slides out, fan spins), not a generic wiggle.

## Verbs

All points are `[x, y]` on the 48 grid. Any step can take `delay` (ms). Several steps can be combined in `motion`.
Two steps may move the same part: while a step waits for its `delay`, and after it ends, the part follows the other step
(no inner-group workaround needed). Every animation must end at the part's rest pose (the test page checks this).

| verb | required | options |
|---|---|---|
| `open` | `part`, `hinge` | `mode` rotate\|fold, `angle` (deg, rotate), `fold` (scale, fold: negative = flips over the hinge), `axis` y\|x, `lift` [dx,dy], `hold` ms, `material` hard\|soft\|paper\|leather, `back` (back-face part for two-faced folds), `latches` (parts flipped open first), `pop` (press-stud parts that pop first), `flop` 0..0.5 (soft overshoot), `reveal` + `revealBy` (parts that rise out), `squash`, `flash` (opacity flash part) |
| `press` | `part` | `depth` (px down) or `hinge`+`angle` (lever), `glow` (part lit on press), `squash`, `material` button\|stapler, `ding` (Hz of a ding), `hold` ms (stays pressed, e.g. a pedal) |
| `tear` | `a`, `b`, `hingeA`, `hingeB` | `angleA`, `angleB`, `driftB` [dx,dy], `whole`, `flecks`, `at` ms |
| `ring` | `part`, `pivot` | `style` swing\|rattle, `amp` deg, `cycles`, `tone` bell\|phone\|tick\|none, `pitch` Hz, `lag` {part, pivot, amp} (clapper), `waves` [waveL, waveR] (from `waves()` in kit) |
| `spin` | `part`, `pivot` | `turns`, `dir` 1\|-1, `style` spin\|tick, `step` deg + `steps` (tick: clock hands), `duration` ms, `sound` whirr\|whoosh\|none |
| `pour` | `part`, `pivot` | `angle` deg, `hold` ms, `stream` (part, drawn as a falling column below the spout, grows from its top), `fill` (part that rises, grows from its bottom) |
| `light` | `glow` or `sequence` | `rays` (part), `fill` (sequence parts stay lit as the next comes on, like a battery), `press` (switch part), `flicker`, `blink` n, `hold` ms, `tone` ping\|hum\|beep (sequence step beeps only)\|none (silent). Glow parts are normally hidden at rest (`opacity="0"`); one visible at rest (steam) dips, lights, and ends visible again |
| `slide` | `part`, `by` [dx,dy] | `grow` (scale at the end), `hold` ms, `material` drawer\|zip\|switch\|whoosh\|none (whoosh = soft air, for wind, waves, rising suns; none = silent) |
| `pop` | `part` | `scale` (peak, default 1.25), `beats` (default 1), `gap` ms between beats, `origin` (default "50% 50%", the part's centre), `tone`: "pop" / "beat" / "none". Use for hearts, badges, stickers, bubbles instead of `slide` with `grow`. |

**What it is made of (`body`, `size`).** Every icon says it, next to `group`: `body: "wood", size: 1.4`. The verb sounds (swish, slam, click, tick)
and many presets take their sound from it, so a wooden door and a fridge differ although both use `open`.
Bodies (studio/bodies.js): `wood` `metal` `glass` `ceramic` `plastic` `rubber` `paper` `cloth` `leather` `stone` `plant` `food` `water` `creature` `ui` (things on a screen).
`size` 1 = held in one hand, 0.4 = a coin, 2.5 = a door or fridge, 3 to 4 = a vehicle. Without them the group decides, which is only a rough guess.
Left and right come from the motion by themselves: a slide to the right is heard on the right (`wayOf` in `bodies.js`; the direction counts, not the distance), a hinge on the left lands on the right, a swing alternates, vehicles pass by. Named sounds land when the part lands.
Two different things should not share a sound; check with `node tools/sound/audit.mjs --list`.

**The sound scheme.** Three rules, kept in `tools/sound/scheme.mjs` and checked by `scheme.test.mjs`:
1. Same meaning, same sound; another meaning, another sound. A plus sounds the same bare, on a square and on a circle; backspace does not sound like braces, and two of a thing (check-double, chevrons) not like one. Shapes share a sound, each on its own note (`HALF` in `studio/sounds.js`: give a new shape one); an arrow that turns or stops is heard turning or stopping (the preset reads the way from the icon name).
2. An animal is heard only where the animal is. A sign (every "Basic ..." group, and the other groups of an interface: `isSign()` in `studio/bodies.js`) uses only the sounds made for signs. Letters ring their own note, Interface has real things in it, and `OWN` in `scheme.mjs` names the few other exceptions.
3. An icon is quick: about 1 s for a sign, 1.6 s for a thing. A longer motion first waits less, then moves at most a quarter faster; a sound is never played faster, it fades out. So keep the story short yourself. `time: <ms>` on the icon asks for more; only a recording needs it.

A sign also gets one short low thump under its first clear note, made by the desk (`thump()` in `audio.js`). Do not add one yourself. A sign with no such note gets none: it is only air (`look`, `swipe`), a rattle, or already low (`deny`, `erase`, `heartbeat`). The full list is in `sound.test.mjs`. A thing gets none: it has a body of its own.

**Glass style.** The biggest shape of the `glyph` becomes the frosted sheet; smaller shapes lying on it are details; the rest is dark, behind it, and blurred through it.
If the guess is wrong, say it per part: `glass: { front: ["lid"], back: ["body"], top: ["badge"] }`.
A shape drawn on a cut-out (`ko`) covers it, so the hands of a clock show. If the shape fills the cut-out (juice in a glass), it should stay dark: `glass: { filled: true }`.

**Object sounds (`sfx`).** When the thing makes a sound of its own (an engine, a call, a tune), give it that:
add `sfx: "<preset>"` to the step whose motion is the main action; it replaces that step's default sound.
`sfxAt: <ms>` starts it later in the step, so it lands on the moment (blades shut, links clink back).
Presets (studio/sounds.js): signs `touch` `key` `erase` `pair` `same` `clash` `split` `updown` `near` `grow` `shrink` `count` `rows` `dots` `loop` `rise` `fall` `glide` `step` `stepup` `stepdown` `corners` `round` `stamp` `swipe` `play` `pause` `halt` `ping` `look` `write` `signal` `level` `off` `cog` `latch` `charge` `clasp` `vibrate` (phone) `zap` `hum` (electricity); vehicles `engine` `horn` `ship-horn` `bike-bell` `tram-bell` `train` `siren` `jet` `rotor` `skate`; devices & media `beep` `boot` `music`
`strum` `jingle` `typing` `shutter` `phone-ring` `coin` `sparkle` `success`; on-screen answers `add` `remove` `deny` `alert` `query` `sent` `drop`; instruments `brass` `reed` `flute` `bow` `crash` `shaker`; `rattle` (dice, seeds) `motor` (drill, mixer); nature `thunder` `rain` `wind` `rustle` `fire` `water`
`bubble` `sizzle` `steam` `ice`; mechanical `click` `snip`; food & textures `crunch` `crack` `slurp` `squish` `chop` `clink` `rasp`; creatures & toys `squeak` `chirp` `meow` `woof` `hoot` `buzz` `roar` `trumpet` `croak` `moo` `baa` `bleat` (goat) `oink` `cluck` `neigh` `quack` `heartbeat` `boing` `whistle` `pop` `swoosh` `cheer`.
A call that waves and noise cannot make may be a recording: import it from `studio/samples/`, set `sample:` on the icon and use `sfx: "roar"` (see `lion.js`). It adds about 20 KB, so only when nothing else works, and only from a CC0 source, named in the sample file.
`sfx: "none"` makes a step silent (a second flap, a quiet part). Rule: a car never sounds like a bell. If no preset fits and the default verb sound is wrong, say so in your report.

Pick the verb that tells the story. If none fits well, combine two (e.g. `press` a button + `light` a glow, `slide` a drawer + `reveal`).

## Check your work

`node tools/draw/draw.mjs OUT.png <name1>,<name2>` draws the icons without a browser: every style, 24px sizes and moments of the
motion on one sheet, and prints what the checker found and the ink share (limit 40% there). Needs `npm ci` in `site/` once.
Fix anything it lists, anything that floats, folds the wrong way, or turns to mush at 24px.

In a browser, if you want to click: `http://127.0.0.1:5177/studio/review.html?only=<name1>,<name2>` (filmstrip + checker),
`...&mode=styles` and `...?mode=sizes&only=...`. `tools/ink/run.sh fun 32 <names>` measures ink there (limit 45%).

**Other names.** People type `trash`, `close` or `settings`. If an icon has a common other name, add it in `studio/aliases.js`; search and `kerincing add` then find it.
The plain signs (plus, minus, x, check) are drawn in `tools/family/basics.mjs`.
