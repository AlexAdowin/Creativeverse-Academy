---
name: new-lesson
description: Méthode complète pour rédiger une leçon CreativeVerse, des sources au commit. À utiliser quand l'utilisateur demande une nouvelle leçon ou la suite d'un module.
---
# Rédiger une leçon

**Entrée** : une compétence `DRW-xx`. Sans précision, prendre la prochaine tâche de `PROJECT_STATE.md`.

## 1. Sources
- Lire la ligne de la compétence dans `docs/pedagogy/COMPETENCY_FRAMEWORK.md`, puis `CONTENT_QUALITY_STANDARD.md`.
- `python3 tools/fetch_sources.py`, puis chercher et lire les passages utiles dans `.sources/`. Ajouter toute nouvelle page au script et au registre.
- Aucune affirmation de mémoire : une source lue, un calcul, ou la mention « choix de l'académie ».

## 2. Figures
- Un script `tools/build_<lecon>_figures.py` calcule tout et contrôle sa géométrie dans `check()`. Réutiliser les fonctions des scripts existants.
- Version `.narrow.svg` pour téléphone. Le `viewBox` commence par `0 0`.
- **Regarder l'image rendue** : `firefox --headless --screenshot`. Un calcul juste peut donner un dessin illisible.

## 3. Texte
- Même structure que la leçon précédente du module, `fr.md` et `en.md` en `draft`, écrits chacun naturellement.
- Refaire mentalement la démonstration dans un logiciel : calque actif, ordre des calques, ordre de remplissage, coordonnées depuis la gauche et le haut.
- Les critères portent sur le travail **avant** correction et ne doivent pas être remplis d'office.
- Chaque correction règle vraiment le problème, dans le bon ordre.
- Le dernier exercice sert le projet personnel et la réalisation du module.

## 4. Exercice interactif, s'il apporte plus que la figure
- Calcul dans `web/lib/<id>.ts`, affichage dans `web/components/<id>.tsx`, textes dans `web/lib/i18n.ts` (fr et en), identifiant dans `web/lib/interactives.ts` et `web/components/interactive.tsx`.
- Souris, doigt et clavier. Les nombres affichés sont ceux de la leçon, et un test le vérifie.
- Rien ne doit donner la réponse (position d'un curseur, nombre visible). Chaque message doit rester vrai pour tous les réglages.
- Test dans `web/tests/<id>.test.ts` et parcours dans `web/e2e/<id>.journey.mjs`.
- Voir un brouillon : `SHOW_DRAFTS=1 npm run dev`. Regarder les captures sur ordinateur et sur téléphone : les tests ne voient pas un dessin faux.

- Si l'exercice 1 peut se faire dans l'atelier : ajouter son point de départ et ses mesures dans `web/lib/studio/exercises.ts`, ses étapes dans `text.ts`, et rejouer les étapes de la leçon dans `web/tests/studio.test.ts`. Un critère non atteint révèle souvent une erreur de la leçon.

## 5. Relecture indépendante
- Lancer l'agent `content-quality-reviewer` sur la leçon, ses figures et les textes de l'exercice. Demander un recalcul, le contrôle des sources et la faisabilité pour un débutant.
- Traiter chaque constat, puis passer les deux fichiers à `ai-reviewed`.

## 6. Contrôles
- Dans `web/` : `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, `npm run e2e`.
- Mettre à jour les listes de leçons dans `web/tests/content.test.ts`.

## 7. Documentation et envoi
- `path.yaml`, référentiel, registre des sources, carte du parcours, glossaire.
- Terminer par `/session-checkpoint`.

**Livrable** : leçon bilingue relue et poussée, avec la liste de ce qui n'a pas été testé.
