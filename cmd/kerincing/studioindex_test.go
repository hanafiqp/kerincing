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
