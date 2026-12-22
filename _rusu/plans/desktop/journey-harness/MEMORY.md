# Memory

## The harness cannot produce CSS hover

`moveTo()` moves the pointer for a click and leaves the `:hover` of the element false. A probe after the move reads `matches(":hover")` as false, and a control revealed on hover still computes as `visibility: hidden`. **Why:** the pointer is synthesized, and the webview does not enter its hover state for it. A control that appears only on hover therefore cannot be driven at all. **Mistake it prevents:** concluding from a red run that such a control is broken, or turning the run green by asserting on the DOM, which leaves the interaction untested. An action that needs driven proof is drawn at rest or has a keyboard path.

## The sand never paints under the harness

A screenshot of a run shows the locked screen's sand as a flat fill. **Why:** the harness window sits behind the terminal that drives it, so WebKit reports `document.hidden` as true and suspends `requestAnimationFrame`. A counter in the page records zero frames in two seconds. `sandShield.ts` paints only from inside that loop, so its canvas has the right size and stays transparent. Reading its pixels back confirms that. **Mistake it prevents:** "fixing" `sandShield.ts` because of a driven screenshot, or writing a check that the sand has painted, which can only fail. A person confirms the sand in a window at the front.

## The folder pick returns one folder for each process

A scenario that needs two repositories adds the second by invoking the commands directly. **Why:** the application reads `SEAL_E2E_PICK_FOLDER` from the environment it was launched with, so every pick in one process returns the same folder, whatever the runner sets later. **Mistake it prevents:** driving the picker a second time. The add flow then opens the first repository again, which reads as a defect in adding.

## A shorter plaintext lifetime needs its own runner configuration

`plaintext-expiry` and `resume-after-expiry` each run from a configuration of their own. **Why:** the application reads the lifetime once, when it constructs its held state, so the value has to be in the environment before the process starts. In the shared configuration it would also shorten the lifetime for `return-and-use`, which holds plaintext across several steps. **Mistake it prevents:** folding such a scenario into `wdio.conf.ts`, or setting the variable inside a spec and calling `reloadSession`. The application then keeps its default of fifteen minutes and looks as if it had relaunched.

## `reloadSession` does not restart the application

A scenario restarts the application by killing its process. **Why:** `browser.reloadSession()` reconnects the driver to the same process. The PID is unchanged, and the application stays unlocked with everything it held in memory. **Mistake it prevents:** building an interruption on `reloadSession` because its name suggests a fresh start. The scenario then passes and proves nothing about surviving a crash.

## Killing the application in a teardown hook fails the whole spec

A scenario leaves the application running when it ends. **Why:** the WebDriver server lives inside the application, so killing it cuts the runner's own connection. The session teardown then fails, and the spec is reported as failed with every check passed and no error that names a cause. **Mistake it prevents:** adding `after(() => kill())` as a tidy-up, by analogy with the scenarios that kill the application in the middle of a test, and then reading the failure as a crash of the product.

## The harness installs `__wdio_original_core__` because the client only reads it

The runner's `before` hook assigns this page global. **Why:** `@wdio/tauri-service` reads it around every direct evaluation, and nothing in that package assigns it. Without it the client waits five seconds and throws, and its focus check runs before every `$`, `$$`, `findElement`, `findElements` and `elementClick`. Waits then expire against a page that was ready, at a point that moves with timing. **Mistake it prevents:** deleting the hook as unexplained scaffolding, or profiling the application, the embedded server or the key derivation for a hang that sits in the client.

## A password typed with `browser.keys` loses its spaces

Passwords go through a helper that sets the whole string and asserts what landed. **Why:** a stream of single keys drops the spaces, so the vault is established under `correcthorsebatterystaple`. Every later password typed the same way still matches, until one is typed correctly and refused. Two other routes fail as well. The plugin's key handling appends to what a field holds. Clearing a field before setting it leaves the DOM value and the state of the React component disagreeing. **Mistake it prevents:** using `browser.keys` because it looks more like real typing, or dropping the assertion as redundant. The failure surfaces much later as a refused password, which reads as the product having destroyed the vault.

## The harness sizes the window in device pixels

On a 2x display `setWindowSize(900, 720)` gives a viewport 450px wide. **Why:** the scale of the display divides the driver's numbers. **Mistake it prevents:** reading the layout of a row at a "wide" window that is in fact below the width at which rows stack.
