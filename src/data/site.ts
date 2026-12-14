// Dane firmy i ustawienia strony – jedno miejsce do edycji.
// Pola z wartością "" są do uzupełnienia ([TBC]); puste pola są ukrywane na stronie.
export const site = {
  name: 'IT services – Dominika Nadia Wojtczak',
  shortName: 'it.services',
  owner: 'Dominika Nadia Wojtczak',
  legalForm: 'Jednoosobowa działalność gospodarcza',
  city: 'Łódź',
  country: 'PL',
  nip: '728-290-38-91',
  regon: '543173220',
  email: '', // [TBC]
  phone: '', // [TBC]
  scholarUrl: 'https://scholar.google.com/citations?user=WjvJ9xsAAAAJ&hl=en',
  description:
    'Strony internetowe, aplikacje webowe, agenci AI i automatyzacja procesów, dopasowane do Twojej firmy. Łódź.',
};

// Adres endpointu formularza (np. Formspree, Basin, własne API).
// Ustaw zmienną PUBLIC_FORM_ENDPOINT w pliku .env albo w hostingu.
export const formEndpoint: string = import.meta.env.PUBLIC_FORM_ENDPOINT ?? '';
