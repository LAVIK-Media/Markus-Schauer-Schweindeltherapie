// Portrait von Markus Schauer: alle Größen aus dem Originalfoto erzeugen.
// Aufruf: node scripts/portrait.mjs quellen/portrait-markus.jpg
// Das Original liegt nur lokal in quellen/ (nicht im öffentlichen Repository).
// Ausschnitte passen zu Fotos im Hochformat 2976 x 3958 vor hellgrauem Studiohintergrund.
import sharp from 'sharp';

const quelle = process.argv[2] ?? 'quellen/portrait-markus.jpg';
const P = 'public/bilder/';
const foto = await sharp(quelle).rotate().toBuffer();
const { width: W, height: H } = await sharp(foto).metadata();
const s = W / 2976; // Ausschnitte skalieren mit, falls eine andere Auflösung kommt

// Hochformat 4:5 (1203 x 1504, siehe src/components/Bild.astro)
const hoch = await sharp(foto)
  .extract({ left: Math.round(233 * s), top: Math.round(190 * s), width: Math.round(2640 * s), height: Math.round(3300 * s) })
  .resize(1203, 1504, { kernel: 'lanczos3' })
  .png()
  .toBuffer();
for (const w of [480, 800, 1200]) {
  await sharp(hoch).resize(w, null, { kernel: 'lanczos3' }).avif({ quality: 60 }).toFile(`${P}portrait-${w}.avif`);
  await sharp(hoch).resize(w, null, { kernel: 'lanczos3' }).webp({ quality: 78 }).toFile(`${P}portrait-${w}.webp`);
}

// Quadrat für strukturierte Daten (Person, Praxis)
await sharp(foto)
  .extract({ left: Math.round(503 * s), top: Math.round(310 * s), width: Math.round(2100 * s), height: Math.round(2100 * s) })
  .resize(900, 900, { kernel: 'lanczos3' })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(`${P}markus-schauer-heilpraktiker-physiotherapeut.jpg`);

console.log(`Portrait aus ${quelle} (${W} x ${H}) erzeugt`);
