# The mark of Seal

## What & why

The mark is the seal, the namesake of the product. It appears on a dock, in a browser tab and in the header of the site, and each place puts something else behind it. One drawing that serves all of them disappears in at least one.

This plan ends at the desktop icon and the site. The mark on the locked screen belongs to [the screens of the application](../desktop/ui/screens.md).

## Approach

Every place draws the same outline, and gives it the ground and the colour that place needs. A change to the outline belongs in each drawing.

- **The desktop icon stands on an opaque rounded tile.** A dock icon is composited against whatever is behind it, and a bare silhouette reads as broken there. The tile is the light sand of the locked screen, with a near-white seal on it. The icon is a single static set that cannot follow the theme of the system, so it ships the pairing with real contrast.
- **The favicon has no tile.** A browser tab supplies its own background, and a tile becomes a dark square sitting in it. The favicon follows the theme of the system, with the sand of the locked screen as its fill in both.
- **The favicon carries a contrasting stroke, and the stroke is load-bearing.** The fill is close to the colour of the tab in both themes, so without the stroke the mark disappears at tab size.
- **The header of the site draws the outline alone,** in the accent.

`bun run brand:icons` renders every desktop icon from the one drawing, `src-tauri/icons/icon.svg`, so the sizes never differ from each other. The rendered icons are committed, so a build needs no renderer. The script uses `qlmanage`, which exists only on macOS, and on another system it stops and says so. It also stops when the drawing is missing or a size does not render.

## Steps

- [x] The desktop icons, rendered from one drawing
- [x] The favicon
- [x] The mark in the header of the site
