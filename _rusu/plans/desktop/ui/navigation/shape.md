# The visual language

## What & why

Every surface repeats the same visual constants. A constant repeated per rule drifts apart, and a colour repeated per rule cannot be resolved per theme.

This plan is the visual language every surface draws from, which is the typefaces, the type scale, the corner radius, the row metrics, the elevation, and the rule that colour is always a token. What a surface arranges out of them belongs to the plan of that surface, which colour each token holds to [palette.md](palette.md), and how a theme is chosen to [theme.md](theme.md).

## Approach

The constants are tokens in one block at the top of the stylesheet.

### The typefaces

Geist sets prose, and Geist Mono sets everything the machine owns, which is paths, filenames, variable names and values. The split is a rule and not a preference. A filename set in the same face as a sentence invites a reader to read it as one.

Both faces are vendored as `woff2` in `ui/fonts/`, because the application is offline and [the CSP](../../shell.md) blocks every external resource. The SIL Open Font License text sits beside them.

### The type scale

- `--text-sm` (`11.5px`) for paths.
- `--text-note` (`13px`) for secondary prose and most controls.
- `--text-base` (`14px`) for body, over `--leading-body` (`22px`).
- `--text-row` (`13.5px`) for the file line, the variable line and buttons.
- `--text-md` (`17px`) for dialog and section headings.
- `--text-lg` (`22px`) for a repository name, tracked at `--tracking-name` (`-0.02em`).

### The radius scale

- `--radius-sm` (`2px`) for checkboxes, icon buttons and other small inline controls.
- `--radius-md` and `--radius-lg` (`3px`) for buttons, inputs, popovers, menus, notices and dialogs.

A surface that needs another radius gets a token. The exceptions are shapes that are definitionally round, which take `50%`. They are the triggers of the toggletip and the overflow menu, and the dots of the unlock screen.

Every other shape takes a corner from the scale, so none is a pill. A pill reads as a badge. The state language says a state with a bar in the row's margin, and a badge would be a second vocabulary for the same thing.

### The row metrics

The row heights are the tokens `--row-file` (`46px`), `--row-repo` (`72px`) and `--row-var` (`44px`). A surface that invents its own height breaks the rhythm the state bar depends on. The state bar is `--bar` (`3px`) wide and `--bar-rest` (`22px`) tall at rest. The window gutter is `--gutter` (`28px`).

### Colour is tokens all the way down

Every colour is a token, and no rule names a hex value. The tokens are semantic, such as `--raised` and not `--grey-900`, so a theme can invert the scale without any rule reading backwards.

### Elevation

A raised surface sits on the page with a border and no shadow. A floating surface, which is a menu, a popover or a dialog, carries `--shadow`, the one shadow in the application. It is one value across both themes, because the floating surface's border is what separates it from the page and the shadow only softens that.

## Steps

- [x] The radius scale, the type scale and the row metrics as tokens.
- [x] Every colour as a semantic token.
- [x] The two elevation levels with one shadow.
- [x] The two typefaces vendored in the bundle.
- [ ] Values in Geist Mono. A second rule for the value's text in the stylesheet sets the platform's mono face, so a value differs from the name beside it.

## Open threads

- The vendored `woff2` files carry the Latin and Latin-Extended subsets only. A path or a variable name outside those ranges falls back to the platform face. How that looks beside Geist is unknown.
- Several rules state a font size of their own between two steps of the scale. Whether each earns its place or belongs on the scale is not settled. The row of the [manage surface](manage-surface.md) has the same question, because its `40px` is not one of the row tokens.
