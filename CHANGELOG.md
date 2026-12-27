# Changelog

## 1.0.5

- Try new challenge drawings with local classification checks.

## 1.0.4

- Reject website uploads of exactly 12,000,000 bytes to match the documented limit of less than 12 MB.

## 1.0.3

- Show progress during the first local model download, including a percentage when the byte count is known.
- Announce HOTDOG or NOT HOTDOG in the website’s live status and make failed checks easier to retry. Clarify that Escape pauses hover and cancels a pending device check.
- Validate scores in one pass and combine model weights once per build. The model and verdict threshold are unchanged.

## 1.0.2

- Click an image or press Enter to check it without enabling hover. Escape cancels a pending device check and discards late results.

## 1.0.1

- Deliver the current locked test tooling with an accurate Node 24.15.0 minimum within the supported 24.x line; pnpm remains pinned to 11.19.0.
- Build the companion ZIP with sorted paths and fixed local-calendar ZIP timestamps so identical inputs produce identical archives across time zones. The approved chat plugin retains its separate 0.2.2 identity and packaging.
- Clarify MIT licensing, the tested unpacked companion distribution and the application/platform distinction for the retired MCP route. Model weights, threshold, visitor-key request contract and extension permissions are unchanged.

## 1.0.0

- First source and companion release downloads with checksums, MIT licensing and third-party notices. The existing approved chat skill keeps its separate 0.2.2 identity.
- Clear installation, upgrade, privacy and recovery steps for the website, unpacked Chrome/Edge companion and chat skill.
- The companion popup waits for initialization before enabling its button.
- Patched the dependency lockfile and added repeatable website/actual-companion checks to Windows and Linux source verification.
- Retained the entertainment-only local model and explicit visitor-key GPT-5.4 second opinion. The dated verification records both correct labels and local-model misses.
