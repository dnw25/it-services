---
name: anti-ai-slop
description: Rules that keep design, code and Polish copy from looking AI-generated. Use before and after writing any page, component or text for the site, and when reviewing a PR.
---

# Anti AI slop

"Slop" is output that looks like every other AI-generated page: plausible, generic,
interchangeable. A visitor should not be able to guess the site was made with a template
or a prompt. Run this checklist before you call a page or text done.

## 1. Visual tells to avoid

- Purple/violet-to-blue gradients, gradient text, gradient blobs, glassmorphism cards.
- Emoji as icons or bullet points (🚀 ✨ 💡 ✅). Use a line icon or nothing.
- Every section as a row of three identical icon-in-tinted-square cards.
- Huge drop shadows, glow effects, floating 3D shapes, random abstract SVG "decor".
- Inter/Roboto-everything with no typographic decision. Pick a pairing on purpose.
- Centred text everywhere. Use a grid and left alignment; centre only short banners.
- Fake dashboards with made-up KPIs (+247%, 10k users). A mockup must be clearly illustrative or show something real.
- Stock "team high-five" photos, AI-generated people, fake client logos.
- Rounded-everything at the same radius. Vary: sharp for code/data, soft for buttons.

## 2. Copy tells to avoid (Polish and English)

- Buzzword stacks: „innowacyjne, kompleksowe, nowoczesne rozwiązania”, „w dzisiejszym dynamicznym świecie”, „przenieś swój biznes na wyższy poziom”, „szyte na miarę” in every paragraph.
- Empty superlatives without proof: „najlepsza jakość”, „profesjonalne podejście”.
- Rule-of-three lists used by reflex, em-dash chains, rhetorical questions as headings.
- Invented numbers, testimonials, clients or awards. If it is not real, leave it out or mark `[TBC]`.
- Generic CTA soup: „Dowiedz się więcej” everywhere. Say what happens: „Wyślij opis projektu”.
- Translating English idioms literally. Write the way a Polish developer actually talks to a client.

**Instead:** concrete nouns and verbs, real examples („system zapisów dla gabinetu fizjoterapii”), honest scope („pracuję sama, więc biorę 2–3 projekty naraz”), numbers only when sourced.

## 3. Code tells to avoid

- Div soup and utility-class walls with no semantic HTML.
- Unused CSS, duplicated components, speculative props or config.
- Placeholder lorem ipsum left in markup. Use real draft copy or a visible `[TBC]`.
- Animations on everything. Motion only where it explains state (menu open, accordion).

## 4. What gives the site its own character

- One clear theme tied to the business: this is an IT studio, so code and terminal
  details (monospace labels, `// komentarze` as eyebrows, prompt-style lines, grid paper
  background) are fair game, used sparingly.
- A restrained palette: neutral base, one primary accent, one functional colour (status/success).
- Real details: the owner's name, NIP, REGON, city, actual tech stack, actual process.
- Visible decisions: asymmetric layouts, a dark section for rhythm, typographic hierarchy that is not just size.

## 5. Review step

Before finishing, screenshot desktop (1440px) and mobile (390px) and ask:
1. Could this page belong to any other agency if the logo were swapped? If yes, add specifics.
2. Is there any gradient, emoji, glow or fake number? Remove it.
3. Read every heading aloud. Does it say something a client cares about, without buzzwords?
