# UX research: a hosted documentation website

The research behind [the site plan](../site.md), in the form [the research procedure](../../../conventions/ux-research.md) asks for. It surveys the named references and the small open-source projects Seal resembles. It also weighs the generators for a site that is small on purpose.

# Concern

**The surface** is a hosted documentation website for Seal. A stranger who has never seen the repository lands there. Within a screen they decide whether the project is real and whether it is for them. They install it there, and learn what it does not protect them from. They arrive by a link from a search result, a Hacker News comment or a colleague. A reader who browses the git host is served by the documents in [docs.md](../docs.md).

**The context.** Seal is a Tauri desktop application plus a command-line tool. It encrypts secret files in place inside local git repositories, and only a password that exists nowhere on the machine opens them. It has no code-signing identity. So the command-line tool installs by Homebrew or an installer script, and the desktop application is built from source. The repository holds a README, a security policy, a contributing guide, two licence texts, and operating procedures under `docs/`. Bun is the package manager and script runner, Vite the bundler and Vitest the test runner.

These constraints bound the site.

- **The named references are specification.** Anthropic, OpenAI, Docker and Stripe are the standard for feel. Each of their elements is built, adapted with a reason, or excluded with a reason.
- **Small is the instruction.** The default site of a generator is ten sections wide with eight of them empty, and that reads worse than one good page. Feel is matched at full fidelity, and scope is what gets cut.
- **Nothing published contradicts or softens the threat model.** [The root intent](../../README.md) states two absolute limits. A forgotten password is unrecoverable, with no escrow, recovery key or backdoor. Sealing cannot reach backwards over a secret that was already exposed. The README and [SECURITY.md](../../../../SECURITY.md) state both as limits and not as caveats. A site is the likeliest place for that discipline to slip, because a landing page speaks in superlatives and a threat model in refusals.
- **A fact lives in exactly one document.** The document that owns a fact is linked, and the fact is not repeated. A site that copies the README is a second README, and the second copy is the one that rots.
- **Claims are verified and not believed.** Continuous integration asserts the packaging claim, and the interoperability proof cannot report success without having run. The site meets the same bar.

**The family it mirrors** is the documents of the repository, and not the screens of the application. Their voice is plain declarative sentences, with limits stated at length. They use no superlatives and no exclamation. Install commands stand near the top, because a stranger came for them. The typography and layout of the site are its own, and its **voice is the README's**. A site in another tone reads as a marketing wrapper around a project that is more honest than its wrapper.

# Sources surveyed

**Stripe's documentation** is the reference implementation, and the most-copied layout for developer docs.

- Its distinctive contribution is the **three-column page**, with product navigation on the left, prose in the centre and runnable code on the right. The code pane follows the prose as the reader scrolls. So a concept always stands beside its implementation.
- The choice of language is a **global, remembered preference**. A reader who picks Python once sees Python on every page.
- The information architecture follows the questions a developer asks, in the order they ask them. It does not follow the product hierarchy of Stripe.
- The landing page is a set of entry points shaped as tasks, such as "Accept payments online", over a browse by product category.
- The pages are written in Markdoc, a superset of Markdown, so components belong to the content and not to the page.

**Anthropic's documentation** contributes the **card-grid landing page** and a disciplined use of a small set of components.

- The home page is a numbered `Steps` sequence with the recommended path for a new developer. The path is a first API call, the core API, choosing a model and exploring features. Below it are `CardGroup` grids of two and three cards, each with an icon, a title and one line.
- The top-level navigation is tabs. The sidebar under each tab has two levels and no more.
- **A surface for AI readers is a first-class output.** It consists of `llms.txt`, an equivalent full-text index, and a "copy as Markdown" action on each page. The premise is that agents are a meaningful share of the readers.
- Callout components, `Tip` and `Note`, carry the asides that would otherwise interrupt the prose.

**OpenAI's platform documentation** contributes the **quickstart as the front door**.

