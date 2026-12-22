# État du projet

Mise à jour : 2026-12-22.

| | |
|---|---|
| Phase | 1, recherche pédagogique, avec le lecteur de leçons avancé (D-016, D-018) |
| Objectif | Parcours « Dessin et illustration » sourcé, et modèle de leçon éprouvé |
| Application | Lecteur de leçons dans `web/`, utilisable en local, non déployé |
| Dépôt | `AlexAdowin/Creativeverse-Academy`, public, branche `main` |

## Terminé
- Phase 0, validée par le porteur du projet.
- Recherche comparative, référentiel de 31 compétences, carte de dix modules, standard éditorial, glossaire.
- Trois agents et trois skills.
- Leçon modèle « Construire une boîte en perspective à deux points de fuite », en français et en anglais, avec figures calculées.
- Leçon « Ombrer une couleur » (DRW-17), dans les deux langues, relue par un agent distinct.
- Leçon « Construire un cylindre avec des ellipses justes » (DRW-06), dans les deux langues, avec un cylindre à manipuler. Relue par un agent distinct ; il a recontrôlé les passages réécrits, sauf trois précisions finales.
- Leçon « Assembler des volumes pour dessiner un objet » (DRW-07), dans les deux langues, avec une anse à faire tourner. Deux sources ajoutées : Norton (B-10) et Cross (B-11). Relue par un agent distinct, puis corrigée.
- Leçon « Placer des objets dans une pièce » (DRW-08), dans les deux langues, avec un personnage à déplacer sur le sol. Relue par un agent distinct, puis corrigée. **Le module 2 est complet.**
- Leçon « Régler ses valeurs » (DRW-09), première du module 3, dans les deux langues, avec une échelle à régler à l'œil. Relue par un agent distinct, puis corrigée.
- Leçon « Séparer lumière et ombre » (DRW-10), dans les deux langues, avec une boule dont on déplace la lumière. Relue par un agent distinct, puis corrigée.
- Leçon « Modeler un volume sans contour » (DRW-11), dans les deux langues, avec trois plans de gris à régler sur une boule. Relue par un agent distinct, puis corrigée.
- Leçon « Varier les contours » (DRW-12), dans les deux langues, avec quatre bords à choisir. Relue par un agent distinct, puis corrigée. **Le module 3 est complet**, avec la nature morte comme réalisation.
- Leçon « Répartir clair et foncé » (DRW-13), première du module 4, dans les deux langues, avec une scène dont on change les gris, jusqu'à six versions à comparer et une planche PNG. Relue par un agent distinct, puis corrigée.
- Skill `/new-lesson` et parcours Firefox dans le dépôt : `npm run e2e` (D-021).
- **Atelier de dessin** dans l'application (D-022) : pinceau, gomme, pot, pipette, ellipse, calques, neuf gris, annulation, export PNG, sauvegarde dans le navigateur. Trois exercices du module 3 avec leur point de départ et des mesures automatiques, plus un dessin libre.
- Pratique entièrement numérique (D-020) : les quatre premières leçons sont converties, mesures en pixels, variante en peinture retirée. Passages convertis relus par un agent distinct.
- Lecteur de leçons bilingue : parcours, leçons, boîte à manipuler, auto-évaluation avec corrections, seconde évaluation, progression gardée dans le navigateur, export et import.
- Vérificateur de série d'ombrage dans « Ombrer une couleur » : il mesure les écarts de T, S et V selon les seuils de la leçon et montre la série corrigée. L'apprenant répond lui-même aux critères.

## Limites connues
- Le style de l'application est provisoire : design et maquettes sont reportés (D-018).
- Les sources ont été lues par passages, pas en entier.
- Le module 8 (personnages et décors) n'a pas encore de source étudiée.
- Les compétences marquées « * » demandent une lecture complémentaire avant rédaction.
- Les seuils des leçons (10, 30 et 100 px, écarts de T et S) ne sont pas éprouvés.
- Aucun apprenant n'a encore essayé les leçons.

## Préférences du porteur du projet
- Réponses et documentation en français, simples et courtes.
- L'essentiel d'abord : contenu et outils. Design et maquettes plus tard (D-018).
- Aller au-delà des bases, avec des conseils concrets, jusqu'à des projets personnels complets.
- Faire les exercices dans l'application quand c'est possible (D-022).
- Ajouter des skills ou des outils est bienvenu s'ils améliorent le résultat. Services payants, comptes et déploiement demandent toujours un accord.
- Avancer d'une leçon à la fois, puis proposer la suivante.

