// Dane firmy i ustawienia strony, jedno miejsce do edycji.
// Pola z wartością "" są do uzupełnienia ([TBC]); puste pola są ukrywane na stronie.
export const site = {
  name: 'IT services Dominika Nadia Wojtczak',
  shortName: 'it.services',
  owner: 'Dominika Nadia Wojtczak',
  city: 'Łódź',
  country: 'PL',
  nip: '728-290-38-91',
  regon: '543173220',
  email: '', // [TBC]
  phone: '', // [TBC]
  scholarUrl: 'https://scholar.google.com/citations?user=WjvJ9xsAAAAJ&hl=en',
  description:
    'Doradztwo IT i AI, agenci AI, automatyzacja procesów i aplikacje webowe dla firm w całej Polsce.',
};

// Adres endpointu formularza (np. Formspree, Basin, własne API).
// Ustaw zmienną PUBLIC_FORM_ENDPOINT w pliku .env albo w hostingu.
export const formEndpoint: string = import.meta.env.PUBLIC_FORM_ENDPOINT ?? '';

// Google Ads / GA4. Puste = brak tagu i brak banera cookies (strona bez ciasteczek).
// PUBLIC_GOOGLE_TAG_ID: identyfikator tagu, np. GTM-XXXXXXX, AW-123456789 lub G-XXXXXXX.
// PUBLIC_GOOGLE_ADS_CONVERSION: "send_to" konwersji formularza, np. AW-123456789/AbCdEfGh.
export const googleTagId: string = import.meta.env.PUBLIC_GOOGLE_TAG_ID ?? '';
export const googleAdsConversion: string = import.meta.env.PUBLIC_GOOGLE_ADS_CONVERSION ?? '';
