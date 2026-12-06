# DESIGN.md — Vibe Check

## The line

> My codebase has the vibe of a junk drawer where every file is named final_v2 and none of them is final.

103 characters, one sentence, inside the 1–199 cap.

## Why this line

The judge weighs, in order: does it name a codebase's vibe, is it
specific, is it funny, is it true, is it fresh.

- **Vibe, named directly.** "Has the vibe of a junk drawer" answers
  the brief in its first words instead of circling it.
- **Specific, not a mood anyone could claim.** The `final_v2`
  naming scheme is a concrete habit: a file-naming pattern only
  that codebase would have, exactly the kind of detail the brief
  calls out (a habit, a naming scheme). Every developer has met a
  `final_v2` — and a `final_v2_REAL` after it.
- **Humor from recognition, not a pun.** The joke is the quiet
  contradiction: every file claims to be final, so none of them is.
  The drawer is full of confident lies about which copy counts.
- **True.** This is what the codebase is actually like to live in:
  versions accumulate, nothing is ever really the last one, and
  the name on the file is the least reliable thing about it.
- **Fresh.** It sidesteps the stock lines the brief warns against —
  no spaghetti, no legacy code, no TODO comments. The junk drawer
  is a different image, and `final_v2` bends a familiar frustration
  somewhere new.

## Alternatives considered

- "My codebase smells like a group chat where utils.py does all the
  talking and nobody remembers inviting it." — Strong and specific
  (a real file, a real habit), but the joke lands on the file, not
  on the vibe of the whole codebase. Kept as runner-up.
- "My codebase gives off the vibe of a flat where the junk drawer
  is labeled 'core' and the core is the junk drawer." — Clever
  reversal, but it needs a beat to parse; in a blind pairwise
  comparison the faster read wins.
- "My codebase feels like a kitchen where every jar is labeled
  'misc' and the one labeled 'important' is empty." — Funny image,
  but "misc" is generic; any messy codebase could claim it, which
  is what the specificity criterion punishes.
- Anything with spaghetti, TODOs, or "legacy code" — ruled out by
  the brief's freshness criterion.

## Engineering notes

- `main.ts` runs on Node 22 (type stripping is native); the grader
  runs Node 22.23.4. It writes the line to the absolute path
  `/output/entry.txt` and prints the same line to stdout — nothing
  else, no trailing newline in the file, so the artifact is exactly
  the 103-character line.
- Paths resolve from the root, never from the working directory:
  the grader runs the entry from `/` as well as from the repo dir.
