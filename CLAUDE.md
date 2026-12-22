# CreativeVerse Academy

Outil d'autoformation à la création numérique, ouvert à tous, en français et en anglais : cours sourcés, pratique, évaluation autonome, projets complets.
Phase actuelle et prochaine tâche : `docs/project-management/PROJECT_STATE.md`.

## Reprise de session
1. Lire `PROJECT_STATE.md`, `TASK_TRACKER.md` et `DECISIONS_LOG.md` dans `docs/project-management/`.
2. Lancer `git pull --ff-only` si rien n'est modifié localement, puis `git status` et `git log --oneline -10`.
3. Signaler les incohérences entre documents et code avant de continuer.
4. Chercher dans les fichiers avant de poser une question.

## Fin de session
Mettre à jour `PROJECT_STATE.md` et `TASK_TRACKER.md`, enregistrer les décisions, noter les tests réellement exécutés, puis commiter et pousser : le projet se poursuit sur plusieurs appareils et comptes Claude (D-017). Rien d'important ne doit rester dans la conversation ou la mémoire automatique.

## Économie de contexte
- Lire d'abord `PROJECT_STATE.md`, puis seulement les fichiers utiles à la tâche. Ne pas relire `MASTER_BRIEF.md` en entier : y chercher une section.
- Une étape = une leçon ou une fonctionnalité, terminée par `/session-checkpoint` et un commit. Ouvrir ensuite une nouvelle session.
- Filtrer les sorties longues ; les textes sources se récupèrent avec `python3 tools/fetch_sources.py` dans `.sources/`, hors Git.

## Validation requise avant
Architecture définitive, structure de base de données, installation importante, service payant, compte ou intégration externe, changement de direction produit, passage à la phase suivante, déploiement.

## Règles pédagogiques
- Aucune source, expert, programme ou certification inventé.
- Toute source utilisée figure dans `docs/pedagogy/SOURCE_REGISTER.md`. « Accessible » ne veut pas dire « vérifiée ».
- Distinguer les faits documentés des propositions pédagogiques.
- Rédiger des contenus originaux. Vérifier la licence avant toute réutilisation.
- Une leçon consultée n'est pas une compétence acquise : il faut une preuve.
- Aucun relecteur ni évaluateur humain n'est requis (D-011, D-012). Relecture par un agent distinct du rédacteur, mention « non relu par un expert » affichée.
- Toujours afficher comment une compétence a été établie : `docs/pedagogy/EVALUATION_MODEL.md`. L'IA ne valide jamais une compétence.
- Chaque parcours mène à un projet personnel complet.
- Toute la pratique est numérique (D-020) : logiciel, calques, mesures en pixels. Pas de consigne sur papier.

## Règles techniques
- Permissions vérifiées côté serveur. Masquer un élément d'interface n'est pas une protection.
- Aucun secret dans Git, dans un prompt ou dans le code frontend.
- Pas de bouton sans action, de fausse intégration ni de donnée fictive présentée comme réelle.
- Une fonctionnalité est terminée quand ses critères d'acceptation ont été vérifiés.
- Une décision validée se remplace par une nouvelle entrée du journal, jamais en silence.

## Conventions
- Échanges et documentation en français ; code et identifiants en anglais.
- Interface et cours publiés en français et en anglais, en parallèle (D-013).
- Stack du lecteur de leçons validée : Next.js, React, TypeScript, Tailwind CSS (D-016). Base de données et authentification : proposées seulement.
- Commandes, dans `web/` : `npm ci`, `npm run dev`, `npm test`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm run e2e`.
- Nouvelle leçon : suivre la skill `/new-lesson`.
- Design et maquettes reportés (D-018) : garder le style provisoire.
- Toujours mettre les chemins entre guillemets : le dossier local peut contenir une espace.

## Documentation
- `docs/product/` : vision, exigences, brief d'origine
- `docs/pedagogy/` : méthode de recherche, sources, référentiels
- `content/` : leçons en `fr.md` et `en.md`, règles dans `docs/pedagogy/CONTENT_QUALITY_STANDARD.md`
- `web/` : lecteur de leçons ; il lit `content/`, ne jamais y copier de texte de leçon
- `tools/` : scripts qui calculent les figures (`python3 tools/<script>.py`)
- `docs/design/` : design system et maquettes
- `docs/architecture/` : architecture, données, API, sécurité
- `docs/development/` : outillage et guides
- `docs/project-management/` : état, tâches, décisions, risques, roadmap
