---
id: assemble-volumes
lang: fr
title: Assembler des volumes pour dessiner un objet
competency: DRW-07
level: beginner
prerequisites: [DRW-05, DRW-06]
status: ai-reviewed
sources: [B-07, B-10, B-11, S-04]
---

# Assembler des volumes pour dessiner un objet

Une lampe, une casserole, une table : presque tous les objets de la maison sont faits de boîtes et de cylindres. Cette leçon vous apprend à les reconnaître, puis à les assembler sans qu'ils flottent ou se décalent.

## Objectifs

À la fin, vous saurez :

- décomposer un objet courant en deux à cinq volumes simples ;
- reporter ses proportions dans votre image avec une seule échelle ;
- empiler des volumes sur un même axe ;
- attacher une anse ou un manche au bon endroit.

## Matériel

Un logiciel de dessin avec des calques, un outil ligne droite et des règles en pixels. Krita est gratuit et convient. Créez une image de **2800 × 2100 px**, à la souris ou à la tablette. Prenez un calque par volume. Il vous faut aussi un petit objet simple et de quoi le mesurer.

## Le geste clé

**Placez d'abord les grands volumes, et ceux qui s'empilent sur un même axe. Les détails viennent à la fin.**

## Comprendre

![Trois objets. A, une casserole : un cylindre et une boîte allongée. B, une brique de jus : une boîte et un toit. C, une table : un plateau et des pieds.](fig-3-objects.svg)

| Objet | Volumes |
|---|---|
| **A**, casserole | 1, un cylindre bas ; 2, une boîte allongée pour le manche |
| **B**, brique de jus | 1, une boîte ; 2, un toit à deux pentes |
| **C**, table | 1, une boîte très plate ; 2 à 4, des boîtes hautes et fines. Le quatrième pied est caché |

Pour trouver les volumes d'un objet, posez-vous trois questions :

1. **Quel est le plus grand volume ?** C'est lui que vous dessinez en premier.
2. **Qu'est-ce qui est posé dessus ou dessous ?** Ces volumes partagent souvent le même axe.
3. **Qu'est-ce qui dépasse sur le côté ?** Anse, manche et bec s'ajoutent après le corps.

Un volume qui s'élargit ou se resserre, comme un abat-jour, est un **cône coupé** : deux ellipses de tailles différentes sur un même axe.

## Une seule échelle

Placez l'objet sous **M**, le milieu de V1 et V2. Son axe est alors une verticale, et **O** est le centre d'un de ses niveaux. Deux directions gardent la même échelle :

- les hauteurs, mesurées **sur l'axe** ;
- les largeurs, mesurées **sur l'horizontale qui passe par O**.

Vous pouvez donc mesurer un vrai objet à la règle et reporter ses mesures. Choisissez une échelle : par exemple, 1 cm sur l'objet devient 30 px dans l'image. Partout ailleurs, la perspective change les longueurs : ne mesurez pas.

Pour un cylindre, le rayon va de O à **K** et à **L**. Pour construire son carré, divisez le rayon par 0,7 : vous obtenez la distance de O à C et à E. Pour un socle carré, la distance de O à **C** ou à **E** vaut sept dixièmes du côté. Cette règle ne vaut pas pour une base rectangulaire : ses coins ne sont pas sur l'horizontale de O.

## Démonstration

![Quatre étapes : l'axe et ses quatre niveaux, le socle carré, le pied et l'abat-jour en transparence, puis la lampe terminée.](fig-1-steps.svg)

Dessinez cette lampe avec V1 et V2 sur les bords gauche et droit de l'image, et l'horizon à 300 px du haut. Sur la figure, V1 et V2 sont hors du cadre.

| Niveau | Sous l'horizon | De chaque côté de l'axe |
|---|---|---|
| **O1**, haut de l'abat-jour | 350 px | 160 px |
| **O2**, bas de l'abat-jour | 620 px | 280 px |
| **O3**, dessus du socle | 1000 px | 280 px |
| **O4**, dessous du socle | 1080 px | 280 px |

