import type { APIRoute } from 'astro';

export const prerender = false;

// Correspondance formulaire → type d'événement Follow Up Boss
// https://docs.followupboss.com/reference/events-post
const TYPES: Record<string, string> = {
  guide: 'Registration',
  infolettre: 'Registration',
  quiz: 'Registration',
  evaluation: 'Seller Inquiry',
  comparables: 'Seller Inquiry',
  achat: 'General Inquiry',
  contact: 'General Inquiry',
  partenaire: 'General Inquiry',
};

const clean = (v: unknown, max = 500) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export const POST: APIRoute = async ({ request, redirect }) => {
  const isJson = request.headers.get('content-type')?.includes('application/json');
  const raw: Record<string, any> = isJson ? await request.json().catch(() => ({})) : Object.fromEntries(await request.formData());

  // Pot de miel anti-robots : champ invisible qui doit rester vide
  if (clean(raw.site_web)) return isJson ? Response.json({ ok: true }) : redirect('/merci/', 303);

  const formulaire = clean(raw.formulaire, 40);
  const courriel = clean(raw.courriel, 200);
  const consentement = raw.consentement === true || raw.consentement === 'on' || raw.consentement === 'oui';
  if (!TYPES[formulaire] || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(courriel)) {
    return Response.json({ ok: false, erreur: 'Formulaire incomplet.' }, { status: 400 });
  }
  // Loi 25 : aucun envoi au CRM sans consentement explicite
  if (!consentement) return Response.json({ ok: false, erreur: 'Consentement requis.' }, { status: 400 });

  const etiquettes = clean(raw.etiquettes, 300).split(',').map((t) => t.trim()).filter(Boolean);
  const details = [
    raw.projet && `Projet : ${clean(raw.projet, 80)}`,
    raw.delai && `Délai : ${clean(raw.delai, 80)}`,
    raw.quartiers && `Quartiers : ${clean(raw.quartiers, 300)}`,
    raw.adresse && `Adresse de la propriété : ${clean(raw.adresse, 200)}`,
    raw.typePropriete && `Type : ${clean(raw.typePropriete, 80)}`,
    raw.budget && `Budget indicatif : ${clean(raw.budget, 80)}`,
    raw.message && `Message : ${clean(raw.message, 2000)}`,
    `Page : ${clean(raw.page, 300)}`,
    'Consentement donné sur le site (Loi 25).',
  ].filter(Boolean).join('\n');

  const event = {
    source: 'Le Palier (site web)',
    system: 'Le Palier',
    type: TYPES[formulaire],
    message: details,
    description: `Formulaire : ${formulaire}`,
    pageUrl: clean(raw.page, 300) || undefined,
    person: {
      firstName: clean(raw.prenom, 80) || undefined,
      lastName: clean(raw.nom, 80) || undefined,
      emails: [{ value: courriel }],
      phones: clean(raw.telephone, 40) ? [{ value: clean(raw.telephone, 40) }] : undefined,
      tags: ['site-le-palier', `form-${formulaire}`, ...etiquettes],
    },
  };

  const key = process.env.FUB_API_KEY || import.meta.env.FUB_API_KEY;
  if (!key) {
    console.warn('[lead] FUB_API_KEY manquante : événement non transmis', event.type);
    if (import.meta.env.DEV) return isJson ? Response.json({ ok: true, simulation: true }) : redirect('/merci/', 303);
    return Response.json({ ok: false, erreur: 'Service momentanément indisponible.' }, { status: 503 });
  }

  const res = await fetch('https://api.followupboss.com/v1/events', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Basic ' + Buffer.from(`${key}:`).toString('base64'),
      ...(process.env.FUB_SYSTEM_KEY ? { 'X-System': 'Le Palier', 'X-System-Key': process.env.FUB_SYSTEM_KEY } : {}),
    },
    body: JSON.stringify(event),
  });
  if (!res.ok && res.status !== 204) {
    console.error('[lead] Follow Up Boss a répondu', res.status);
    return Response.json({ ok: false, erreur: 'Envoi impossible pour le moment. Écrivez-nous directement.' }, { status: 502 });
  }
  return isJson ? Response.json({ ok: true }) : redirect('/merci/', 303);
};
