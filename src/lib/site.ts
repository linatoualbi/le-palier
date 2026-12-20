import { getCollection, type CollectionEntry } from 'astro:content';
import reglages from '../content/reglages.json';

export const SITE_NAME = 'Le Palier';
export const SIGNATURE = 'La ville à vivre';
export const TITRE_DESCRIPTIF = 'Immobilier & art de vivre à Montréal';
export const R = reglages as Record<string, any>;

/** En production : seulement « publié » et date de publication passée. En dev : tout, pour prévisualiser. */
export function estVisible(data: { statut?: string; publication?: Date | null }) {
  if (import.meta.env.DEV || import.meta.env.APERCU) return true;
  if (data.statut !== 'publie') return false;
  if (data.publication && data.publication.getTime() > Date.now()) return false;
  return true;
}

export async function visibles<C extends 'articles' | 'quartiers' | 'immobilier' | 'guides' | 'selections'>(c: C) {
  const all = (await getCollection(c)) as CollectionEntry<C>[];
  return all.filter((e) => estVisible(e.data as any));
}

export const CATEGORIES: Record<string, { label: string; silo: string }> = {
  conseils: { label: 'Conseils', silo: 'immobilier' },
  marche: { label: 'Marché', silo: 'immobilier' },
  comparer: { label: 'Comparatifs', silo: 'quartiers' },
  cafes: { label: 'Cafés', silo: 'vivre' },
  restos: { label: 'Restos', silo: 'vivre' },
  boutiques: { label: 'Boutiques', silo: 'vivre' },
  'art-culture': { label: 'Art et culture', silo: 'vivre' },
  'architecture-design': { label: 'Architecture et design', silo: 'vivre' },
  'week-ends': { label: 'Week-ends', silo: 'vivre' },
  saisons: { label: 'Saisons', silo: 'vivre' },
  'adresses-secretes': { label: 'Adresses secrètes', silo: 'vivre' },
  'guides-locaux': { label: 'Guides locaux', silo: 'vivre' },
  interieurs: { label: 'Intérieurs', silo: 'vivre' },
};

export const SILOS: Record<string, string> = { immobilier: 'Immobilier', quartiers: 'Quartiers', vivre: 'Vivre Montréal' };
export const REGIONS: Record<string, string> = { mtl: 'Île de Montréal', nord: 'Rive-Nord', sud: 'Rive-Sud' };

export function urlArticle(e: CollectionEntry<'articles'>) {
  const { silo, categorie } = e.data;
  if (silo === 'immobilier') return `/immobilier/conseils/${e.id}/`;
  if (silo === 'quartiers') return `/quartiers/comparer/${e.id}/`;
  return `/vivre/${categorie}/${e.id}/`;
}

export function dateFr(d?: Date | null) {
  if (!d) return '';
  return new Intl.DateTimeFormat('fr-CA', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
}

export function tempsLecture(texte: string) {
  const mots = texte.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(mots / 220));
}
