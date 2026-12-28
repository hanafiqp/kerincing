package icon

import (
	"fmt"
	"regexp"
	"slices"
)

// Grid limits. Shapes keep inside 2..22 by design; the check allows
// 1..23 so a round stroke cap may touch the 1px safety margin.
const (
	gridMin = 1.0
	gridMax = 23.0
)

// geometry lists the only attributes each shape may have. Paint
// (fill, stroke, opacity) comes from the style, never from the source.
var geometry = map[string][]string{
	"path":     {"d"},
	"circle":   {"cx", "cy", "r"},
	"ellipse":  {"cx", "cy", "rx", "ry"},
	"rect":     {"x", "y", "width", "height", "rx", "ry"},
	"line":     {"x1", "y1", "x2", "y2"},
	"polyline": {"points"},
	"polygon":  {"points"},
}

var hexColor = regexp.MustCompile(`^#[0-9A-Fa-f]{6}$`)

// Validate checks an icon against the style rules and returns every
// problem found (empty means the icon is fine).
func Validate(ic *Icon) []error {
	var errs []error
	bad := func(format string, a ...any) {
		errs = append(errs, fmt.Errorf("%s: "+format, append([]any{ic.Name}, a...)...))
	}
	r := ic.Root
	if r.XMLName.Local != "svg" {
		bad("root must be <svg>")
		return errs
	}
	if vb := r.Attr("viewBox"); vb != "0 0 24 24" {
		bad("viewBox must be \"0 0 24 24\", got %q", vb)
	}
	if ic.Category == "" {
		bad("missing data-category")
	}
	if !hexColor.MatchString(ic.Color) {
		bad("data-color must be #RRGGBB, got %q", ic.Color)
	}
	if !slices.Contains(Motions, ic.Motion) {
		bad("data-motion %q unknown, use one of %v", ic.Motion, Motions)
	}
	if !slices.Contains(Sounds, ic.Sound) {
		bad("data-sound %q unknown, use one of %v", ic.Sound, Sounds)
	}
	if p := nums(r.Attr("data-pivot")); len(p) != 2 || !inGrid(p[0], 0, 24) || !inGrid(p[1], 0, 24) {
		bad("data-pivot must be \"x y\" inside 0..24")
	}
	if r.Attr("data-face") != "" && (ic.Face == nil || ic.Face.Scale <= 0) {
		bad("data-face must be \"x y scale\" or \"x y scale hide\"")
	}

	seen := map[string]bool{}
	for _, g := range r.Children {
		id := g.Attr("id")
		if g.XMLName.Local != "g" || !slices.Contains(Layers, id) {
			bad("only <g id=\"base|detail|frame\"> allowed at top level, got <%s id=%q>", g.XMLName.Local, id)
			continue
		}
		if seen[id] {
			bad("layer %q appears twice", id)
		}
		// Render drops layer attributes, so paint or transforms here would
		// make the output differ from the source.
		for _, a := range g.Attrs {
			if a.Name.Space != "" || a.Name.Local != "id" {
				bad("layer <g> may only have id, got %q", a.Name.Local)
			}
		}
		seen[id] = true
		for i, s := range g.Children {
			where := fmt.Sprintf("%s[%d] <%s>", id, i, s.XMLName.Local)
			_, closed, err := ShapePoints(s)
			if err != nil {
				bad("%s: %v", where, err)
				continue
			}
			if id == "base" && !closed {
				bad("%s: base shapes must be closed (end paths with Z; no line/polyline)", where)
			}
		}
	}
	if len(ic.Layers["base"]) == 0 {
		bad("base layer is missing or empty")
	}
	return errs
}

