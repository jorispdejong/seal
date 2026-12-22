Part of [the interface plan](../README.md).

# Intent

## What & why

The interface's **navigation model**: how a user moves between the repositories Seal manages, the files inside one, and the contents of one file — and what each of those three altitudes shows.

The product owner has replaced the shell's navigation. The two-column frame [shell-layout.md](../shell-layout.md) built — a persistent repository sidebar beside a detail surface — is withdrawn. In its place: a **breadcrumb trail in the title bar** as the only navigation chrome, over **three full-width surfaces**, one per altitude:

- **Repositories** — every managed repository as a full-width row, with a filter field and an ellipsis menu per row.
- **Files** — one repository's managed files as a list of large rows.
- **File** — one file's contents, which for an env file is the per-variable editor.

Each breadcrumb segment at the repository and file level carries a chevron-up-down control opening a popover with a search field, the sibling options, and an add action — so a user switches repository or file without navigating back up.

The named prior art is deliberate rather than invented: **Supabase** for the project grid and the breadcrumb switcher, **Vercel** for the environment-variables surface. The product owner supplied screenshots of both Supabase surfaces as the reference.

Why this replaces what exists: the sidebar spends a permanent column on navigation that is only occasionally used, and it forces every altitude through one cramped two-level tree. Giving each altitude the whole window lets that altitude's own management surface be complete — which is the property the owner is buying, and the reason the change is worth the rework it costs.

**This node owns the shell and the navigation.** What each surface shows in detail is its child's concern; the surfaces' *existing* internals stay owned by the plans that already hold them — the env editor and the manage flow by [screens.md](../screens.md), the failure surface by [errors.md](../errors.md), the unlock gate by [first-open.md](../../first-open.md).

Done means: a user reaches every altitude by breadcrumb and by tile or row, switches repository and file from the breadcrumb popovers, and no surface in the product still renders the sidebar.

## Approach

Built from [_docs/navigation-research.md](_docs/navigation-research.md), which surveys the named prior art and fixes the behavioural rules; this Approach states what follows from it.

### One route, three altitudes

Navigation is a **route** — `repositories`, `repository`, or `file` — held in interface state, never in a URL and never persisted, since [the window persists nothing](../../shell.md). Every launch lands on `repositories`.

The route is the single source of what the window shows. There is no selection model beside it and no mode: opening a repository *is* navigating to it. This is the substantive difference from the withdrawn sidebar, where selection and expansion were separate axes over one persistent frame.

Navigating **up** discards the altitude below it: leaving a file closes it, which is the same explicit close the file surface already performs. Navigating **down** or **sideways** at the same altitude is one act — the breadcrumb popover switches repository without passing through the repositories list.

### The title bar carries the trail, and is the window's drag surface

The title bar holds the breadcrumb trail at its leading edge, after the inset the platform's window controls occupy, and the session controls at its trailing edge, all icon-only — the theme control, Lock as a padlock, and the overflow disclosing the master-password change. The product name is gone from the strip: the trail's first segment states where the user is, and a brand word beside it is chrome that says nothing.

The strip is also the window's **drag region**, which it was not before ([title-bar.md](title-bar.md) owns that behaviour and the interactive-child exclusion it needs).

### The shell owns the window, and every surface renders inside it

**The shell is unconditional.** It always draws the strip and is always the element that sets the window's height; a surface is content *within* it, never a replacement for it. The product owner's instruction is that the header is present on every page, and this is the shape that makes that structural rather than remembered: there is no way to render a surface that skips the strip, because no surface draws the frame itself.

This governs the whole window, not only the trail. `.shell` is the sole `100vh` element, so a surface asking to fill the window resolves its height against the shell's main region — which is what lets the manage surface be a fixed frame with one scrolling region rather than a document that flows.

**The strip's contents vary; its presence does not.** The trail and the session controls belong to an unlocked session at an altitude, so the locked screen and the two overlay surfaces carry an empty strip: the drag region and the window-control inset, and nothing else. It is empty of contents, not of treatment — every surface draws the same background and the same divider, so the window's top edge is one shape throughout and the locked screen is recognisably the same application as the one behind it.

### The trail's shape

The trail reads `Repositories / <repo> / <file>`, truncated from the left of each segment's own text rather than by dropping segments — the segments are the navigation, so a dropped one is an unreachable altitude.

Every segment is a control. A segment before the current one navigates to that altitude. The current segment does not navigate, and carries no link affordance.

