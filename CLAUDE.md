# Le Palier — règles pour Claude

Média immobilier et art de vivre sur le Grand Montréal, signé Lina Toualbi, courtier immobilier résidentiel (RE/MAX Alliance). Nom : « Le Palier — La ville à vivre ». Titre descriptif : « Immobilier & art de vivre à Montréal ».

## Flux de travail
- Tout changement éditorial passe par une branche + pull request. Lina valide avant fusion. Ne jamais pousser directement sur `main`.
- Un nouveau contenu commence en `statut: brouillon`, passe à `a-valider` dans la PR, et seule Lina le met à `publie` (ou l'autorise explicitement).
- Corrections purement techniques (lien cassé, ALT manquant, faute de frappe) : PR avec l'étiquette `technique`.
- Lancer `npm run build` et `npm run check:content` avant chaque PR.

## Règles de contenu (non négociables)
- Ne jamais inventer de statistiques, de prix, de commerces ni de faits locaux. Chaque fait local = une source dans `sources` avec la date de consultation. Ces sources servent à la vérification interne : elles ne sont pas affichées sur les articles « Vivre » ni sur les fiches quartier (seule la date de vérification y paraît), et le texte ne cite pas les médias sources (« selon Tastet », etc.).
- Aucune publication automatique de prix, statistiques, recommandations locales ou informations sensibles.
- Décrire les quartiers par leurs lieux, services et modes de vie, jamais par la population (origine, âge, composition des ménages).
- Voix : français québécois soigné, écrit en français d'abord (jamais traduit), « vous » toujours, phrases courtes, chaleureuses, honnêtes. Jamais « tu », « solutions », « maison de rêve », ni phrases de pression.
- Ne jamais décrire la technique d'offre privée de Lina. Dire « négociation créative » et montrer les résultats.
- OACIQ : pas de « meilleur » ou « numéro 1 » sans donnée vérifiable ; un nombre de transactions exige territoire, période et source ; pas de titre « expert ».
- Commerce partenaire : toujours `partenaire: true` (mention affichée).
- Format GEO : encadré « En bref » en tête, H2 en questions quand c'est naturel, réponse directe sous chaque question, tableaux pour les comparaisons, FAQ réelle.

## Structure
- Contenus : `src/content/` (éditables dans Keystatic à `/keystatic/`). Schéma de l'éditeur : `keystatic.config.ts` ; schéma Astro : `src/content.config.ts` (garder les deux alignés).
- Formulaires → `src/pages/api/lead.ts` → Follow Up Boss (`FUB_API_KEY` dans Netlify, jamais dans le code).
- Réglages (permis, téléphone, etc.) : `src/content/reglages.json`.
