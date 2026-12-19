import type { APIRoute } from 'astro';

// Moteurs classiques et moteurs de recherche IA : autorisés.
// Robots d'entraînement (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended) : autorisés par défaut,
// selon le choix de Lina (à confirmer). Pour les bloquer, passer BLOQUER_ENTRAINEMENT à true.
const BLOQUER_ENTRAINEMENT = false;

export const GET: APIRoute = ({ site }) => {
  const lignes = ['User-agent: *', 'Allow: /', 'Disallow: /keystatic', 'Disallow: /api/', 'Disallow: /merci/', ''];
  if (BLOQUER_ENTRAINEMENT) {
    for (const bot of ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'Meta-ExternalAgent']) lignes.push(`User-agent: ${bot}`, 'Disallow: /', '');
  }
  lignes.push(`Sitemap: ${new URL('sitemap-index.xml', site).href}`);
  return new Response(lignes.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