- The landing surface is an overview whose job is a first successful call. Conceptual material comes after it, deliberately.
- Its navigation has few top-level entries with more inside each, which is the same instinct as Anthropic's tabs.
- Its pages are denser than Stripe's, with compact headings inside panels where Stripe uses whitespace. That is a legitimate second answer, and it suits a site that is heavy on reference.

**Docker's documentation** contributes the **split by document type**, the clearest information architecture of the named references.

- Getting Started holds fundamentals, Guides hold tasks, Manuals hold product and configuration, and Reference holds the technical specification. This makes the distinction of Diátaxis navigable. A reader who knows whether they want to learn, to do, to configure or to look something up lands right on the first click.
- Its landing page adds **Featured topics**, six curated links that are editorial and not structural, and **Common questions**, eight links shaped like an FAQ. Both exist because most readers want one of a few things, and a landing page can spare them the navigation.

**Ghostty's documentation** is the closest analogue to Seal in size and posture, as a fast native desktop application with an opinionated author.

- The docs are **short by design**, with roughly eight flat top-level sections and a sidebar one to two levels deep. The sections include About, Install, Configuration, Linux, Features, Terminal API and Help. The site states its shortness as a property and does not apologise for it.
- The home of the docs is a grid of four featured cards. The marketing page at the root is a surface apart from `/docs`.
- It shows that the card grid scales down to a tiny site without reading as a stub.

**Zed's documentation** agrees with Ghostty on scope and teaches the opposite lesson on chrome. It is a flat, dense site in the shape of mdBook, with a modest visual identity, under a highly designed marketing domain. It also publishes `llms.txt`. `zed.dev` looks considered and `zed.dev/docs` looks plain, and that gap is the failure for Seal to avoid. It argues for one visual system across the docs and the landing page.

**The site of SOPS** is the direct peer in genre, a secrets tool hosted by the CNCF and built with Hugo. It is the **negative example on honesty**.

- Its landing page is six feature blocks that name capabilities, such as AES256-GCM, many key stores, many formats and post-quantum.
- It states no threat model there. What SOPS does not protect against is left to documentation behind a click.
- The install instructions also sit behind a button.

The constraint on the threat model forbids exactly this drift, and a respected tool commits it. That is the argument for making the limits a named section of the landing page, and not a page a reader may never reach.

**The site of age** is the most extreme answer on scope. `age-encryption.org` redirects to the repository on GitHub, and the format specification is hosted separately. The tool whose format Seal builds on ships **no documentation site at all**, and is not less trusted for it. So a site must justify itself by what it adds, which is navigation, discovery and a visual argument for a first run.

**Diátaxis and guidance on documentation typography** supply the invariants that the individual sites follow without stating them.

- Content divides by what the reader is doing, which is learning, achieving a goal, understanding, or looking something up. Mixing those in one page is the most common structural fault.
- The measure of body text sits between 50 and 75 characters, and 66 is the target most often cited. A `max-width` in `ch` units enforces it. On a wide display the usual failure is a paragraph as wide as the window.
- Navigation deeper than three levels stops being an aid. Every source above converges on this independently.

**Tooling that verifies published documentation** covers links and screenshots.

- Checking links over built HTML and Markdown is a solved and fast job in continuous integration. Lychee, written in Rust with a cache, checks a full site in about a minute.
- Screenshots stay fresh when continuous integration generates them from a driven application. The capture has to be deterministic, with the same seeded state, viewport and route. A diff step then fails the run for review or commits the new image.

# Findings

## Tier 1: table stakes

