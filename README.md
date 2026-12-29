# Kerincing

Icons that move and make a sound. **Pilot stage:** 10 reference icons in
the Travel category, each in 8 styles, with spring motion and spatial sound.

The goal of the pilot is to find out whether an icon set of about 6,800
base shapes × 8 styles can be made with Claude, and at what quality, cost
and review time.

## Run

Needs Go 1.26+. No Node (only the site and the npm package need it).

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
| `studio/` | The current icon set (`studio/icons/`, see ICONS.md), its runtime, and the studio page |
| `site/` | Public site (Astro, on Vercel) |
| `npm/` | npm package: CLI and MCP server |
| `dist/` | Build output (not committed) |

## How it works

- **Styles:** the build makes outline, solid, duotone, tonal, glass, dots, sticker and alive from the same layers. Only the paint changes, never the shape.
- **Motion:** each icon names a preset (`swing`, `hop`, `dash`…). The preset kicks damped springs for rotation, position and scale. The motion respects `prefers-reduced-motion`.
- **Sound:** nothing is recorded. Each sound is built from oscillators and noise when it plays. A stereo panner follows the icon as it moves. Three packs (felt, chime, arcade) change the timbre of every sound.

## Site

`site/` is an Astro project with two pages: the landing page and the studio. It reads the
icons and their runtime from `studio/`. The page in `studio/index.html` is the local tool for drawing and reviewing icons. Needs Node 22+.

```sh
cd site && npm install && npm run dev
```

`site/api/plays.js` counts how often each icon is played, by all visitors together. It needs a Redis database: in the Vercel project,
Storage > Upstash for Redis, connected to Production and Preview, then redeploy. Without one the counts stay hidden.
Requests from `/request/` land in the same database, in the list `requests`: open it in the Upstash data browser.
Previews count in a separate list.

Vercel builds it with `site` as the root directory: a preview for each pull request, production from `pilot`.

## npm package

`npm/` is the `kerincing` package: the CLI (`npx kerincing add bell`) and the MCP server
(`npx kerincing mcp`). `npm test` in there packs it, installs the tarball and tests that.

### Release

The CLI, the MCP server and the icons share one version. The site has none: it deploys on every merge.

| Change | Version |
|---|---|
| Fix a drawing, motion, sound or bug | patch: 0.1.0 → 0.1.1 |
| New icons or options | minor: 0.1.0 → 0.2.0 |
| Rename or remove an icon, change `mount()` | minor before 1.0, major after |

1. In `npm/`, run `npm version <patch|minor|major>`. It changes the version only, because this is a subfolder; merge that.
2. Tag the merged commit: `git tag v0.2.0 && git push origin v0.2.0`. The release workflow tests and publishes it.

0.1.0 was published by hand. Before the first tag, add this repo's `release.yml` as a trusted publisher
in the package settings on npmjs.com. A new version can take a few minutes to show up on npm.

## Not yet

shadcn registry. Motion on Flutter, SwiftUI and Compose: they get the picture and the sound only.

## License

MIT, see [LICENSE](LICENSE).
