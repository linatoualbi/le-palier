// Contrôle de la photothèque : une image non autorisée ne doit jamais être publiée.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const dir = 'src/content/phototheque';
const files = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.json')) : [];
const erreurs = [];
const alertes = [];
for (const file of files) {
  let p;
  try { p = JSON.parse(readFileSync(join(dir, file), 'utf8')); } catch { erreurs.push(`${file}: JSON invalide`); continue; }
  const prefix = `${file}:`;
  if (!p.titre) erreurs.push(`${prefix} titre manquant`);
  if (!p.fichier) alertes.push(`${prefix} fichier image manquant`);
  if (!p.alt || p.alt.trim().length < 8) erreurs.push(`${prefix} texte alternatif absent ou trop court`);
  if (!p.photographe) erreurs.push(`${prefix} photographe/auteur manquant`);
  if (!p.urlSource) erreurs.push(`${prefix} URL de la source originale manquante`);
  if (!p.urlLicence) erreurs.push(`${prefix} URL de licence manquante`);
  if (p.statutDroits === 'autorisee') {
    if (!p.usageCommercialAutorise) erreurs.push(`${prefix} statut autorisé sans autorisation commerciale confirmée`);
    if (!p.fichier) erreurs.push(`${prefix} fichier image manquant`);
    if (!p.modificationsAutorisees) erreurs.push(`${prefix} droit de recadrage/redimensionnement non confirmé`);
    if (!['CC0', 'domaine-public', 'CC-BY-4.0', 'CC-BY-SA-4.0'].includes(p.licence)) erreurs.push(`${prefix} licence non admise`);
    if (['CC-BY-4.0', 'CC-BY-SA-4.0'].includes(p.licence) && !p.attribution?.trim()) erreurs.push(`${prefix} attribution obligatoire absente`);
    if (!p.verifieLe) erreurs.push(`${prefix} date de vérification des droits manquante`);
    if (!p.droitsTiersVerifies) erreurs.push(`${prefix} droits des tiers (personnes, œuvres, marques, propriétés) non vérifiés`);
  } else if (p.statutDroits === 'a-verifier') {
    alertes.push(`${prefix} droits à vérifier — publication bloquée`);
  } else if (p.statutDroits === 'refusee') {
    alertes.push(`${prefix} droits refusés — ne pas utiliser`);
  }
}
if (erreurs.length) console.error('Erreurs photothèque :\n' + erreurs.join('\n'));
if (alertes.length) console.warn('Alertes photothèque :\n' + alertes.join('\n'));
if (!files.length) console.log('Photothèque initialisée : aucune photo enregistrée pour le moment.');
else console.log(`${files.length} fiche(s) photo analysée(s).`);
process.exitCode = erreurs.length ? 1 : 0;
