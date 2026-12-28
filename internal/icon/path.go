package icon

import (
	"fmt"
	"math"
	"strconv"
	"strings"
)

// Segment is one path command with its numbers, e.g. {'L', [12 4]}.
type Segment struct {
	Cmd  byte
	Args []float64
}

// argCount is how many numbers each absolute command takes per repeat.
var argCount = map[byte]int{
	'M': 2, 'L': 2, 'H': 1, 'V': 1, 'C': 6, 'S': 4, 'Q': 4, 'T': 2, 'A': 7, 'Z': 0,
}

// ParsePath reads an SVG path "d" string. Only absolute (upper-case)
// commands are accepted: it keeps the source easy to check and to edit.
func ParsePath(d string) ([]Segment, error) {
	toks, err := tokenize(d)
	if err != nil {
		return nil, err
	}
	var segs []Segment
	i := 0
	var cmd byte
	for i < len(toks) {
		t := toks[i]
		fresh := t.isCmd
		if t.isCmd {
			cmd = t.cmd
			i++
		} else if cmd == 0 {
			return nil, fmt.Errorf("path must start with a command")
		}
		n, ok := argCount[cmd]
		if !ok {
			if cmd >= 'a' && cmd <= 'z' {
				return nil, fmt.Errorf("relative command %q not allowed, use %q", cmd, cmd-32)
			}
			return nil, fmt.Errorf("unknown command %q", cmd)
		}
		if n == 0 {
			// A number right after Z would otherwise repeat Z forever.
			if !fresh {
				return nil, fmt.Errorf("Z takes no numbers")
			}
			segs = append(segs, Segment{Cmd: cmd})
			continue
		}
		if i+n > len(toks) {
			return nil, fmt.Errorf("command %q needs %d numbers", cmd, n)
		}
		args := make([]float64, n)
		for k := 0; k < n; k++ {
			if toks[i+k].isCmd {
				return nil, fmt.Errorf("command %q needs %d numbers", cmd, n)
			}
			args[k] = toks[i+k].num
		}
		i += n
		segs = append(segs, Segment{Cmd: cmd, Args: args})
		// Numbers after M without a new command mean L.
		if cmd == 'M' {
			cmd = 'L'
		}
	}
	if len(segs) == 0 {
		return nil, fmt.Errorf("empty path")
	}
	if segs[0].Cmd != 'M' {
		return nil, fmt.Errorf("path must start with M")
	}
	return segs, nil
}

// Points returns every coordinate pair a path touches: end points,
// control points, and sample points along each arc so a bulging arc
// cannot leave the grid unnoticed.
func Points(segs []Segment) [][2]float64 {
	var pts [][2]float64
	var cur, start [2]float64
	for _, s := range segs {
		a := s.Args
		switch s.Cmd {
		case 'M':
			cur = [2]float64{a[0], a[1]}
			start = cur
			pts = append(pts, cur)
		case 'Z':
			cur = start
		case 'L', 'T':
			cur = [2]float64{a[0], a[1]}
			pts = append(pts, cur)
		case 'H':
			cur = [2]float64{a[0], cur[1]}
			pts = append(pts, cur)
		case 'V':
			cur = [2]float64{cur[0], a[0]}
			pts = append(pts, cur)
		case 'C':
			pts = append(pts, [2]float64{a[0], a[1]}, [2]float64{a[2], a[3]})
			cur = [2]float64{a[4], a[5]}
			pts = append(pts, cur)
		case 'S', 'Q':
			pts = append(pts, [2]float64{a[0], a[1]})
			cur = [2]float64{a[2], a[3]}
			pts = append(pts, cur)
		case 'A':
			end := [2]float64{a[5], a[6]}
			pts = append(pts, arcSamples(cur, a[0], a[1], a[3] != 0, a[4] != 0, end)...)
			cur = end
			pts = append(pts, cur)
		}
	}
	return pts
}

