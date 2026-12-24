# Le Palier — La ville à vivre

Site média immobilier et art de vivre sur le Grand Montréal, par Lina Toualbi.

## Pour Lina : gérer le site sans code

- **Écrire ou modifier** : ouvrez `https://<votre-site>/keystatic/`, connectez-vous avec GitHub. Articles, Quartiers, Adresses, Pages Immobilier, Guides, Transactions, Partenaires, Sélections du mois.
- **Publier** : passez le statut à « Publié ». Une date de publication future = publication programmée.
- **Dépublier** : remettez le statut à « Brouillon ».
- **Brouillons préparés par Claude** : vous recevez un lien d'aperçu. Vous commentez, Claude corrige, vous acceptez : c'est en ligne. Chaque version est conservée et peut être restaurée.

## Technique

- Astro 7 (site statique) + Keystatic (éditeur) + Netlify (hébergement, fonction de formulaire).
- `npm install`, puis `npm run dev` (http://localhost:4321), `npm run build`, `npm run check:content`.
- Variables d'environnement : voir `.env.example`. La clé Follow Up Boss ne va que dans Netlify.
- Règles éditoriales et de conformité : `CLAUDE.md`.


## Ligne éditoriale

- Lire `CHARTE-EDITORIALE.md` avant de rédiger ou réviser un contenu.
- Choisir un format et une structure dans `MODELES-EDITORIAUX.md`.
- Dans Keystatic, renseigner le format éditorial, l’angle éditorial et l’autrice.
- Les contenus restent en brouillon puis passent à « À valider ». Lina valide avant publication.
- Ne jamais inventer d’expérience personnelle, de fait local ou de citation attribuée à Lina.

- `GUIDE-SEO-GEO-IA.md` : brief, checklist SEO/GEO, politique robots IA, données structurées et suivi mensuel.


## Photothèque

La photothèque centralisée (métadonnées, licences, relations CMS et contrôles) est documentée dans [`PHOTOTHEQUE.md`](./PHOTOTHEQUE.md).

Voir aussi `MODIFICATIONS-PHILOSOPHIE-EDITORIALE.md` pour le détail des évolutions de sélection éditoriale et SEO.


## Refonte éditoriale des quatre articles

Voir `REFONTE-4-ARTICLES.md` pour le détail des nouveaux angles, sélections, sources et limites de vérification.
