# État du projet

Mise à jour : 2026-12-22.

| | |
|---|---|
| Phase | 0, cadrage |
| Objectif | Faire valider le cadrage |
| Application | Inexistante : aucun code |

## Terminé
- Examen du dossier (vide au départ), du poste et des outils.
- Documents de cadrage, brief d'origine archivé.
- Dépôt Git local, branche `main`.
- Réponses du porteur du projet intégrées, modèle d'évaluation en autonomie rédigé.

## En cours
- Publication sur GitHub. L'authentification SSH fonctionne, mais SSH ne permet pas de créer un dépôt et `gh` n'est pas installé.

## Non commencé
- Recherche pédagogique approfondie, spécification, architecture définitive, développement.
- Agents, skills et hooks : proposés, pas créés.

## Décisions
D-011, D-013 et D-014 validées ; D-001 et D-012 en partie ; D-002 à D-010 proposées. Voir [DECISIONS_LOG.md](DECISIONS_LOG.md).

## Problèmes ouverts
- Questions Q1, Q4 et Q5 du [PRD](../product/PRD.md).
- Drawabox et Proko refusent l'accès automatisé : conditions à lire dans un navigateur.
- Ubuntu 20.04 n'est plus listé par Playwright ; Docker absent.

## Tests
Aucun test logiciel : il n'y a pas de code. Contrôles effectués : accès HTTP aux sources, lecture de certaines licences, versions npm, authentification SSH à GitHub, liens internes de la documentation.

## Prochaine tâche
1. Créer le dépôt GitHub vide, puis `git push -u origin main` (T-006).
2. Obtenir la validation de la phase 0 et du pilote (Q1).
3. Après validation : T-101 et T-102.

## Validations en attente
- Phase 0 dans son ensemble.
- Pilote « Fondamentaux du dessin » (D-002, D-003).
