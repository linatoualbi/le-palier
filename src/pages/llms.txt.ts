import type { APIRoute } from 'astro';
import { visibles, urlArticle, R, SITE_NAME, SIGNATURE, TITRE_DESCRIPTIF } from '../lib/site';

// Résumé du site pour les modèles de langage (format proposé sur llmstxt.org).
// Aucune garantie de lecture ou de citation par les moteurs IA.
export const GET: APIRoute = async ({ site }) => {
  const u = (p: string) => new URL(p, site).href;
  const q = await visibles('quartiers');
  const imm = await visibles('immobilier');
  const a = await visibles('articles');
  const txt = [
    `# ${SITE_NAME} — ${SIGNATURE}`,
    '',
    `> ${TITRE_DESCRIPTIF}. Média éditorial sur les quartiers du Grand Montréal, l’immobilier résidentiel et l’art de vivre, publié par ${R.nomCourtier}, ${R.titre.toLowerCase()} (${R.agence}). Les informations locales sont datées et sourcées.`,
    '',
    '## Quartiers (pages de référence)',
    ...q.map((x) => `- [${x.data.nom}](${u(`/quartiers/${x.id}/`)}): ${x.data.accroche}`),
    '',
    '## Immobilier',
    ...imm.map((x) => `- [${x.data.titre}](${u(`/immobilier/${x.id}/`)}): ${x.data.chapeau}`),
    '',
    '## Articles',
    ...a.slice(0, 50).map((x) => `- [${x.data.titre}](${u(urlArticle(x))})`),
    '',
    '## À propos',
    `- [${R.nomCourtier}](${u('/lina-toualbi/')})`,
    `- [Contact](${u('/contact/')})`,
  ].join('\n');
  return new Response(txt, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
