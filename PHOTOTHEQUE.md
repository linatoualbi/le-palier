# Photothèque Le Palier

La photothèque centralise les photographies réutilisables dans toutes les rubriques du magazine : Montréal, quartiers, cafés et restaurants, commerces, architecture, immobilier, culture et événements, nature, portraits et détails urbains.

## Où gérer les photos

Dans Keystatic, ouvrir **Magazine → Photothèque**. Créer une fiche par photographie et téléverser le fichier dans `src/assets/phototheque/`. Les fichiers sources restent dans le projet et sont versionnés avec celui-ci.

## Conditions d'admission

Le projet n'accepte dans le catalogue que les licences libres compatibles avec un usage commercial : CC0, domaine public, CC BY 4.0 et CC BY-SA 4.0. Les licences NC (non commerciales), ND (sans modification) et les licences ambiguës ne sont pas admises dans le flux de publication. Pour CC BY-SA, toute adaptation doit aussi respecter l'obligation de partage dans les mêmes conditions. Une photo ne doit jamais être marquée **Autorisée** avant d'avoir contrôlé la page originale, l'auteur, la licence exacte, les conditions commerciales et les éventuelles restrictions liées aux personnes, marques, œuvres ou propriétés visibles.

Le champ **Statut de vérification des droits** doit rester sur **À vérifier** tant que ces contrôles ne sont pas terminés. Seules les fiches avec statut `autorisee` et `usageCommercialAutorise: true` sont rendues par les composants qui utilisent la photothèque.

## Champs obligatoires

- Titre descriptif et catégorie.
- Fichier image original, texte alternatif descriptif.
- Nom du photographe/auteur et source.
- URL de la page originale et URL de la licence.
- Licence exacte et crédit à afficher lorsque requis.
- Confirmation de l'usage commercial, statut de validation, date de vérification et contrôle des droits de tiers (personnes, œuvres, marques et propriétés visibles).

## Utiliser une photo dans le contenu

Dans un article ou une fiche quartier, sélectionner **Photo de couverture depuis la photothèque**. Les photos déjà enregistrées dans l'ancien champ de couverture restent prises en charge comme solution de repli. Les champs de relation ont aussi été ajoutés aux fiches d'adresses, pages immobilières, transactions et sélections pour permettre leur rattachement progressif.

## Organisation des fichiers

Les images téléversées par Keystatic sont enregistrées dans `src/assets/phototheque/`. Utiliser des noms de fichiers explicites, minuscules, sans espaces ni accents, par exemple `montreal-vieux-port-hiver-01.jpg`. Conserver les originaux ; Astro produit les variantes optimisées au build. Ne pas ajouter de captures d'écran de pages web comme substitut au fichier original.

## Contrôle

Le script est aussi exécuté automatiquement avant chaque build de production.

Exécuter manuellement :

```bash
npm run check:phototheque
```

Le contrôle vérifie la présence des métadonnées et bloque les fiches déclarées autorisées si l'usage commercial, la licence admise, le crédit requis ou la date de vérification sont absents. Il ne remplace pas une vérification humaine de la licence et des droits à l'image.

## Règle éditoriale

Ne jamais inventer un photographe, une licence, une URL ou une date de vérification. En cas de doute : statut **À vérifier**, photo non publiée. Les crédits doivent rester visibles sur les pages lorsque la licence l'exige, même si le lien vers la licence et les notes restent des métadonnées internes.