The repository and file segments each carry a **chevron-up-down** control immediately after the segment's text, opening the switcher popover. The `Repositories` root has no chevron: its siblings are nothing, and a popover over an empty set is a control that lies about having options.

### The switcher popover

One component, used at both levels. It holds a search field focused on open, the filtered list of siblings with the current one marked, and a single add action pinned at the foot — **Add repository** at the repository level, **Add file** at the file level. The list filters as the user types, on a plain case-insensitive substring of the name; there is no fuzzy ranking, because the sets are small enough that ordering by anything but the user's own list order costs recognition.

It is a `dialog`-less popover owned by the same disclosure contract every other collapsed thing in this interface follows: a button carrying `aria-expanded`, dismissed on Escape and on an outside click, with focus returning to the trigger. It is **not** a `<select>` and not a native menu, because it holds a search field.

Choosing a sibling navigates at the current altitude and leaves every altitude above it untouched. Choosing the add action starts the same add flow the surface offers, so there is exactly one add path per altitude rather than one per entry point.

### Where the cross-repository alert lives now

An alert about a repository the user is not looking at is carried by the **title bar**: an exposure indicator sits in the strip whenever any repository holds an exposed file, states the count, and navigates to the first such repository. It renders nothing at all when the count is zero.

**It is drawn at every altitude except the repositories list**, where the matted row already says it — louder, in place, with the fix beside it. Saying the same thing twice on one screen is the failure the redesign's second rule names, and the strip's copy is the weaker of the two statements. On the deeper altitudes the exposed row is not on screen, so the strip is the only thing that can say it, and it does.

This is not a relaxation of the rule it serves. [The exposure journey](../../../journeys/exposure.md) requires the product to raise an exposure *wherever the user happens to be* and forbids indicating it only somewhere they might not look. Every altitude still raises it; what changes is which element does the raising on the one screen that has a better one. The per-repository alert on the files surface, with its inline seal action, is unchanged.

A full-width banner beneath the strip is refused: a consequence that appears on every surface and displaces the content beneath it becomes wallpaper, which is the failure the product's proportionality rule exists to prevent.

### What each surface owns

Three children, one per altitude, each owning its surface's layout and operations: [repositories.md](repositories.md), [files.md](files.md), [file.md](file.md). This node owns the shell they sit in — the strip, the trail, the popover, the route — and nothing inside them.

### What this withdraws

[shell-layout.md](../shell-layout.md) keeps its disclosure architecture, its selection-stability rule as it applies within a surface, its batch seal, and its repository removal — all of which outlive the frame. What it loses is the two-column frame and the sidebar tree, which this node replaces and its Approach now records as withdrawn.

# Plans

- [x] [title-bar.md](title-bar.md) -> the title bar as a window control surface: drag, double-click zoom, and the interactive children it excludes
- [x] [theme.md](theme.md) -> light, dark and system themes, and the persistence the memory-only webview cannot provide
- [x] [breadcrumbs.md](breadcrumbs.md) -> the trail and the route
- [x] [repositories.md](repositories.md) -> the repositories list: rows, a tick per managed file, the filter, and adding
- [x] [files.md](files.md) -> the managed files of one repository as a tree over its own directories
- [x] [file.md](file.md) -> the file altitude, which holds the variable editor
- [x] [shape.md](shape.md) -> the shared visual language: radius, surfaces, and the tokens the themes resolve
- [x] [states.md](states.md) -> the states beyond populated, for all three altitudes
- [x] [icons.md](icons.md) -> the icon system
- [x] [disclosure-primitive.md](disclosure-primitive.md) -> one implementation of the disclosure contract, called by every collapsed control
- [x] [manage-surface.md](manage-surface.md) -> the surface on which a repository is adopted or rescanned
- [x] [palette.md](palette.md) -> the palette, and the role rule that governs where each colour appears
- [x] [freshness.md](freshness.md) -> when the product re-observes the disk, and what it says about protection
- [~] [editing/](editing/README.md) -> the full editing vocabulary for an env file
- [x] [ceremony.md](ceremony.md) -> which acts the interface stops to confirm, and which it simply performs
- [x] [file-jump.md](file-jump.md) -> the breadcrumb menu that reaches a file in any repository
- [x] [seal-all.md](seal-all.md) -> sealing every unsealed file of a repository in one action

# Cursor

[editing/](editing/README.md) holds the open work.

# Open threads

- The row lanes on every list are set against this window's own width rather than measured at the sizes people actually use. Worth revisiting once the application has been lived in at a few window sizes.
