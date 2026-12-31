# Custom packs

The icons one app uses, drawn for that app. What they show is also in the main set, so anyone can use it with motion and sound. They are plain SVG files: no motion, no sound, no other styles. They are not in `studio/icons/`, so the
studio, the counts and the npm package do not list them.

| Pack | For | Page |
|---|---|---|
| `kolibri/` | Kolibri, a trip planner | `/studio/kolibri/` |

- `kolibri/*.svg`: line icons for buttons. 48 x 48, stroke 3.8, round ends, `currentColor`. Made to stay clear at 18 to 26 px.
- `kolibri/solid/*.svg`: filled icons for small circles, such as the type of an event.

To add an icon, put an SVG file in the folder. The page finds it by itself.

The page also shows similar icons of the main set, and the studio shows when a chosen icon has one here. Both come from
`site/src/pack.js`, by name. Where the names do not match, add the pair to `KIN` there.