1. **L'axe.** Tracez une verticale sous M. Marquez les quatre niveaux, puis leurs largeurs.
2. **Le socle.** Au niveau O3, les extrémités sont les coins C et E. Avec l'outil ligne, partez de V1, passez par C et prolongez. Faites de même avec V2 et E : les lignes se croisent en A, sur l'axe. Tracez ensuite C vers V2 et E vers V1 pour trouver G. Recommencez au niveau O4 : vous obtenez D et F sur les côtés, B à l'avant et J à l'arrière. Reliez A à B, C à D et E à F par des verticales.
3. **Le pied et l'abat-jour.** Pour l'abat-jour, les largeurs du tableau donnent K et L. Il vous faut aussi le carré : placez C et E à 230 px de l'axe au niveau O1, à 400 px au niveau O2, puis construisez-le comme le socle. Tracez chaque ellipse par ses huit points. Reliez les deux ellipses par deux droites qui les touchent sans les couper. Pour le pied, dessinez un cylindre fin, de 40 px de rayon, entre O3 et O2. Ses ellipses sont trop petites pour huit points : tracez-les à main levée, hautes d'environ 60 px en O3 et 35 px en O2.
4. **Le tri.** Repassez ce qui se voit. L'abat-jour cache le haut du pied, et le pied cache une partie du socle.

**Le contrôle caché dans la construction :** A, B et G tombent sur l'axe sans que vous l'ayez décidé. Si l'un d'eux s'en écarte, une ligne ou une largeur est fausse.

## Attacher une anse

<!-- interactive: mug-handle -->

