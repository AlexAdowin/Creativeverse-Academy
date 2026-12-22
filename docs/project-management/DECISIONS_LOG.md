# Journal des décisions

Statuts : proposé, validé, remplacé. Date de toutes les entrées : 2026-12-22.

## D-001 — Dépôt GitHub
- **Problème** : héberger et sauvegarder le projet.
- **Options** : GitHub ; dépôt local seul.
- **Décision** : dépôt sur le compte GitHub `AlexAdowin`.
- **Justification** : demande explicite.
- **Conséquences** : dépôt `AlexAdowin/Creativeverse-Academy`, créé par le titulaire du compte. Il est public : tout ce qui est poussé est visible.
- **Statut** : validé.

## D-002 — Un parcours complet avant l'élargissement
- **Problème** : le périmètre initial est trop large pour une première version.
- **Options** : six écoles en parallèle ; une école complète ; un seul parcours complet.
- **Décision** : un seul parcours complet.
- **Justification** : teste au plus tôt la chaîne entière, du cours à la compétence validée.
- **Conséquences** : les autres écoles attendent le bilan du pilote.
- **Statut** : validé avec la phase 0.

## D-003 — Pilote « Fondamentaux du dessin »
- **Problème** : choisir le premier parcours.
- **Options** : dessin ; UI/UX.
- **Décision** : dessin.
- **Justification** : base de plusieurs écoles, exercices de perspective vérifiables par calcul.
- **Conséquences** : évaluation en autonomie à concevoir (D-011) ; licences de Drawabox et Proko à vérifier.
- **Statut** : remplacé par D-015.

## D-004 — Compétences partagées entre parcours
- **Problème** : plusieurs sujets se répètent d'une école à l'autre.
- **Options** : arbre strict ; graphe avec relations plusieurs-à-plusieurs.
- **Décision** : graphe.
- **Justification** : un cours de couleur unique, réutilisé partout.
- **Conséquences** : contrôle des cycles, interface de navigation à soigner.
- **Statut** : validé avec la phase 0.

## D-005 — Monolithe modulaire
- **Problème** : forme générale de l'application.
- **Options** : microservices ; frontend et API séparés ; monolithe modulaire.
- **Décision** : monolithe modulaire Next.js.
- **Justification** : taille de l'équipe et du produit.
- **Conséquences** : discipline requise sur les frontières entre modules.
- **Statut** : proposé, à trancher en phase 3.

## D-006 — PostgreSQL avec Supabase
- **Problème** : base, authentification et fichiers.
- **Options** : Supabase ; PostgreSQL managé avec Better Auth et stockage S3.
- **Décision** : Supabase, en restant sur du PostgreSQL standard.
- **Justification** : moins de services à assembler, sortie possible.
- **Conséquences** : compte externe, puis offre payante probable en production.
- **Statut** : proposé, à trancher en phase 3.

## D-007 — TypeScript 6.0
- **Problème** : la version 7.1 est publiée mais hors de la plage acceptée par `typescript-eslint` et `eslint-config-next`.
- **Options** : 7.1 sans ces outils ; 6.0 avec.
- **Décision** : 6.0.x.
- **Justification** : l'analyse statique compte davantage que la dernière version.
- **Conséquences** : à réexaminer quand ces outils accepteront la version 7.
- **Statut** : proposé.

## D-008 — Node 24
- **Problème** : Node 22, installé sur le poste, arrive en fin de vie le 2027-04-30.
- **Options** : 22 ; 24.
- **Décision** : 24.
- **Justification** : maintenu jusqu'au 2028-04-30.
- **Conséquences** : installation à prévoir sur le poste.
- **Statut** : proposé.

## D-009 — Tests navigateur
- **Problème** : Ubuntu 20.04 n'est plus dans la liste des systèmes pris en charge par Playwright.
- **Options** : mettre le poste à jour ; exécuter les tests en CI.
- **Décision** : CI d'abord, mise à jour du poste recommandée.
- **Justification** : ne bloque pas le projet.
- **Conséquences** : retour plus lent sur les tests de bout en bout.
- **Statut** : proposé.

