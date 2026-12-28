# Kerincing style guide

These rules apply to every source icon. A person, or Claude in a batch
run, draws one source file per icon. The build makes all 8 styles from it.
`kerincing check` enforces the rules marked ✔.

## Grid

- ✔ `viewBox="0 0 24 24"`.
- Draw inside 2..22. ✔ No point may go outside 1..23.
- Stroke is always 2 px, with round caps and joins. The source has no stroke attributes; the build adds them.
- Use whole or half pixels where you can (`12`, `12.5`). This keeps lines sharp.
- Corner radius: 2 for large bodies, 1 for small parts.

## Layers

| Layer | What goes in it | Rules |
|---|---|---|
| `base` | The main body: the parts that are filled in solid styles | ✔ Closed shapes only: paths end with `Z`, or use rect, circle, ellipse, polygon. ✔ Required. |
| `detail` | Lines drawn on top of the body (bands, lenses, windows) | Cut out of the body in solid and sticker. White in glass and alive. Must sit inside `base`. |
| `frame` | Lines outside the body (handles, posts, legs, buttons) | Always drawn in the icon color. |

- ✔ Only `path circle ellipse rect line polyline polygon`.
- ✔ Geometry attributes only. No `fill`, `stroke`, `transform`, `style`, `class` or `id`.
- ✔ Paths use absolute commands only (`M L H V C S Q T A Z`). ✔ Arc rotation is 0.
- Keep details to 1–3 lines. At 24 px with a 2 px stroke, more lines turn into mush.

## Root attributes

| Attribute | Example | Meaning |
|---|---|---|
| `data-category` | `travel` | Category folder name |
| `data-color` | `#E8772E` | Preview color. ✔ `#RRGGBB`. Output SVGs use `currentColor`. |
| `data-motion` | `hop` | ✔ One of: swing, hop, dash, press, wobble, pop, flip, spin, drop |
| `data-pivot` | `12 20` | Point the motion turns or squashes around. Bottom center for things that stand, top for things that hang. |
| `data-sound` | `thud` | ✔ One of: thud, whoosh, chime, beep, flip, drop, whirr, shutter, boing, stamp |
| `data-face` | `12 13 1` or `12 13 1 hide` | Eye position and size for the alive style. `hide` drops the detail lines when the eyes would sit on them. |

## Choosing motion and sound

Match what the real object does. A bell rings, a plane flies off, a
suitcase lands with a thud. If the object does nothing, use `pop` or `wobble`.
