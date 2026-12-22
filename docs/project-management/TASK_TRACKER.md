# Suivi des tâches

Statuts : à faire, en cours, bloqué, terminé.

## Phase 0

| ID | Tâche | Statut |
|---|---|---|
| T-001 | Examiner le dossier et l'environnement | Terminé |
| T-002 | Inventorier outils et MCP | Terminé |
| T-003 | Contrôler l'accès aux sources du brief | Terminé (14 entrées ; 2 refusent l'accès automatisé) |
| T-004 | Rédiger les documents de cadrage | Terminé |
| T-005 | Initialiser le dépôt Git local | Terminé |
| T-006 | Créer le dépôt GitHub et pousser | Bloqué : création par le titulaire du compte |
| T-008 | Intégrer les réponses du porteur du projet (D-011 à D-014) | Terminé |
| T-007 | Valider la phase 0 | En attente du porteur du projet |

## Phase 1 (après validation)

| ID | Tâche | Dépend de |
|---|---|---|
| T-101 | Créer les skills `resume-project` et `session-checkpoint` | T-007 |
| T-102 | Créer les trois agents pédagogiques | T-007 |
| T-103 | Lire les conditions de Drawabox, Proko et Ctrl+Paint | Q1 |
| T-104 | Rechercher les ouvrages et programmes de dessin de référence | Q1 |
| T-105 | Rédiger le rapport comparatif | T-103, T-104 |
| T-106 | Établir le graphe de compétences | T-105 |
| T-107 | Rédiger une leçon modèle en français et en anglais, et mesurer le temps passé | T-106 |
| T-108 | Faire relire la leçon par `content-quality-reviewer` | T-102, T-107 |