- **A landing page distinct from the body of the documentation.** The named references and Ghostty all have one, and its absence at Zed shows as a seam. Without it the first screen is a table of contents. That answers "where is everything" before "what is this and is it real".
- **Search with a keyboard shortcut.** It is universal across the named references, and a docs site without it reads as unfinished. For Seal it matters more, because people arrive with questions such as "what happens if I forget the password" and "is it signed". They phrase those in words and not in section names.
- **Dark mode that follows the system, with a manual override.** It is universal, and expected of a developer tool. The application ships light, dark and system themes, so a site with only a light theme would contradict the product.
- **A left sidebar beside a centred prose column, with the current page marked.** This page shape is the same across every source. Its depth is two levels, and three at the absolute maximum.
- **A copy button on every code block, which copies raw text.** The copy holds no prompt characters, no line numbers and no gutter. Every source has this. For Seal it is load-bearing, because the install instruction is piped to a shell. A copy that silently includes a `$` fails confusingly at the worst moment.
- **Syntax highlighting as an enhancement and never a gate.** Every command stays readable and copyable when the highlighter is absent or fails.
- **On-page contents for anything longer than a screen.** The named references all have them. The threat-model page is the longest on the site and needs them most.
- **An "edit this page" link and a visible date of the last change.** Both are standard across open-source docs. They are the cheapest signal that the project is maintained, and a stranger looks for that signal.
- **A responsive layout whose sidebar collapses to a menu.** Many readers arrive on a phone, from a link in a chat.
- **Full keyboard operability with a visible focus ring,** as the interface rules of the repository require.

## Tier 2: strong, high value

- **A card grid on the landing page, with three or four cards that each hold an icon, a title and one line.** Anthropic and Ghostty share it. At small scale it does the most to produce the considered feel. A grid of four cards is complete at four, and a sidebar of four sections looks like one that misses six.
- **A numbered path for a first-time reader,** as in Anthropic's `Steps`. Seal's path is short and real. It is to install, point Seal at a repository, seal a file, and resolve it from a script. The path turns a landing page from a menu into an argument.
- **Docker's split by document type, reduced to what Seal has.** That is a start, a few tasks, a conceptual part and a reference part. Named groups let the site be small without looking truncated, because each group is complete.
- **A named, prominent section on what Seal does not protect, reachable from the landing page.** None of the named references has an equivalent, and SOPS leaves it out. It is the most important adaptation in this document.
- **Callouts for warnings and notes,** after Anthropic's `Note` and `Tip`. The asides of Seal have consequences, such as the unsigned download and the macOS `source <(...)` trap. A callout that looks distinct reaches a reader who skims.
- **`llms.txt` and Markdown access per page.** Anthropic and Zed publish `llms.txt`, and Stripe is cited for the same pattern. It costs almost nothing on a small site. Seal's premise is that agents work in the user's codebase, so being legible to agents fits it exactly.
- **An install page whose commands are the strings continuous integration proves.** This adapts Stripe's runnable code. A shell command cannot run in the browser, and it can be the literal command a job runs.
- **A screenshot of the application,** which carries the argument that Seal is easier than a command-line tool. The view of the managed files of a repository carries it best.

## Tier 3: out of scope, with reasons

- **Stripe's three columns with a code pane that follows the prose.** The layout serves API reference pages, where each paragraph has a matching request in eight languages. The samples of Seal are shell commands, usually three lines in one language. A third column would be empty on most pages.
- **Stripe's remembered language preference.** The only language is `bash`.
- **Docker's Manuals tier and its navigation over many products.** The tier separates Docker Desktop from Docker Engine. Seal is one product with two binaries, so there is nothing to separate.
- **Anthropic's top-level tab bar.** Tabs keep several large sidebars from becoming one enormous one. Roughly nine pages give nothing to partition, and an empty second tab is worse than no tabs.
- **Versions of the docs.** This is the headline feature of Docusaurus, and a real need for a library whose API compatibility spans ranges. The reader of an application wants the current version.
- **Internationalisation.** Starlight offers it for free. A second locale is still a second set of claims to keep true.
- **A blog or changelog on the site.** GitHub Releases owns the release notes, and [packaging.md](../packaging.md) owns how a tag becomes a release. A changelog page would be the copy that goes stale.
- **An interactive demo in the browser.** With Seal the password never leaves the user's head, and the plaintext never leaves the machine. A hosted playground would contradict the product in order to show it.
- **AI search over the docs.** Anthropic and Stripe have it, and it needs a hosted service. Full-text search finds everything in nine pages.
- **A community or showcase section.** An empty one is the failure the frame names.
- **Analytics.** Seal exists to keep an adversary from reading the machine. Its site does not track the people who evaluate it.
- **A custom domain.** `jorispdejong.github.io/seal` is sufficient and costs nothing. A domain can be attached without changing anything the site is.

