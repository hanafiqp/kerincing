# Brief for icon agents

You draw one group of animated icons for kerincing, an animated icon set with sound.
Repo folder and branch: given in your task. Do not commit, do not push, no git commands that change anything.

## Read first
1. `studio/ICONS.md`: the authoring guide. Every rule there applies (file shape, drawing rules,
   glyph and line layers, fun style, **ink budget**, parts and attachment, verbs, checks).
2. Three good examples in `studio/icons/`: `laptop.js` (open), `bell-notification.js` (ring + pop),
   `credit-card.js` (fold with a back face).
3. Your exact icon names: `studio/plan/manifest.json`, under your group. Draw exactly those names,
   no more, no fewer, no renames. If a name is impossible, draw the closest object and say why in your report.

## Rules
- Draw from the real object. Never copy another icon set (Lucide, Material, Phosphor, Font Awesome, Diggicons, Jiggicons...).
- Each icon has `svg` (full color), `glyph` and `line` layers with the same `data-part` names.
- The motion tells the object's story. Use the verbs in ICONS.md: open, press (`hold`), tear, ring (`tone: none|tick`),
  spin, pour, light (`fill`), slide (`material: drawer|zip|switch|whoosh|none`), pop (scale from centre, `beats`).
- Every icon needs a sound that fits the object: set `sfx` (see "Object sounds" in ICONS.md) unless the verb's default already fits. Vehicles rev, devices beep, animals make their call, music icons play notes. `sfx: "none"` silences a step.
- Fun style is the default look: bright body color, cream (`s lt`) inner shapes, navy outline. Keep navy ink ≤ 45% at 32px.
- Second material (leaf, stem, husk, strap) in fun: `class="s ac"` plus `accent: "#hex"` on the icon. One accent at most.
- Pour streams and drips: `class="liq"` on the line, painted in the accent color in fun (not navy).
- `sfxAt: <ms>` lands an sfx later in its step (on impact). New presets: `click`, `snip`.
- `lit` glows yellow in fun; `glowColor: "#hex"` on the icon changes it. `light` `tone: "beep"` keeps only sequence beeps; `tone: "none"` is silent.
- Write only your own icon files. Do not edit `verbs.js`, `variants.js`, `app.js`, `ICONS.md`, `index.html` or other groups' icons.
- `body` and `size` on every icon (see ICONS.md). Things on a screen are `body: "ui"`.
- Do not run `kerincing index`; the lead does that when all groups are in.

## Families
Many names belong to one family (`user-check`, `mail-check`, `git-merge`...). A developer picks them side by side, so:
same base shape, same size, same stroke places across the family; only the meaning changes. Shared path data may be
written once in a constant at the top of each file (copy it; icon files import nothing but `./kit.js`).
Each member still moves and sounds in its own way: a check lands, an x shakes, a clock ticks.

## Check your work (all required)
- **Never start a browser, in any way.** No Chrome, Chromium, Playwright, Puppeteer, `tools/chrome.sh`, `tools/ink/run.sh`,
  no `mcp__tuntas-preview__*`, no `open`. A browser made a macOS password dialog appear on the user's screen; that must not happen again.
- **Never touch the Keychain, passwords, keys or any credential store**, and never use the network (`gh`, `git fetch`, `npm install`, `curl`).
- Draw and check with the tool made for this: `node tools/draw/draw.mjs OUT.png name1,name2,...` (up to 16 names; about a second).
  It prints the checker result and the navy ink share, and writes one sheet: every style, 24px sizes, and moments of the motion. Read the PNG.
  `--style glass OUT.png names` shows one style big. PNGs go in your scratch folder, never in the repo.
- Every icon must show `✓`: parts and attachments fine, glyph at least 34 units long, body and size set, ink at or under 40%.
- Look at every row yourself: is it clear at 24px in outline and solid? Does the motion make sense, and end where it began? Does glass read?
- Sound: `node tools/sound/audit.mjs --list` must not list your icon as sounding like an icon of another kind.

## Report (required)
- Write `notes.md` in your scratch folder as you go: per icon, verbs used and anything you are unsure about.
- End with a final report message: a checker result, ink range, icons you are unsure about,
  and verb limits you hit. Keep it short. A run that ends without this report is treated as failed.
