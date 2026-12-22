# État du projet

Mise à jour : 2026-12-22.

| | |
|---|---|
| Phase | 1, recherche pédagogique |
| Objectif | Parcours « Dessin et illustration » sourcé, et modèle de leçon éprouvé |
| Application | Inexistante : aucun code applicatif |
| Dépôt | `AlexAdowin/Creativeverse-Academy`, public, branche `main` |

## Terminé
- Phase 0, validée par le porteur du projet.
- Recherche comparative, référentiel de 31 compétences, carte de dix modules, standard éditorial, glossaire.
- Trois agents et deux skills de continuité.
- Leçon modèle « Construire une boîte en perspective à deux points de fuite », en français et en anglais, avec figures calculées.
- Leçon « Ombrer une couleur » (DRW-17), dans les deux langues, relue par un agent distinct.

## Limites connues
- Les sources ont été lues par passages, pas en entier.
- Le module 8 (personnages et décors) n'a pas encore de source étudiée.
- Les compétences marquées « * » demandent une lecture complémentaire avant rédaction.
- Les seuils de 3 et 10 mm de la leçon modèle ne sont pas éprouvés.
- Aucun apprenant n'a encore essayé les leçons.

## Validation en attente
- [Maquette](../design/mockups/index.html), [spécification](../product/LESSON_READER_SPEC.md) et [design system](../design/DESIGN_SYSTEM.md) du lecteur de leçons. Ne rien installer ni coder avant l'accord du porteur du projet. Les outils (D-016) sont validés.

## Non commencé
Spécification, architecture définitive, développement, laboratoires.

## Décisions
D-015 fixe l'étendue du parcours et remplace D-003. Voir [DECISIONS_LOG.md](DECISIONS_LOG.md).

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
- Aucun test logiciel : il n'y a pas d'application.

## Prochaine tâche
1. T-112 : essai de la leçon modèle par le porteur du projet.
2. T-115 : socle du lecteur, dès que la maquette est validée.