# States

The site is several surfaces, and each has its own states. A state that cannot occur is listed with its reason.

## The landing page

- **Populated.** This is its only state, because its content is written and not generated. It holds one sentence on what Seal does, a card grid, a numbered first-run path and the named section on the limits. That is the reason to write it by hand, where the home template of a generator would render whatever the sidebar contains.
- **Excessive.** Not reachable. The design of the page fixes the number of cards at four, whatever the number of pages.
- **Loading.** The page is static HTML from a CDN, so it needs no spinner.
- **Degraded.** Without JavaScript, every word, link and command stays present and readable. Only search and the theme control are lost. This is a hard requirement, because a reader with a locked-down browser is exactly the one a security tool must convince.

## The body of the documentation

- **Populated.** A sidebar, a prose column at a measure of 66 characters, on-page contents, and previous and next links at the foot.
- **One.** A group with a single page renders as a single link. A disclosure triangle that reveals one item betrays a template running on content it does not have.
- **Empty.** This state never exists. **A page exists on the site only when it is complete, and a group only when every page under it is complete.** A stub, a "coming soon" or a group of unwritten pages is a defect, so there is no placeholder to design. Fewer pages are always better.
- **Excessive.** A page longer than roughly three screens is a signal to split it, and not to lengthen its contents. The threat-model page is allowed to be long. Limits split across pages are limits a reader meets only in part.
- **Loading.** The site is prebuilt, so moving between pages is instant and needs no transition.
- **Error.** A 404 is a real page in the layout of the site, with the sidebar and search. It links to the pages most often reached from elsewhere. A stranger who follows a stale link can still be won over.
- **Degraded.** When the index failed to build or JavaScript is off, search is gone. The sidebar and the on-page contents still reach the entire site.
- **Unavailable.** Not reachable. Everything published is public, and nothing asks for authentication.

## Search

- **Empty query.** The field shows its placeholder and a hint of the keyboard shortcut. A list of popular searches would be a fabrication on a site of nine pages.
- **No results.** The search says so plainly and points at the sidebar, which reaches every page. The message uses the visual language of the site.
- **Populated.** Results are titled rows with the matched context beneath. The keyboard moves through them, Enter opens one and Escape dismisses the search.
- **Loading.** The index is a static asset. Until it has arrived, the field is disabled with the reason visible, so no keystroke goes nowhere.
- **Degraded.** A site without search still works, as the body of the documentation describes. A site without its sidebar does not.

## Code blocks

- **Populated.** The block is highlighted, with a copy button in the corner that copies raw text only.
- **Copy succeeded.** The button confirms in place for a moment and returns to its label.
- **Copy failed.** Browsers do refuse access to the clipboard. The failure is visible, and the text stays selectable.
- **Degraded.** Without highlighting and the copy button, the command is still complete, readable and selectable.
- **Excessive.** A block wider than the column scrolls horizontally within itself. It never widens the page, and never wraps a command into something that is no longer the command.

## Screenshots

- **Absent.** The page is complete in prose and reserves no space for an image. A "screenshot coming" placeholder is a defect.
- **Populated.** Each image sits at its natural width in the prose column, with a caption that names what it shows. Its alt text states the content of the screen and does not repeat the caption.
- **Stale.** Generation makes this state unreachable. The journey harness drives the real application from a fresh home and a fresh repository, which is the deterministic state a capture needs. The capture is a step in a journey, at a fixed window size. The run that produces an image also proves the interface in it.

# Best-practice rules

