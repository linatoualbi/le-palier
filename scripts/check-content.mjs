// Contrôles éditoriaux automatiques (sans impact sur le contenu) :
// - adresses non vérifiées depuis plus de 90 jours
// - quartiers publiés sans sources ou sans date de vérification
// - images sans texte alternatif
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const J = 86400000, now = Date.now(), alertes = [];
const lire = (d) => { try { return readdirSync(d).map((f) => [f, readFileSync(join(d, f), 'utf8')]); } catch { return []; } };

for (const [f, txt] of lire('src/content/adresses')) {
  const a = JSON.parse(txt);
  if (!a.verifie || now - new Date(a.verifie).getTime() > 90 * J) alertes.push(`Adresse à revérifier : ${a.nom} (${f})`);
}
for (const [f, txt] of lire('src/content/quartiers')) {
  if (!/statut:\s*publie/.test(txt)) continue;
  if (!/sources:\s*\n\s*-/.test(txt)) alertes.push(`Quartier publié sans sources : ${f}`);
  const v = txt.match(/verifie:\s*'?(\d{4}-\d{2}-\d{2})/);
  if (!v || now - new Date(v[1]).getTime() > 180 * J) alertes.push(`Quartier à revérifier (plus de 6 mois) : ${f}`);
}
for (const dir of ['src/content/articles', 'src/content/quartiers']) {
  for (const [f, txt] of lire(dir)) if (/src:\s*\S+/.test(txt) && /alt:\s*(''|"")?\s*$/m.test(txt)) alertes.push(`Image sans texte alternatif : ${dir}/${f}`);
}
console.log(alertes.length ? alertes.join('\n') : 'Aucune alerte.');
process.exitCode = 0;
