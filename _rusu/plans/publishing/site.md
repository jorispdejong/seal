# The documentation site

## What & why

A stranger reaches a project through a link, from a search result, a comment or a colleague. Within one screen they decide whether it is real and whether it is for them. A README on a git host serves that person badly. It is hard to navigate, hard to find, and says little about whether anyone maintains the project.

A site also carries risks of its own. A page in the grammar of marketing softens a limit without anyone noticing. A site that copies the README becomes a second README to keep true. And a site that looks unlike the application reads as a wrapper around it.

This plan ends at the published site. The documents of the repository are in [docs.md](docs.md), the checks on published text are in [published-claims.md](published-claims.md), and the mark is in [brand-mark.md](brand-mark.md). The plan tree is not published.

## Approach

[site-research.md](_docs/site-research.md) is the design input. These constraints bound the site.

- **The feel is that of the leaders in software documentation.** Anthropic, OpenAI, Docker and Stripe are the standard, under the rules for a reference in [ux-research.md](../../conventions/ux-research.md). Other encryption tools are not.
- **Small is the intent.** The page list below is the deliberate extent and not a starting point.
- **Nothing published softens the threat model.** Elegance is no licence to blur "a forgotten password is unrecoverable".

### Astro Starlight, on GitHub Pages

Starlight's default output carries the vocabulary of the references. It has a sidebar, on-page contents, previous and next links, dark mode, static search and readable typography. What remains is a small amount of identity, expressed as CSS custom properties. Its `splash` template gives a landing page that is distinct from the body of the documentation. It builds on Vite and Bun, so no second package manager enters the repository.

A workflow builds the site on every pull request and every push to `main`, and deploys it to GitHub Pages from `main` alone. The checks of [published-claims.md](published-claims.md) run on the built site before that. A custom domain can be attached without changing anything else.

Two settings of the repository on GitHub carry the deployment, and nothing in the code shows them. The repository is public, because GitHub Pages refuses a private one on the plan of its account. The source of Pages is set to GitHub Actions.

### The identity is the application's

The site draws no palette of its own. It takes the values of the application, which are the limestone ground, the ink, the oxidized copper and the oxide red, and maps them onto the tokens of Starlight. It serves the two typefaces of the application from its own files. The application is the source and the site follows, never the reverse.

Both themes come from the light and dark sets of the application, and neither is derived from the other. Starlight is dark-first, so its bare `:root` holds the dark set and `[data-theme="light"]` overrides it. The application is light-first, and the site takes only its values and not its cascade.

- **The accent is spent only where the product spends it.** Copper means sealed. Elsewhere the accent carries only the mark of Seal, text, a figure, a focus ring and the current page. The one filled control on a page is ink, because a call to action in copper would say "protected".
- **Code uses the same palette.** Every syntax theme ships a palette of its own, so the two themes here colour only what changes meaning. A comment and punctuation are muted, a string and a literal value take the accent, a keyword is bold, and the rest is ink. The terminal frame has no window dots, which are the chrome of another product. A terminal block without a title has no title bar, because the bar would be empty.
- **The state bar carries into the chrome.** The application marks the condition of a file with a 3px bar in a lane of its own. The site uses that bar for the current page in the sidebar and the current heading in the contents. Every row of the sidebar reserves the lane, so a name keeps its place when its page becomes the current one.
- **A limit wears the broken-seal treatment,** because that is the condition a reader must act on. The threat-model page keeps a red bar in the sidebar whether or not it is current. A mark that appears only on arrival cannot stop a reader from passing the page by. A callout wears the same bar, and its bar and ground are red for a caution or a danger.
- **Radii, focus rings and the palette are named tokens.** A one-off literal in the styles is a defect. The radius scale has a small, a standard and a large step, and the search modal takes the standard one.

### The page shell

The shell is Bun's, recorded in [bun-docs-anatomy.md](_docs/bun-docs-anatomy.md). A fixed header carries the mark on the left, the search in the middle, and the link to the repository and the theme control on the right. A fixed sidebar on the left holds groups of two levels, with the active state on the list item. The page actions float to the right of the title, and the on-page contents sit to the right of the prose. Bun's top navigation bar is excluded, because a site this small has nothing to partition.

The shell overrides components of Starlight and does not replace the generator, so search and the on-page contents keep working underneath.

- **The header is centred by its own grid.** Starlight pads the header on the block axis, which pushes its contents below the centre. The site drops that padding and gives the inner grid the full height of the header.
- **The previous and next links are quiet rows** that name their direction. A lone next link stays on the right.
- **A search without results says so,** and adds that every page is reachable from the sidebar, because search is never the only route.
- **Every page of the documentation links to its source for an edit, and shows the date git gives for its last change.** A page rendered from the repository links to the file it renders, because its own source holds no text.
- **The landing page is centred at its own width.** The measure of the prose applies to every other page. The hero has a single column.

### The theme control

