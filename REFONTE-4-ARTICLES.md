# Refonte des quatre articles — 23 décembre 2026

## Articles retravaillés

1. `cadeaux-faits-ici-villeray-rosemont.mdoc` — nouvelle sélection de cinq commerces, angle cadeau par besoin, ajout de Belle et rebelle et La Réserve Naturelle.
2. `cafes-villeray.mdoc` — cinq adresses organisées selon l’usage : espresso, café italien, brunch, boulangerie et lecture/travail.
3. `tour-du-monde-villeray.mdoc` — nouvel angle « cinq restaurants pour cinq types de sorties », remplacement de l’angle simplificateur « tour du monde » par des descriptions basées sur les offres publiées.
4. `une-journee-a-rosemont.mdoc` — itinéraire plus réaliste, limité à cinq étapes et sans détails de menu non nécessaires.

## Principes appliqués

- Angles et promesses explicites dans les métadonnées éditoriales.
- Sélection justifiée, sans classement non démontré.
- Titres et descriptions SEO naturels, ciblant des intentions de recherche utiles.
- FAQ fondées sur les informations présentes dans les articles.
- Liens directs vers les sources officielles ou institutionnelles.
- Suppression des espaces réservés « Mot de Lina » : aucun vécu personnel n’a été inventé.
- Conservation du statut `a-valider` : les textes doivent encore être relus et approuvés avant publication.
- Mise à jour des fiches d’adresses retenues et ajout de deux commerces avec source et date de vérification.

## Limites de vérification

Les informations ont été recoupées à partir des sites officiels des commerces et de Tourisme Montréal / Ville de Montréal lorsque disponibles. Les horaires, menus et stocks peuvent changer; les articles invitent donc à consulter les sites des établissements avant déplacement. Aucune visite terrain ni expérience personnelle de Lina n’est revendiquée.

## Tests

Les fichiers Markdown/MDOC et JSON ont été modifiés. Le build Astro complet doit encore être exécuté dans un environnement avec la version Node et les dépendances requises.

## Ajustements à l'intégration (24 déc. 2026)
- Médias sources retirés du texte (choix de Lina : aucune source visible sur « Vivre ») : « Tourisme Montréal mentionne / cite / recense », « La fiche de Tourisme Montréal », « La Ville y répertorie », « selon la fiche publiée par The Main » (et l'année 2015, qui venait de cette fiche). Liens vers mtl.org remplacés par les sites officiels (Tapeo, Belle et rebelle).
- Tirets longs remplacés par des virgules ou des parenthèses.
- Lundis au soleil : « du brunch au verre » et « restaurant-bar » adoucis (règle : pas d'adresse dont l'alcool est le point focal).
- Mesón : fiche d'adresse créée (345, rue Villeray, géolocalisée) et ajoutée à la liste d'adresses de l'article.
- Belle et rebelle, La Réserve Naturelle : coordonnées ajoutées pour la carte.
- « Une journée à Rosemont » : catégorie « quartiers » inexistante, remplacée par « guides-locaux » (le build échouait).
- Build normal et build d'aperçu : OK. `check:content` : aucune alerte.
