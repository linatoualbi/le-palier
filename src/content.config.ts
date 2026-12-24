import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const statut = z.enum(['brouillon', 'a-valider', 'publie']).default('brouillon');
const date = z.coerce.date().nullable().optional();
const source = z.object({ titre: z.string(), url: z.string().nullable().optional(), consulte: date });
const faq = z.object({ question: z.string(), reponse: z.string() });
const seo = z
  .object({
    titre: z.string().optional().default(''),
    description: z.string().optional().default(''),
    motCle: z.string().optional().default(''),
    motsClesSecondaires: z.array(z.string()).optional().default([]),
  })
  .optional();

const photo = (image: any) =>
  z
    .object({ src: image().nullable().optional(), alt: z.string().optional().default(''), credit: z.string().optional().default('') })
    .optional();


const phototheque = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/phototheque' }),
  schema: ({ image }) => z.object({
    titre: z.string(),
    categorie: z.enum(['montreal', 'quartiers', 'cafes-restaurants', 'commerces', 'architecture', 'immobilier', 'culture-evenements', 'nature-plein-air', 'portraits-lifestyle', 'details-urbains']),
    lieu: z.string().optional().default(''),
    fichier: image().nullable().optional(),
    alt: z.string().min(8),
    photographe: z.string(),
    source: z.string(),
    urlSource: z.string().url(),
    licence: z.enum(['CC0', 'domaine-public', 'CC-BY-4.0', 'CC-BY-SA-4.0']),
    urlLicence: z.string().url(),
    attribution: z.string().optional().default(''),
    usageCommercialAutorise: z.boolean().default(false),
    modificationsAutorisees: z.boolean().default(false),
    droitsTiersVerifies: z.boolean().default(false),
    statutDroits: z.enum(['a-verifier', 'autorisee', 'refusee']).default('a-verifier'),
    verifieLe: date,
    notes: z.string().optional().default(''),
  }),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.mdoc', base: './src/content/articles' }),
  schema: ({ image }) =>
    z.object({
      titre: z.string(),
      statut,
      silo: z.enum(['immobilier', 'quartiers', 'vivre']),
      categorie: z.string(),
      formatEditorial: z.enum(['recit', 'selection', 'dossier', 'chronique']).optional().default('selection'),
      angleEditorial: z.string().optional().default(''),
      promesseLecteur: z.string().optional().default(''),
      curiositeOuverture: z.string().optional().default(''),
      pourQui: z.string().optional().default(''),
      decisionFacilitee: z.string().optional().default(''),
      criteresSelection: z.array(z.string()).optional().default([]),
      selectionAccueil: z.boolean().optional().default(false),
      auteur: z.string().optional().default('Lina Toualbi'),
      photoBibliotheque: z.string().nullable().optional(),
      chapeau: z.string().optional().default(''),
      enBref: z.array(z.string()).optional().default([]),
      couverture: photo(image),
      publication: date,
      miseAJour: date,
      quartiers: z.array(z.string().nullable()).optional().default([]),
      adresses: z.array(z.string().nullable()).optional().default([]),
      seo,
      faq: z.array(faq).optional().default([]),
      sources: z.array(source).optional().default([]),
    }),
});

const quartiers = defineCollection({
  loader: glob({ pattern: '**/*.mdoc', base: './src/content/quartiers' }),
  schema: ({ image }) =>
    z.object({
      nom: z.string(),
      statut,
      region: z.enum(['mtl', 'nord', 'sud']),
      accroche: z.string().optional().default(''),
      photoBibliotheque: z.string().nullable().optional(),
      enBref: z.array(z.string()).optional().default([]),
      couverture: photo(image),
      typesProprietes: z.array(z.string()).optional().default([]),
      profil: z.object({
        animation: z.number(), nature: z.number(), cafesCulture: z.number(), calme: z.number(),
        espace: z.number(), transport: z.number(), voiture: z.number(), budget: z.number(),
      }),
      voisins: z.array(z.string().nullable()).optional().default([]),
      adresses: z.array(z.string().nullable()).optional().default([]),
      verifie: date,
      seo,
      faq: z.array(faq).optional().default([]),
      sources: z.array(source).optional().default([]),
    }),
});

const adresses = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/adresses' }),
  schema: z.object({
    nom: z.string(),
    categorie: z.string(),
    quartier: z.string().nullable().optional(),
    adresse: z.string().optional().default(''),
    site: z.string().nullable().optional(),
    description: z.string().optional().default(''),
    lat: z.number().nullable().optional(),
    lng: z.number().nullable().optional(),
    ouvert: z.boolean().default(true),
    partenaire: z.boolean().default(false),
    verifie: date,
    sourceVerification: z.string().optional().default(''),
  }),
});

const immobilier = defineCollection({
  loader: glob({ pattern: '**/*.mdoc', base: './src/content/immobilier' }),
  schema: z.object({
    titre: z.string(),
    statut,
    ordre: z.number().default(10),
    chapeau: z.string().optional().default(''),
    enBref: z.array(z.string()).optional().default([]),
    appel: z.enum(['guide-acheteur', 'guide-vendeur', 'evaluation', 'rendez-vous']).default('rendez-vous'),
    miseAJour: date,
    seo,
    faq: z.array(faq).optional().default([]),
    sources: z.array(source).optional().default([]),
  }),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/guides' }),
  schema: z.object({
    titre: z.string(),
    statut,
    description: z.string().optional().default(''),
    public: z.enum(['acheteur', 'vendeur', 'tous']).default('tous'),
    fichier: z.string().nullable().optional(),
    etiquette: z.string().optional().default(''),
  }),
});

const transactions = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/transactions' }),
  schema: ({ image }) =>
    z.object({
      titre: z.string(),
      type: z.enum(['vendue', 'achetee']),
      role: z.enum(['vendeur', 'acheteur']),
      propriete: z.string(),
      quartier: z.string().nullable().optional(),
      date,
      prix: z.number().nullable().optional(),
      prixAutorise: z.boolean().default(false),
      photo: photo(image),
      photoBibliotheque: z.string().nullable().optional(),
      etudeDeCas: z.string().optional().default(''),
      publiable: z.boolean().default(false),
    }),
});

const partenaires = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/partenaires' }),
  schema: z.object({
    nom: z.string(),
    categorie: z.string(),
    entreprise: z.string().optional().default(''),
    description: z.string().optional().default(''),
    relation: z.enum(['aucune', 'retribution']).default('aucune'),
    site: z.string().nullable().optional(),
  }),
});

const selections = defineCollection({
  loader: glob({ pattern: '**/*.mdoc', base: './src/content/selections' }),
  schema: ({ image }) =>
    z.object({
      titre: z.string(),
      statut,
      mois: date,
      rubrique: z.enum(['propriete', 'quartier', 'cafe', 'decouverte']),
      photo: photo(image),
      lien: z.string().optional().default(''),
    }),
});

export const collections = { phototheque, articles, quartiers, adresses, immobilier, guides, transactions, partenaires, selections };
