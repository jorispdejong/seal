# Reordering

## What & why

A person groups the variables of a file by their order, so putting one in its place is part of managing them. The file also holds comments and blank lines between the variables, which the interface does not draw.

This plan is the interaction that moves a row, and what it does to the order on screen. How that order is sent belongs to [draft.md](draft.md), and what a reorder moves in the file to [model.md](model.md).

## Approach

### The move commands

A row offers **Move up**, **Move down**, **Move to top** and **Move to bottom** in its overflow menu ([row-density.md](row-density.md)). Each command names its outcome, and *Move to top* does in one press what *Move up* does in many. The menu is the whole feature for every input device. [MEMORY.md](MEMORY.md) holds why it is not a drag.

The menu's trigger names the variable, as *More actions for API_KEY*, so the items inside need not repeat it.

A move that cannot act is absent. The first row's menu has no *Move up* and no *Move to top*, and the last row's has neither of the other two. A disabled item among enabled ones reads as a fault in that row.

### What a move does

A move changes the draft only. *Move up* and *Move down* swap a row with the next drawn row, whatever kind of row that is. *Move to top* and *Move to bottom* carry it past every other row.

### Moving past what is not drawn

On disk the next drawn row may sit several lines away, with comments and blank lines between. Those stay behind ([model.md](model.md)). The interface does not draw them, so a user who moves a variable past its comment heading sees no sign of it.

## Steps

- [x] The moves in the row's menu, absent at the ends.
- [x] Tests: the moves, the menu's name and the ends.

## Open threads

- A malformed row has no menu, so it cannot be moved itself. Other rows can be moved past it.
