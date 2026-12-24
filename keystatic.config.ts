import { config, collection, singleton, fields } from '@keystatic/core';

// En local : stockage sur disque. En ligne : GitHub (variables d'environnement dans Netlify).
const storage =
  import.meta.env.PUBLIC_KEYSTATIC_GITHUB_REPO
    ? { kind: 'github' as const, repo: import.meta.env.PUBLIC_KEYSTATIC_GITHUB_REPO as `${string}/${string}` }
    : { kind: 'local' as const };

const sources = fields.array(
  fields.object({
    titre: fields.text({ label: 'Nom de la source' }),
    url: fields.url({ label: 'Lien' }),
    consulte: fields.date({ label: 'Consultée le' }),
  }),
  { label: 'Sources', itemLabel: (p) => p.fields.titre.value || 'Source' }
);

const faq = fields.array(
  fields.object({
    question: fields.text({ label: 'Question' }),
    reponse: fields.text({ label: 'Réponse (2 à 4 phrases)', multiline: true }),
  }),
  { label: 'FAQ', itemLabel: (p) => p.fields.question.value || 'Question' }
);

const enBref = fields.array(fields.text({ label: 'Point' }), {
  label: 'En bref (3 à 5 points, en tête de page)',
  itemLabel: (p) => p.value || 'Point',
});

const seo = fields.object(
  {
    titre: fields.text({ label: 'Titre SEO (60 caractères max)', validation: { length: { max: 65 } } }),
    description: fields.text({ label: 'Méta-description (155 caractères max)', multiline: true, validation: { length: { max: 160 } } }),
    motCle: fields.text({ label: 'Mot-clé principal' }),
    motsClesSecondaires: fields.array(fields.text({ label: 'Mot-clé' }), { label: 'Mots-clés secondaires', itemLabel: (p) => p.value }),
  },
  { label: 'Référencement' }
);

const image = (label: string, dir: string) =>
  fields.object(
    {
      src: fields.image({ label, directory: `src/assets/${dir}`, publicPath: `../../assets/${dir}/` }),
      alt: fields.text({ label: 'Texte alternatif (décrire la photo)' }),
      credit: fields.text({ label: 'Crédit et droits (ex. « Photo : Lina Toualbi »)' }),
    },
    { label }
  );

const body = (label = 'Contenu') =>
  fields.markdoc({ label, options: { image: { directory: 'src/assets/contenu', publicPath: '../../assets/contenu/' } } });

const statut = fields.select({
  label: 'Statut',
  options: [
    { label: 'Brouillon', value: 'brouillon' },
    { label: 'À valider', value: 'a-valider' },
    { label: 'Publié', value: 'publie' },
  ],
  defaultValue: 'brouillon',
});

