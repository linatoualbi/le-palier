# Le Palier — Guide opérationnel SEO, GEO et IA

Ce document transforme la charte éditoriale en procédure applicable à chaque page. Il ne promet aucun classement ni aucune citation par un moteur IA.

## 1. Fiche de brief SEO/GEO par article

À compléter avant rédaction :

- Sujet :
- Format éditorial :
- Territoire exact :
- Public et besoin :
- Intention de recherche principale :
- Questions secondaires réellement utiles :
- Angle éditorial :
- Mot-clé principal :
- Expressions et entités associées :
- Pages concurrentes ou résultats déjà visibles :
- Ce qui manque dans les résultats existants :
- Promesse concrète au lecteur :
- Curiosité ou contraste vérifiable pour l’ouverture :
- Profil du lecteur auquel l’article rend service :
- Décision ou découverte que l’article facilite :
- Critères de sélection et limites (si applicable) :
- Valeur originale que Le Palier peut apporter :
- Sources primaires :
- Sources secondaires :
- Faits à vérifier :
- Contribution réelle de Lina :
- Pages internes à relier :
- Appel à l’action, si pertinent :
- Date prévue de vérification :

## 2. Checklist de publication SEO

### Avant rédaction
- [ ] Une intention principale est identifiée.
- [ ] La page ne cannibalise pas une page existante.
- [ ] L'angle apporte une valeur distincte.
- [ ] Les sources primaires ont été recherchées.
- [ ] Les données sensibles ou réglementées sont signalées pour validation.

### Dans le contenu
- [ ] Le titre décrit précisément le sujet.
- [ ] Le chapeau donne le contexte et la promesse.
- [ ] Les titres H2/H3 sont hiérarchisés.
- [ ] Les réponses sont claires et autonomes lorsque nécessaire.
- [ ] Les faits chiffrés indiquent période, territoire, unité et source.
- [ ] Les liens internes sont contextuels.
- [ ] Immobilier et dossiers : les sources importantes sont accessibles au lecteur. « Vivre » et quartiers : aucune source affichée, aucune mention de média (choix de Lina).
- [ ] Les images sont pertinentes, autorisées et décrites.
- [ ] La page distingue faits, analyse et expérience personnelle.

### Métadonnées et technique
- [ ] Titre SEO unique.
- [ ] Méta-description fidèle et spécifique.
- [ ] URL courte et stable.
- [ ] Canonical correct.
- [ ] Image sociale et image de couverture correctes.
- [ ] Auteur et profil liés.
- [ ] Date de publication visible.
- [ ] Date de mise à jour visible uniquement si réelle.
- [ ] Données structurées valides et alignées sur le contenu visible.
- [ ] Page indexable, sans `noindex` involontaire.
- [ ] URL incluse dans le sitemap si elle doit être indexée.

## 3. Checklist GEO/IA

- [ ] Les entités sont nommées précisément.
- [ ] Le lieu et le territoire sont explicites.
- [ ] Les dates et périodes sont compréhensibles.
- [ ] Les faits et opinions sont distinguables.
- [ ] Les comparaisons indiquent leurs critères.
- [ ] Les sources permettent de retracer les affirmations principales.
- [ ] Les informations essentielles existent dans le HTML accessible.
- [ ] Le texte ne dépend pas uniquement d'une image ou d'un widget.
- [ ] Le contenu apporte une information originale ou une analyse identifiable.
- [ ] Les informations volatiles portent une date de vérification.
- [ ] Le robot de recherche concerné n'est pas bloqué par robots.txt, CDN ou pare-feu, si son accès est souhaité.

## 4. Politique des robots

Avant de modifier `robots.txt`, vérifier la documentation officielle de chaque fournisseur.

Le projet génère déjà `robots.txt` dans `src/pages/robots.txt.ts`. La règle générale `User-agent: *` autorise actuellement l'exploration des pages publiques, ce qui inclut `OAI-SearchBot` en l'absence d'une règle plus spécifique. Il faut vérifier le fichier réellement servi après déploiement.

La décision concernant `GPTBot` est indépendante : elle concerne l'exploration pouvant servir à l'entraînement des modèles. Dans le code actuel, les robots d'entraînement ne sont pas bloqués par défaut (`BLOQUER_ENTRAINEMENT = false`) et un commentaire indique que le choix de Lina reste à confirmer. **Ne pas considérer ce choix comme confirmé.** Lina doit décider explicitement si elle souhaite autoriser ou bloquer ces robots, puis le réglage doit être modifié en conséquence.

Ne pas confondre ces robots avec `ChatGPT-User`, utilisé dans certains accès déclenchés par l'utilisateur.

Ne pas bloquer les CSS, scripts ou images nécessaires au rendu des pages publiques sans raison technique documentée.

## 5. Données structurées : règles de mise en œuvre

- Ajouter uniquement les types et propriétés correspondant au contenu réel.
- Utiliser `Article` ou `BlogPosting` pour les articles éditoriaux.
- Relier l'auteur à une page de profil réelle.
- Renseigner les dates de publication et de modification exactes.
- Utiliser une image représentative, accessible et indexable.
- Ajouter `BreadcrumbList` si le fil d'Ariane est visible et cohérent.
- Utiliser `ProfilePage` pour une véritable page de profil répondant aux critères applicables.
- Ne pas baliser un commerce tiers comme s'il s'agissait de l'entreprise éditrice.
- Ne pas ajouter de notes, avis, prix ou évaluations non visibles ou non vérifiables.
- Tester les données structurées et corriger les erreurs avant publication.

## 6. Organisation des contenus locaux

Pour chaque fiche de quartier, garder un référentiel :
- Nom retenu et variantes d'usage.
- Territoire administratif associé, si pertinent.
- Définition des limites géographiques utilisées.
- Caractéristiques documentées.
- Services et lieux vérifiés.
- Pages et articles liés.
- Sources et date de vérification.

Pour chaque adresse :
- Nom exact.
- Catégorie.
- Adresse.
- Site officiel.
- Quartier retenu et justification géographique si nécessaire.
- Statut d'ouverture vérifié.
- Date de vérification.
- Relation commerciale éventuelle.
- Page(s) qui la mentionnent.

## 7. Suivi mensuel

Chaque mois :
1. Consulter Search Console : pages indexées, erreurs, impressions, clics, CTR et requêtes.
2. Repérer les pages à forte impression mais faible CTR.
3. Repérer les pages qui obtiennent des clics qualifiés.
4. Contrôler les pages locales dont les informations changent souvent.
5. Vérifier les liens cassés et pages orphelines.
6. Examiner les conversions sans confondre corrélation et causalité.
7. Contrôler, si les données sont disponibles, les visites issues des moteurs IA.
8. Documenter les changements apportés et leur raison.

## 8. Règles contre les fausses optimisations

Ne pas :
- Ajouter des centaines de questions artificielles.
- Répéter des mots-clés ou leurs variantes mécaniquement.
- Créer des pages quasi identiques par quartier.
- Générer des avis ou témoignages.
- Chercher des mentions artificielles sur des sites tiers.
- Promettre une citation dans ChatGPT ou Google AI Overviews.
- Considérer `llms.txt` comme une exigence Google.
- Ajouter des données structurées non visibles ou inexactes.
- Actualiser une date sans mise à jour substantielle.
- Produire des textes à grande échelle sans recherche, contrôle et valeur distincte.
