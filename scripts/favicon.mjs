// favicon.ico aus public/favicon.svg (16, 32 und 48 px, PNG-Einträge im ICO-Container).
// Manche Browser, Lesezeichen-Dienste und Google fragen direkt nach /favicon.ico.
// Aufruf: node scripts/favicon.mjs
import fs from 'node:fs';
import sharp from 'sharp';

const svg = fs.readFileSync('public/favicon.svg');
const groessen = [16, 32, 48];
const pngs = await Promise.all(
  groessen.map((g) => sharp(svg, { density: 72 * (g / 64) * 4 }).resize(g, g).png({ compressionLevel: 9 }).toBuffer()),
);

const kopf = Buffer.alloc(6);
kopf.writeUInt16LE(0, 0); // reserviert
kopf.writeUInt16LE(1, 2); // Typ: Icon
kopf.writeUInt16LE(pngs.length, 4);

let versatz = 6 + 16 * pngs.length;
const eintraege = pngs.map((png, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(groessen[i] % 256, 0); // Breite
  e.writeUInt8(groessen[i] % 256, 1); // Höhe
  e.writeUInt8(0, 2); // keine Palette
  e.writeUInt8(0, 3);
  e.writeUInt16LE(1, 4); // Farbebenen
  e.writeUInt16LE(32, 6); // Bit pro Pixel
  e.writeUInt32LE(png.length, 8);
  e.writeUInt32LE(versatz, 12);
  versatz += png.length;
  return e;
});

fs.writeFileSync('public/favicon.ico', Buffer.concat([kopf, ...eintraege, ...pngs]));
console.log('public/favicon.ico', versatz, 'Bytes');