export default config({
  storage,
  locale: 'fr-FR',
  ui: {
    brand: { name: 'Le Palier' },
    navigation: {
      Magazine: ['articles', 'selections', 'phototheque'],
      Quartiers: ['quartiers', 'adresses'],
      Immobilier: ['immobilier', 'transactions', 'guides', 'partenaires'],
      Réglages: ['reglages'],
    },
  },
  singletons: {
    reglages: singleton({
      label: 'Réglages du site',
      path: 'src/content/reglages',
      format: { data: 'json' },
      schema: {
        nomCourtier: fields.text({ label: 'Nom tel qu’inscrit au permis OACIQ', defaultValue: 'Lina Toualbi' }),
        titre: fields.text({ label: 'Titre', defaultValue: 'Courtier immobilier résidentiel' }),
        permis: fields.text({ label: 'Numéro de permis OACIQ' }),
        agence: fields.text({ label: 'Agence', defaultValue: 'RE/MAX Alliance' }),
        mentionAgence: fields.text({ label: 'Mention de l’agence', defaultValue: 'Agence immobilière' }),
        telephone: fields.text({ label: 'Téléphone', defaultValue: '438-807-4028' }),
        courriel: fields.text({ label: 'Courriel', defaultValue: 'info@linavendu.com' }),
        rendezVous: fields.url({ label: 'Lien de prise de rendez-vous', defaultValue: 'https://calendly.com/lina-t-immobilier/30min' }),
        instagram: fields.url({ label: 'Instagram', defaultValue: 'https://www.instagram.com/lina_toualbi/' }),
        profils: fields.array(fields.url({ label: 'Lien' }), { label: 'Autres profils (Centris, RE/MAX, LinkedIn, Google)', itemLabel: (p) => p.value || 'Lien' }),
        avisGoogle: fields.text({ label: 'Note Google affichée (ex. « 5,0 sur 31 avis, décembre 2026 »)' }),
      },
    }),
  },
  collections: {
    phototheque: collection({
      label: 'Photothèque',
      slugField: 'titre',
      path: 'src/content/phototheque/*',
      format: { data: 'json' },
      columns: ['titre', 'categorie', 'statutDroits'],
      schema: {
        titre: fields.slug({ name: { label: 'Nom de la photographie' } }),
        categorie: fields.select({ label: 'Catégorie', options: [
          { label: 'Montréal', value: 'montreal' },
          { label: 'Quartiers', value: 'quartiers' },
          { label: 'Cafés et restaurants', value: 'cafes-restaurants' },
          { label: 'Commerces', value: 'commerces' },
          { label: 'Architecture', value: 'architecture' },
          { label: 'Immobilier', value: 'immobilier' },
          { label: 'Culture et événements', value: 'culture-evenements' },
          { label: 'Nature et plein air', value: 'nature-plein-air' },
          { label: 'Portraits et lifestyle', value: 'portraits-lifestyle' },
          { label: 'Détails urbains', value: 'details-urbains' },
        ], defaultValue: 'montreal' }),
        lieu: fields.text({ label: 'Lieu précis (quartier, adresse ou parc)' }),
        fichier: fields.image({ label: 'Fichier photographique', directory: 'src/assets/phototheque', publicPath: '../../assets/phototheque/' }),
        alt: fields.text({ label: 'Texte alternatif descriptif', multiline: true }),
        photographe: fields.text({ label: 'Photographe / auteur' }),
        source: fields.text({ label: 'Source / plateforme' }),
        urlSource: fields.url({ label: 'URL de la page originale du fichier' }),
        licence: fields.select({ label: 'Licence', options: [
          { label: 'CC0', value: 'CC0' },
          { label: 'Domaine public', value: 'domaine-public' },
          { label: 'CC BY 4.0', value: 'CC-BY-4.0' },
          { label: 'CC BY-SA 4.0', value: 'CC-BY-SA-4.0' },
        ], defaultValue: 'CC0' }),
        urlLicence: fields.url({ label: 'URL exacte de la licence' }),
        attribution: fields.text({ label: 'Attribution à afficher (auteur, source, mention de licence)', multiline: true }),
        usageCommercialAutorise: fields.checkbox({ label: 'La licence autorise l’utilisation commerciale', defaultValue: false }),
        modificationsAutorisees: fields.checkbox({ label: 'La licence autorise les modifications / recadrages', defaultValue: false }),
        droitsTiersVerifies: fields.checkbox({ label: 'Droits des personnes, œuvres, marques et propriétés visibles vérifiés', defaultValue: false }),
        statutDroits: fields.select({ label: 'Statut de vérification des droits', options: [
          { label: 'À vérifier — ne pas publier', value: 'a-verifier' },
          { label: 'Autorisée — publication possible', value: 'autorisee' },
          { label: 'Refusée — ne pas utiliser', value: 'refusee' },
        ], defaultValue: 'a-verifier' }),
        verifieLe: fields.date({ label: 'Date de vérification de la licence' }),
        notes: fields.text({ label: 'Notes internes / restrictions', multiline: true }),
      },
    }),
    articles: collection({
      label: 'Articles (Journal)',
      slugField: 'titre',
      path: 'src/content/articles/*',
      format: { contentField: 'contenu' },
      entryLayout: 'content',
      columns: ['titre', 'publication'],
      schema: {
        titre: fields.slug({ name: { label: 'Titre' } }),
        statut,
        silo: fields.select({
          label: 'Section',
          options: [
            { label: 'Immobilier', value: 'immobilier' },
            { label: 'Quartiers', value: 'quartiers' },
            { label: 'Vivre Montréal', value: 'vivre' },
          ],
          defaultValue: 'vivre',
        }),
        categorie: fields.select({
          label: 'Catégorie',
          options: [
            { label: 'Conseils (immobilier)', value: 'conseils' },
            { label: 'Marché (immobilier)', value: 'marche' },
            { label: 'Comparatifs (quartiers)', value: 'comparer' },
            { label: 'Cafés', value: 'cafes' },
            { label: 'Restos', value: 'restos' },
            { label: 'Boutiques', value: 'boutiques' },
            { label: 'Art et culture', value: 'art-culture' },
            { label: 'Architecture et design', value: 'architecture-design' },
            { label: 'Week-ends', value: 'week-ends' },
            { label: 'Saisons', value: 'saisons' },
            { label: 'Adresses secrètes', value: 'adresses-secretes' },
            { label: 'Guides locaux', value: 'guides-locaux' },
            { label: 'Intérieurs', value: 'interieurs' },
          ],
          defaultValue: 'cafes',
        }),
        formatEditorial: fields.select({
          label: 'Format éditorial',
          options: [
            { label: 'Récit', value: 'recit' },
            { label: 'Sélection', value: 'selection' },
            { label: 'Dossier', value: 'dossier' },
            { label: 'Chronique signée', value: 'chronique' },
          ],
          defaultValue: 'selection',
        }),
        angleEditorial: fields.text({
          label: 'Angle éditorial (une phrase)',
          multiline: true,
          description: 'Ce que cet article apporte au lecteur, au-delà du sujet et du mot-clé SEO.',
        }),
        promesseLecteur: fields.text({ label: 'Promesse au lecteur', multiline: true, description: 'Ce que le lecteur saura, comprendra ou pourra faire après lecture.' }),
        curiositeOuverture: fields.text({ label: 'Curiosité de l’ouverture', multiline: true, description: 'La question, le contraste ou le détail qui donne envie de poursuivre.' }),
        pourQui: fields.text({ label: 'À qui cet article rend-il service ?', multiline: true }),
        decisionFacilitee: fields.text({ label: 'Décision ou découverte facilitée', multiline: true, description: 'Quelle hésitation ou recherche cet article aide-t-il à résoudre ?' }),
        criteresSelection: fields.array(fields.text({ label: 'Critère' }), { label: 'Critères de sélection (interne, non affichés)', itemLabel: (p) => p.value || 'Critère' }),
        selectionAccueil: fields.checkbox({ label: 'Mettre dans la sélection de la rédaction (accueil)', defaultValue: false }),
        auteur: fields.text({
          label: 'Autrice',
          defaultValue: 'Lina Toualbi',
        }),
        photoBibliotheque: fields.relationship({ label: 'Photo de couverture depuis la photothèque', collection: 'phototheque' }),
        chapeau: fields.text({ label: 'Chapeau (1 à 2 phrases)', multiline: true }),
        enBref,
        couverture: image('Photo de couverture', 'articles'),
        publication: fields.date({ label: 'Date de publication (une date future = publication programmée)' }),
        miseAJour: fields.date({ label: 'Dernière mise à jour réelle' }),
        quartiers: fields.array(fields.relationship({ label: 'Quartier', collection: 'quartiers' }), { label: 'Quartiers liés', itemLabel: (p) => p.value || 'Quartier' }),
        adresses: fields.array(fields.relationship({ label: 'Adresse', collection: 'adresses' }), { label: 'Adresses citées', itemLabel: (p) => p.value || 'Adresse' }),
        seo,
        faq,
        sources,
        contenu: body(),
      },
    }),
    quartiers: collection({
      label: 'Quartiers',
      slugField: 'nom',
      path: 'src/content/quartiers/*',
      format: { contentField: 'contenu' },
      entryLayout: 'content',
      schema: {
        nom: fields.slug({ name: { label: 'Nom du quartier' } }),
        statut,
        region: fields.select({
          label: 'Région',
          options: [
            { label: 'Île de Montréal', value: 'mtl' },
            { label: 'Rive-Nord', value: 'nord' },
            { label: 'Rive-Sud', value: 'sud' },
          ],
          defaultValue: 'mtl',
        }),
        accroche: fields.text({ label: 'Trois mots d’ambiance (cartes et carte interactive)' }),
        enBref,
        couverture: image('Photo principale (ancienne méthode)', 'quartiers'),
        photoBibliotheque: fields.relationship({ label: 'Photo principale depuis la photothèque', collection: 'phototheque' }),
        typesProprietes: fields.multiselect({
          label: 'Types de propriétés',
          options: [
            { label: 'Condos', value: 'condo' },
            { label: 'Plex', value: 'plex' },
            { label: 'Maisons de ville', value: 'maison-de-ville' },
            { label: 'Maisons unifamiliales', value: 'maison' },
          ],
        }),
        profil: fields.object(
          {
            animation: fields.integer({ label: 'Animation (0 à 3)', defaultValue: 1, validation: { min: 0, max: 3 } }),
            nature: fields.integer({ label: 'Espaces verts (0 à 3)', defaultValue: 1, validation: { min: 0, max: 3 } }),
            cafesCulture: fields.integer({ label: 'Cafés et culture (0 à 3)', defaultValue: 1, validation: { min: 0, max: 3 } }),
            calme: fields.integer({ label: 'Calme (0 à 3)', defaultValue: 1, validation: { min: 0, max: 3 } }),
            espace: fields.integer({ label: 'Espace et cour (0 à 3)', defaultValue: 1, validation: { min: 0, max: 3 } }),
            transport: fields.integer({ label: 'Transport en commun (0 à 3)', defaultValue: 1, validation: { min: 0, max: 3 } }),
            voiture: fields.integer({ label: 'Facilité en voiture (0 à 3)', defaultValue: 1, validation: { min: 0, max: 3 } }),
            budget: fields.integer({ label: 'Budget relatif (1 à 3)', defaultValue: 2, validation: { min: 1, max: 3 } }),
          },
          { label: 'Profil (quiz et filtres de la carte) — jugement éditorial à valider' }
        ),
        voisins: fields.array(fields.relationship({ label: 'Quartier voisin', collection: 'quartiers' }), { label: 'Quartiers voisins', itemLabel: (p) => p.value || 'Quartier' }),
        adresses: fields.array(fields.relationship({ label: 'Adresse', collection: 'adresses' }), { label: 'Adresses du quartier', itemLabel: (p) => p.value || 'Adresse' }),
        verifie: fields.date({ label: 'Dernière vérification complète' }),
        seo,
        faq,
        sources,
        contenu: body('Contenu (ambiance, propriétés, marché, rues, parcs, écoles, transports, culture, avantages et points à considérer)'),
      },
    }),
    adresses: collection({
      label: 'Adresses (cafés, restos, commerces, parcs)',
      slugField: 'nom',
      path: 'src/content/adresses/*',
      format: { data: 'json' },
      columns: ['nom', 'verifie'],
      schema: {
        nom: fields.slug({ name: { label: 'Nom' } }),
        categorie: fields.select({
          label: 'Catégorie',
          options: [
            { label: 'Café', value: 'cafe' },
            { label: 'Restaurant', value: 'resto' },
            { label: 'Commerce indépendant', value: 'commerce' },
            { label: 'Parc', value: 'parc' },
            { label: 'Culture', value: 'culture' },
            { label: 'Service', value: 'service' },
          ],
          defaultValue: 'cafe',
        }),
        quartier: fields.relationship({ label: 'Quartier', collection: 'quartiers' }),
        adresse: fields.text({ label: 'Adresse civique' }),
        site: fields.url({ label: 'Site officiel' }),
        description: fields.text({ label: 'Pourquoi on aime (1 à 2 phrases)', multiline: true }),
        lat: fields.number({ label: 'Latitude (carte)', validation: { isRequired: false } }),
        lng: fields.number({ label: 'Longitude (carte)', validation: { isRequired: false } }),
        ouvert: fields.checkbox({ label: 'Ouvert (décocher si fermé)', defaultValue: true }),
        partenaire: fields.checkbox({ label: 'Partenaire commercial (affiche la mention « partenaire »)', defaultValue: false }),
        verifie: fields.date({ label: 'Vérifiée le' }),
        sourceVerification: fields.text({ label: 'Comment c’est vérifié (visite, site, fiche Google)' }),
      },
    }),
    immobilier: collection({
      label: 'Pages Immobilier',
      slugField: 'titre',
      path: 'src/content/immobilier/*',
      format: { contentField: 'contenu' },
      entryLayout: 'content',
      schema: {
        titre: fields.slug({ name: { label: 'Titre' } }),
        statut,
        ordre: fields.integer({ label: 'Ordre dans le menu', defaultValue: 10 }),
        chapeau: fields.text({ label: 'Chapeau', multiline: true }),
        enBref,
        appel: fields.select({
          label: 'Appel à l’action',
          options: [
            { label: 'Guide de l’acheteur', value: 'guide-acheteur' },
            { label: 'Guide du vendeur', value: 'guide-vendeur' },
            { label: 'Évaluation', value: 'evaluation' },
            { label: 'Rendez-vous', value: 'rendez-vous' },
          ],
          defaultValue: 'rendez-vous',
        }),
        miseAJour: fields.date({ label: 'Dernière mise à jour' }),
        seo,
        faq,
        sources,
        contenu: body(),
      },
    }),
    guides: collection({
      label: 'Guides gratuits',
      slugField: 'titre',
      path: 'src/content/guides/*',
      format: { data: 'json' },
      schema: {
        titre: fields.slug({ name: { label: 'Titre' } }),
        statut,
        description: fields.text({ label: 'Ce que contient le guide', multiline: true }),
        public: fields.select({ label: 'Pour qui', options: [{ label: 'Acheteurs', value: 'acheteur' }, { label: 'Vendeurs', value: 'vendeur' }, { label: 'Tous', value: 'tous' }], defaultValue: 'tous' }),
        fichier: fields.file({ label: 'Fichier PDF', directory: 'public/guides', publicPath: '/guides/' }),
        etiquette: fields.text({ label: 'Étiquette Follow Up Boss (ex. guide-acheteur)' }),
      },
    }),
    transactions: collection({
      label: 'Transactions (portfolio)',
      slugField: 'titre',
      path: 'src/content/transactions/*',
      format: { data: 'json' },
      schema: {
        titre: fields.slug({ name: { label: 'Titre court (ex. Triplex, Rosemont)' } }),
        type: fields.select({ label: 'Opération', options: [{ label: 'Vendue', value: 'vendue' }, { label: 'Achetée', value: 'achetee' }], defaultValue: 'vendue' }),
        role: fields.select({ label: 'Mon rôle', options: [{ label: 'Courtier du vendeur', value: 'vendeur' }, { label: 'Courtier de l’acheteur', value: 'acheteur' }], defaultValue: 'vendeur' }),
        propriete: fields.select({ label: 'Type de propriété', options: [{ label: 'Condo', value: 'condo' }, { label: 'Plex', value: 'plex' }, { label: 'Maison', value: 'maison' }, { label: 'Maison de ville', value: 'maison-de-ville' }], defaultValue: 'condo' }),
        quartier: fields.relationship({ label: 'Secteur', collection: 'quartiers' }),
        date: fields.date({ label: 'Date' }),
        prix: fields.integer({ label: 'Prix' }),
        prixAutorise: fields.checkbox({ label: 'Le client a autorisé par écrit l’affichage du prix', defaultValue: false }),
        photo: image('Photo (ancienne méthode)', 'transactions'),
        photoBibliotheque: fields.relationship({ label: 'Photo depuis la photothèque', collection: 'phototheque' }),
        etudeDeCas: fields.text({ label: 'Étude de cas (défi, approche, résultat) — jamais la technique d’offre', multiline: true }),
        publiable: fields.checkbox({ label: 'Autorisation du client obtenue pour publier', defaultValue: false }),
      },
    }),
    partenaires: collection({
      label: 'Partenaires',
      slugField: 'nom',
      path: 'src/content/partenaires/*',
      format: { data: 'json' },
      schema: {
        nom: fields.slug({ name: { label: 'Nom' } }),
        categorie: fields.select({ label: 'Catégorie', options: [{ label: 'Courtier hypothécaire', value: 'hypotheque' }, { label: 'Inspecteur', value: 'inspection' }, { label: 'Notaire', value: 'notaire' }, { label: 'Autre', value: 'autre' }], defaultValue: 'hypotheque' }),
        entreprise: fields.text({ label: 'Entreprise' }),
        description: fields.text({ label: 'Pourquoi je le recommande', multiline: true }),
        relation: fields.select({ label: 'Relation commerciale (affichée)', options: [{ label: 'Aucune relation commerciale', value: 'aucune' }, { label: 'Rétribution de référencement', value: 'retribution' }], defaultValue: 'aucune' }),
        site: fields.url({ label: 'Site' }),
      },
    }),
    selections: collection({
      label: 'Sélections du mois',
      slugField: 'titre',
      path: 'src/content/selections/*',
      format: { contentField: 'contenu' },
      schema: {
        titre: fields.slug({ name: { label: 'Titre' } }),
        statut,
        mois: fields.date({ label: 'Mois (choisir le 1er du mois)' }),
        rubrique: fields.select({ label: 'Rubrique', options: [{ label: 'La propriété du mois', value: 'propriete' }, { label: 'Le quartier du mois', value: 'quartier' }, { label: 'Le café du mois', value: 'cafe' }, { label: 'La découverte locale du mois', value: 'decouverte' }], defaultValue: 'cafe' }),
        photo: image('Photo', 'selections'),
        lien: fields.text({ label: 'Lien interne (ex. /quartiers/verdun/)' }),
        contenu: body('Texte court'),
      },
    }),
  },
});
