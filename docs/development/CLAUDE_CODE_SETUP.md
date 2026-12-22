# Outillage Claude Code

Statut : trois agents pédagogiques et trois skills (`resume-project`, `session-checkpoint`, `new-lesson`) créés le 2026-12-22 ; le reste est proposé. Formats vérifiés dans la documentation officielle le 2026-12-22 : [sous-agents](https://code.claude.com/docs/en/sub-agents), [skills](https://code.claude.com/docs/en/skills), [mémoire](https://code.claude.com/docs/en/memory), [hooks](https://code.claude.com/docs/en/hooks).

## Agents

Les douze agents du brief sont conservés comme cible, mais créés au moment où ils servent. Un agent écrit avant que la stack soit choisie contiendrait des consignes à refaire.

| Agent | Création | Accès |
|---|---|---|
| `pedagogical-researcher` | Phase 1 | Lecture, web, écriture dans `docs/pedagogy` |
| `curriculum-designer` | Phase 1 | Lecture, écriture dans `docs/pedagogy` |
| `content-quality-reviewer` | Phase 1 | Lecture et web, sans écriture |
| `product-manager` | Phase 2 | Lecture, écriture dans `docs/product` |
| `software-architect` | Phase 3 | Lecture, écriture dans `docs/architecture` |
| `ui-ux-designer` | Phase 3 | Lecture, écriture dans `docs/design` |
| `security-reviewer` | Phase 3 | Lecture, sans écriture |
| `frontend-developer`, `backend-developer`, `qa-engineer` | Phase 4 | Code et tests |
| `devops-engineer` | Phase 4 | CI et configuration |
| `creative-tools-engineer` | Premier laboratoire | Code des laboratoires |

Le champ `tools` restreint les outils disponibles, pas les dossiers. Les limites par dossier seront des consignes, à compléter par un hook si une garantie devient nécessaire.

Règle : l'agent qui produit ne valide pas. Sans relecteur humain (D-012), `content-quality-reviewer` devient le contrôle principal des cours. Les relecteurs n'ont pas d'outil d'écriture.

## Skills

| Skill | Création | Remarque |
|---|---|---|
| `resume-project`, `session-checkpoint` | Après validation de la phase 0 | Continuité |
| `research-curriculum`, `review-content` | Phase 1 | |
| `new-lesson` | Créé (D-021) | Méthode complète, des sources au commit. Remplace `create-lesson` |
| `create-learning-path` | Au prochain parcours | |
| `test-feature`, `review-ui` | Phase 4 | |
| `release-check` | Phase 8 | |
| `review-architecture` | À réexaminer | Redondant avec l'agent `software-architect` |

## MCP

| Outil | Constat | Avis |
|---|---|---|
| Recherche web | Disponible | Suffit pour la phase 1 |
| GitHub | Le connecteur installé échoue à se connecter | Inutile pour l'instant : Git par SSH fonctionne, `gh` couvrira les pull requests |
| Context7 (`@upstash/context7-mcp`) | Non installé | À évaluer en phase 3 |
| Playwright (`@playwright/mcp`) | Non installé | À évaluer en phase 4, sous réserve de la compatibilité du poste |
| Supabase | Non installé | Seulement si Supabase est retenu, sur une base de développement |
| Figma | Demande une autorisation | Seulement si vous utilisez Figma |

Des connecteurs personnels (messagerie, agenda, fichiers, notes) sont accessibles dans la session. Le projet n'en a pas besoin et ils n'ont pas été utilisés.

## Hooks proposés

| Moment | Action | Création |
|---|---|---|
| Avant écriture | Refuser la modification des fichiers `.env*` et des clés | Avant le premier code |
| Avant commit | Détecter les secrets | Avant le premier code |
| Après écriture | Formater le fichier modifié | Phase 4 |

La vérification des types et les tests iront dans la CI et le pré-commit, pas après chaque modification.

## Mémoire

| Support | Rôle |
|---|---|
| `CLAUDE.md` | Règles permanentes, moins de 200 lignes |
| `docs/` | Source de vérité |
| `PROJECT_STATE.md` | Point de reprise |
| Mémoire automatique | Préférences et rappels, hors dépôt, jamais seule source |

Tout est versionné : `git log` garde l'historique même si un fichier d'état n'est pas à jour.
