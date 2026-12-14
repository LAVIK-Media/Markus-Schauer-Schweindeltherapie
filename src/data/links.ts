// Empfohlene Adressen. Neue Kolleginnen, Kollegen oder Ärzte einfach als Zeile ergänzen.
export const LINK_GRUPPEN: { titel: string; eintraege: { name: string; info: string; url: string }[] }[] = [
  {
    titel: 'Ärzte in Bad Tölz',
    eintraege: [
      { name: 'Dr. Ilg', info: 'Neurologin, Bad Tölz', url: 'https://www.neurologie-bad-toelz.de/' },
      { name: 'Dr. Manfred Schneider', info: 'Praxis am Kurpark, Bad Tölz', url: 'https://www.kirinus.de/praxis-am-kurpark' },
    ],
  },
  {
    titel: 'Schwindeltherapeutinnen',
    eintraege: [
      { name: 'Petra Walk', info: 'Schwindeltherapie in Wien', url: 'https://petrawalk.at/' },
      { name: 'Maike Seehausen', info: 'Schwindeltherapie in Konstanz', url: 'https://physio-konstanz.de/' },
    ],
  },
];