// ShapePoints checks one shape's attributes and bounds, and returns the
// points it touches and whether it is a closed (fillable) shape.
func ShapePoints(s Node) (pts [][2]float64, closed bool, err error) {
	name := s.XMLName.Local
	allowed, ok := geometry[name]
	if !ok {
		return nil, false, fmt.Errorf("element not allowed")
	}
	if len(s.Children) > 0 {
		return nil, false, fmt.Errorf("shapes must not have children")
	}
	for _, a := range s.Attrs {
		// Namespaced attributes (f:d) would be written back as a second "d".
		if a.Name.Space != "" || !slices.Contains(allowed, a.Name.Local) {
			return nil, false, fmt.Errorf("attribute %q not allowed (paint comes from the style)", a.Name.Local)
		}
	}
	num := func(k string) (float64, error) {
		v := nums(s.Attr(k))
		if len(v) != 1 {
			return 0, fmt.Errorf("attribute %q must be one number", k)
		}
		return v[0], nil
	}
	need := func(keys ...string) ([]float64, error) {
		out := make([]float64, len(keys))
		for i, k := range keys {
			v, err := num(k)
			if err != nil {
				return nil, err
			}
			out[i] = v
		}
		return out, nil
	}
	// Sizes must be > 0; corner radii must be >= 0 when given.
	for _, k := range []string{"r", "width", "height"} {
		if s.Attr(k) != "" {
			if v, err := num(k); err != nil {
				return nil, false, err
			} else if v <= 0 {
				return nil, false, fmt.Errorf("attribute %q must be > 0", k)
			}
		}
	}
	for _, k := range []string{"rx", "ry"} {
		if s.Attr(k) != "" {
			v, err := num(k)
			if err != nil {
				return nil, false, err
			}
			if v < 0 || (name == "ellipse" && v == 0) {
				return nil, false, fmt.Errorf("attribute %q must not be negative (ellipse: > 0)", k)
			}
		}
	}

	switch name {
	case "path":
		segs, perr := ParsePath(s.Attr("d"))
		if perr != nil {
			return nil, false, perr
		}
		for _, sg := range segs {
			if sg.Cmd == 'A' {
				if sg.Args[0] <= 0 || sg.Args[1] <= 0 {
					return nil, false, fmt.Errorf("arc radius must be > 0")
				}
				if sg.Args[2] != 0 {
					return nil, false, fmt.Errorf("arc rotation must be 0")
				}
				if (sg.Args[3] != 0 && sg.Args[3] != 1) || (sg.Args[4] != 0 && sg.Args[4] != 1) {
					return nil, false, fmt.Errorf("arc flags must be 0 or 1")
				}
			}
		}
		pts, closed = Points(segs), Closed(segs)
	case "circle":
		v, e := need("cx", "cy", "r")
		if e != nil {
			return nil, false, e
		}
		pts, closed = [][2]float64{{v[0] - v[2], v[1] - v[2]}, {v[0] + v[2], v[1] + v[2]}}, true
	case "ellipse":
		v, e := need("cx", "cy", "rx", "ry")
		if e != nil {
			return nil, false, e
		}
		pts, closed = [][2]float64{{v[0] - v[2], v[1] - v[3]}, {v[0] + v[2], v[1] + v[3]}}, true
	case "rect":
		v, e := need("x", "y", "width", "height")
		if e != nil {
			return nil, false, e
		}
		pts, closed = [][2]float64{{v[0], v[1]}, {v[0] + v[2], v[1] + v[3]}}, true
	case "line":
		v, e := need("x1", "y1", "x2", "y2")
		if e != nil {
			return nil, false, e
		}
		pts = [][2]float64{{v[0], v[1]}, {v[2], v[3]}}
	case "polyline", "polygon":
		v := nums(s.Attr("points"))
		if len(v) < 4 || len(v)%2 != 0 {
			return nil, false, fmt.Errorf("points must be pairs of numbers")
		}
		for i := 0; i < len(v); i += 2 {
			pts = append(pts, [2]float64{v[i], v[i+1]})
		}
		closed = name == "polygon"
	}
	for _, p := range pts {
		if !inGrid(p[0], gridMin, gridMax) || !inGrid(p[1], gridMin, gridMax) {
			return nil, false, fmt.Errorf("point (%g, %g) is outside the grid %g..%g", p[0], p[1], gridMin, gridMax)
		}
	}
	return pts, closed, nil
}

// BaseBox returns the bounding box of the base layer: minX, minY, maxX, maxY.
func BaseBox(ic *Icon) (float64, float64, float64, float64) {
	minX, minY, maxX, maxY := 24.0, 24.0, 0.0, 0.0
	for _, s := range ic.Layers["base"] {
		pts, _, err := ShapePoints(s)
		if err != nil {
			continue
		}
		for _, p := range pts {
			minX, minY = min(minX, p[0]), min(minY, p[1])
			maxX, maxY = max(maxX, p[0]), max(maxY, p[1])
		}
	}
	return minX, minY, maxX, maxY
}

func inGrid(v, lo, hi float64) bool { return v >= lo && v <= hi }
