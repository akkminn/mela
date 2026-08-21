# Playground notes: what shadcn/Radix handled that I missed

Scope: compares my hand-built [`src/playground/Dialog.tsx`](src/playground/Dialog.tsx), [`src/playground/Tabs.tsx`](src/playground/Tabs.tsx), and
[`src/playground/Disclosure.tsx`](src/playground/Disclosure.tsx) against `npx shadcn add dialog` /
`npx shadcn add tabs` (already present at
[`src/components/ui/dialog.tsx`](src/components/ui/dialog.tsx) and
[`src/components/ui/tabs.tsx`](src/components/ui/tabs.tsx)). Those files are thin styling
wrappers around Radix primitives (`@radix-ui/react-dialog`, `@radix-ui/react-tabs`), so the
real behavioral comparison is against the Radix source in `node_modules/@radix-ui`.

## Dialog

My version renders a plain `<div>` overlay with a `<div>` panel and a `Close` button. It has
no ARIA semantics and no focus handling at all — it's a styled box that happens to sit on top
of the page.

What shadcn/Radix does that mine doesn't:

1. **No dialog semantics.** Radix's `DialogContent` sets `role="dialog"`, `aria-modal="true"`,
   and wires `aria-labelledby`/`aria-describedby` to the `Title`/`Description` subcomponents.
   Mine has none of this — a screen reader has no way to know an overlay opened, let alone
   what it's called or described by.
2. **No focus management.** Radix wraps content in `FocusScope` with `trapped` focus: it moves
   focus into the dialog on open, cycles Tab/Shift+Tab within it, and restores focus to the
   trigger element on close (`@radix-ui/react-dialog/dist/index.mjs`, ~line 220). My dialog can
   be opened and the trigger button stays focused underneath it — a keyboard user tabbing
   forward walks straight into the page behind the "modal."
3. **No Escape handling.** Nothing in my code closes on Escape; Radix's content component does.
4. **Background isn't hidden from assistive tech.** Radix calls `hideOthers()` (from the
   `aria-hidden` package) on everything outside the dialog while it's open, so screen reader
   users can't navigate into content that's visually covered. Mine leaves the rest of the page
   fully exposed to AT even though it's visually obscured.
5. **No scroll lock.** Radix uses `react-remove-scroll` to lock body scroll (handling iOS
   touch-scroll edge cases, not just `overflow: hidden`). Mine doesn't touch body scroll at
   all, so the page scrolls behind the overlay.
6. **Dev-time guardrails.** Radix warns in the console if `Title`/`Description` are omitted, so
   a developer discovers a missing accessible name during development, not from an audit.

## Tabs

My version is a `<div>` of plain `<button>`s that swap which content is shown on click. It's
mouse-only in practice.

What shadcn/Radix does that mine doesn't:

1. **No tab semantics.** Radix's `Tabs.List`/`Tabs.Trigger`/`Tabs.Content` emit
   `role="tablist"`/`role="tab"`/`role="tabpanel"`, plus `aria-selected` and `aria-controls` /
   `aria-labelledby` linking each tab to its panel. Mine has none — a screen reader announces a
   row of unrelated buttons, not a tab interface, and has no way to associate a tab with the
   panel it reveals.
2. **No roving tabindex.** Every button in my list is independently tabbable, so a keyboard
   user has to Tab through all three tabs individually before reaching content after them.
   Radix's `RovingFocusGroup` keeps only the active tab in the Tab order (`tabindex="0"`) and
   pulls the rest out of it (`tabindex="-1"`), matching the APG pattern.
3. **No arrow-key navigation.** The APG Tabs pattern requires Left/Right (and Home/End) to move
   between tabs; mine only responds to clicks. Radix's `RovingFocusGroup` implements this,
   including wraparound (`loop`) and RTL-aware direction.
4. **No orientation support.** Radix's `Tabs.Root` takes an `orientation` prop that flips which
   arrow keys apply (Left/Right vs Up/Down) for horizontal vs vertical tab lists. Mine is
   hardcoded to a mouse-driven horizontal layout with no concept of orientation.
5. **No activation-mode choice.** Radix supports both "automatic" activation (arrow key moves
   focus and immediately selects the tab — the default) and "manual" activation (arrow key
   moves focus only; Enter/Space selects), both valid per APG. Mine has neither, since it has
   no keyboard handling to begin with.

## Disclosure

shadcn/ui doesn't ship a disclosure component, so there's nothing to diff against here — the
comparison is against the APG Disclosure pattern directly. This one was the closest to correct
of the three: it's a real `<button>` (so Enter/Space and native focus already work for free)
and it sets `aria-expanded`. The one gap: it never links the button to the region it reveals
via `aria-controls` (and the panel has no `id` to point at), so a screen reader user is told the
button *is* expanded but not *what* expanded.

## Takeaway

Left to my own devices I reliably got visual behavior right and ARIA state (`aria-expanded`)
right when I remembered it, but consistently missed: role semantics, tab/panel/dialog
relationships (`aria-controls`/`aria-labelledby`), all keyboard interaction beyond native
button clicks (Escape, Tab-trapping, arrow keys, Home/End), and every part of focus lifecycle
management (initial focus, restore-on-close, trapping, hiding inert content from AT). None of
that is exotic — it's exactly what the APG patterns spell out — but it's also exactly the part
that's invisible when you only test with a mouse, which is exactly why the brief made me test
keyboard-only before comparing.
