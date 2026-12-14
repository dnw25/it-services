# IT services – Dominika Nadia Wojtczak

Strona firmowa (PL): strony internetowe, aplikacje webowe, agenci AI i automatyzacja dla małych firm.
Statyczna strona w [Astro](https://astro.build), bez frameworka JS po stronie klienta.

## Uruchomienie

```bash
npm install
npm run dev      # http://localhost:4321 – placeholdery [TBC] są widoczne
npm run build    # wynik w dist/ – placeholdery [TBC] są ukryte
npm run preview  # podgląd zbudowanej wersji
```

Wymagany Node.js 22.

## Gdzie co edytować

| Co | Plik |
| --- | --- |
| Dane firmy, e-mail, telefon, link do Google Scholar | `src/data/site.ts` |
| Sekcje strony głównej | `src/components/sections/*.astro` |
| Kolejność sekcji | `src/pages/index.astro` |
| Nagłówek / stopka | `src/components/Header.astro`, `Footer.astro` |
| Style | `src/styles/global.css` |
| Polityka prywatności | `src/pages/polityka-prywatnosci.astro` |

## Formularz kontaktowy

Ustaw `PUBLIC_FORM_ENDPOINT` (patrz `.env.example`), np. adres formularza z Formspree.
Bez endpointu formularz otwiera program pocztowy (jeśli w `site.ts` jest e-mail).

## Do uzupełnienia przed startem ([TBC])

- e-mail, telefon, link do Google Scholar (`src/data/site.ts`)
- zdjęcie do sekcji „O mnie”
- ceny opieki, widełki cenowe, status VAT, lista technologii
- domena (`SITE_URL`) i hosting; nazwy dostawców w polityce prywatności

Wyszukaj w kodzie: `grep -rn TBC src`

## Wdrożenie (Railway)

Railway buduje stronę przez Railpack: wykrywa statyczne Astro, uruchamia `npm run build`
i serwuje katalog `dist/` przez Caddy. Konfiguracja w repo:

- `railway.json` – wymusza builder Railpack,
- `Staticfile` – `index_fallback: false`, żeby nieistniejące adresy zwracały `404.html`.

Kroki:

1. Railway → New Project → Deploy from GitHub repo → `dnw25/it-services`.
2. W zakładce **Variables** ustaw `SITE_URL` (docelowa domena) i `PUBLIC_FORM_ENDPOINT`.
   Zmienne są potrzebne przy buildzie, więc po zmianie zrób redeploy.
3. **Settings → Networking**: Generate Domain albo dodaj własną domenę (rekord CNAME u rejestratora).

Każdy push do `main` uruchamia nowy deploy.

## Zasady projektu

Patrz `CLAUDE.md` oraz skille w `.claude/skills/` (`agency-site-ux`, `anti-ai-slop`, `karpathy-guidelines`).
