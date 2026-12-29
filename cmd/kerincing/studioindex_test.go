package main

import (
	"strings"
	"testing"
)

func TestStudioIndex(t *testing.T) {
	out, err := studioIndex([]string{"wallet.js", "desk-fan.js", "ticket.js"}, map[string]bool{"ticket.js": true})
	if err != nil {
		t.Fatal(err)
	}
	for _, want := range []string{
		`import i_deskFan from "./desk-fan.js";`,
		"export const hero = [i_ticket];",
		"export const verbIcons = [i_deskFan, i_wallet];",
	} {
		if !strings.Contains(out, want) {
			t.Errorf("missing %q in:\n%s", want, out)
		}
	}
}

func TestStudioIndexRejectsBadNames(t *testing.T) {
	for _, f := range []string{"Desk_Fan.js", "desk fan.js", "-x.js", "x--y.js"} {
		if _, err := studioIndex([]string{f}, nil); err == nil {
			t.Errorf("%s: want error", f)
		}
	}
}

func TestStudioBundle(t *testing.T) {
	srcs := map[string]string{
		"desk-fan.js": "import { solid, gloss as g } from \"./kit.js\";\nconst C = 1;\nexport default { name: \"desk-fan\", c: C, motion: [] };\n",
		"ticket.js":   "import { trigger } from \"../player.js\";\nconst C = 2;\nexport default { name: \"ticket\", play() {} };\n",
	}
	out, err := studioBundle(srcs, map[string]bool{"ticket.js": true})
	if err != nil {
		t.Fatal(err)
	}
	for _, want := range []string{
		`import * as m0 from "./kit.js";`,
		`import * as m1 from "../player.js";`,
		"const i_deskFan = (() => {",
		"const { solid, gloss: g } = m0;",
		"const { trigger } = m1;",
		"return { name: \"desk-fan\", c: C, motion: [] };",
		"export const hero = [i_ticket];",
		"export const verbIcons = [i_deskFan];",
		"export const all = [...hero, ...verbIcons];",
	} {
		if !strings.Contains(out, want) {
			t.Errorf("missing %q in:\n%s", want, out)
		}
	}
	if strings.Contains(out, "export default") || strings.Contains(out, `} from "./kit.js"`) {
		t.Errorf("icon imports/exports left in bundle:\n%s", out)
	}
}

func TestStudioBundleRejectsOddModules(t *testing.T) {
	for name, src := range map[string]string{
		"no-export.js":  "const a = 1;\n",
		"two-export.js": "export default {};\nexport default {};\n",
		"star.js":       "import * as k from \"./kit.js\";\nexport default {};\n",
		"bare.js":       "import \"./kit.js\";\nexport default {};\n",
		"named.js":      "export const x = 1;\nexport default {};\n",
	} {
		if _, err := studioBundle(map[string]string{name: src}, nil); err == nil {
			t.Errorf("%s: want error", name)
		}
	}
}

// A body line that merely starts with the letters "import" is not an import.
func TestStudioBundleKeepsImportLikeLines(t *testing.T) {
	src := "import { solid } from \"./kit.js\";\nconst o = {\nimportance: 2,\n};\nexport default { name: \"x\", o, motion: [] };\n"
	out, err := studioBundle(map[string]string{"x.js": src}, nil)
	if err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(out, "\nimportance: 2,\n") {
		t.Errorf("importance line lost:\n%s", out)
	}
}
