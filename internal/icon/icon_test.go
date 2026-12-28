package icon

import (
	"encoding/xml"
	"strings"
	"testing"
	"time"
)

const goodIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
  data-category="travel" data-color="#E8772E" data-motion="hop" data-pivot="12 20" data-sound="thud" data-face="12 13 1">
  <g id="base"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M4 16 A8 8 0 0 1 20 16 Z"/></g>
  <g id="detail"><path d="M7.5 10 V17"/></g>
  <g id="frame"><path d="M9 7 V5 H15 V7"/></g>
</svg>`

func mustParse(t *testing.T, src string) *Icon {
	t.Helper()
	ic, err := Parse("test", []byte(src))
	if err != nil {
		t.Fatal(err)
	}
	return ic
}

func TestValidateGood(t *testing.T) {
	if errs := Validate(mustParse(t, goodIcon)); len(errs) != 0 {
		t.Fatalf("expected no errors, got %v", errs)
	}
}

func TestValidateRejects(t *testing.T) {
	cases := map[string]struct{ from, to, want string }{
		"open base":        {`<rect x="3" y="7" width="18" height="13" rx="2"/>`, `<path d="M3 7 H21"/>`, "must be closed"},
		"out of grid":      {`width="18"`, `width="21"`, "outside the grid"},
		"relative command": {`M7.5 10 V17`, `M7.5 10 v7`, "relative command"},
		"paint attribute":  {`<path d="M7.5 10 V17"/>`, `<path d="M7.5 10 V17" stroke="red"/>`, "not allowed"},
		"bad viewBox":      {`viewBox="0 0 24 24"`, `viewBox="0 0 32 32"`, "viewBox"},
		"unknown motion":   {`data-motion="hop"`, `data-motion="dance"`, "data-motion"},
		"unknown sound":    {`data-sound="thud"`, `data-sound="moo"`, "data-sound"},
		"bad color":        {`#E8772E`, `orange`, "data-color"},
		"unknown layer":    {`<g id="frame">`, `<g id="extra">`, "only <g"},
		"arc rotation":     {`A8 8 0 0 1`, `A8 8 30 0 1`, "rotation"},
		"bad face":         {`data-face="12 13 1"`, `data-face="12"`, "data-face"},
		// Arc bulge leaves the grid even though both end points are inside.
		"arc bulge":        {`<path d="M4 16 A8 8 0 0 1 20 16 Z"/>`, `<path d="M12 1.5 A11 11 0 1 0 12.01 1.5 Z"/>`, "outside the grid"},
		"arc zero radius":  {`A8 8 0 0 1`, `A0 8 0 0 1`, "radius"},
		"namespaced attr":  {`<path d="M7.5 10 V17"/>`, `<path d="M7.5 10 V17" f:d="M3 3"/>`, "not allowed"},
		"negative width":   {`width="18"`, `width="-2"`, "must be > 0"},
		"negative radius":  {`<path d="M4 16 A8 8 0 0 1 20 16 Z"/>`, `<circle cx="12" cy="12" r="-3"/>`, "must be > 0"},
		"layer paint":      {`<g id="base">`, `<g id="base" fill="red">`, "layer <g> may only have id"},
		"bad rect rx":      {`rx="2"`, `rx="abc"`, "rx"},
		"negative rect rx": {`rx="2"`, `rx="-1"`, "rx"},
	}
	for name, c := range cases {
		t.Run(name, func(t *testing.T) {
			if !strings.Contains(goodIcon, c.from) {
				t.Fatalf("test setup: %q not in good icon", c.from)
			}
			ic := mustParse(t, strings.Replace(goodIcon, c.from, c.to, 1))
			errs := Validate(ic)
			for _, e := range errs {
				if strings.Contains(e.Error(), c.want) {
					return
				}
			}
			t.Fatalf("expected an error containing %q, got %v", c.want, errs)
		})
	}
}

func TestParsePath(t *testing.T) {
	segs, err := ParsePath("M1 2 3 4 H5 V6 A1 1 0 0 1 7 8 Z")
	if err != nil {
		t.Fatal(err)
	}
	cmds := ""
	for _, s := range segs {
		cmds += string(s.Cmd)
	}
	// "3 4" after M is an implicit L.
	if cmds != "MLHVAZ" {
		t.Fatalf("got commands %q", cmds)
	}
	if !Closed(segs) {
		t.Fatal("expected closed")
	}
	if open, _ := ParsePath("M1 1 L2 2 Z M3 3 L4 4"); Closed(open) {
		t.Fatal("second subpath is open, expected not closed")
	}
	// "1-2.5.5-3" is four numbers: 1, -2.5, .5, -3.
	compact, err := ParsePath("M1-2.5.5-3")
	if err != nil {
		t.Fatalf("compact numbers should parse: %v", err)
	}
	if got := Points(compact); len(got) != 2 || got[1] != [2]float64{0.5, -3} {
		t.Fatalf("compact numbers parsed wrong: %v", got)
	}
	if _, err := ParsePath("M1 2 L3"); err == nil {
		t.Fatal("expected error for missing number")
	}
}

// Numbers after Z used to make ParsePath loop forever.
func TestParsePathNumbersAfterZ(t *testing.T) {
	done := make(chan error, 1)
	go func() {
		_, err := ParsePath("M2 2 L4 4 Z 5 5")
		done <- err
	}()
	select {
	case err := <-done:
		if err == nil {
			t.Fatal("expected an error for numbers after Z")
		}
	case <-time.After(2 * time.Second):
		t.Fatal("ParsePath did not return (infinite loop)")
	}
}

// Every style must produce well-formed XML with the motion wrapper.
func TestRenderAllStyles(t *testing.T) {
	ic := mustParse(t, goodIcon)
	for _, st := range Styles {
		svg, err := Render(ic, st)
		if err != nil {
			t.Fatalf("%s: %v", st, err)
		}
		var n Node
		if err := xml.Unmarshal([]byte(svg), &n); err != nil {
			t.Fatalf("%s: invalid XML: %v\n%s", st, err, svg)
		}
		if !strings.Contains(svg, `class="k-motion"`) {
			t.Fatalf("%s: missing motion wrapper", st)
		}
	}
	if _, err := Render(ic, "neon"); err == nil {
		t.Fatal("expected error for unknown style")
	}
}
