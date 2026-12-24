# Modifications — philosophie éditoriale, sélection et SEO

## Objectif
Faire du principe « moins de bruit, plus de découvertes » une règle de fonctionnement du média : des contenus captivants, utiles, hiérarchisés et honnêtes, qui aident le lecteur à comprendre ou à choisir.

## Modifications techniques
- `src/content.config.ts` : ajout des champs de brief éditorial (`promesseLecteur`, `curiositeOuverture`, `pourQui`, `decisionFacilitee`, `criteresSelection`) et du booléen `selectionAccueil`.
- `keystatic.config.ts` : ajout des champs correspondants dans l'éditeur des articles.
- `src/pages/index.astro` : ajout conditionnel d'un module « Le choix de la rédaction », qui n'apparaît que lorsqu'au moins un article publié est explicitement sélectionné dans le CMS. Maximum trois articles affichés.
- `src/layouts/Article.astro` : l'encadré des critères de sélection a été retiré le 24 déc. 2026 à la demande de Lina ; les critères restent un champ interne du brief.
- `CHARTE-EDITORIALE.md` : nouvelle règle sur le cadrage, la curiosité, la sélection et l'aide à la décision.
- `MODELES-EDITORIAUX.md` : brief commun et modèle de sélection révisé.
- `GUIDE-SEO-GEO-IA.md` : ajout de contrôles people-first, de promesse et de critères de sélection.
- `CLAUDE.md` : consignes obligatoires pour la rédaction assistée par IA.

## SEO : portée réelle
Ces changements sont cohérents avec les recommandations Google sur les contenus utiles, originaux, lisibles, bien organisés et créés d'abord pour les personnes. Ils ne garantissent ni hausse de classement ni hausse de trafic. Les champs de brief sont des outils éditoriaux ; ils ne sont pas tous publiés dans le HTML. Le module d'accueil ne s'affichera qu'après sélection explicite d'articles publiés.

## Tests effectués
- `npm run check:content` : aucune alerte.
- `npm run check:phototheque` : validé, aucune photo enregistrée.
- Build Astro : non exécuté, dépendances `node_modules` absentes dans l'environnement de travail.

## Intégration au site (24 déc. 2026)
- Fusionné par-dessus la PR #5 : la règle des sources choisie par Lina (rien d'affiché sur « Vivre » et les quartiers) et les formats des 4 articles sont conservés.
- Crédit photo des cartes placé à l'intérieur de la carte (sinon il devenait un élément à part dans les grilles) ; le lien de licence reste sur la page de l'article ou du quartier.
- Build, `check:phototheque` et `check:content` : OK. Bloc « Le choix de la rédaction » et critères de sélection testés avec un article coché, puis remis à l'état initial.
