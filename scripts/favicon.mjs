// Favicons aus dem Zeichen in src/components/Logo.astro: Kreis und vier Pfeile, ohne Hintergrund.
// Erzeugt public/favicon.svg, favicon-32.png, favicon.ico (16, 32, 48 px), apple-touch-icon.png und icon-512.png.
// Aufruf: node scripts/favicon.mjs
import fs from 'node:fs';
import sharp from 'sharp';

const BLAU = '#1c5d95'; // --blau, helle Ansicht
const BLAU_DUNKEL = '#8fbfe2'; // --blau, gedämpfte Ansicht

// Pfade wie im Logo. Für kleine Größen etwas kräftiger und enger beschnitten, damit es im Tab lesbar bleibt.
const zeichen = (farbe, strich) =>
  `<g fill="none" stroke="${farbe}" stroke-width="${strich}" stroke-linecap="round" stroke-linejoin="round">` +
  '<circle cx="22" cy="22" r="6.6"/>' +
  '<path d="M5 5l9.6 9.6M14.6 8.6v6h-6"/><path d="M39 5l-9.6 9.6M29.4 8.6v6h6"/>' +
  '<path d="M5 39l9.6-9.6M14.6 35.4v-6h-6"/><path d="M39 39l-9.6-9.6M29.4 35.4v-6h6"/></g>';

const svg = (farbe, strich, extra = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="3 3 38 38">${extra}${zeichen(farbe, strich)}</svg>`;

// favicon.svg: transparent, im dunklen Browser-Modus hellblau
const favSvg = svg(
  BLAU,
  3,
  `<style>@media (prefers-color-scheme: dark){g{stroke:${BLAU_DUNKEL}}}</style>`,
);
fs.writeFileSync('public/favicon.svg', favSvg);

const png = (quelle, groesse) =>
  sharp(Buffer.from(quelle), { density: 72 * (groesse / 38) * 4 }).resize(groesse, groesse).png({ compressionLevel: 9 }).toBuffer();

const klein = svg(BLAU, 3);
fs.writeFileSync('public/favicon-32.png', await png(klein, 32));

// favicon.ico mit PNG-Einträgen
const groessen = [16, 32, 48];
const pngs = await Promise.all(groessen.map((g) => png(klein, g)));
const kopf = Buffer.alloc(6);
kopf.writeUInt16LE(0, 0);
kopf.writeUInt16LE(1, 2);
kopf.writeUInt16LE(pngs.length, 4);
let versatz = 6 + 16 * pngs.length;
const eintraege = pngs.map((p, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(groessen[i] % 256, 0);
  e.writeUInt8(groessen[i] % 256, 1);
  e.writeUInt16LE(1, 4);
  e.writeUInt16LE(32, 6);
  e.writeUInt32LE(p.length, 8);
  e.writeUInt32LE(versatz, 12);
  versatz += p.length;
  return e;
});
fs.writeFileSync('public/favicon.ico', Buffer.concat([kopf, ...eintraege, ...pngs]));

// Großes Zeichen (Schema-Logo): transparent, mit etwas Rand
const gross = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44">${zeichen(BLAU, 2.5)}</svg>`;
fs.writeFileSync('public/icon-512.png', await sharp(Buffer.from(gross), { density: 72 * (512 / 44) * 2 }).resize(512, 512).png({ compressionLevel: 9 }).toBuffer());

// Apple-Touch-Icon: iOS füllt Transparenz schwarz, deshalb weißer Grund
const apple = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-5 -5 54 54"><rect x="-5" y="-5" width="54" height="54" fill="#fff"/>${zeichen(BLAU, 2.6)}</svg>`;
fs.writeFileSync('public/apple-touch-icon.png', await sharp(Buffer.from(apple), { density: 72 * (180 / 54) * 2 }).resize(180, 180).png({ compressionLevel: 9 }).toBuffer());

console.log('Favicons erzeugt');
