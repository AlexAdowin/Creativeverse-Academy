# Exigences produit (version de cadrage)

Statut : ébauche de phase 0. Les user stories et les critères d'acceptation détaillés relèvent de la phase 2.

## 1. Analyse critique du brief

**Le périmètre dépasse largement une première version.** Six écoles, huit laboratoires, un assistant IA, un portfolio et une communauté représentent plusieurs produits. Construire tout en largeur donnerait beaucoup d'écrans et peu d'apprentissage réel.

**Le contenu coûte plus cher que le logiciel.** Le brief cite environ 70 sujets. Chacun demande recherche, rédaction, illustrations, exercices et relecture. C'est le chemin critique du projet.

**L'évaluation créative a besoin de personnes.** Un algorithme peut mesurer la convergence de lignes de perspective ou un ratio de contraste. Il ne peut pas juger de façon fiable un personnage ou une animation. Sans évaluateurs, la promesse de compétences validées ne tient pas.

**La hiérarchie du brief ne peut pas être un arbre strict.** Color Theory et Typography figurent dans plusieurs écoles, comme Composition et Rigging. Un arbre obligerait à dupliquer ces cours. Les compétences doivent être partagées entre parcours.

## 2. Périmètre proposé pour le pilote

Un seul parcours complet, « Fondamentaux du dessin », de la découverte à la validation d'une compétence.

Pourquoi celui-ci :
- il sert de base à l'illustration, au concept art et à une partie de l'animation ;
- la perspective et le contrôle du trait se prêtent à des exercices vérifiables par calcul ;
- il oblige à traiter tôt le point le plus difficile, l'évaluation humaine.

Limite : la licence de Drawabox et celle de Proko restent à vérifier. L'alternative est « Fondamentaux UI/UX », mieux couverte par des sources ouvertes (W3C WAI), mais moins transférable aux autres écoles.

## 3. Exigences et priorités

| ID | Exigence | Priorité |
|---|---|---|
| R-01 | Compte, session, profil | Pilote |
| R-02 | Rôles vérifiés côté serveur | Pilote |
| R-03 | Explorer une école, un parcours, ses prérequis | Pilote |
| R-04 | Suivre une leçon : texte, images, références | Pilote |
| R-05 | Progression persistante, distincte de la maîtrise | Pilote |
| R-06 | Soumettre un travail, conserver les tentatives | Pilote |
| R-07 | Évaluer avec une grille de critères et commenter | Pilote |
| R-08 | Valider une compétence à partir de preuves | Pilote |
| R-09 | Contenu : brouillon, relecture, publié | Pilote |
| R-10 | Sources reliées aux leçons | Pilote |
| R-11 | Un laboratoire : Perspective Lab | Pilote |
| R-12 | Tableau de bord : reprendre, travaux en attente | Pilote |
| R-13 | Notes personnelles | Après pilote |
| R-14 | Portfolio public | Après pilote |
| R-15 | Interface d'administration complète | Après pilote |
| R-16 | Autres écoles, autres laboratoires | Après pilote |
| R-17 | Assistant pédagogique | Après pilote : il a besoin d'un corpus validé |
| R-18 | Espace communautaire | À réévaluer : la modération est une charge permanente |

Exigences transversales dès le pilote : WCAG 2.2 niveau AA, usage mobile pour la lecture, contrôle des fichiers téléversés, export et suppression des données personnelles.

## 4. Hypothèses à vérifier

- H1 : l'interface et les cours sont d'abord en français.
- H2 : le public est majeur. Accueillir des mineurs ajoute des obligations.
- H3 : une petite équipe, peut-être une seule personne, porte le projet.
- H4 : quelques évaluateurs humains sont disponibles pour le pilote.
- H5 : les apprenants pratiquent dans leurs propres outils (papier, Krita, Blender) et téléversent leurs travaux.

## 5. Questions ouvertes

| ID | Question | Bloque |
|---|---|---|
| Q1 | Le pilote « Fondamentaux du dessin » convient-il ? | Phase 1 |
| Q2 | Qui relit les cours et évalue les travaux ? | Publication du pilote |
| Q3 | Cours d'abord en français, ou bilingues dès le départ ? | Phase 1 |
| Q4 | Des mineurs seront-ils acceptés, et dans quels pays ? | Phase 2 |
| Q5 | Budget mensuel d'hébergement et modèle économique ? | Phase 3 |
