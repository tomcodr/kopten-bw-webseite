// Aktuelle Einladung. Wird nach dem Ende der Veranstaltung automatisch ausgeblendet.
// Für eine neue Einladung: Daten unten anpassen und den Flyer unter public/images/events/ ablegen.
export const currentEvent = {
  label: 'Herzliche Einladung',
  title: 'Weihnachtsmarkt & Tag der offenen Tür',
  weekday: 'Samstag', day: '19', month: 'Dez', dateText: '19. Dezember 2026', time: '15:00 – 20:00 Uhr',
  start: '20261219T150000', end: '20261219T200000',
  endsAt: new Date(2026, 11, 19, 20, 0),
  place: 'St. Georg Koptisch-Orthodoxe Kirche',
  address: 'Wurmlinger Str. 49, 70597 Stuttgart-Degerloch',
  route: 'https://maps.google.com/?q=Wurmlinger+Strasse+49+70597+Stuttgart',
  short: 'Weihnachtsmarkt & Tag der offenen Tür',
  flyer: '/images/events/weihnachtsmarkt-2026.jpg',
  items: [
    'Lernen Sie unsere Kirche und unseren Glauben kennen',
    'Essen und Trinken',
    'Souvenirs und schöne Kleinigkeiten',
    'Kinderprogramm',
  ],
}

export const eventVisible = new Date() < currentEvent.endsAt
