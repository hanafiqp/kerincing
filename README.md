# Kerincing

Icons that move and make a sound. **Pilot stage:** 10 reference icons in
the Travel category, each in 8 styles, with spring motion and spatial sound.

The goal of the pilot is to find out whether an icon set of about 6,800
base shapes × 8 styles can be made with Claude, and at what quality, cost
and review time.

## Run

Needs Go 1.26+. No Node.

```sh
go run ./cmd/kerincing check    # check every source icon against STYLE.md
go run ./cmd/kerincing build    # write dist/svg/<style>/<name>.svg and dist/icons.json
go run ./cmd/kerincing serve    # build, then preview at http://127.0.0.1:5177/web/
go test ./...
```

## Layout

| Path | What |
|---|---|
| `icons/<category>/<name>.svg` | Source icons: one drawing per icon (see STYLE.md) |
| `internal/icon` | Parser, rule checker and style renderer |
| `cmd/kerincing` | CLI: check, build, serve |
| `web/` | Preview page and the runtime: `motion.js` (springs) and `sound.js` (Web Audio) |
| `dist/` | Build output (not committed) |

## How it works

- **Styles:** the build makes outline, solid, duotone, tonal, glass, dots, sticker and alive from the same layers. Only the paint changes, never the shape.
- **Motion:** each icon names a preset (`swing`, `hop`, `dash`…). The preset kicks damped springs for rotation, position and scale. The motion respects `prefers-reduced-motion`.
- **Sound:** nothing is recorded. Each sound is built from oscillators and noise when it plays. A stereo panner follows the icon as it moves. Three packs (felt, chime, arcade) change the timbre of every sound.

## Not in the pilot

CLI install (`npx …`), MCP server, shadcn registry, framework components.
These come after the pilot shows that the icons are good enough.