## Méthode à garder
- Une leçon reste en `draft` jusqu'au rapport de l'agent relecteur et au traitement de ses constats.
- Regarder les captures et les figures : elles ont montré des défauts que les tests ne voyaient pas.
- Rejouer dans `web/tests/studio.test.ts` les exercices prévus pour l'atelier.

## Validation en attente
Aucune ne bloque la suite. Tout déploiement demande un accord.

## Non commencé
Comptes, base de données, dépôt de travaux, projet personnel dans l'application, laboratoires, mise en ligne.

## Décisions
D-015 fixe l'étendue du parcours et remplace D-003. D-018 lance le code et reporte le design. Voir [DECISIONS_LOG.md](DECISIONS_LOG.md).

## Problèmes ouverts
- Questions Q4 (mineurs) et Q5 (budget, accès gratuit ou payant) du [PRD](../product/PRD.md).
- Drawabox et Proko refusent l'accès automatisé.
- Premier poste utilisé : Ubuntu 20.04, qui n'est plus listé par Playwright, et Docker absent. À réévaluer sur chaque appareil.

## Contrôles effectués
- Prérequis du référentiel : aucun cycle, aucune référence manquante.
- Figures : alignement du coin arrière vérifié par calcul, rendu contrôlé dans Firefox.
- Sections, exercices et critères en nombre égal dans les deux langues.
- Relecture par un agent distinct : trois attributions fausses et plusieurs imprécisions trouvées, puis corrigées.
- Maquette, dans Firefox seulement : trois états de l'horizon, 400 déplacements au clavier sans valeur invalide, auto-évaluation oui/non. Souris et tactile non testés automatiquement.
- Application, le 2026-12-22 : 110 tests Vitest, ESLint, TypeScript et construction statique réussis.
- Parcours complet dans Firefox 136 (souris, clavier, largeurs 1280 et 375 px, export et import) : réussi. axe-core : aucune violation sur les cinq pages contrôlées. Des erreurs « Permission denied » viennent du pilote de test (`__bidi_args`) : la page n'en enregistre aucune.
- Vérificateur de couleurs : saisie au clavier, choix d'une couleur, erreurs, deux langues, largeurs 320, 375 et 1280 px dans Firefox. 22 680 séries justes calculées : aucune accusée à cause des arrondis d'écran.
- Leçon DRW-06 : règle du carré, huit points et alignement des ellipses vérifiés par projection 3D sur 20 000 positions, puis par un second calcul indépendant du relecteur.
- Leçon DRW-08 : formule, carrelage et tableau vérifiés par projection 3D, puis par un second calcul indépendant du relecteur. Les corrections finales n'ont pas été relues une seconde fois. Outil contrôlé dans Firefox : souris, clavier, deux langues, 320, 375 et 1280 px.
- Leçon DRW-09 : régularité de l'échelle vérifiée sur CIE L* par deux calculs indépendants. Corrections finales non relues une seconde fois.
- Leçon DRW-10 : terminateur et ombre portée vérifiés par calcul, pour 100 positions de lumière dans l'outil.
- Leçon DRW-11 : ellipses recalculées par le relecteur. Remplissage simulé au pixel, sans fuite même avec une ellipse décalée de 3 px (`tools/simulate_model_a_form_fill.py`). Tailles de pinceau calculées, non essayées. Corrections finales non relues une seconde fois.
- `npm run e2e`, le 2026-12-22 : les onze parcours réussissent dans Firefox, axe-core compris.
- Leçon DRW-12 : largeurs de pénombre recalculées par le relecteur, effet de la gomme simulé, non essayé. Corrections finales non relues une seconde fois.
- Atelier : les étapes des leçons DRW-10 à DRW-12 sont rejouées par les tests et atteignent tous les critères mesurés, dont la gomme de 200 px en 5 et en 8 passages. Doigt et stylet simulés, pas essayés avec un vrai appareil.
- Leçon DRW-13 : pourcentages et nombre de masses recalculés par le relecteur sur les 729 répartitions possibles. L'exercice 5 est rejoué dans l'atelier par un test, avec une scène simplifiée. Corrections finales non relues une seconde fois.
- Manipulations dans Krita vérifiées dans son manuel, pas dans le logiciel.
- Non testés : tactile, Chrome, Safari, lecteur d'écran (T-118).

## Prochaine tâche
1. T-112 : essai des dix leçons dans l'application par le porteur du projet.
2. T-123 : essai de l'atelier par le porteur du projet, avec un stylet ou un téléphone si possible.
3. T-122 : leçon DRW-14, « Hiérarchiser une image », qui termine le module 4. Sources : B-04 et B-05. Elle reprend les six versions de l'exercice 5 de DRW-13.
