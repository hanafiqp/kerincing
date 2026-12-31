# Working on Kerincing

What is where, how to run it, and how to release it. To use the icons, see the [README](README.md).

| Path | What |
|---|---|
| `studio/` | The icons (`studio/icons/`, see [ICONS.md](studio/ICONS.md)), their runtime, and the local page for drawing and reviewing them |
| `studio/custom/` | Icons for one app only, outside the main set (see [README](studio/custom/README.md)) |
| `tools/family/` | Draws most of the icons from short descriptions. Change a drawing here, then run `node tools/family/make.mjs` |
| `site/` | The public site (Astro, on Vercel) and its functions |
| `npm/` | The npm package: CLI and MCP server |
| `tools/draw`, `tools/sound` | Tests and audits for drawings and sounds |
| `cmd/kerincing/` | A small Go tool: `index` writes `studio/icons/index.js`, `serve` opens the local studio |

After adding or removing an icon by hand, run `go run ./cmd/kerincing index`. Needs Go 1.26+.
To draw and review icons, run `go run ./cmd/kerincing serve` and open http://127.0.0.1:5177/studio/.

The README pictures are in `.github/media/`.

## Site

`site/` is an Astro project with the landing page, the studio, the ranks, the request form and a page per icon group. It reads the
icons and their runtime from `studio/`. The page in `studio/index.html` is the local tool for drawing and reviewing icons. Needs Node 24.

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
