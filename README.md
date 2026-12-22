# CreativeVerse Academy

Outil d'autoformation à la création numérique, ouvert à toute personne qui veut apprendre et réaliser ses propres projets : illustration, animation, UI/UX, graphisme, 3D et motion design. En français et en anglais.

**État : premières leçons utilisables en local.** L'application contient dix leçons bilingues, un atelier de dessin en gris, l'auto-évaluation et le suivi de progression. Il n'est pas en ligne, et son apparence est provisoire.

## Lancer l'application

Avec Node.js 22.12 ou plus récent :

```bash
cd web
npm ci
npm run dev
```

Puis ouvrir <http://localhost:3000>.

## Reprendre le travail sur un autre appareil

Cloner le dépôt, ouvrir Claude Code dans le dossier, puis taper `/resume-project`. Détails : [guide de développement](docs/development/DEVELOPMENT_GUIDE.md).

## Par où commencer

| Document | Contenu |
|---|---|
| [État du projet](docs/project-management/PROJECT_STATE.md) | Où en est le travail, prochaine tâche, validations attendues |
| [Vision produit](docs/product/PRODUCT_VISION.md) | Ce que l'on construit, pour qui, et ce que l'on ne fait pas |
| [Exigences](docs/product/PRD.md) | Exigences, périmètre proposé, hypothèses, questions ouvertes |
| [Carte du parcours](docs/pedagogy/CURRICULUM_MAP.md) | Les dix modules « Dessin et illustration » |
| [Première leçon](content/drawing-illustration/construction/two-point-box/fr.md) | Leçon modèle, aussi [en anglais](content/drawing-illustration/construction/two-point-box/en.md) |
| [Maquette](docs/design/mockups/index.html) | Accueil et leçon, à ouvrir dans un navigateur après clonage |
| [Spécification du lecteur](docs/product/LESSON_READER_SPEC.md) | Exigences de l'application |
| [Stratégie de recherche](docs/pedagogy/RESEARCH_STRATEGY.md) | Méthode de construction des cursus |
| [Registre des sources](docs/pedagogy/SOURCE_REGISTER.md) | Sources, statut de vérification, conditions de réutilisation |
| [Modèle d'évaluation](docs/pedagogy/EVALUATION_MODEL.md) | Comment progresser et prouver ses acquis sans évaluateur |
| [Architecture](docs/architecture/SYSTEM_ARCHITECTURE.md) | Proposition technique, non validée |
| [Roadmap](docs/project-management/ROADMAP.md) | Phases et critères de sortie |
| [Suivi des tâches](docs/project-management/TASK_TRACKER.md) | Tâches faites et à faire |
| [Décisions](docs/project-management/DECISIONS_LOG.md) | Décisions proposées et validées |
| [Risques](docs/project-management/RISKS.md) | Risques techniques, pédagogiques et produit |
| [Outillage Claude Code](docs/development/CLAUDE_CODE_SETUP.md) | Agents, skills, MCP, hooks et mémoire proposés |
| [Brief d'origine](docs/product/MASTER_BRIEF.md) | Demande initiale, conservée telle quelle |
