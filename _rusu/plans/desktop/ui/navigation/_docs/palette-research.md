# UX research: a minimal two-theme palette

The survey behind [palette.md](../palette.md), made by following [the research procedure](../../../../../conventions/ux-research.md). It holds what established palettes do and why. The palette itself and its role rule are in the plan.

# Concern

The product owner specified the character of the palette: a shade of white, a shade of black, one accent and one primary, applied consistently everywhere. The question for the survey is what separates an accent from a primary, and which rule tells a surface which one to use.

These constraints bound the answer.

- **Minimal is the specification.** Every token is argued for by itself.
- **Both themes are first-class.** Neither is derived from the other ([theme.md](../theme.md)).
- **Contrast minimums are a filter.** WCAG 2.1 AA asks 4.5:1 for body text, and 3:1 for large text and for the boundaries and states of controls. A candidate that fails is rejected.
- **This is a security product.** Danger is unmistakable and colour is never its only channel.

# Sources surveyed

## Radix Colors

Radix is the reference implementation for semantic colour scales, and it answers this survey's question most directly. Its twelve steps are named jobs and not gradations of lightness.

| Steps | Job |
| --- | --- |
| 1 and 2 | The background of the application, and a subtle background |
| 3 to 5 | The background of an element at rest, hovered, and active or selected |
| 6 to 8 | Borders, which are subtle separators, then element borders and focus rings, then hovered borders |
| 9 and 10 | A solid background and its hover |
| 11 and 12 | Low-contrast and high-contrast text |

- **Step 9 is the purest step.** It has the highest chroma and the least white or black, and it fills a solid button.
- **Steps 11 and 12 are the text steps.** They are guaranteed to reach Lc 60 and Lc 90 in APCA against step 2.

So the colour that fills a button and the colour that sets text are different steps of one hue. Radix also recommends pairing one accent scale with a gray over running several accents.

## Material 3

Material 3 draws the distinction between accent and primary explicitly, and its vocabulary is closest to the product owner's wording.

- **Primary** is for key components, such as prominent buttons and active states.
- **Secondary** is for less prominent components, such as filter chips.
- **Tertiary** is a contrasting accent that balances the other two or draws attention to an element. Its use is left to the designer.

Material calls all of these accent roles. So accent is the category and primary is its most prominent member. That is a hierarchy of prominence and not a pair of unrelated colours. Each role also has an `on-` role, whose only job is that content on the fill is legible.

## GitHub Primer

Primer is the strongest counter-model, and the closest to this product's register. Its functional colours hold no brand primary at all. The semantic roles are accent, success, danger, attention and the status roles.

Accent covers links, selected, active and focus states, and neutral information. The fill of a button comes from component tokens on the same hue (`#0969da`). Primer prefers functional tokens and keeps component tokens few.

Light and dark are authored separately with inverted neutral scales. Both share the functional tokens without overrides per theme.

## Vercel's Geist

Geist is the most aggressive minimal palette among serious products. It runs a near-white page (`#fafafa`), a near-black ink (`#171717`) and one gray ramp. Every divider, border and disabled state sits on a deliberate step of that ramp. A single blue (`#0070f3`) is reserved for links and information, and a single red for errors.

The finding worth carrying is that the ink is the brand, so the palette needs no marketing accent. Solid accent colour is kept for state and for the most important action on a view. The premium impression comes from applying a narrow palette consistently.

## Shopify Polaris

Polaris supplies the semantic discipline for a dense admin surface. Its admin runs black and white as a neutral backdrop, so an element that carries colour stands out. Scarcity is what makes the colour legible.

The assignments are fixed. Red is critical, green positive, blue interactive, yellow attention and orange warning. A colour with a semantic meaning is never spent on decoration.

## Linear

Linear is the peer whose register this product sits closest to. It runs a near-monochrome grey interface with one sharp accent (`#5e6ad2`), reserved for interactive states, status indicators and subtle highlights. A monochrome palette gets its contrast from lightness and not from competing hues, which keeps a dense surface calm.

## Apple's Human Interface Guidelines

These govern because Seal is a desktop application that puts macOS first.

- System colours such as `labelColor`, `controlColor` and `separator` are defined by purpose and adapt to each appearance.
- A designer supplies explicit bright and dim variants per appearance. Dark mode is designed, and is not an inversion of light.
- Contrast is at least 4.5:1 in every appearance. The recommendation for custom pairs is 7:1, especially at small text.
- The user can choose the system accent colour, and macOS then applies it to standard controls. So a custom accent sits beside a colour the user chose.