// arcSamples returns points along an SVG arc with rotation 0, using the
// endpoint-to-center conversion from the SVG spec (appendix B.2.4).
func arcSamples(p1 [2]float64, rx, ry float64, large, sweep bool, p2 [2]float64) [][2]float64 {
	rx, ry = math.Abs(rx), math.Abs(ry)
	if rx == 0 || ry == 0 || p1 == p2 {
		return nil
	}
	x1p, y1p := (p1[0]-p2[0])/2, (p1[1]-p2[1])/2
	// Radii too small for the chord are scaled up, as browsers do.
	if l := x1p*x1p/(rx*rx) + y1p*y1p/(ry*ry); l > 1 {
		rx, ry = rx*math.Sqrt(l), ry*math.Sqrt(l)
	}
	num := rx*rx*ry*ry - rx*rx*y1p*y1p - ry*ry*x1p*x1p
	den := rx*rx*y1p*y1p + ry*ry*x1p*x1p
	co := math.Sqrt(math.Max(0, num/den))
	if large == sweep {
		co = -co
	}
	cxp, cyp := co*rx*y1p/ry, -co*ry*x1p/rx
	cx, cy := cxp+(p1[0]+p2[0])/2, cyp+(p1[1]+p2[1])/2
	ang := func(ux, uy, vx, vy float64) float64 { return math.Atan2(ux*vy-uy*vx, ux*vx+uy*vy) }
	t1 := ang(1, 0, (x1p-cxp)/rx, (y1p-cyp)/ry)
	dt := ang((x1p-cxp)/rx, (y1p-cyp)/ry, (-x1p-cxp)/rx, (-y1p-cyp)/ry)
	if !sweep && dt > 0 {
		dt -= 2 * math.Pi
	} else if sweep && dt < 0 {
		dt += 2 * math.Pi
	}
	const n = 32
	out := make([][2]float64, 0, n)
	for i := 1; i < n; i++ {
		t := t1 + dt*float64(i)/n
		out = append(out, [2]float64{cx + rx*math.Cos(t), cy + ry*math.Sin(t)})
	}
	return out
}

// Closed reports whether every subpath ends with Z.
func Closed(segs []Segment) bool {
	open := false
	for _, s := range segs {
		switch s.Cmd {
		case 'M':
			if open {
				return false
			}
			open = true
		case 'Z':
			open = false
		}
	}
	return !open
}

type token struct {
	isCmd bool
	cmd   byte
	num   float64
}

func tokenize(d string) ([]token, error) {
	var toks []token
	i := 0
	for i < len(d) {
		c := d[i]
		switch {
		case c == ' ' || c == ',' || c == '\n' || c == '\t' || c == '\r':
			i++
		case (c >= 'A' && c <= 'Z') || (c >= 'a' && c <= 'z'):
			if c == 'e' || c == 'E' {
				return nil, fmt.Errorf("unexpected %q", c)
			}
			toks = append(toks, token{isCmd: true, cmd: c})
			i++
		default:
			j := i
			if d[j] == '-' || d[j] == '+' {
				j++
			}
			dot := false
			for j < len(d) && (d[j] >= '0' && d[j] <= '9' || d[j] == '.' && !dot) {
				if d[j] == '.' {
					dot = true
				}
				j++
			}
			if j < len(d) && (d[j] == 'e' || d[j] == 'E') {
				j++
				if j < len(d) && (d[j] == '-' || d[j] == '+') {
					j++
				}
				for j < len(d) && d[j] >= '0' && d[j] <= '9' {
					j++
				}
			}
			if j == i {
				return nil, fmt.Errorf("unexpected %q at %d", c, i)
			}
			f, err := strconv.ParseFloat(strings.TrimPrefix(d[i:j], "+"), 64)
			if err != nil {
				return nil, fmt.Errorf("bad number %q", d[i:j])
			}
			toks = append(toks, token{num: f})
			i = j
		}
	}
	return toks, nil
}
