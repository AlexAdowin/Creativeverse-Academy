# Standard éditorial des leçons

Version 0.1, établie avec la première leçon modèle.

## Emplacement

`content/<domaine>/<module>/<leçon>/fr.md` et `en.md`, avec les figures dans le même dossier. Les lettres placées sur les figures sont communes aux deux langues.

## Structure obligatoire

En-tête (identifiant, langue, compétence, niveau, prérequis, statut, sources), puis : objectifs, matériel, geste clé, explication, démonstration, conseils, erreurs fréquentes, exercices (de base, si vous bloquez, pour aller plus loin, personnel), vérifier seul, seconde évaluation, références, mention de relecture.

## Règles

1. Une leçon entraîne une compétence.
2. Chaque affirmation technique a une source étudiée ou une démonstration vérifiable. Sinon, elle est marquée « choix de l'académie ».
3. Chaque conseil donne sa raison.
4. Chaque critère se voit ou se mesure.
5. Les figures géométriques sont calculées par un script de `tools/`, pas dessinées à l'œil.
6. Les termes viennent du [glossaire](GLOSSARY.md).
7. Les versions française et anglaise ont les mêmes sections, exercices et seuils. Chacune est écrite naturellement, sans calque.
8. Toute figure a un texte de remplacement.
9. La pratique est numérique (D-020) : logiciel à calques, mesures en pixels. Pour la perspective, l'image fait 2800 × 2100 px, avec V1 et V2 sur ses bords. Un raccourci clavier cité vient du manuel du logiciel.

## Format lu par l'application

- Les modules et leurs titres sont dans `content/<domaine>/path.yaml`.
- Chaque critère `- [ ]` est suivi de sa correction, sur une ligne `  > …`. Elle s'affiche quand l'apprenant répond « non ».
- Un exercice interactif s'insère avec `<!-- interactive: two-point-box -->`, au même endroit dans les deux langues. Identifiants disponibles : `web/lib/interactives.ts`.
- Une figure à plusieurs étapes peut avoir une version pour téléphone, nommée `<figure>.narrow.svg`.
- Dans un module, les leçons s'affichent dans l'ordre des numéros de compétence.
- Pas de HTML dans les leçons.

La construction échoue si une traduction, une figure, un texte de remplacement ou une correction manque, ou si les deux langues n'ont pas la même structure.

## Statuts

`draft` → `ai-reviewed` → `published`. Le passage à `ai-reviewed` demande un contrôle par un agent qui n'a pas rédigé la leçon. Mention affichée : « Relu par IA à partir des sources citées, non relu par un expert ».
