# Memory

## A repository is a non-empty set of files, so the file tree has no empty state

The repository surface draws nothing for an empty repository, as [files.md](files.md) states. **Why:** this is the product's model. A user who releases every file has stopped managing the repository. **Mistake it prevents:** adding an empty state to the repository surface because it appears to be missing, or changing the release so a repository survives with nothing in it, which reverses the product owner's decision.

## A failed overview leaves stale rows on screen, because the refresh throws before reconciling

`refresh()` sets `load` to `failed` and rethrows, so `repos` keeps its previous value and the repository surface keeps drawing it. **Why:** the surface looks like it works while its rows are what Seal last saw, right after an operation the user performed. Every operation on that surface reads the overview when it finishes, so every one can cause this. The notice above the tree is what tells the user. **Mistake it prevents:** removing that notice because the repositories list already has an error state, or replacing the rows with an error screen when stale rows the user knows are stale are more useful.

## The window controls are positioned in Rust, because `trafficLightPosition` does not reach them

`titlebar.rs` moves the three `NSWindowButton` views at setup. **Why:** the runtime reads the `trafficLightPosition` window option, but on an `Overlay` window created from configuration only its `x` takes effect. Setting `y: 17` leaves the buttons 7px from the window's top. The runtime applies the vertical inset through `with_traffic_light_inset` on the webview's attributes, which the window configuration never fills. **Mistake it prevents:** replacing the Rust with the option, which is the documented API and silently does nothing on the vertical axis.

## The title bar drags because of `data-tauri-drag-region="deep"`, and CSS app-region does nothing

A script the framework injects walks the composed path of each press and decides whether it starts a drag. **Why:** a bare attribute drags only on a direct press of that exact element, and everything a user presses in the strip is a child of it. The CSS `app-region` property is not consulted, and this webview discards the declaration at parse time, so it never appears in `cssRules`. **Mistake it prevents:** shortening `deep` to the bare attribute because every example shows that form, which looks correct in the markup and is dead wherever a person grabs it. Also adding `-webkit-app-region: no-drag` to the strip's buttons, which is inert. They exclude themselves, because the walk stops at the first clickable element.

## Seal polls the disk, and a filesystem watch is ruled out

The interface looks again on a timer, on events of the window and after its own operations. **Why:** a watch can stop noticing without saying so. Watch descriptors run out silently. An editor that saves by renaming a temporary file over the target changes a path the watch is not on. Network and synced volumes deliver events unreliably. The watch also has to be rebuilt as repositories come and go. Polling can only be late, and a look costs a few milliseconds. **Mistake it prevents:** replacing the timer with a watch because polling looks wasteful. Sealing asks nothing beforehand because an overwrite is reported, and a silent watch takes that report away.

## A revealed value is masked by the expiry of its plaintext, and by no timer of its own

The row masks itself when Seal drops the plaintext, and the file stays open. **Why:** the value is a view of the held plaintext, so it lives as long as that plaintext does. Closing the file as well changes the screen under a returning user. **Mistake it prevents:** adding a shorter timer for revealed values because it looks stricter, or closing the file when its plaintext expires.

## `--faint` is not the faintest value in the palette

It sits between `--muted` and `--line-strong`. **Why:** what it most often draws is a state tick, and a tick can land on a washed row, so the worst ground it meets sets the value. **Mistake it prevents:** making the token fainter because its name says so, which hides the tick of an unsealed file on exactly the rows that carry a wash.

## Corrupting `registry.json` does not produce the error state of the repositories list

The registry recovers from `registry.json.previous`, so the list loads. **Why:** only an `overview` that rejects reaches the state, and the interface tests produce one. **Mistake it prevents:** corrupting the file to see the error state, and then removing the state as unreachable because the list still appears.

## The drag check fails under the harness whether or not the strip drags

The drag check in `e2e/journeys/title-bar.e2e.ts` cannot pass there. **Why:** the framework's listener acts only when a press reports a click count of 1 or 2, and a synthesized press reports 0. The check measures the position of the window and not the markup, because markup can look right on a strip that does not drag. **Mistake it prevents:** reading the red check as a broken title bar, or turning it green by asserting on the attribute.
