// Praxisbilder (Ohr, Halswirbelsäule, Behandlung) aus lizenzfreien Pexels-Fotos.
// Pexels-Lizenz: kostenlose Nutzung, auch kommerziell, ohne Namensnennung (pexels.com/license).
//   praxis-ohr  : Pexels 5206946, kaboompics  (Otoskop am Ohr)
//   praxis-hws  : Pexels 4506164, kaboompics  (Hände an Kopf und Schulter)
//   praxis-emdr : Pexels 5794031, Yan Krukau  (ruhige Behandlung im Liegen)
// Die Originale (2400 px breit) liegen nur lokal in quellen/pexels-<id>/.
// Aufruf: node scripts/praxisbilder.mjs
import sharp from 'sharp';

const P = 'public/bilder/';
const bilder = [
  { name: 'praxis-ohr', id: '5206946', schnitt: { left: 444, top: 0, width: 1956, height: 1600 } },
  { name: 'praxis-hws', id: '4506164', schnitt: { left: 0, top: 740, width: 2400, height: 1964 } },
  { name: 'praxis-emdr', id: '5794031', schnitt: { left: 300, top: 0, width: 1956, height: 1600 } },
];

for (const { name, id, schnitt } of bilder) {
  const b = await sharp(`quellen/pexels-${id}/pexels-${id}.jpg`)
    .rotate()
    .extract(schnitt)
    .resize(1100, 900, { kernel: 'lanczos3' })
    .modulate({ saturation: 0.9 }) // etwas ruhiger, passend zur hellen Seite
    .png()
    .toBuffer();
  for (const w of [700, 1100]) {
    await sharp(b).resize(w, null, { kernel: 'lanczos3' }).avif({ quality: 60 }).toFile(`${P}${name}-${w}.avif`);
    await sharp(b).resize(w, null, { kernel: 'lanczos3' }).webp({ quality: 78 }).toFile(`${P}${name}-${w}.webp`);
  }
  console.log(`${name} aus Pexels ${id}`);
}