## WCAG 2.1 AA

This is the accessibility floor, read from the normative text.

**SC 1.4.3, contrast of text.** Text needs 4.5:1, and large text needs 3:1. Large is 18pt, or 14pt bold, which is about 24px and 18.5px in CSS. Incidental text, inactive components and logotypes are exempt.

**SC 1.4.11, contrast of everything else.** What identifies a control or its state needs 3:1 against adjacent colours, and so does a graphic needed to understand the content. The ratio is not rounded, so 2.999:1 fails.

These exemptions are load-bearing for this palette.

- Inactive and disabled components are exempt.
- A boundary needs 3:1 only when it is the sole means of identifying the control. A control identified by its own text or icon does not need its border to clear the floor.
- A hover effect is supplemental and need not reach 3:1.

## Colour in security products

The guidance converges on these points.

- Blue and grey carry trust, stability and professionalism.
- Overly bright or playful tones undermine trust in this category.
- Red is reserved. A red used for decoration cannot raise an alarm.
- A palette holds three to five colours in total.

# Findings

## Tier 1, table stakes

- **Neutrals carry the interface and colour is scarce.** Vercel, Linear, Polaris and Primer all run a near-monochrome base with colour reserved for action and state.
- **Colour roles are semantic, never literal.** Radix, Primer, Polaris and the Apple guidelines all name tokens by job.
- **The solid fill and the coloured text are different values of the same hue.** Radix's step 9 against step 11 is the clearest statement.
- **Every theme is authored, not derived.** Primer inverts its neutral scales deliberately, and Apple requires explicit variants per appearance.
- **A fill has a paired "on" colour whose only job is legibility.** Material's `on-primary` is the model. It is verified per theme.
- **Danger is red, success is green, and neither is spent on decoration.** Polaris fixes these assignments. In a security product this is a requirement and not a convention.
- **Contrast is a filter applied to candidates.** A value is adopted after it clears 4.5:1 for text or 3:1 for the rest, in each theme.

## Tier 2, high value

- **One accent hue paired with one neutral ramp.** Radix recommends it and Linear practises it. It gives the product an identity without a second hue to govern.
- **A border that identifies a control kept apart from a border that separates content.** Radix splits them across steps 6 to 8, and WCAG 1.4.11 holds only the former to 3:1. An input's border then conforms without every divider becoming a heavy grey rule.
- **A tinted surface for state, distinct from the solid fill.** Material's `*-container` and Radix's steps 3 to 5 are examples. Text stays legible on a tint.
- **Blue as the interactive hue.** Primer, Vercel and Linear all use it, the guidance for security products names it for trust, and it is the default accent of macOS. Seal's palette differs here. The product owner's design makes the primary ink and gives the one saturated colour to the sealed state.
- **Restraint is what reads as premium.** This is Vercel's stated philosophy.

## Tier 3, out of scope

- **A full scale of 12 steps per hue, as in Radix.** Some 36 tokens contradict a minimal specification. The jobs of the steps are useful as a role rule, instantiated only for the steps an interface draws.
- **Material's secondary and tertiary roles.** They exist for broader colour expression. A tertiary hue in a security tool is decoration that competes with the danger signal.
- **Following the user's macOS accent colour.** It is available and native, and it would let the system repaint the product's identity. On some settings the primary action would turn red or pink. Red marks danger in this product, so that would be unsafe.
- **A neutral tinted toward the accent hue,** such as Radix's `slate` beside a blue accent. It makes every neutral a second decision to maintain in both themes, and the effect is nearly invisible at this density. The neutrals stay hue-neutral.
- **A third status colour for attention or warning.** Polaris and Primer both carry yellow or orange. It has no use here and would dilute the danger signal.
- **A colour per repository or per file as identity.** No source suggests it for this surface, and it would spend the scarce colour on decoration.

# Best-practice rules

- **A token is chosen by its job, never by how it looks.** A surface that needs a value for a job no token has gets a new token.
- **A value is adopted only once it is checked in both themes,** against the surface it sits on and not only against the page.
- **Colour is never the sole carrier of meaning.** Every state that colour distinguishes also carries text, an icon or a shape.
- **The fill of an action and the colour of text are different jobs.** One is a background and one a foreground, so their contrast obligations are opposite.
- **Hover, selection and focus are distinct mechanisms,** so they are never confused.
- **The scarce colour is the point.** An accent repeated fifty times on a screen stops being a signal.
- **Disabled is a muted neutral, never a faded accent.** A faded accent reads as a broken one.
