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
