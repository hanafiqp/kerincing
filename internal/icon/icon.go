// Package icon reads Kerincing source icons, checks them against the
// style rules, and renders them in every style.
//
// A source icon is one SVG file on a 24x24 grid with up to three layers:
//
//	base   closed shapes; filled in solid styles
//	detail lines drawn on top of base; cut out of base in solid styles
//	frame  lines that are always drawn in the icon color (handles, posts)
//
// Motion, sound and color live as data-* attributes on the root <svg>.
package icon

import (
	"encoding/xml"
	"fmt"
	"os"
	"path/filepath"
	"sort"
	"strconv"
	"strings"
)

// Layers, in the order they are drawn.
var Layers = []string{"base", "detail", "frame"}

// Motions the web runtime knows. Keep in sync with web/motion.js.
var Motions = []string{"swing", "hop", "dash", "press", "wobble", "pop", "flip", "spin", "drop"}

// Sounds the web runtime knows. Keep in sync with web/sound.js.
var Sounds = []string{"thud", "whoosh", "chime", "beep", "flip", "drop", "whirr", "shutter", "boing", "stamp"}

// Node is a generic XML element.
type Node struct {
	XMLName  xml.Name
	Attrs    []xml.Attr `xml:",any,attr"`
	Children []Node     `xml:",any"`
	Text     string     `xml:",chardata"`
}

// Attr returns the value of a local attribute name, or "".
func (n Node) Attr(name string) string {
	for _, a := range n.Attrs {
		if a.Name.Local == name {
			return a.Value
		}
	}
	return ""
}

// Face is where the "alive" style puts the eyes.
type Face struct {
	X, Y, Scale float64
	HideDetail  bool
}

// Icon is one parsed source icon.
type Icon struct {
	Name     string
	Category string
	Color    string
	Motion   string
	Pivot    [2]float64
	Sound    string
	Face     *Face
	Layers   map[string][]Node // layer name -> shapes
	Root     Node
}

// Load reads and parses one source file. It does not validate the
// rules; call Validate for that.
func Load(path string) (*Icon, error) {
	data, err := os.ReadFile(path)
	if err != nil {
		return nil, err
	}
	name := strings.TrimSuffix(filepath.Base(path), ".svg")
	return Parse(name, data)
}

// Parse parses source SVG bytes.
func Parse(name string, data []byte) (*Icon, error) {
	var root Node
	if err := xml.Unmarshal(data, &root); err != nil {
		return nil, fmt.Errorf("%s: not valid XML: %w", name, err)
	}
	ic := &Icon{
		Name:     name,
		Root:     root,
		Category: root.Attr("data-category"),
		Color:    root.Attr("data-color"),
		Motion:   root.Attr("data-motion"),
		Sound:    root.Attr("data-sound"),
		Layers:   map[string][]Node{},
	}
	if p := nums(root.Attr("data-pivot")); len(p) == 2 {
		ic.Pivot = [2]float64{p[0], p[1]}
	}
	if f := root.Attr("data-face"); f != "" {
		parts := strings.Fields(f)
		v := nums(strings.Join(parts[:min(3, len(parts))], " "))
		if len(v) == 3 {
			ic.Face = &Face{X: v[0], Y: v[1], Scale: v[2], HideDetail: len(parts) > 3 && parts[3] == "hide"}
		}
	}
	for _, g := range root.Children {
		if g.XMLName.Local == "g" {
			ic.Layers[g.Attr("id")] = g.Children
		}
	}
	return ic, nil
}

// LoadDir loads every .svg in dir, sorted by name.
func LoadDir(dir string) ([]*Icon, error) {
	files, err := filepath.Glob(filepath.Join(dir, "*.svg"))
	if err != nil {
		return nil, err
	}
	sort.Strings(files)
	var out []*Icon
	for _, f := range files {
		ic, err := Load(f)
		if err != nil {
			return nil, err
		}
		out = append(out, ic)
	}
	return out, nil
}

func nums(s string) []float64 {
	var out []float64
	for _, f := range strings.Fields(strings.ReplaceAll(s, ",", " ")) {
		v, err := strconv.ParseFloat(f, 64)
		if err != nil {
			return nil
		}
		out = append(out, v)
	}
	return out
}
