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

## Formularz kontaktowy (Formspree)

1. Załóż darmowe konto na formspree.io (plan darmowy: do 50 wiadomości miesięcznie).
2. „New Form” → podaj nazwę i adres e-mail, na który mają przychodzić zapytania.
3. Skopiuj adres formularza, np. `https://formspree.io/f/abcdwxyz`.
4. Railway → serwis → **Variables** → `PUBLIC_FORM_ENDPOINT` = ten adres → **Deploy** (zmienna jest wczytywana przy buildzie).
5. Wyślij testową wiadomość ze strony i potwierdź pierwszy e-mail od Formspree.

Bez endpointu formularz otwiera program pocztowy (jeśli w `site.ts` jest e-mail), a w przeciwnym razie pokazuje
komunikat „Formularz jest chwilowo niedostępny”.

## Google Ads i śledzenie konwersji

Tag Google włącza się tylko po ustawieniu zmiennych. Bez nich strona nie ładuje kodu Google i nie pokazuje banera cookies.

1. Google Ads → Cele → Konwersje → Nowe działanie → Witryna → konwersja „Wysłanie formularza potencjalnego klienta”, skonfigurowana ręcznie kodem.
2. Z instrukcji tagu skopiuj identyfikator tagu (`GTM-…` albo `AW-…`), a z fragmentu zdarzenia konwersji wartość `send_to` (`AW-…/etykieta`).
3. Railway → **Variables**: `PUBLIC_GOOGLE_TAG_ID=GTM-…` (lub `AW-…`) i `PUBLIC_GOOGLE_ADS_CONVERSION=AW-…/etykieta` → **Deploy**.

Kod Google ładuje się dopiero po kliknięciu „Akceptuję” w banerze (Consent Mode v2, domyślnie wszystko odrzucone). Po udanym wysłaniu formularza strona wysyła zdarzenie konwersji i `generate_lead`. Polityka prywatności sama pokazuje akapit o cookies Google, gdy tag jest ustawiony.

## Do uzupełnienia przed startem ([TBC])

- e-mail, telefon (`src/data/site.ts`)
- zdjęcie do sekcji „O mnie”
- ceny opieki, widełki cenowe, status VAT, lista technologii
- nazwy dostawców w polityce prywatności (hosting: Railway, formularz)

Wyszukaj w kodzie: `grep -rn TBC src`

## Wdrożenie (Railway)

Railway buduje stronę przez Railpack: wykrywa statyczne Astro, uruchamia `npm run build`
i serwuje katalog `dist/` przez Caddy. Konfiguracja w repo:

- `railway.json` – wymusza builder Railpack,
- `Staticfile` – `index_fallback: false`, żeby nieistniejące adresy zwracały `404.html`.

Kroki:

1. Railway → New Project → Deploy from GitHub repo → `dnw25/it-services`.
2. W zakładce **Variables** ustaw `SITE_URL=https://itservices-wojtczak.com` i `PUBLIC_FORM_ENDPOINT`.
   Zmienne są potrzebne przy buildzie, więc po zmianie zrób redeploy.
3. **Settings → Networking**: Generate Domain albo dodaj własną domenę (rekord CNAME u rejestratora).

Każdy push do `main` uruchamia nowy deploy.

## Zasady projektu

Patrz `CLAUDE.md` oraz skille w `.claude/skills/` (`agency-site-ux`, `anti-ai-slop`, `karpathy-guidelines`).