## D-010 — Agents et skills créés au besoin
- **Problème** : douze agents et dix skills demandés.
- **Options** : tout créer maintenant ; créer par phase.
- **Décision** : par phase.
- **Justification** : des consignes techniques écrites avant le choix de la stack seraient à refaire.
- **Conséquences** : trois agents et les skills de continuité au démarrage de la phase 1.
- **Statut** : validé avec la phase 0.

## D-011 — Évaluation sans évaluateur humain
- **Problème** : l'outil doit fonctionner pour toute personne apprenant seule.
- **Options** : évaluateurs humains ; notation par IA ; preuves d'origines multiples.
- **Décision** : vérification automatique, auto-évaluation guidée et projet réalisé, avec l'origine toujours affichée.
- **Justification** : fonctionne pour tous sans prétendre qu'un programme juge une œuvre.
- **Conséquences** : une compétence purement artistique ne sera jamais affichée « Vérifiée ». Voir [EVALUATION_MODEL.md](../pedagogy/EVALUATION_MODEL.md).
- **Statut** : validé (absence d'évaluateur demandée, choix de la méthode délégué).

## D-012 — Cours sans relecteur humain
- **Problème** : garantir la qualité des cours sans expert.
- **Options** : relecture humaine ; relecture par un agent distinct ; aucune relecture.
- **Décision** : relecture par un agent distinct, mention visible et signalement d'erreur.
- **Justification** : demande du porteur du projet, avec transparence envers l'apprenant.
- **Conséquences** : risque d'erreur résiduel plus élevé (K-04).
- **Statut** : validé pour l'absence de relecteur ; proposé pour la mention et le signalement.

## D-013 — Français et anglais en parallèle
- **Problème** : langues de l'interface et des cours.
- **Options** : français d'abord ; deux langues dès le départ.
- **Décision** : deux langues dès le départ.
- **Justification** : demande du porteur du projet.
- **Conséquences** : chaque leçon et chaque correction concernent deux versions ; glossaire commun nécessaire.
- **Statut** : validé.

## D-014 — Outil personnel orienté projet
- **Problème** : finalité du produit.
- **Options** : académie avec encadrement ; outil d'autoformation pour particuliers.
- **Décision** : outil d'autoformation menant à des projets complets.
- **Justification** : demande du porteur du projet.
- **Conséquences** : objectif personnel et projet par étapes entrent dans le pilote ; plus de rôle évaluateur.
- **Statut** : validé.

## D-015 — Parcours complet « Dessin et illustration »
- **Problème** : les seuls fondamentaux du dessin ne suffisent pas à guider l'apprenant jusqu'à son projet.
- **Options** : fondamentaux seuls ; parcours complet de dix modules.
- **Décision** : parcours complet, avec construction, lumière, composition, couleur et colorimétrie, figure, décors et projet final. Chaque leçon contient des conseils et des corrections d'erreurs.
- **Justification** : demande du porteur du projet.
- **Conséquences** : contenu bien plus long à produire. Les modules sortent un par un, et le premier module complet sert de test avant les suivants.
- **Statut** : validé pour l'étendue ; proposé pour l'ordre des modules.

## D-016 — Lecteur de leçons avant la plateforme
- **Problème** : aucune interface n'existe, et deux leçons sont prêtes à être essayées.
- **Options** : attendre la phase 4 ; construire d'abord un lecteur de leçons léger.
- **Décision** : lecteur bilingue en Next.js, React, TypeScript et Tailwind CSS, pages préparées à l'avance, progression gardée dans le navigateur, sans compte ni base.
- **Justification** : utilisable tôt, léger pour le poste, base réutilisable ensuite.
- **Conséquences** : progression liée à un seul navigateur, ce que l'interface doit dire. Spécification et maquette avant le code.
- **Statut** : validé le 2026-12-22 pour les outils et la préparation. Le code attend la validation de la maquette.

## D-017 — Projet transportable
- **Problème** : continuer à tout moment sur un autre appareil, avec un autre compte Claude.
- **Options** : transférer les conversations ; tout garder dans le dépôt.
- **Décision** : le dépôt contient tout le nécessaire, et chaque point de contrôle est commité et poussé.
- **Justification** : demande du porteur du projet.
- **Conséquences** : un travail non poussé n'existe que sur un appareil. Voir le [guide](../development/DEVELOPMENT_GUIDE.md).
- **Statut** : validé.

## D-018 — Application d'abord, design plus tard
- **Problème** : la maquette attendait une validation qui bloquait le code.
- **Options** : valider le design d'abord ; construire l'application avec un style provisoire.
- **Décision** : construire l'application maintenant. Le design et les maquettes seront repris plus tard. Cette entrée lève la condition posée par D-016.
- **Justification** : demande du porteur du projet, qui veut travailler sur l'essentiel.
- **Conséquences** : les couleurs et polices sont regroupées dans `web/app/globals.css` et `web/app/fonts.ts` pour rester faciles à changer.
- **Statut** : validé.

## D-019 — Organisation technique du lecteur
- **Problème** : emplacement du code et outils de contrôle.
- **Options** : code à la racine ou dans `web/` ; npm ou pnpm ; ESLint 9 ou 10.
- **Décision** : code dans `web/`, contenus dans `content/`, npm, TypeScript 6.0, ESLint 9.
- **Justification** : npm est livré avec Node, donc rien de plus à installer sur un nouvel appareil. Les outils de contrôle de Next.js n'acceptent pas encore TypeScript 7 ni ESLint 10.
- **Conséquences** : ESLint 9 n'est plus maintenu en amont ; passer à la version 10 dès que les extensions le permettent.
- **Statut** : appliqué, modifiable.

## D-020 — Parcours entièrement numérique
- **Problème** : les premières leçons demandaient une feuille, une règle et un crayon.
- **Options** : papier et numérique au choix ; numérique seulement.
- **Décision** : toutes les leçons se pratiquent sur un logiciel. Les mesures sont en pixels, dans une image de 2800 × 2100 px pour la perspective. Aucun logiciel n'est imposé ; Krita, gratuit et documenté (S-04), sert d'exemple.
- **Justification** : demande du porteur du projet.
- **Conséquences** : les quatre leçons publiées sont converties et la variante en peinture est retirée. Les ouvrages anciens restent valables pour la géométrie et l'observation, pas pour les outils. Cette décision remplace la partie « papier » de l'hypothèse H5 du PRD.
- **Statut** : validé.

## D-021 — Skill de rédaction et parcours de navigateur dans le dépôt
- **Problème** : la méthode de rédaction et les tests Firefox n'existaient que sur un poste, alors que le projet doit se poursuivre partout (D-017).
- **Options** : tout garder en local ; Playwright avec ses navigateurs ; `puppeteer-core` avec le Firefox déjà installé.
- **Décision** : skill `/new-lesson` ; parcours dans `web/e2e/`, lancés par `npm run e2e`, avec `puppeteer-core` et `axe-core` en dépendances de développement.
- **Justification** : le porteur du projet a invité à ajouter des skills et des outils. `puppeteer-core` ne télécharge aucun navigateur, et le premier poste n'est plus pris en charge par Playwright.
- **Conséquences** : Firefox doit être installé. Rien ne s'ajoute au site publié. Chrome, Safari et le tactile restent à couvrir (T-118).
- **Statut** : appliqué, modifiable.

## D-022 — Atelier de dessin dans l'application
- **Problème** : les exercices de dessin demandaient un autre logiciel, et l'application ne pouvait rien mesurer.
- **Options** : garder un logiciel externe ; intégrer un éditeur existant ; écrire un petit atelier.
- **Décision** : petit atelier en Canvas 2D dans `web/lib/studio/`, sans nouvelle dépendance. Image de 1800 × 1200 px, huit calques au plus, gris seulement. Un point de départ et des mesures par exercice.
- **Justification** : demande du porteur du projet. Les opérations sur les pixels sont des fonctions pures : les tests rejouent les étapes des leçons.
- **Conséquences** : les dessins restent dans le navigateur (IndexedDB) et s'exportent en PNG. Une mesure réussie ne change pas le niveau de la compétence : les autres critères se jugent à l'œil. Krita reste conseillé pour les projets complets. Un outil ne s'ajoute que si une leçon le demande (K-09).
- **Statut** : validé, première version.