![Deux tasses. Sur A, les deux attaches de l'anse sont sur une même verticale, dans l'alignement du centre O. Sur B, elles sont décalées et l'anse paraît tordue.](fig-2-handle.svg)

L'anse est dans l'alignement du centre, comme un rayon de roue. Dessinez d'abord la tasse entière, sans anse. Puis :

1. Trouvez O, le centre du dessus. Ce n'est pas le milieu de l'ellipse : utilisez les diagonales du carré.
2. Tracez une ligne de V1 passant par O et prolongez-la jusqu'au bord avant. C'est la direction de l'anse.
3. À partir de ce point du bord, descendez une verticale sur la tasse. **Les deux attaches sont sur cette verticale.**
4. Au départ de chaque attache, l'anse s'éloigne de la tasse sur une ligne qui vient aussi de V1.

Cette règle vaut pour une tasse aux côtés droits. Si la tasse s'évase ou se bombe, les attaches suivent la courbe de sa paroi. Le manche d'une casserole suit la même direction : sa ligne centrale passe par l'axe.

## Conseils

- **Dessinez les volumes en transparence, un par calque.** Vous voyez alors si le pied arrive bien au centre du socle.
- **Arrêtez-vous à cinq volumes.** Au-delà, vous dessinez déjà des détails. *(Choix de l'académie.)*
- **Sur un cône, ne partez pas des extrémités de l'ellipse.** Sous l'horizon, une forme qui s'élargit vers le bas a des côtés qui touchent les ellipses un peu en arrière de leurs extrémités. Une forme qui se resserre vers le bas fait l'inverse.
- **Tracez l'anse avec deux courbes.** D'abord sa ligne centrale, ensuite son épaisseur, qui reste ainsi régulière. *(Choix de l'académie.)*
- **Retournez l'affichage en miroir pour contrôler.** Une erreur que votre œil ne voyait plus ressort souvent. Dans Krita, c'est la touche M. *(Choix de l'académie.)*

## Erreurs fréquentes

| Ce que vous voyez | Cause probable | Correction |
|---|---|---|
| Un volume semble flotter ou glisser | Son centre n'est pas sur l'axe | Retrouvez son centre avec les diagonales, puis replacez-le |
| Les parties semblent vues de hauteurs différentes | Chaque volume a son propre horizon | Refaites les ellipses et les boîtes avec le même horizon |
| L'objet est reconnaissable mais disproportionné | Les détails sont venus avant les grands volumes | Reprenez les mesures sur l'axe |
| L'anse paraît tordue | Sur une tasse droite, ses attaches ne sont pas sur une même verticale | Repartez de la ligne qui passe par O |

## Exercices

**1. De base.** Construisez la lampe avec les mesures de la démonstration.

**2. Si vous bloquez.** Dessinez seulement le socle et l'abat-jour, sans le pied. Vérifiez que leurs centres sont sur l'axe.

**3. D'après un vrai objet.** Choisissez un objet sans anse ni manche, fait de deux à cinq volumes empilés sur un même axe, tous ronds ou à base carrée : un bougeoir, un pot avec son couvercle, une bouteille. Écrivez la liste de ses volumes et mesurez-les à la règle. Gardez l'horizon, V1 et V2 de la démonstration, et placez le niveau le plus haut à 350 px sous l'horizon. Choisissez une échelle qui garde le niveau le plus bas à 1100 px au plus, et chaque largeur à 300 px au plus de chaque côté de l'axe. Puis construisez-le.

**4. Pour aller plus loin.** Dessinez trois fois la même tasse, avec l'anse à droite, devant et à gauche. Prenez un rayon de 240 px, donc C et E à 340 px de l'axe, le dessus à 400 px sous l'horizon et le dessous à 950 px. Pour l'anse à gauche, partez de V2. Pour l'anse devant, partez de M. Gardez ce même point à l'étape 4.

**5. Pour votre projet.** Choisissez un objet important de votre idée. Décomposez-le en volumes et dessinez-le à la hauteur d'horizon de votre scène.

## Vérifier seul

Prenez l'objet de l'exercice 3 et, pour le dernier critère, une tasse de l'exercice 4. Puis répondez par oui ou par non.

- [ ] Je peux nommer chaque volume, et il y en a cinq au plus.
  > Regroupez les petites parties voisines dans un seul volume plus grand.
- [ ] Les centres de tous les volumes empilés sont sur l'axe, à 10 px près.
  > Tracez les diagonales du volume qui s'écarte et ramenez son centre sur l'axe.
- [ ] Toutes les boîtes visent les mêmes V1 et V2, à 30 px près. Pas de boîte ? Répondez oui.
  > Prolongez avec l'outil ligne les arêtes de chaque boîte et refaites celle qui vise ailleurs.
- [ ] Hauteur divisée par largeur : le résultat est plus grand pour les ellipses plus basses. Pas d'ellipse ? Répondez oui.
  > Refaites l'ellipse en cause avec ses huit points.
- [ ] Mesurées sur l'axe, les hauteurs suivent mon échelle, à 10 px près.
  > Remesurez l'objet, puis replacez ce niveau sur l'axe avant de refaire le volume.
- [ ] Les deux attaches de l'anse sont sur une même verticale, à 10 px près. Pas encore de tasse ? Dessinez-en une.
  > Repartez de la ligne qui passe par O, puis redescendez la verticale depuis le bord.

Un « non » ? Corrigez ce seul volume. Il n'y a pas de note.

*Les seuils de 10 et 30 px et la limite de cinq volumes sont des choix de l'académie, à ajuster après les premiers essais.*

## Seconde évaluation

Dans quelques jours, choisissez un autre objet et construisez-le sans relire la leçon. Contrôlez-le, puis comparez avec le premier.

## Références

- Dora M. Norton, *Freehand Perspective and Sketching*, 1909 (B-10) : chapitre IV pour les ellipses d'un même objet, V pour les côtés d'un cône, VI pour le corps dessiné avant l'anse et le bec, et pour l'alignement avec le centre. [Texte numérisé](https://archive.org/details/freehandperspec00nortgoog), en anglais.
- Anson K. Cross, *Free-Hand Drawing, Light and Shade and Free-Hand Perspective*, 1892 (B-11) : page 123 pour le manche d'une loupe, qui part du centre comme un rayon de roue ; l'appliquer à une anse est un choix de l'académie, cohérent avec Norton. Pages 124 à 126 pour les contours qui touchent les ellipses. [Texte numérisé](https://archive.org/details/freehanddrawingl00crosiala), en anglais.
- George B. Bridgman, *Constructive Anatomy*, 1920 (B-07), introduction : penser d'abord en masses. Il l'applique au corps humain ; l'étendre aux objets est un choix de l'académie. [Texte numérisé](https://archive.org/details/constructive-anatomy-by-george-b.-bridgman), en anglais.
- Manuel de Krita (S-04), en anglais : [vue en miroir](https://docs.krita.org/en/reference_manual/main_menu/view_menu.html).
- La règle d'une seule échelle, l'alignement des attaches et les points de contact du cône ont été vérifiés par calcul avec une projection en trois dimensions.

---
*Relu par IA à partir des sources citées, non relu par un expert.*
