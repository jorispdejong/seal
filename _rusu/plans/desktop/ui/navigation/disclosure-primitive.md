# The disclosure hook

## What & why

Every popover in the interface makes the same promise. It opens from a real button that carries `aria-expanded`, and never from hover alone. Escape and an outside press dismiss it, and Escape returns focus to the trigger. A promise implemented once per component drifts, and a user then finds one popover that Escape does not close.

This plan is the shared behaviour behind `Overflow`, `Toggletip` and the jump menu of the trail, which is opening, dismissing and returning focus. What any of them discloses belongs to the plan that uses it.

## Approach

### One hook, not one component

The disclosures share their behaviour and almost nothing of their markup. One draws a menu of buttons, one a bubble that is a live region, and one two panels with a keyboard model. A wrapper component would have to take all of that through props.

What is common is the open state and the rules for leaving it. That is a hook, `useDisclosure`, which each component calls while keeping its own markup.

- `open` and `setOpen` are the state, so the caller decides what opening means.
- `wrapper` and `trigger` are refs the caller puts on its outer element and its button. The hook needs the first to tell inside from outside, and the second to return focus.

While open, Escape from anywhere closes it and returns focus to the trigger. A press outside the wrapper closes it without moving focus. Both listeners are on the document and both are removed when it closes.

### Escape is heard in the capture phase

The listener stops propagation once it acts. So the open disclosure sees the key before the surface behind it and consumes it. The manage surface cancels on Escape, and a press meant for its toggletip would otherwise close the whole surface.

### What the caller keeps

The caller keeps opening and everything specific to what is disclosed. That includes moving focus into the popover and the keyboard model over what it holds. The jump menu keeps its own key handling for arrows and activation.

## Steps

- [x] The hook, and every disclosure on it.
- [x] Tests that run the same Escape and outside-press checks over every disclosure. [The interface memory](../MEMORY.md) holds how the Escape check has to be set up.
