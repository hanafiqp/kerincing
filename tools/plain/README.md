# Simple icons

`airplane-simple` is for real apps: menus, tables, toolbars, forms. `airplane` is a picture of the thing; the simple icon is the **sign** for it.
You draw it once, as lines. `simple.mjs` makes every style from that drawing (fun, line, solid, glass, ...), so the shape and the direction are always the same,
and `run.mjs` writes the file `studio/icons/airplane-simple.js`. Name, group, colors and sound come from `airplane`.

One file per theme, `sets/<theme>.mjs`. Each icon is a list of shapes from `kit.mjs`:

```js
import { P, R, C, dot, part, mv, pair, cut, SIGN } from "../kit.mjs";
const PLANE = "M24 3.5 C26.6 3.5 ...";                    // a shape used by several icons
export default {
  airplane: [part("plane", P(mv(PLANE, { a: 45 })))],     // the part "plane" moves as in the other styles
  "airplane-check": [part("base", pair(P(PLANE), "check"))], // the sign stands free, the plane is cut away round it
  "trash-can": [part("lid", P("M6.5 12 H41.5 ...")), P("M10.5 12 L12.3 37.8 ...")],
  bell: { draw: [part("bell", P("..."))], motion: [{ verb: "ring", part: "bell", pivot: [24, 6], amp: 14, sfx: "ding" }] },
};
```

## How it should look

1. **48 grid, one line of 3.8 units** (1.9 px at 24 px), round ends and corners. The style paints it: no fill, stroke, transform or mask in the drawing.
2. **2 to 5 shapes.** Draw what tells it apart from other things, and stop there. No screws, no second outline, no shine, no shadow line.
3. **Fill the grid.** The long side is 36 to 41 units, from about 4 to 44; a square thing about 34 by 34, a round one about 37. The middle is near 24,24.
4. **Room between lines:** at least 7.5 units from middle to middle, or they close up at 16 px. Leave a detail out rather than squeeze it.
5. **Straight on.** From the front or the side, as in a road sign. A plane is seen from above. No perspective, except a box as a cube.
6. Corners of boxes: 4 to 5. Dots: `dot(x, y)`. Same thing, same drawing: share the path between the icons of a family.
7. The usual meaning wins: people must know it without the label. But it must still be the thing its `label` says.
8. **Drawn by us.** Think of the real object. Do not write down the paths of another icon set from memory.

## Not every icon needs one

An icon that is simple already (a clock, a star, an arrow in a circle) gets no simple version: it would be the same picture twice. Every icon
without a drawing here counts as simple already, so "clock-simple" finds the clock, and `bold: true` gives it this line and color. Draw one only if that is hard to read at 20 px. `node tools/plain/twins.mjs name` compares the two in every style:
up to 0.1 (the style line aside, where the gap counts) it is the same, and the tests say so; from there to about 0.25, look. Then take the drawing out of
`sets/`, or add the name to `PARTS` in `all.mjs` if another drawing uses it, and run `run.mjs` and the index.

## Signs in the corner

`pair(drawing, "check")` puts a sign from `SIGN` at the lower right and cuts the drawing away round it. Shrink or shift the drawing
to the upper left first, so enough of it stays. The sign is the part `mark`. A sign that means nothing small may be your own path: `pair(drawing, P("..."))`.
A slash for "off" runs from corner to corner: `cut(drawing, SLASH) + part("mark", SLASH)`.

## Motion

Use the part names the icon has (`parts` in the file of `airplane`) and put the pieces that should move in them. Names may be left out; what is in no part stands still.
A part inside another stays inside it. Look at `motion` in the icon file: a turn needs its `pivot` to suit your drawing. If it does not, give a `motion`
of your own with the same `sfx` and about the same length.

## Look at it

```sh
node tools/plain/run.mjs hotel                  # writes the icons of sets/hotel.mjs, and checks them
node tools/plain/sheet.mjs OUT.png hotel        # line and solid at 48, 24, 20 and 16 px, on dark, and three moments of the motion
node tools/plain/sheet.mjs OUT.png hotel --styles   # all styles; --wall for many icons at once
node tools/plain/live.mjs                       # a page that follows along
```

New or gone names also need `go run ./cmd/kerincing index`.

## Solid

`solid.mjs` fills the drawing: outer shapes are full, what lies inside them is a hole, a sign in the corner keeps its room. About one in fifteen needs a hint;
put it in `solid-says.mjs` (`node tools/plain/pairs.mjs --count name` shows the numbers of the strokes).
