---
name: session-checkpoint
description: Enregistre l'état du projet CreativeVerse dans le dépôt pour permettre une reprise. À utiliser en fin de session, après une étape importante ou avant un changement de sujet.
---
# Point de contrôle

**Entrée** : le travail réalisé pendant la session.

1. Relever les changements réels avec `git status` et `git diff --stat`.
2. Mettre à jour `TASK_TRACKER.md` : « terminé » seulement si le résultat a été vérifié.
3. Mettre à jour `PROJECT_STATE.md` : phase, terminé, en cours, problèmes, tests exécutés avec leur résultat, prochaine tâche précise.
4. Ajouter les décisions à `DECISIONS_LOG.md`. Une décision validée se remplace par une nouvelle entrée.
5. Compléter `SOURCE_REGISTER.md` si des sources ont été étudiées.
6. Vérifier les liens internes et l'absence de secret.
7. Commiter, puis pousser vers `origin` (D-017). Si le push échoue, le dire clairement : le travail n'est alors disponible que sur cet appareil. Ne jamais forcer le push.

**Livrable** : résumé de reprise de cinq lignes au plus, avec les tests non exécutés.
