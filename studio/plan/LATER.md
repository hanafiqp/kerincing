# For a later release

Ideas that are agreed but not built yet.

## Let people choose the sound of the Basic signs

Now the signs sound clean, with one low thump under the first clear note (`thump()` in `audio.js`). That stays the default. The other
candidates heard in the listening test become a choice:

| Choice | What it is |
| --- | --- |
| Clean + thump (default) | Made by the engine, one low thump under the first note |
| Clean | The same without the thump: `body: 0` |
| Marimba | Recordings: a wooden bar, a keyboard key, a paper swipe |
| Kalimba | Recordings: a kalimba, a bubble pop, a paper swipe |

- It is a separate setting from the tone (Crisp, Soft...): the tone colors all icons, this one only the signs (`isSign()` in `bodies.js`).
- "Same meaning, same sound" holds inside each choice, so the scheme and its tests stay as they are.
- Recordings load only when chosen, so the package does not grow for everybody.
- Recordings tried so far, all CC0 1.0 on Freesound: 185833 (marimba), 536550 (kalimba), 378085 (key), 744144 (pop), 147285 (paper). Check each licence page again before shipping, and name the source next to the sample.
- To decide then: the name of the setting in the npm package, and whether a single icon may override it.

## Depth for things

What makes a bell or a tap feel deep is the note, not the room. Aim for:

- a low register: a small bell near 500 to 700 Hz, not 1500;
- overtones close above the note (7 to 12 dB under it) and little above 2.5 kHz;
- a quick drop, then a slow quiet tail;
- no widening: late copies left and right carve holes in a sound and make it nasal.
