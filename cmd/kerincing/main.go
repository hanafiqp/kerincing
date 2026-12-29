// Command kerincing checks, builds and previews the icon set.
//
//	kerincing check            check every source icon against the rules
//	kerincing build            write dist/svg/<style>/<name>.svg and dist/icons.json
//	kerincing serve [-addr]    serve the preview page (runs build first)
//	kerincing index            rewrite studio/icons/index.js from the icon files
package main

import (
	"encoding/json"
	"flag"
	"fmt"
	"log"
	"net/http"
	"os"
	"path/filepath"

	"github.com/hanafiqp/kerincing/internal/icon"
)

const srcDir = "icons"

func main() {
	if len(os.Args) < 2 {
		usage()
	}
	switch os.Args[1] {
	case "check":
		if _, err := checkAll(); err != nil {
			fmt.Fprintln(os.Stderr, err)
			os.Exit(1)
		}
	case "build":
		if err := build(); err != nil {
			fmt.Fprintln(os.Stderr, err)
			os.Exit(1)
		}
	case "index":
		n, err := writeStudioIndex()
		if err != nil {
			fmt.Fprintln(os.Stderr, err)
			os.Exit(1)
		}
		fmt.Printf("studio/icons/index.js: %d icons\n", n)
	case "serve":
		fs := flag.NewFlagSet("serve", flag.ExitOnError)
		addr := fs.String("addr", "127.0.0.1:5177", "listen address")
		_ = fs.Parse(os.Args[2:])
		if err := build(); err != nil {
			fmt.Fprintln(os.Stderr, err)
			os.Exit(1)
		}
		http.Handle("/", http.FileServer(http.Dir(".")))
		http.HandleFunc("/studio/icons/bundle.js", serveStudioBundle)
		log.Printf("preview: http://%s/web/", *addr)
		log.Fatal(http.ListenAndServe(*addr, nil))
	default:
		usage()
	}
}

func usage() {
	fmt.Fprintln(os.Stderr, "usage: kerincing check | build | index | serve [-addr host:port]")
	os.Exit(2)
}

// checkAll loads every category folder under icons/ and validates it.
func checkAll() ([]*icon.Icon, error) {
	dirs, err := filepath.Glob(filepath.Join(srcDir, "*"))
	if err != nil {
		return nil, err
	}
	var all []*icon.Icon
	problems := 0
	for _, d := range dirs {
		if st, err := os.Stat(d); err != nil || !st.IsDir() {
			continue
		}
		icons, err := icon.LoadDir(d)
		if err != nil {
			return nil, err
		}
		for _, ic := range icons {
			for _, e := range icon.Validate(ic) {
				fmt.Fprintln(os.Stderr, "  ✗", e)
				problems++
			}
		}
		all = append(all, icons...)
	}
	if problems > 0 {
		return nil, fmt.Errorf("%d problem(s) in %d icon(s)", problems, len(all))
	}
	fmt.Printf("✓ %d icons pass\n", len(all))
	return all, nil
}

type manifestIcon struct {
	Name     string            `json:"name"`
	Category string            `json:"category"`
	Color    string            `json:"color"`
	Motion   string            `json:"motion"`
	Pivot    [2]float64        `json:"pivot"`
	Sound    string            `json:"sound"`
	SVG      map[string]string `json:"svg"`
}

func build() error {
	icons, err := checkAll()
	if err != nil {
		return err
	}
	var manifest []manifestIcon
	for _, ic := range icons {
		m := manifestIcon{Name: ic.Name, Category: ic.Category, Color: ic.Color, Motion: ic.Motion, Pivot: ic.Pivot, Sound: ic.Sound, SVG: map[string]string{}}
		for _, st := range icon.Styles {
			svg, err := icon.Render(ic, st)
			if err != nil {
				return err
			}
			m.SVG[st] = svg
			out := filepath.Join("dist", "svg", st, ic.Name+".svg")
			if err := os.MkdirAll(filepath.Dir(out), 0o755); err != nil {
				return err
			}
			if err := os.WriteFile(out, []byte(svg+"\n"), 0o644); err != nil {
				return err
			}
		}
		manifest = append(manifest, m)
	}
	data, err := json.Marshal(map[string]any{"styles": icon.Styles, "icons": manifest})
	if err != nil {
		return err
	}
	if err := os.WriteFile(filepath.Join("dist", "icons.json"), data, 0o644); err != nil {
		return err
	}
	fmt.Printf("✓ built %d icons × %d styles = %d SVGs\n", len(icons), len(icon.Styles), len(icons)*len(icon.Styles))
	return nil
}
