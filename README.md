# Schwindeltherapie Markus Schauer

Website der Praxis für Schwindeltherapie in Bad Tölz. Statisch gebaut mit Astro: kein CMS, keine Cookies, keine externen Dienste.

```bash
npm install
npm run dev          # Vorschau auf http://localhost:4330
npm run build        # Vorschau-Build, von Suchmaschinen ausgeschlossen
npm run build:live   # öffentlicher Build
node scripts/pruefen.mjs   # prüft Titel, Links, Schema, Telefonnummern, Sitemap
```

## Aufbau

- `src/data/site.ts`: Stammdaten (Domain, Telefon, Adresse)
- `src/data/erkrankungen.ts`: Inhalte der Erkrankungsseiten
- `src/pages`: Seiten, dazu `robots.txt`, `sitemap.xml`, `llms.txt`
- `public/_redirects`: Weiterleitungen der alten Adressen (erzeugt mit `node scripts/umleitungen.mjs`; die `.htaccess` für IONOS entsteht nur bei einem Domainwechsel)
- `scripts`: Bildaufbereitung und Prüfungen (die Bildskripte brauchen die lokal archivierten Originale)

Texte und Bilder sind urheberrechtlich geschützt. Schriften: Newsreader und Figtree (SIL Open Font License).

3D-Modell des Gleichgewichtsorgans: `scripts/3d/ohr.html`, über einen lokalen Server im Projektordner öffnen (z. B. `python3 -m http.server`), Parameter stehen oben in der Datei.

Portrait: `node scripts/portrait.mjs quellen/portrait-markus.jpg` erzeugt alle Größen (das Original liegt nur lokal in `quellen/`). Vorschaubild für geteilte Links: `scripts/og.html` über einen lokalen Server öffnen, bei 1200 x 630 als Screenshot speichern und als `public/bilder/og.jpg` ablegen.

Praxisbilder (Ohr, Halswirbelsäule, Behandlung): lizenzfreie Pexels-Fotos, Herkunft und Zuschnitt in `scripts/praxisbilder.mjs` (Originale nur lokal in `quellen/`).

Favicon: `node scripts/favicon.mjs` erzeugt alle Favicons aus dem Zeichen in `src/components/Logo.astro` (Kreis und vier Pfeile, transparent, im dunklen Browser-Modus hellblau; nur das Apple-Touch-Icon hat weißen Grund, weil iOS Transparenz schwarz füllt). Die Favicon-Adressen tragen wie die Bilder eine Inhaltskennung (`?v=`), damit Browser ein geändertes Favicon sofort laden.
