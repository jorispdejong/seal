# Bun docs anatomy

Bun's documentation is the reference shell for [the site plan](../site.md). This is what that shell consists of, read off the live site and its served markup. It lets the plan point at each part it adopts, adapts or excludes.

Bun's docs are built with **Mintlify**, on Next.js and Tailwind. The page `https://bun.com/docs/runtime/typescript` carries this setting for its page actions.

```json
"contextual": { "options": ["copy", "view", "claude", "mcp", "vscode"], "display": "header" }
```

## Header (`<header id="navbar">`)

The header is `z-30 fixed lg:sticky top-0 w-full`. It is `h-14` high, which is 3.5rem, and its inner width is `max-w-8xl`. An opaque background layer lies behind it, and a hairline closes it at the bottom with `border-b border-gray-100 dark:border-gray-800`.

- **Left.** The logo is `<a href="/docs">` with a `sr-only` "Bun home page". It holds two `<img>` elements at `h-6`, swapped by `block dark:hidden` and `hidden dark:block`.
- **Middle.** The search is a button and not an input, in a container with `hidden lg:flex ... flex-1 justify-center`.
    - It has `id="search-bar-entry"` and `aria-label="Open search"`, and it opens a modal.
    - It is `h-9 rounded-full bg-gray-950/[0.03] dark:bg-white/[0.03]`.
    - It shows a magnifier icon, the text "Search..." and a hint for the Command-K shortcut.
- **Right.** The `topbar-right-container` holds the navigation links, of which Bun has one, "Install Bun". The theme trigger follows.
    - The trigger is `#theme-preference-menu-trigger`, a button with `w-[30px] h-[30px] rounded-full`.
    - It carries an icon span for each value of `data-theme-preference-icon`, which are `system`, `light` and `dark`. CSS shows the one that matches `data-theme-preference` on `<html>`.
    - The control therefore has three states and is not a binary toggle.
- **Mobile.** Under `lg:hidden` the header shows a search icon button and an ellipsis button named "More actions".

An inline `<script>` in `<head>` calls `document.documentElement.setAttribute("data-theme-preference", v)` before paint, so the theme does not flash.

## Left sidebar

The sidebar is a `<nav>` of groups, at most two levels deep. Each group has a `<div>` with an icon and `<h3><span>Get Started</span></h3>`. A `<ul>` of `<li><a href="..."><span>Label</span></a></li>` follows it.

**The active state is set on the `li` and styled through its child.** The active `<li>` carries `data-active`, and its anchor uses `[[data-active]>&]:text-primary`.

## Content area

The content area is `<div id="content-area" class="grow w-full mx-auto xl:w-[calc(100%-28rem)]">`. The `28rem` is the width reserved for the sidebar and the on-page contents.

`<header id="header">` holds these parts.

- The title is `<h1 id="page-title" class="text-3xl sm:text-4xl tracking-tight font-semibold">`.
- The page actions are `<div id="page-context-menu">`, which floats to the right of the title through `ml-auto`. A wide header shows this copy, through `@container/page-header` and `@[520px]/page-header:flex`. A second copy sits below the description with the inverse, `@[520px]/page-header:hidden`. So the menu drops under the title on a narrow page.
- The `description` of the frontmatter is a `text-lg prose` paragraph.

The body follows as `<div class="mdx-content prose prose-gray dark:prose-invert">`, with `data-page-title` and `data-page-href`.

### The split button of the page actions

Two buttons are joined into one pill.

- **The copy button** is `#page-context-menu-button`, with `rounded-l-xl px-3 py-1.5 border border-r-0`. It holds a copy icon and the label **"Copy page"**. The label is a `grid` with an invisible duplicate in the same cell. So the button keeps its size when the text becomes "Copying...".
- **The menu button** has `aria-haspopup="menu"` and `rounded-r-xl border aspect-square h-[34px]`. It holds a chevron with `rotate-90`.

The labels and descriptions below come from the locale table in the bundle.

