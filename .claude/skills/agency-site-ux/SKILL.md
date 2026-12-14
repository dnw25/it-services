---
name: agency-site-ux
description: UI/UX playbook for the IT services (web and app development) marketing site. Use when designing, building or reviewing any page, section or copy of the site.
---

# Agency site UI/UX playbook

Section rhythm, conversion flow, card grids, process steps and FAQ follow common
service-landing-page patterns. All copy, visuals and branding are original. Also apply
the `anti-ai-slop` skill to every page and text.

The site is in **Polish**, for a one-person business: *IT services – Dominika Nadia
Wojtczak*, working across Poland. See the copy rules below for voice.

## 1. Page skeleton (service landing page)

Order matters: each block answers the next question a buyer has.

1. **Header** – logo left, 4–6 links, one filled CTA button right ("Napisz do mnie"). Sticky, thin bottom border.
2. **Hero** – plain-descriptor H1 with the keyword ("Strony internetowe i aplikacje…"), 1–2 sentence sub, primary + secondary CTA, a product visual (code editor or terminal window, illustrative only) on the right. Small trust row underneath (location, registered business, response time).
3. **Intro** – "What is this and who is it for": 1 short paragraph + 3–4 concrete examples (strona firmowa, sklep, panel klienta, system rezerwacji).
4. **Core services** – exactly 3 cards (build new / grow existing / modernise or maintain). Icon, title, 2 lines, link.
5. **Solutions grid** – 6–8 numbered tiles (01, 02…), each with tag chips + 2–3 sentences. Numbers give scannability.
6. **Benefits** – 4–6 icon cards: koszt, skalowalność, szybkość, bezpieczeństwo, integracje.
7. **Technologies** – split front-end / back-end, logo-or-name chips. No essays.
8. **Process** – 5–7 numbered steps (Rozmowa → Projekt UX → Prototyp → Wdrożenie → Testy → Opieka). Horizontal timeline on desktop, vertical on mobile.
9. **People / O mnie** – photo, name, role, short bio, business registry data (NIP, REGON). Builds trust for a solo business.
10. **Social proof** – testimonials and case studies ONLY when real. Never invent clients, numbers or quotes; leave the section out or mark it `[TBC]`.
11. **Why me** – 3–4 values (doświadczenie, proaktywność, współpraca, zaangażowanie).
12. **Contact form** – 3 fields max (imię, e-mail, wiadomość) + consent line.
13. **FAQ** – 6–10 questions as accordions (`<details>`), plain-language answers. Good for SEO.
14. **Closing banner** – one bold line + CTA on the accent colour.
15. **Footer** – link columns, full business data (name, NIP, REGON, city), legal links (Polityka prywatności, RODO).

Put a CTA after services and after process: never more than ~2 screens without one.

## 2. Visual system

IT-studio theme: the site should read as made by a developer, not by a template.

- **Base:** light. Paper `#F6F7F9` background with a faint 24px grid in the hero, white cards, ink text `#0D1117`.
- **Accent:** cobalt `--accent: #2F55F4` for CTAs, links, numbers. Functional green `--ok: #12A150` only for status dots, prompts and success states. No gradients. One dark "terminal" section (`#0D1117`) for rhythm, max two per page.
- **Type:** IBM Plex Sans (headings 600, body 400) + IBM Plex Mono for eyebrows, numbers, chips, labels and code. H1 clamp(2.3rem, 4.4vw, 3.6rem), H2 clamp(1.8rem, 3.2vw, 2.5rem), body 1.0625rem / 1.65. Sentence case.
- **Eyebrows:** mono, written as a code comment: `// usługi`, `// proces`.
- **Numbers:** mono `01/`, `02/` on tiles and process steps.
- **Spacing:** sections 96–112px vertical on desktop, 64–72px on mobile. Max width 1200px. 8px scale.
- **Shape:** 6px radius on cards, code windows and inputs; buttons 6px too (no pills). 1px borders `#DDE1E7`, no drop shadows except one on the hero code window.
- **Imagery:** code editor / terminal windows with real-looking but honest content, UI screenshots of real projects, a real photo of the owner. Line icons 1.75px stroke, no tinted icon tiles.
- **Section dividers:** 1px rules and whitespace; alternate text-left/visual-right blocks.

## 3. Copy rules (Polish)

- Position the site as an IT and AI consultancy, not a freelancer page. Lead with doradztwo (analysis, recommendation, plan), then delivery and maintenance.
- Voice: company or impersonal ("IT services analizuje…", "Klient otrzymuje…"), formal "Państwo" when addressing the reader. No "ja/Ty". Founder bio in third person.
- Do not imply a team ("my", "nasz zespół", "dziękujemy"): it is a one-person business. No invented clients, numbers or testimonials.
- No dashes as punctuation (en/em dash or " - "). Use commas, full stops or colons. The legal name "IT services – Dominika Nadia Wojtczak" is the only exception.
- Benefit first, technology second. Short sentences, concrete nouns, no buzzwords (see `anti-ai-slop`).
- Correct Polish typography: „cudzysłowy", non-breaking space after single-letter words, `lang="pl"`.
- Placeholders that need owner input are marked `[TBC]` (shown in dev only).

## 4. UX and accessibility checklist

- Contrast AA (4.5:1 body, 3:1 large). Accent on white only for large text / buttons with white label checked.
- Focus states visible; skip link; semantic landmarks (`header`, `main`, `section[aria-labelledby]`, `footer`).
- Tap targets ≥ 44px; mobile nav as a simple toggle menu.
- FAQ with native `<details>/<summary>`.
- Forms: labels visible (no placeholder-only), consent text for RODO, clear success state.
- Performance: no heavy JS for a marketing page; images lazy-loaded, fonts `display=swap`.
- Verify every page at 1440px and 390px wide (screenshots) before calling it done.
