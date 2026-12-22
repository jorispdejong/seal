# The route and the trail

## What & why

The hierarchy is three altitudes deep. A person has to know where they are in it and reach any other place without climbing one level at a time.

This plan is the route and the breadcrumb trail that expresses it. The menu the trail carries belongs to [file-jump.md](file-jump.md), and what else the strip holds to [frame.md](frame.md). What an altitude shows belongs to the plan of that altitude.

## Approach

### The route

One value with three shapes: `repositories`, `repository` with a root, or `file` with a root and a path. It is held in interface state and is never a URL. [The window persists nothing](../../shell.md), so every launch starts at `repositories`.

The route is the only navigation state. A file is open exactly when the route names it, so no separate selection or open-file state exists beside it.

**Leaving a file closes it.** Navigating up, sideways or to another file sends the same explicit close, so the session releases the plaintext it holds and does not merely hide it.

Sealing, unsealing and saving leave the route where it is.

A route that names something gone falls back to its parent altitude. A repository that is no longer managed falls back to the repositories, and a file that is no longer managed falls back to its repository. A file that is still managed and gone from disk keeps its route.

### The trail

`Repositories / <repository> / <file>`, in the title bar's leading group after the platform's control inset.

Every segment before the current one is a control that navigates to that altitude. The current segment is inert. It is plain text and takes no focus, because a control that returns you to where you are appears broken.

A segment that does not fit truncates its own text and stays in the trail. A dropped segment is an unreachable altitude.

The trail is a `nav` landmark with an ordered list inside it, and the current segment carries `aria-current="page"`.

### The menu the trail carries

The trail carries one chevron-up-down button, on its last segment. It opens the menu of [file-jump.md](file-jump.md). One anchor is the honest shape, because three chevrons opening three identical menus would say there are three things to open.

The root carries the chevron too. On an empty product the menu is still a way to add the first repository.

## Steps

- [x] The route, with navigation up, down and sideways, and its fallbacks.
- [ ] The close on every way out of a file. Adding a repository from the trail's menu moves the route without it, and so does the fallback when the open file stops being managed. The plaintext then stays held until it expires.
- [x] The trail, with the inert current segment and per-segment truncation.
- [x] The trail's single menu anchor, on every segment that is last, the root included.
- [x] Tests for each rule above, including that navigating up closes the file.
