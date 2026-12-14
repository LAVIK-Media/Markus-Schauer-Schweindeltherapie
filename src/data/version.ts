// Hängt an eine Datei aus public/ eine kurze Kennung aus ihrem Inhalt an (?v=…).
// Ändert sich ein Bild, ändert sich die Adresse, und Browser laden es neu,
// obwohl /bilder/* lange zwischengespeichert wird (siehe public/_headers).
import fs from 'node:fs';
import crypto from 'node:crypto';

const merker = new Map<string, string>();

export function v(pfad: string): string {
  let k = merker.get(pfad);
  if (k === undefined) {
    try {
      k = crypto.createHash('md5').update(fs.readFileSync(`public${pfad}`)).digest('hex').slice(0, 8);
    } catch {
      k = '';
    }
    if (!import.meta.env.DEV) merker.set(pfad, k);
  }
  return k ? `${pfad}?v=${k}` : pfad;
}
