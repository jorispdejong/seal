# Researching the UX of leading products

A surface that respected products already solve well is judged against them by every user. A design from a blank page ships something that feels worse than what the user knows, and that is expensive to undo.

So the design of such a surface starts with research. The research studies how a handful of products solve the problem, takes their UX and not their code, and ends in a proposal that can be built. Its product is a research document, and the feature is built from that document.

## When research is needed

- **The feature has strong prior art.** Signs are a viewer, a command palette, a picker, an editor, a comment thread, an uploader, an onboarding flow, or any surface with polished equivalents in daily use.
- **It is skipped for a problem that is novel or trivial.** A novel problem has no prior art to learn from. A single button with one obvious behavior has nothing to teach.
- **When in doubt, do the research.** It costs little next to redoing a familiar surface.

## The frame

The frame is a paragraph that names the surface, the context it lives in and the constraints on it. Every finding is judged against the frame. "A good code viewer highlights syntax" is worth nothing until the frame says that this viewer shows a readonly file, so highlighting is an extra and never a gate.

The frame also names the surfaces that the new one sits beside. A new surface mirrors their visual and interaction language, because one that ignores its family reads as bolted on.

## The sources

Three to six sources cover these kinds.

- **The reference implementation** is the product everyone compares against for this problem.
- **Strong peers** each have a distinctive answer, so the research sees more than one good one.
- **Writing on best practice and accessibility** states the rules that products embody and rarely say, such as keyboard reach, focus and semantic markup.

Two rules govern the choice.

- **A source is respected for its UX and not merely popular.** A large product with mediocre UX teaches the wrong lesson.
- **The native vendor of a format is not a source.** A viewer for Word documents is studied at a general file host and not at Microsoft Word. The surface of the vendor is tangled with its own authoring and its own history.

What is taken from a source is what it alone contributes. "Line numbers, an anchor per line, a soft-wrap toggle, copy raw, a sticky symbol header" says more than "GitHub shows code". The libraries and the architecture of a source stay out, because they do not transfer.

## The findings

A flat list of features is no analysis. Each affordance is placed in a tier by its value to the surface in the frame, with the reason.

- **Tier 1, table stakes.** Every serious product has it, and its absence reads as broken.
- **Tier 2, high value.** It is not universal, and it is a clear win in this context.
- **Tier 3, out of scope.** It is real and does not fit the constraints, the scope or the family. Its reason stands next to it, so the exclusion is a decision and not an oversight.

The same affordance can be tier 1 for one surface and tier 3 for another.

The findings also hold the rules of behavior that recur across the sources. "Copying gives the raw text, never the rendered markup" and "every control is reachable by keyboard with a visible focus ring" are such rules. They also bind the affordances nobody has thought of yet.

## The states of a surface

A surface is not one screen. Each state it can occupy is designed. A state that no one listed is a state that no one designed, and a user finds it.

- **Empty.** Nothing exists yet. A new user sees this state first, so it deserves more attention than the populated one.
- **One.** A single item, where a grid looks lopsided and a count reads oddly.
- **Populated.** The ordinary case.
- **Excessive.** Fifty tiles, a thousand rows, a name that never wraps. The design says what scrolls, what truncates and what stays reachable.
- **Loading.** The gap before content arrives, including content that arrives so fast that a spinner would flash.
- **Error.** The operation failed. The surface says what happened and what the user can do about it from there.
- **Degraded.** Some of it worked and some did not. A bare count would misreport it.
- **Unavailable.** The action cannot be taken right now. The surface says why, and does not silently disable it.

A state that cannot occur is recorded as not reachable, with the reason.

**The empty state speaks the visual language of the populated one.** The empty state of a grid is a grid with an add tile in it. A centered heading and a button in its place is a second design, and the product reads as amateur in the first impression of a new user. The same holds for a list, a table and a board. The empty state of a source is worth studying, because it is often its most carefully designed screen.

## The proposal

The research ends in a proposal that can be built. A survey that stops at what everyone does is not finished. The proposal states these things.

- What to build, in the language of the family.
- Which pieces carry the feature and which round it out, so the build can be staged without losing the essence.
- What is out of scope, with the reasons from tier 3.
- What each state shows, and the affordance that leads out of it.

## The research document

It sits in the `_docs/` folder of the plan it feeds, and holds these sections in this order.

1. **Concern.** The frame.
2. **Sources surveyed.** Each source with what it alone contributes.
3. **Findings.** The affordances by tier, each with its reason.
4. **States.** Every state of each surface, and what it shows.
5. **Best-practice rules.** The rules of behavior.
6. **Proposal.** What to build.
7. **Open threads.** What the research could not settle, or "None".

## Building against a reference

A screenshot or a named product in a request is part of the specification. The user chose it for reasons they did not all write down. The gap between what they showed and what is built is the first thing they notice.

- **Every element of the reference is accounted for before the design.** Each control, glyph and piece of metadata is built as shown, adapted with a reason, or excluded with a reason. An element nobody noticed is an element that was silently dropped. The excluded ones stand in tier 3, where the user can disagree.
- **The affordance is matched and not only its position.** A chevron that opens a searchable popover is not the same control as two ASCII carets that open a bare list. Where a glyph matters, a real icon is used.
- **A reason to deviate is a question to the user.** "This segment has no siblings, so a switcher would have nothing to switch between" sounds right, and it can delete the only way to add the first item. When the reference and your reasoning disagree, the reference wins by default. An unannounced deviation reads as carelessness.
- **The built surface is checked next to the reference, in the running application.** The check against the plan does not count, because the drift arises between the plan and the build.
