---
id: objects-in-space
lang: fr
title: Placer des objets dans une pièce
competency: DRW-08
level: intermediate
prerequisites: [DRW-05]
status: ai-reviewed
sources: [B-06, B-10, S-04]
---

# Placer des objets dans une pièce

Une armoire minuscule, une chaise géante, une table qui flotte : ces erreurs viennent presque toujours de l'échelle. Cette leçon vous apprend à la calculer en pixels, puis à dessiner un coin de pièce avec ses meubles.

## Objectifs

À la fin, vous saurez :

- donner à chaque objet la bonne taille selon sa place au sol ;
- construire un carrelage en perspective ;
- dessiner un coin de pièce meublé, avec des dimensions réelles ;
- repérer un objet qui flotte ou qui n'est pas à l'échelle.

## Matériel

Un logiciel de dessin avec des calques, un outil ligne droite et des règles en pixels. Krita est gratuit et convient. Créez une image de **2800 × 2100 px**, à la souris ou à la tablette. Prenez un calque pour les murs, un pour le carrelage et un par meuble. Une calculatrice est utile.

## Le geste clé

**Mesurez la distance entre le pied de l'objet et l'horizon : elle donne l'échelle.**

## Comprendre

L'horizon est à la hauteur de votre œil. Pour une personne debout, prenons **160 cm**. Partout où un objet touche le sol, la distance entre son pied et l'horizon représente donc ces 160 cm.

![Deux groupes de trois personnes sur le même sol. Dans A, l'horizon passe au niveau des yeux de toutes. Dans B, les deux personnes du fond sont trop grandes et semblent géantes.](fig-1-scale.svg)

Dans **A**, l'horizon coupe tout le monde à la même hauteur : les trois personnes ont la même taille et marchent sur le même sol. Dans **B**, les deux du fond ne respectent pas cette règle : elles semblent géantes.

Le calcul est simple :

**hauteur dans l'image = distance du pied à l'horizon × hauteur réelle ÷ 160**

Exemple : une table de 75 cm a son pied à 640 px sous l'horizon. Elle mesure 640 × 75 ÷ 160 = 300 px de haut.

Si l'œil est plus bas, remplacez 160 par sa hauteur : environ 120 cm pour une personne assise. *(Ces deux hauteurs sont des choix de l'académie ; mesurez la vôtre.)*

<!-- interactive: floor-scale -->

## Démonstration

![Quatre étapes : le coin de la pièce et ses murs, le carrelage, les emplacements au sol avec leurs hauteurs, puis la pièce meublée.](fig-2-steps.svg)

Placez l'horizon à 800 px du haut, V1 et V2 sur les bords gauche et droit, et M au milieu.

1. **Les murs.** Le coin de la pièce est sous M, à 400 px sous l'horizon, donc à 1200 px du haut. Le plafond est à 250 cm : 400 × 250 ÷ 160 = 625 px au-dessus du coin. Depuis V2, tracez une ligne par le coin du sol et prolongez-la vers la gauche : c'est le bas du mur gauche. Faites de même avec V1 vers la droite, puis pour le plafond.
2. **Le carrelage.** Tracez une horizontale à 800 px sous l'horizon, donc à 1600 px du haut. À partir de la verticale de M, placez-y un point tous les 350 px, des deux côtés. Reliez chaque point à V1 et à V2, en prolongeant les lignes vers l'avant et en les arrêtant aux murs. Chaque carreau est un carré d'environ 50 cm de côté : sur cette ligne, 350 px valent 350 × 160 ÷ 800 = 70 cm, sa diagonale.
3. **Les emplacements et les hauteurs.** Comptez les carreaux du tableau pour dessiner chaque emplacement au sol. Élevez une verticale depuis le coin le plus proche de vous et calculez sa hauteur.
4. **Les meubles.** Depuis le haut de cette verticale, visez V1 et V2. Élevez les verticales des coins gauche et droit : elles s'arrêtent sur ces lignes. Pour la table et le tabouret, fermez le dessus : du haut gauche vers V2, du haut droit vers V1. Remplissez enfin les faces visibles d'une couleur opaque : le meuble cache alors le sol, les murs et les meubles des calques placés dessous.

| Meuble | Emplacement, en carreaux | Coin proche, sous l'horizon | Hauteur réelle | Hauteur dans l'image |
|---|---|---|---|---|
| **1**, armoire | 2 de long, 1 de profondeur, contre le mur gauche, à 3 du coin | 640 px | 200 cm | 800 px |
| **2**, table | 2 sur 2, à 2 du mur gauche et 1 du mur droit | 711 px | 75 cm | 333 px |
| **3**, tabouret | 1 sur 1, à 3 du mur gauche et 4 du mur droit | 914 px | 45 cm | 257 px |

**Le contrôle caché dans la construction :** l'armoire dépasse l'horizon, car elle est plus haute que votre œil. La table et le tabouret restent dessous. Si un meuble passe du mauvais côté, sa hauteur est fausse.

## Conseils