1. **A fact lives in exactly one document, and the site links to it.** The test is mechanical. When changing a fact requires editing two files, one of them is wrong.
2. **A limit is stated as a limit.** "A forgotten password means the data is gone" never becomes "be sure to remember your password". "Sealing cannot reach backwards" never becomes "for best results, seal early". Words such as "military-grade" and "unbreakable" stay out, and so does any protection the threat model does not grant.
3. **The landing page names the limits, and reaches them in one click.** A reader who leaves after one screen has still met them. Here the site outperforms the named references.
4. **Every command the site shows is run somewhere automatically.** A command that no job runs is an unverified claim.
5. **Copy gives the raw command,** without a prompt character, line number, gutter or trailing prose.
6. **Every page is complete and usable without CSS and JavaScript.** Syntax highlighting is an enhancement.
7. **A page ships complete or does not ship.** Every sidebar entry points at a written page.
8. **A group with one child renders as one link.**
9. **Search is an accelerator and never the only route.** Every page is reachable by navigation alone.
10. **Navigation stops at two levels.** A third level signals that the site has outgrown its instruction to be small, and is raised as a question.
11. **The measure of body text stays near 66 characters** at any width of the viewport.
12. **Dark mode follows the system by default,** with a manual override, as in the application.
13. **The voice of the site is the voice of the repository.** It uses plain declarative sentences without exclamation, and puts the installation route first.
14. **The site loads no third-party analytics, no tracking and no external fonts.** Its readers care about what reads their machine.
15. **A screenshot is generated by a driven application or it is not published.** An image taken by hand is a claim with no verifier.

# Proposal

## The generator: Astro Starlight

These reasons carry the choice, the weightiest first.

- **Its default output looks considered at small scale.** Without configuration it ships a sidebar, on-page contents, previous and next links, dark mode, full-text search through Pagefind, readable typography and syntax highlighting. An edit link and a date of the last change come with it too. What remains is a small amount of visual identity, set through CSS custom properties.
- **Its landing surface is a page template of its own.** `template: splash` gives a full-width page of hero and cards without a sidebar. That is the distinction all the named references draw. The home layout of VitePress is comparable, but its `hero` and `features` frontmatter is the most recognisable signature of a generator on the web. The brief asks for considered and not templated.
- **It shares the toolchain of the repository.** Astro builds on Vite, which also bundles the interface of the application. It installs and builds with Bun, so no second package manager enters the repository.
- **Search is static and self-hosted.** Pagefind builds its index at build time and needs no service, account or API key. That suits the hosting and the rule against third parties.
- **It deploys to GitHub Pages** with one workflow file and a `base` of `/seal/`.
- **It scales down without looking truncated.** Groups are declared explicitly, so a site with four groups shows four.

The alternatives fall short for these reasons.

- **VitePress** is the closest call and would work. It shares the Vite lineage, and has an excellent default theme and the fastest dev loop. Its home layout is the most identifiable default in the category, and Vue is a second frontend framework in a repository that uses React.
- **Docusaurus** has versioning and a deep plugin ecosystem as its headline advantages, and this site needs neither. Its default site is also the widest of the candidates.
- **mdBook** outputs the plain book layout with little chrome that Zed ships. It cannot reach the feel of the references.
- **Zola** has only themes maintained by its community, and no equivalent default.
- **A hand-rolled site** needs its own search, on-page contents, theme control and mobile navigation. Building and maintaining those arrives at what Starlight ships configured.

## What the reference gave, and what was adapted

- **Built as shown.**
    - From all the named references come the distinct landing page, search with a keyboard shortcut, dark mode, copy buttons and on-page contents.
    - From Anthropic and Ghostty comes the card grid with an icon, a title and one line.
    - From Anthropic comes the numbered first-run path, after its `Steps`.
    - From Docker comes the split by document type.
    - From OpenAI comes the quickstart as the front door.
    - From Anthropic and Zed comes `llms.txt`, and from Anthropic the Markdown access per page.
- **Adapted, with the reason.**
    - Docker's four large trees become four small groups with nine pages in all, because that is the honest extent of the content.
    - Stripe's runnable samples become the literal commands that continuous integration runs, because a shell command cannot run in a browser.
    - Docker's Featured topics and Common questions become the four landing cards, because fourteen links over nine pages would exceed the site.
- **Excluded.** Each exclusion stands in Tier 3 with its reason.
- **The deliberate divergence.** The landing page of Seal names its limits. None of the named references states prominently what its product does not do. Where the threat model and a reference conflict, the threat model wins.

# Open threads

None.
