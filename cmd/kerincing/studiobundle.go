package main

import (
	"fmt"
	"net/http"
	"regexp"
	"sort"
	"strings"
)

// The studio loads every icon as its own ES module. Past a few hundred icons
// that is hundreds of requests and several seconds of loading, so `serve`
// also answers /studio/icons/bundle.js: all icons in one module, rebuilt from
// the files on every request so it is never stale. The studio falls back to
// index.js when the bundle is missing (a plain static server).
//
// Icon files have a fixed shape that the bundler relies on:
//   import { a, b as c } from "./kit.js";   (named imports only, one line each)
//   ...consts...
//   export default { ... };                  (exactly one export)
// Anything else is an error, so an odd file fails loudly instead of silently.
// The bundler reads lines, not JavaScript: an `export default ` at the start of a
// line inside a template literal or comment would count as a second export,
// which is an error, so it still cannot change an icon silently.

var (
	importLine = regexp.MustCompile(`^import\s*\{([^}]*)\}\s*from\s*"([^"]+)";?\s*$`)
	exportLine = regexp.MustCompile(`^export\s`)
	defaultExp = regexp.MustCompile(`^export\s+default\s+`)
	asWord     = regexp.MustCompile(`\s+as\s+`)
	importKw   = regexp.MustCompile(`^import[\s{"*]`) // the keyword, not "importance:"
)

// studioBundle returns one ES module holding every icon in srcs (file name ->
// source), exporting hero, verbIcons and all like index.js does.
func studioBundle(srcs map[string]string, hero map[string]bool) (string, error) {
	files := make([]string, 0, len(srcs))
	for f := range srcs {
		files = append(files, f)
	}
	sort.Strings(files)

	alias := map[string]string{} // module path -> m0, m1, ...
	var modules []string
	var body strings.Builder
	var heroes, verbs []string
	for _, f := range files {
		if !validFile.MatchString(f) {
			return "", fmt.Errorf("%s: icon file names must be lower-case words joined by '-'", f)
		}
		id := jsIdent(f)
		var binds, lines []string
		exports := 0
		for _, l := range strings.Split(srcs[f], "\n") {
			switch {
			case importKw.MatchString(l):
				m := importLine.FindStringSubmatch(l)
				if m == nil {
					return "", fmt.Errorf("%s: only one-line named imports are supported: %s", f, l)
				}
				a, ok := alias[m[2]]
				if !ok {
					a = fmt.Sprintf("m%d", len(modules))
					alias[m[2]] = a
					modules = append(modules, m[2])
				}
				var names []string
				for _, n := range strings.Split(m[1], ",") {
					n = strings.TrimSpace(n)
					if n == "" {
						continue
					}
					names = append(names, asWord.ReplaceAllString(n, ": "))
				}
				binds = append(binds, fmt.Sprintf("  const { %s } = %s;", strings.Join(names, ", "), a))
			case exportLine.MatchString(l):
				if !defaultExp.MatchString(l) {
					return "", fmt.Errorf("%s: only `export default` is supported: %s", f, l)
				}
				exports++
				lines = append(lines, defaultExp.ReplaceAllString(l, "return "))
			default:
				lines = append(lines, l)
			}
		}
		if exports != 1 {
			return "", fmt.Errorf("%s: want exactly one `export default`, found %d", f, exports)
		}
		fmt.Fprintf(&body, "\n// %s\nconst %s = (() => {\n%s\n%s\n})();\n", f, id, strings.Join(binds, "\n"), strings.Join(lines, "\n"))
		if hero[f] {
			heroes = append(heroes, id)
		} else {
			verbs = append(verbs, id)
		}
	}

	var b strings.Builder
	b.WriteString("// Built by `kerincing serve` from studio/icons/*.js on each request. Do not save or edit.\n")
	for _, m := range modules {
		fmt.Fprintf(&b, "import * as %s from %q;\n", alias[m], m)
	}
	b.WriteString(body.String())
	fmt.Fprintf(&b, "\nexport const hero = [%s];\n", strings.Join(heroes, ", "))
	fmt.Fprintf(&b, "export const verbIcons = [%s];\n", strings.Join(verbs, ", "))
	b.WriteString("export const all = [...hero, ...verbIcons];\n")
	return b.String(), nil
}

// serveStudioBundle answers /studio/icons/bundle.js.
func serveStudioBundle(w http.ResponseWriter, _ *http.Request) {
	srcs, hero, err := scanStudioIcons()
	var out string
	if err == nil {
		out, err = studioBundle(srcs, hero)
	}
	if err != nil {
		// The studio falls back to index.js, which shows the real error per file.
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Header().Set("Content-Type", "text/javascript; charset=utf-8")
	w.Header().Set("Cache-Control", "no-store")
	_, _ = w.Write([]byte(out))
}
