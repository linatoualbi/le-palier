# Le Palier — règles pour Claude

Média immobilier et art de vivre sur le Grand Montréal, signé Lina Toualbi, courtier immobilier résidentiel (RE/MAX Alliance). Nom : « Le Palier — La ville à vivre ». Titre descriptif : « Immobilier & art de vivre à Montréal ».

## Flux de travail
- Tout changement éditorial passe par une branche + pull request. Lina valide avant fusion. Ne jamais pousser directement sur `main`.
- Un nouveau contenu commence en `statut: brouillon`, passe à `a-valider` dans la PR, et seule Lina le met à `publie` (ou l'autorise explicitement).
- Corrections purement techniques (lien cassé, ALT manquant, faute de frappe) : PR avec l'étiquette `technique`.
- Lancer `npm run build` et `npm run check:content` avant chaque PR.

## Référence éditoriale obligatoire
- Lire et appliquer `CHARTE-EDITORIALE.md` avant toute création, réécriture ou révision d’un article.
- Appliquer `GUIDE-SEO-GEO-IA.md` pour le brief, les vérifications SEO/GEO/IA et le contrôle technique avant publication.
- Utiliser `MODELES-EDITORIAUX.md` pour choisir la structure adaptée au sujet ; ne pas imposer le même plan à tous les articles.
- Lina Toualbi est l’autrice du média : afficher sa signature selon le gabarit de page, sans inventer de vécu, de visite, de citation ou d’opinion personnelle. Les passages à la première personne exigent une contribution réelle de Lina.
- Les articles doivent être équilibrés : assez développés pour apporter un regard et des informations utiles, sans longueur artificielle.
- Chaque article doit avoir un angle éditorial explicite, distinct de son simple mot-clé SEO.
- Appliquer le principe « moins de bruit, plus de découvertes » : sélectionner et hiérarchiser les informations utiles, sans réduire artificiellement les options ni fabriquer un classement.
- Chaque brief précise la promesse au lecteur, la curiosité d’ouverture, le public visé et la découverte ou décision facilitée. Pour une sélection, documenter les critères dans le brief (interne : jamais d’encadré « Notre sélection » affiché, choix de Lina) et expliquer les différences entre les options dans le texte.
- Le cadrage d’un titre doit éveiller l’intérêt sans manipuler, exagérer ou promettre plus que le contenu ne démontre.
- Le texte doit sonner naturellement humain : fluide, vivant, nuancé et lisible à voix haute ; ne jamais sacrifier cette qualité à une optimisation SEO/GEO, à un modèle ou à un quota de longueur.
- Pour les faits chiffrés, préciser période, territoire, unité, source et date ; sur les pages immobilier et les dossiers, rendre visibles les sources importantes (voir la règle des sources ci-dessous pour « Vivre » et les quartiers).
- Ne pas promettre de classement Google ou de citation IA ; ne pas ajouter de tactiques GEO non documentées.
- Ne pas ajouter de données structurées qui ne correspondent pas au contenu visible ou qui décrivent un commerce tiers comme une entreprise de Le Palier.

## Règles de contenu (non négociables)
- Ne jamais inventer de statistiques, de prix, de commerces ni de faits locaux. Chaque fait local = une source dans `sources` avec la date de consultation. Ces sources servent à la vérification interne : elles ne sont pas affichées sur les articles « Vivre » ni sur les fiches quartier (seule la date de vérification y paraît), et le texte ne cite pas les médias sources (« selon Tastet », etc.). C'est le choix de Lina : il prime sur toute formulation contraire de la charte. Un lien pratique vers le site officiel d'un établissement reste permis. Ne pas attribuer à Lina une information issue d'une source secondaire.
- Aucune publication automatique de prix, statistiques, recommandations locales ou informations sensibles.
- Décrire les quartiers par leurs lieux, services et modes de vie, jamais par la population (origine, âge, composition des ménages).
- Voix : français québécois soigné, écrit en français d'abord (jamais traduit), « vous » toujours, phrases courtes, chaleureuses, honnêtes. Jamais « tu », « solutions », « maison de rêve », ni phrases de pression.
- Ne jamais décrire la technique d'offre privée de Lina. Dire « négociation créative » et montrer les résultats.
- OACIQ : pas de « meilleur » ou « numéro 1 » sans donnée vérifiable ; un nombre de transactions exige territoire, période et source ; pas de titre « expert ».
- Commerce partenaire : toujours `partenaire: true` (mention affichée).
- Lisibilité et compréhension machine : HTML principal accessible, entités nommées clairement, contexte géographique et temporel explicite, réponses directes lorsque naturelles. Les encadrés « En bref », H2 en questions et FAQ sont facultatifs et doivent apporter une vraie utilité.

## Contrôle éditorial avant validation
- Vérifier que le texte a une idée directrice, une progression et une conclusion qui apporte quelque chose.
- Supprimer les clichés, les superlatifs gratuits, les répétitions, les transitions mécaniques et les paragraphes de remplissage.
- Distinguer clairement faits vérifiés, analyse, description et avis de l’autrice.
- Ne jamais transformer une source secondaire en expérience personnelle de Lina.
- Vérifier que chaque commerce, adresse, spécialité, prix, horaire et caractéristique factuelle est soutenu par une source récente.
- Le SEO ne doit jamais dicter une répétition artificielle du mot-clé ni dégrader le titre éditorial.

## Structure
- Contenus : `src/content/` (éditables dans Keystatic à `/keystatic/`). Schéma de l'éditeur : `keystatic.config.ts` ; schéma Astro : `src/content.config.ts` (garder les deux alignés).
- Formulaires → `src/pages/api/lead.ts` → Follow Up Boss (`FUB_API_KEY` dans Netlify, jamais dans le code).
- Réglages (permis, téléphone, etc.) : `src/content/reglages.json`.


## Photothèque et droits photographiques

- Consulter `PHOTOTHEQUE.md` avant de proposer ou d'intégrer une photographie.
- Privilégier les fichiers déjà présents dans la photothèque ; ne jamais inventer photographe, source, licence, URL ou autorisation.
- Une image du catalogue n'est publiable que si son statut est `autorisee`, l'usage commercial est confirmé et les droits des tiers ont été vérifiés.
- Ne pas utiliser de licence NC ou ND. Pour CC BY, conserver le crédit requis ; pour CC BY-SA, respecter aussi le partage dans les mêmes conditions en cas d'adaptation.
- En cas de doute sur la licence, les personnes reconnaissables, les œuvres, les marques ou les propriétés visibles, laisser le statut `a-verifier` et ne pas publier.
- Préserver les crédits visibles exigés par la licence.
