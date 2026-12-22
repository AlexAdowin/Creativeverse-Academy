---
name: resume-project
description: Reprend le travail sur CreativeVerse à partir de la documentation du dépôt. À utiliser en début de session ou quand l'utilisateur demande où en est le projet.
---
# Reprendre le projet

**Entrée** : aucune.

1. Lancer `git fetch`. Si la branche est en retard et que rien n'est modifié localement, lancer `git pull --ff-only`. En cas de divergence ou de modifications locales, le signaler sans rien écraser.
2. Lire `PROJECT_STATE.md`, `TASK_TRACKER.md` et `DECISIONS_LOG.md` dans `docs/project-management/`.
3. Lancer `git status -sb` et `git log --oneline -10`.
4. Comparer : une tâche dite terminée a-t-elle un fichier ou un commit correspondant ? Des modifications non commitées contredisent-elles l'état annoncé ?
5. Ne pas refaire un travail terminé.

**Livrable**, en dix lignes au plus : phase, dernière tâche terminée, prochaine tâche, incohérences, validations attendues.