| Label | Description | Action |
|---|---|---|
| Copy page | Copy page as Markdown for LLMs | Fetches `<path>.md` and writes it to the clipboard |
| View as Markdown | View this page as plain text | Opens `<path>.md` in a new tab with `window.open` |
| Open in Claude | Ask questions about this page | Opens `https://claude.ai/new?q=` with the encoded ``Read from ${url}.md so I can ask questions about it.`` |
| Open in ChatGPT | Ask questions about this page | Opens `https://chat.openai.com/?hints=search&q=` with the encoded ``Read from ${url} so I can ask questions about it.``, without `.md` |
| Connect to Cursor | Install MCP Server on Cursor | Opens `cursor://anysphere.cursor-deeplink/mcp/install?...` |
| Connect to VS Code | Install MCP Server on VS Code | Opens a VS Code deeplink |

The URL is `window.location.href` with its `hash` cleared. The Markdown actions append `.md` to it.

### The items of the menu

Each item is `flex items-start` with `px-1.5 py-1.5`, `gap-1` and `rounded-xl`. It is 48px tall, with a 14px title over a smaller muted description.

- **The icon is framed.** It sits in a box of 30 by 30 pixels, with `border`, `rounded-md` and `p-1.5`. The box has a 1px hairline and a 6px radius, and a 16px glyph centred in it. The frame makes the icons read as deliberate, where bare glyphs would read as loose marks beside text.
- **The glyph is the real mark.** *View as Markdown* carries the Markdown badge, which is a rounded rectangle around an `M` and a down arrow. *Open in Claude* carries the Anthropic logo, a filled burst with `viewBox="0 0 256 257"` and `<title>Anthropic</title>`.
- **An item that opens a new tab** carries a small external-link arrow after its label.

The panel around the items has `p-1`, `rounded-2xl` and a 1px hairline. Its minimum width follows the trigger. Only the hover fill of an item separates it from the next.

### Landing tiles

The tiles on `/docs` are the reference for a card grid. Each is `rounded-2xl` with a 1px border at 10% white, and has no shadow. An `<a>` with `display: contents` wraps the entire tile, so **the whole surface is clickable**.

Hovering changes two things.

- The border of the tile takes the primary accent, through `hover:border-primary`.
- The line at the foot changes from muted gray to the same accent. It reads **"Get started with `<thing>`"**, followed by a right arrow. A `group-hover` on the tile drives it, so the pointer can be anywhere on the tile.

The background stays as it is. The line sits below the description with a gap of `mt-8`, which gives the tile its weight.

### The `.md` endpoint

`GET https://bun.com/docs/runtime/typescript.md` answers with `content-type: text/markdown; charset=utf-8`. The body holds an H1, the description as a `>` blockquote, and the source Markdown with its fences. This pointer precedes it.

```
> ## Documentation Index
> Fetch the complete documentation index at: https://bun.com/docs/llms.txt
```

The HTML carries the same pointer as a `sr-only` `<blockquote data-agent-docs-index="true">`.

`GET /docs/llms.txt` answers with `# Bun`, `## Docs` and a flat list of `- [Title](https://bun.com/docs/<path>.md): description`.

**Copy, View and Open in Claude all rest on this one static file.** Copy fetches it, View opens it, and Open in Claude passes its URL. With `<page>.md` in place, the menu needs only a few lines of client script.

## Other details

- **On-page contents.** A `<nav>` of anchors with `border-l pl-4` per item. The active item switches its border and text to `--primary`.
- **Previous and next links.** A footer with `flex gap-12 justify-between pt-10 border-t`.
- **Code blocks.** `rounded-2xl border`, with a floating copy button at `absolute top-3 right-4` and `data-testid="copy-code-button"`.
- **Type and colour.** Headings are set in `Inter Display Bold`. The primary colour is `#ff73a8` in both themes.
- **Icons.** They come from lucide, and are drawn as a CSS `mask-image` on a coloured box and not as inline SVG.