One button cycles through system, light and dark. It shows the icon of the preference in force and not of the one it would move to.

On system the device decides, and **a device without a preference gets light**, which is the default of the application. The site therefore asks whether the device prefers dark and falls back to light. The inverse question hands dark to every machine that states no preference. The listener watches the same query, so the two cannot disagree. Each theme declares `color-scheme`, so scrollbars and form controls follow.

The choice is stored under Starlight's own `starlight-theme` key, and choosing system clears it. An inline script sets the preference and the resolved theme before the first paint, so neither the page nor the icon flashes. The accessible name of the button is stable, and a visually hidden live region announces each change.

### The Markdown route and the page actions

**Every page except the landing page is also served as Markdown.** `/<slug>.md` emits the page as `text/markdown`, and `/llms.txt` indexes the pages of every group. Each Markdown page opens with a pointer to that index. The pages rendered from the repository read the same source files on both routes, so the Markdown cannot drift from the page beside it.

The page actions are each one step over that route. *Copy page* is the button itself and fetches the Markdown. The menu beside it holds *View as Markdown*, which opens it, and *Open in Claude*, which passes its URL to `claude.ai`. Bun's menu also installs an MCP server. Seal publishes none, and a menu item pointing at one would be a false claim.

- **Each icon in the menu is framed, and is the real mark.** The glyphs are the Markdown badge and the Anthropic mark. Both items open a new tab, so both labels carry an external-link arrow.
- **The actions degrade and do not break.** Without JavaScript the page holds a plain *View as Markdown* link, and the button replaces it only when the script runs. When the browser refuses the clipboard, the button reads *Opened instead* and opens the Markdown in a new tab.
- **The control behaves as a menu button.** The arrow keys, Home and End move through the items, Tab or a click outside closes the menu, and Escape closes it and returns focus to the trigger. The trigger opens the menu from the keyboard with the first item focused, or the last one on the up arrow. The copy button reserves the width of its longest working label, so it keeps its size when the label changes to *Copying* or *Copied*.

### The pages

**The landing page** states what Seal does in one sentence. Below that it shows one file before and after sealing, wearing the bars and grounds of the file rows of the application. Then come four tiles, the numbered first-run path, and a named block that carries both absolute limits in full and links to the threat model. It closes by saying that Seal is not code-signed.

**Each tile is itself the link,** so the surface accepts a click wherever it looks pressable. A tile ends in a *Get started with* line that names where it goes, in the accent at rest and at the foot of the tile, so the lines of all tiles align. On hover the title takes the accent and that line gains an underline. A tile has no border and no ground, because boxes on so quiet a page compete with the words in them. The icon is ink.

| Group | Page | What it holds |
| --- | --- | --- |
| Get started | Install | The two routes for the command-line tool, the source build, and what unsigned means |
| Get started | Your first sealed file | The whole path, from opening the application to resolving a secret in a script |
| Guides | Using Seal from scripts | Resolving a secret, loading an env file, the `source <(...)` form that silently gives empty variables on the bash of macOS, the exit codes, and automation without a terminal |
| Guides | Managing files in the application | The manage flow, the env-file editor, and files that are not env files |
| Understand | How it works | The standard age format, files that stay in place, and the password model |
| Understand | What Seal does not protect | The threat model in full, with both absolute limits, a file another process already has open, an editor that overwrites a sealed file, and the remaining exposures |
| Reference | Command line | Every subcommand, flag, exit code and environment variable of the binary |
| Reference | Security policy | `SECURITY.md` |
| Reference | Contributing | `CONTRIBUTING.md` |

**The 404 is a page in the layout of the site,** with the sidebar and search. It links to the pages most often reached from elsewhere, and asks a reader who came from a link on the site to report it.

## Where each fact lives once

- **Rendered from the repository.** `SECURITY.md` and `CONTRIBUTING.md` become pages of the site because the build reads those exact files. A missing source fails the build.
- **Held by the site.** The guides, the first-run path, the account of how Seal works and the full explanation of quarantine live here, and the README links to them.
- **Held by both, on purpose.** The install commands and the two absolute limits appear on both surfaces. A README without install commands is broken, and a site that only links to the limits has softened them. A check holds both copies true.
- **Linked, never rendered.** The plan tree, `docs/RUNNING.md`, `docs/RELEASING.md`, the licences and the releases.

## Steps

- [x] The landing page and the pages in their groups
- [x] The pages rendered from the repository
- [x] The identity of the application
- [x] The page shell and the theme control
- [x] The Markdown route and the page actions
- [x] The deployment to GitHub Pages
- [ ] The full git history in the checkout of the site workflow. A shallow checkout gives every page the date of the newest commit
- [ ] The build of the command-line tool in the source build on the install page, and in the list of the claim check. The desktop crate does not compile without it
- [!] Screenshots of the application for the site and the README, generated by the journey harness so an image cannot show an interface that does not exist. Awaiting answer to q-dc51
