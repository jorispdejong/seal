# UX research: progressive disclosure

The survey behind [disclosure.md](../disclosure.md), made by following [the research procedure](../../../../conventions/ux-research.md). [ux-research.md](ux-research.md) holds the survey of the surfaces themselves, and [navigation-research.md](../navigation/_docs/navigation-research.md) the survey of how a user moves between them.

# Concern

The principle that [disclosure.md](../disclosure.md) quotes from the product owner is progressive disclosure. Only what matters most on a screen is shown, and the rest is collapsed until it is asked for. It pulls against the product on one axis. Disclosure says to hide what is not needed now, and security says that an exposed secret must be impossible to miss. Collapsing everything by default would collapse the alert the product exists to raise. The research has to say where disclosure stops.

These constraints bound the answer.

- **The window persists nothing,** so no disclosure is remembered open. Every launch is a cold start.
- **The interface never holds the plaintext of a file.** No affordance previews or aggregates secret values.
- **The exposure alert is resolved, never dismissed,** and it scales to the count, including to zero.
- **Typed friction is spent in two places only.** Disclosure adds no third.

# Sources surveyed

**Nielsen Norman Group** supplies the canon. Progressive disclosure sequences information so the first view says what matters most, and defers advanced or rare features to a second one. The interface is then easier to learn and less error-prone, and an expert loses nothing. Its guidance on tooltips sets the limits.

- Information needed to complete a task never goes in a tooltip.
- A tooltip holds short, self-sufficient content. An explanation of several paragraphs belongs on the page.
- It works with the keyboard as well as the mouse.
- It is applied consistently across similar elements, because erratic use prevents discovery.

**Heydon Pickering's Inclusive Components** separates two things. A tooltip labels an ambiguous control and is a last resort for a button that is only an icon. A toggletip discloses supplementary information when the user asks. A toggletip never uses `aria-describedby`, because a screen-reader user would get the content before the press and the button would appear to do nothing. It uses a live region filled on the press. Tooltips fail on touch, because focus and active coincide there, and toggletips work with every input method.

**WCAG 2.2, success criterion 1.4.13,** sets the obligations for content revealed on hover or focus.

- It is dismissible without moving the pointer or the focus.
- It is hoverable, so the pointer can move onto it without it vanishing.
- It is persistent until it is dismissed, its trigger goes, or it is no longer valid.

**Accessibility practice on controls revealed by hover** is the counterweight. Nothing announces that an element responds to hover, so users find such a control by accident. Keyboard, touch and assistive-technology users never find it. LibreChat gates its hover-reveal on hover capability and not on the width of the viewport, which is the right thing to detect.

**1Password** puts the secondary operations of an item behind an ellipsis in the item's detail.

**Linear** shows that minimal and capable are not in tension. Its settings, filters and power features exist and stay out of sight until they are needed.

# Findings

## Tier 1, table stakes

- **An exposure reachable from wherever the user is.** A repository's exposure is off screen whenever the user is somewhere else.
- **Every control revealed on hover equally revealed on focus,** and the interface fully operable without hover.
- **Keyboard reachability with a visible focus ring.**

## Tier 2, high value

- **A toggletip for every explanation that hangs on a title or a state.** It survives touch, works from the keyboard, keeps cause and effect for a screen reader, and holds a sentence or two where a concept needs them.
- **An overflow menu for secondary operations,** so they are available without taking up the surface.
- **A file the user chose not to seal treated as a neutral fact,** and not as an alarm.

## Tier 3, out of scope

- **Remembering which disclosures were open.** The memory-only webview rules it out.
- **Row actions that appear on hover only.** Disclosure points there, and the accessibility evidence forbids hover as the sole way.
- **Hover tooltips for an explanation.** They fail on touch, and a toggletip does the same work.

# Best-practice rules

1. **Disclosure never hides an alert, a state or a consequence.** It defers explanation and secondary action. Whatever the user must know to avoid harm is on the surface.
2. **The default is calm because the normal case is calm.** An exception, such as an exposed file, is what the surface is for.
3. **Every disclosure is a real button carrying `aria-expanded`.** A press opens it and Escape dismisses it. Its content sits in a live region and never in `aria-describedby`.
4. **What is revealed on hover is revealed on focus, and nothing is reachable by hover alone.** Detection is by hover capability and never by viewport width.
5. **Nothing critical to the task sits in a disclosure.** It holds the why and never the what.
6. **Disclosure is applied consistently across similar elements,** so its absence means something.
7. **No operation moves the user, and no refresh reorders what is under the pointer.**
