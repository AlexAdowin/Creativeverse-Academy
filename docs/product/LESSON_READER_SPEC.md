# Spécification : lecteur de leçons (version 1)

Statut : réalisée dans `web/`, avec un style provisoire (D-018). Restent la CI et les essais tactile, Chrome, Safari et lecteur d'écran (T-118).

## But

Permettre à une personne de choisir une leçon, de la suivre, de pratiquer et de se corriger seule, en français ou en anglais, sans compte.

## Écrans

| Adresse | Contenu |
|---|---|
| `/fr`, `/en` | Accueil, boîte à manipuler, parcours et ses modules |
| `/fr/lecons/<id>`, `/en/lessons/<id>` | Leçon complète |
| `/fr/progression`, `/en/progress` | Leçons commencées, auto-évaluations, sauvegarde |

La maquette montre l'accueil et une leçon. La page de progression reprendra les mêmes composants.

## Exigences et critères d'acceptation

**L1. Suivre une leçon**
- Les leçons viennent de `content/`, sans copie du texte dans le code.
- Seuls les statuts `ai-reviewed` et `published` s'affichent, avec la mention de relecture.
- La construction du site échoue si une leçon existe dans une seule langue, si un en-tête est invalide ou si une figure manque.

**L2. Changer de langue**
- Le changement garde la même leçon et la progression.
- La langue de la page est déclarée aux lecteurs d'écran.

**L3. Explorer le parcours**
- Les dix modules sont visibles ; ceux sans leçon sont marqués « En préparation » et ne sont pas cliquables.
- Un prérequis non pratiqué est signalé, sans bloquer l'accès.

**L4. S'auto-évaluer**
- Chaque critère accepte oui ou non. Un « non » affiche la correction correspondante.
- Aucune note. Le résultat indique ce qui reste à corriger.
- Une seconde évaluation est proposée après quelques jours, sans montrer la première avant la fin.
- Lire une leçon donne « Découverte », jamais un acquis ([modèle](../pedagogy/EVALUATION_MODEL.md)).

**L5. Garder sa progression**
- Elle est enregistrée dans le navigateur, et l'interface le dit.
- Elle s'exporte dans un fichier et s'importe sur un autre appareil. Un fichier invalide est refusé sans perte des données présentes.
- Un bouton permet de tout effacer, après confirmation.

**L6. Manipuler**
- La boîte se manipule à la souris, au doigt et au clavier.
- Les exercices interactifs ne se chargent que sur les pages qui les utilisent.
- Sans JavaScript, la leçon et ses figures restent lisibles.

**L7. Accessibilité et confort**
- WCAG 2.2 niveau AA, contrôle automatique et parcours complet au clavier.
- Sur téléphone, les étapes d'une figure s'affichent l'une sous l'autre, pour garder des lettres lisibles.

## Hors de cette version

Comptes, dépôt de travaux, projet personnel, portfolio, assistant IA, administration, diagnostic de niveau.

## Contenu préparé

- Relier chaque critère à sa correction dans les fichiers de leçon.
- Fournir les étapes de la figure 1 séparément.
- Permettre d'insérer un exercice interactif à un endroit précis d'une leçon.

## Technique

- Next.js en export statique : pages préparées à l'avance, aucun serveur à maintenir.
- React, TypeScript 6.0 strict, Tailwind CSS 4. Validation des en-têtes avec Zod.
- Boîte en SVG plutôt qu'en Canvas : plus nette, et accessible au clavier et aux lecteurs d'écran. Canvas servira aux exercices de dessin libre.
- Tests : Vitest pour la géométrie, la progression et les contenus ; Playwright dans la CI.
- Aucun hébergement avant votre accord.

## Étapes de réalisation

1. Socle, lecture des contenus et contrôles de construction.
2. Accueil et page de leçon dans les deux langues.
3. Auto-évaluation, progression, export et import.
4. Boîte interactive, tests complets, contrôle d'accessibilité.

Chaque étape finit par des tests, un commit et un point de contrôle.
