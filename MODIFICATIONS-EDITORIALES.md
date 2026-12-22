# Modifications éditoriales intégrées

1. `CHARTE-EDITORIALE.md` — voix, posture de Lina, longueur équilibrée, sources, SEO et contrôle qualité.
2. `MODELES-EDITORIAUX.md` — structures distinctes pour récit, sélection, dossier et chronique.
3. `CLAUDE.md` — rend la charte et les modèles obligatoires dans le flux de travail.
4. `src/content.config.ts` — ajoute les métadonnées formatEditorial, angleEditorial et auteur avec valeurs par défaut.
5. `keystatic.config.ts` — expose ces champs dans l’interface Keystatic.
6. `README.md` — documente le nouveau processus éditorial.

Les articles existants ne sont pas réécrits automatiquement et aucune donnée locale n’a été modifiée. Les nouveaux champs possèdent des valeurs par défaut pour préserver la compatibilité des contenus existants.

À vérifier avant déploiement : installer les dépendances, exécuter `npm run build` et `npm run check:content`, puis vérifier l’interface Keystatic et l’affichage de la signature d’autrice. Le champ « Autrice » est ajouté aux données et à l’éditeur ; son affichage public dépend encore du composant de page article et doit être intégré séparément si souhaité.

## Intégration au site (22 déc. 2026)
- Build et `check:content` lancés : aucune erreur.
- Règle des sources harmonisée avec le choix de Lina : aucune source affichée ni média cité sur « Vivre » et les fiches quartier ; sources visibles sur l'immobilier et les dossiers.
- La signature « Par Lina Toualbi » est déjà affichée par le gabarit d'article.
- Choix des robots d'entraînement IA : toujours en attente de Lina.
