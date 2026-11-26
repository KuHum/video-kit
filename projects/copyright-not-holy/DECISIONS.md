# Decision log — "Copyright Is Not Holy"

Recorded while building the video autonomously (user away). Every choice below was
made without asking; the article text and the voice recording were treated as fixed.

## Input
- **Article:** the argument pasted in chat, kept verbatim, paragraph breaks preserved.
  Only the chat framing "Here's the case:" was removed — it is not narration.
- **Voice:** `voiceover.wav` (24 kHz mono, 76.8 s) copied unchanged from the attachment.
- **No SRT supplied**, so timing came from `prep`'s pause estimate (18 sentences,
  48 pauses). Cues therefore land within ~0.2–0.4 s of the real words; good enough,
  but an SRT would make them exact if this is ever re-cut.

## Title card
- Text: "Copyright Is Not Holy" (the article's closing words, also the project title).
- Sub: "a case against holy copyright" — a paraphrase of the article's own thesis,
  no new claim. It exists only to give the card a second line; safe to delete.

## Scene plan (13 scenes, ch01.js)
Order, template and why:

1. **s1 title** — the thesis on a clean card.
2. **s2 talk (think bubble)** — "invented" appears, "discovered" appears and is crossed:
   statute vs moral order, the article's first distinction.
3. **s3–s5 compare** — theft (coins, X at "theft") | copying (scroll, "the ox is still
   there"). One picture for the ox/song example; "his ox" sits above the lead.
4. **s6 focus (crown)** — crown = monopoly, "a privilege" highlighted, "✗ natural right"
   top right. No compare here, to avoid two card scenes in a row.
5. **s7 list** — the four marks of policy: terms, exceptions, compulsory licenses,
   expiration dates (highlighted). Headline states the point: Policy, not morality.
6. **s8 scale** — wise | foolish balanced level: "positive law can be either".
7. **s9–s10 talk** — bubble "piracy" / "stealing", both crossed on "doesn't make it so";
   headline "That's marketing" carries the third word.
8. **s11 compare** — rules change / differ by country; red note "not intrinsic".
9. **s12–s13 list** — the four real duties ticked, then "commanded" (highlighted) on
   s13, so the pivot sentence still has a beat of its own.
10. **s14 focus (scroll)** — "a legal bargain", "moral clothing" highlighted.
11. **s15 compare** — may grant limited monopolies (crown) | cannot manufacture sin
    ("No." stamp on "manufacture").
12. **s16 focus (crown, crossed)** — stop baptizing monopolies as righteousness;
    label "as righteousness".
13. **s17–s18 verdict** — "Prudent, not holy", red X on "not".

No template is used three times in a row. Every sentence is covered exactly once.

## Fixes made after looking at the preview sheets
- **Scene 3:** right card moved from "sing" to "learn" — it was appearing ~2 s before
  the cut and barely readable; the X moved with "ox" so the two events are spaced.
- **Scene 4:** "natural right" was first placed under a big X, which made it illegible.
  Now a small X sits to its left, like a bullet: "✗ natural right".
- **Scene 7:** the bubble first had three items (piracy / stealing / marketing); the
  labels collided at 48 px. Dropped "marketing" — the headline already says it.
- **Scene 12:** cross was drawn before the crown finished drawing; moved the cue to
  "statutory" so the crown lands first, then the X.
- **Scene 13:** verdict text raised to y=240 so the celebrating lead's raised hands do
  not cross the highlighter.

## Render route
- Local render (`--workers 1 --small`), **not** `cloud render`. Reasons: the machine
  is a 2-core laptop; `cloud render` needs the project pushed to a GitHub repo, and a
  public repo would publish the article and the voice recording. If a private repo is
  set up later, `cloud render --push` is a 3–4 minute rebuild with no re-authoring.
- Local crf 20 (kit default) for the master, plus the 720p `--small` copy.
- Thumbnail: frame at 75.9 s ("It is not holy.") with the project title overlaid.

## Left alone on purpose
- No burned-in captions, no SRT export, no music changes (`music`/`sfx` stay on).
- No edits in `engine/` or `tools/`.
- Article wording was not "improved", even where the argument could be tightened;
  the narration is the user's own text and the audio is already recorded.
