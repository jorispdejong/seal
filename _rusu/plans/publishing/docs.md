# The documents of the repository

## What & why

A stranger on the git host arrives with questions. What is this, can I trust it, how do I build it, how do I report a hole in it, and may I use and change it? A document that leaves one of them open, or answers it wrongly, loses that person. Instructions also rot silently, because nobody inside the project follows them from a clean clone.

This plan ends at the README, the security policy, the contributing guide, the licences and the releasing procedure. The published site is in [site.md](site.md), and the check that holds the texts both surfaces share is in [published-claims.md](published-claims.md). How a release works is in [packaging.md](packaging.md).

## Approach

Each document answers a question a newcomer has.

**The README is the document of the repository, not of the product.** It serves someone deciding whether to build the project, so it can be read end to end.

- The documentation site comes first after the header, as a table of its pages with what each one answers. A reader who wants to use Seal reaches the site before reading anything else.
- Then come the platforms, the install commands, the two absolute limits, the layout of the repository, how it builds and tests, and where the plans and the operating procedures are.
- What the site owns is a link and not a copy. The division between the two surfaces is in [site.md](site.md#where-each-fact-lives-once).
- The limits are stated as limits and not as caveats. A forgotten password is unrecoverable, and sealing cannot reach backwards over a secret that was already exposed.
- The installation section gives the one-command routes for the command-line tool and the source build for the application. Beside them it says which downloads macOS quarantines, as [packaging.md](packaging.md) explains, and that Seal deliberately does not teach the `xattr` override. A reader who never follows the link still meets it.

**The security policy** states the threat model, names what is in scope and what is not, and gives a private reporting route. Attacks that need an adversary who can already read process memory during an unlocked session are out of scope by design. The policy says so, so a reporter does not have to guess whether the limit is a bug.

**The contributing guide** names the conventions a newcomer would otherwise violate. Code carries no comments, because the plans hold the explanation. A trap that a later reader would simplify away is recorded in the `MEMORY.md` of its plan. **Every load-bearing guard is confirmed by breaking it** and watching the matching test fail. That last one is stated with its reason, which is that a test can pass with the code it guards removed. A convention without its reason reads as ceremony and gets dropped.

**Both licence texts are present.** The package manifests declare a dual MIT and Apache-2.0 licence, and a declaration without the text is a false claim.

**The operating procedures sit beside the README,** because each is a thing you do and not a thing you read once. [RUNNING.md](../../../docs/RUNNING.md) covers launching and driving the application. [RELEASING.md](../../../docs/RELEASING.md) covers how a tag becomes an installable release, including the setup of the tap repository and its token.

## Steps

- [x] The README, structured around the documentation table
- [x] The security policy
- [x] The contributing guide
- [x] Both licence texts
- [x] The releasing procedure