- **Un objet posé sur un autre garde l'échelle du sol.** Pour une lampe posée au centre de la table, cherchez le point du sol juste en dessous, puis mesurez depuis ce point.
- **Gardez les meubles au centre.** Restez entre 600 et 2200 px depuis la gauche : au-delà, votre regard devrait tourner et les boîtes se déforment. Recadrez à la fin.
- **Dessinez les meubles du plus loin au plus proche, un par calque.** Une fois ses faces remplies, le plus proche cache les autres.
- **Verrouillez le calque du carrelage et baissez son opacité.** Vous en aurez besoin jusqu'à la fin.
- **Retournez l'affichage en miroir pour contrôler.** Une erreur que votre œil ne voyait plus ressort souvent. Dans Krita, c'est la touche M. *(Choix de l'académie.)*

## Erreurs fréquentes

| Ce que vous voyez | Cause probable | Correction |
|---|---|---|
| Un meuble du fond semble géant | Vous avez copié la taille d'un meuble proche | Recalculez sa hauteur avec la distance de son propre pied |
| Un meuble flotte | Son emplacement ne suit pas le carrelage | Redessinez d'abord sa trace au sol |
| Un meuble semble tourné autrement que la pièce | Ses arêtes visent d'autres points | Reprenez V1 et V2 |
| La pièce semble étirée sur les côtés | Les meubles sont trop loin du milieu | Rapprochez-les du centre et recadrez |

## Exercices

**1. De base.** Construisez la pièce de la démonstration avec ses trois meubles.

**2. Si vous bloquez.** Faites seulement le carrelage. Dressez ensuite cinq poteaux de 100 cm à cinq endroits, et calculez la hauteur de chacun.

**3. À l'œil.** Ajoutez une personne de 170 cm debout dans la pièce, sans calculer. Vérifiez ensuite avec la formule. Copiez aussi le tabouret près du coin de la pièce, sans le réduire : dites ce qui cloche, puis corrigez sa taille.

**4. Pour aller plus loin.** Refaites la même pièce vue par une personne assise : remplacez 160 par 120 dans tous les calculs. Le coin de la pièce passe à 300 px sous l'horizon. Pour le carrelage, tracez l'horizontale à 600 px sous l'horizon au lieu de 800, et gardez un point tous les 350 px. Les coins proches des meubles passent à 480, 533 et 686 px. Pour contrôler : les hauteurs dans l'image restent 800, 333 et 257 px.

**5. Pour votre projet.** Dessinez un coin du lieu de votre idée avec au moins trois meubles ou objets. Transformez les boîtes en vrais meubles : portes, tiroirs, pieds. **Gardez cette image : c'est la réalisation du module.**

## Vérifier seul

Prenez la pièce de l'exercice 1, puis répondez par oui ou par non.

- [ ] La hauteur de chaque meuble suit la formule, à 10 px près.
  > Mesurez de nouveau la distance du coin proche à l'horizon, puis recalculez cette hauteur.
- [ ] Les lignes du carrelage, prolongées, passent à moins de 30 px de V1 ou de V2.
  > Refaites la ligne qui s'écarte, depuis son point sur l'horizontale à 800 px.
- [ ] Chaque meuble occupe le bon nombre de carreaux.
  > Affichez le carrelage, recomptez depuis les deux murs, puis redessinez la trace au sol.
- [ ] Parmi les trois meubles, seule l'armoire dépasse l'horizon.
  > Recalculez la hauteur du meuble qui passe du mauvais côté.
- [ ] Les meubles proches cachent ceux qui sont derrière.
  > Remplissez les faces, puis changez l'ordre des calques : le plus proche se place au-dessus.

Un « non » ? Corrigez ce seul meuble. Il n'y a pas de note.

*Les seuils de 10 et 30 px sont des choix de l'académie, à ajuster après les premiers essais.*

## Seconde évaluation

Dans quelques jours, meublez une nouvelle pièce avec trois autres objets dont vous connaissez les dimensions, sans relire la leçon. Contrôlez-la, puis comparez avec la première.

## Références

- G. A. Storey, *The Theory and Practice of Perspective* (B-06) : chapitre XXIV pour un carrelage à 45 degrés, XXV à XXVIII pour l'échelle des hauteurs selon la distance, LXVI pour une pièce vue en angle. [Texte intégral](https://www.gutenberg.org/ebooks/20165), en anglais.
- Dora M. Norton, *Freehand Perspective and Sketching*, 1909 (B-10) : chapitre XXXIII pour la taille d'un tabouret placé dans une pièce, XXXIV pour l'angle de vue, à garder sous 60 degrés. [Texte numérisé](https://archive.org/details/freehandperspec00nortgoog), en anglais.
- Manuel de Krita (S-04), en anglais : [vue en miroir, règles et repères](https://docs.krita.org/en/reference_manual/main_menu/view_menu.html).
- La formule de la hauteur, le carrelage et les mesures du tableau ont été vérifiés par calcul avec une projection en trois dimensions.

---
*Relu par IA à partir des sources citées, non relu par un expert.*
