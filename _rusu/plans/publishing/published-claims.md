# The checks on what is published

## What & why

A wrong statement in the README or on the site fails nothing on its own. An install command can go stale, a limit can be softened, a colour can stop being the application's, and a link can point at a page that moved. The build of the site accepts each of them.

This plan ends at the checks on published text, links and identity. What the documents say is in [docs.md](docs.md), what the site says is in [site.md](site.md), and the checks on the code are in [ci.md](ci.md).

## Approach

Two scripts hold the published surfaces to their source. One checks claims, and the other checks links. The workflow of the site, which [site.md](site.md) specifies, runs both after it builds the site. A failure stops the deployment. Each script collects every failure before it exits non-zero, so one run names all of them.

### The claims

- **The install commands are the same everywhere.** The check holds the commands in one list, and requires each of them in the README and on the install page. The build steps of the application are held as one block, so a step that is missing or out of order fails. It also requires the installer script to exist at the path that both surfaces publish.
- **Both absolute limits are stated on every surface that states them.** Those are the landing page, the README, `SECURITY.md` and the threat-model page. Each surface words a limit in its own way, so the check looks for the phrase that surface must carry.
- **The landing page links to the threat model.**
- **No page claims a protection Seal does not have.** Phrases such as "military-grade" and "unbreakable" are refused on the landing page, the install page, the threat-model page and *How it works*.
- **The site wears the identity of the application.** The check reads the values of a fixed list of colour roles from the stylesheet of the application, in both themes, and requires each value in the stylesheet of the site. It also requires the two typefaces of the application by name. A role that is new in the application comes under the check when it is added to that list.

### The links

A broken link fails differently on each surface, so the surfaces are checked separately.

**Over the built site,** every `href` and `src` that starts at the root of the site is resolved against the emitted files, with the base path included. That is the only place where a route can be checked as it is served. It also catches a missing icon or other asset, which the build accepts without an error.

**Over the Markdown of the repository,** every relative link is resolved against the working tree, as a reader on the git host follows it. The check covers each Markdown file that git tracks or would track. Links inside code spans and fences are skipped, because they illustrate a format. These are left out as well.

- The sources of the site, because their links are routes that the pass over the built site proves.
- The planning manual of Rusu, because it holds example links and every upgrade replaces it.
- A link to `_rusu/USER.md`, because each user has their own and git ignores it.

A link to another site is not followed, and the fragment of a link is not checked.

**The link check fails when the built site is absent,** and names the command that builds it. A check that passes without having read anything is worse than no check.

## Steps

- [x] The claim check
- [x] The link check
