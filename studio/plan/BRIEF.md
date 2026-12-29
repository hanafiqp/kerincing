# Brief for icon agents

You draw one group of animated icons for kerincing, an animated icon set with sound.
Repo: `/Users/hanafiqp/.tuntas/workspaces/personal/kerincing` (branch `pilot`; do not commit, do not push).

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
- After writing files run `go run ./cmd/kerincing index` from the repo root, so the review pages see them.

## Check your work (all required)
- Server: `http://127.0.0.1:5177` (already running; if it is down, start `go run ./cmd/kerincing serve` in the background).
- **Never use the `mcp__tuntas-preview__*` tools.** They pop a permission prompt on the user's screen.
- **Never touch the macOS Keychain, passwords, keys or any other credential store.** If a Keychain dialog appears anyway, stop at once and report it. Never ask the user for a password.
- Ink check: use only `tools/ink/run.sh`. Do not copy it to a scratch folder.
- Screenshots and page dumps only through `tools/chrome.sh` (it turns Keychain access off and uses a fresh profile). Never start a browser binary yourself, never reuse older scripts from other scratch folders:
  `tools/chrome.sh --window-size=1300,900 --screenshot=OUT.png "URL"` or `tools/chrome.sh --dump-dom "URL"`
  then Read the PNG. Use your scratch folder for PNGs (given in your task).
- Look at: `studio/review.html?mode=styles&only=...`, `?style=fun&only=...` (filmstrip), `?style=outline&only=...`, `?mode=sizes&only=...`.
- The review page must say "checker found no problems" for your icons.
- Ink: `tools/ink/run.sh fun 32 name1,name2,...` must show every icon at or under 45%.

## Report (required)
- Write `notes.md` in your scratch folder as you go: per icon, verbs used and anything you are unsure about.
- End with a final report message: a table (file, verbs, story), checker result, ink range, icons you are unsure about,
  and verb limits you hit. Keep it short. A run that ends without this report is treated as failed.
