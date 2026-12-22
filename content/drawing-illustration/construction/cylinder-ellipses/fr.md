---
id: cylinder-ellipses
lang: fr
title: Construire un cylindre avec des ellipses justes
competency: DRW-06
level: beginner
prerequisites: [DRW-05]
status: ai-reviewed
sources: [B-06, S-04]
---

# Construire un cylindre avec des ellipses justes

Une tasse, une roue, une tour, un bras : le cylindre est partout. Quand il paraît faux, regardez d'abord ses deux ellipses. Cette leçon vous apprend à les placer dans une boîte, puis à les vérifier.

## Objectifs

À la fin, vous saurez :

- dessiner un vrai carré en perspective ;
- y inscrire un cercle, qui devient une ellipse, à l'aide de huit points ;
- construire un cylindre debout ;
- savoir quelle ellipse doit être la plus ouverte, et le contrôler.

## Matériel

Un logiciel de dessin avec des calques, un outil ligne droite et des règles en pixels. Krita est gratuit et convient. Créez une image de **2800 × 2100 px**, à la souris ou à la tablette. Prenez un calque pour la boîte et un autre pour le cylindre.

## Le geste clé

**Dessinez d'abord la boîte. L'ellipse touche le milieu de ses quatre côtés.**

## Comprendre

Un cercle posé dans un carré touche chaque côté en son milieu. Il coupe aussi les deux diagonales. Cela donne **huit points**. Mettez le carré en perspective : les huit points suivent, et la courbe qui les relie est une ellipse.

Trois choses à savoir :

- Une ellipse n'a **pas de pointe**. Ses deux extrémités sont rondes.
- Le milieu du carré, **O**, n'est pas le milieu de l'ellipse. L'avant du cercle est plus près de vous, donc il paraît plus grand.
- Il faut un **vrai carré**. Si le dessus de la boîte est un rectangle, la courbe représente un ovale, pas un cercle.

Voici comment être sûr du carré. Placez **M** au milieu de V1 et V2, juste en face de votre œil. La boîte est alors tournée à 45 degrés, et son dessus est carré quand ses coins gauche et droit, **C** et **E**, sont **à la même hauteur** dans l'image.

## Démonstration

![Quatre étapes : une boîte dont les coins C et E sont à la même hauteur, le centre O et les milieux des quatre côtés, l'ellipse passant par huit points, puis le cylindre complet.](fig-1-steps.svg)

Sur la figure, V1 et V2 sont hors du cadre. Dans votre image, placez-les sur les bords gauche et droit.

1. Tracez l'horizon, V1, V2 et leur milieu M. Dessinez l'arête AB sur la verticale de M, avec A à environ 500 px sous l'horizon. Sur la ligne de A vers V1, choisissez C, entre 350 et 400 px sous l'horizon. Placez E à la même hauteur que C, sur la ligne de A vers V2. Terminez la boîte avec ses arêtes cachées, qui se rejoignent en **J**, le coin arrière du dessous.
2. Tracez les diagonales du dessus, AG et CE. Elles se croisent en **O**. Une ligne de V1 passant par O, puis une de V2, coupent les quatre côtés en leur milieu.
3. Marquez **K** entre O et C, puis **L** entre O et E, aux sept dixièmes du chemin. Si OC mesure 400 px, K est à 280 px de O. Ne mesurez pas sur AG : la perspective la raccourcit. Avec l'outil ligne, partez de V1, passez par K et prolongez au-delà jusqu'à AG. Faites de même avec V2 et L : les deux lignes arrivent au même point, à l'avant. Tracez ensuite K vers V2 et L vers V1 : elles se croisent sur AG, à l'arrière. Tracez l'ellipse par les huit points.
4. Faites de même pour la base, dont les diagonales sont BJ et DF. Reliez les deux ellipses par deux verticales qui touchent leurs extrémités gauche et droite. Laissez en pointillé l'arrière de la base, qui est caché.

**Pourquoi ces distances ?** Trop près de l'horizon, l'ellipse est trop plate pour être contrôlée. Au-dessus de l'horizon, appliquez-les à B et D, les coins du bas. Si l'horizon traverse la boîte, appliquez-les aux deux faces.

Au-dessus de l'horizon, la base se voit en entier : c'est l'arrière du dessus qui est caché. Si l'horizon traverse le cylindre, l'arrière des deux ellipses est caché.

**Le contrôle caché dans la construction :** les extrémités gauches des deux ellipses sont sur une même verticale, et les droites aussi. Si l'une dépasse, une ellipse est fausse.

## L'ellipse s'ouvre en s'éloignant de l'horizon

<!-- interactive: cylinder -->

![Sept cercles identiques empilés. Celui placé sur l'horizon est un simple trait. Les autres s'ouvrent à mesure qu'ils s'en éloignent, vers le haut comme vers le bas.](fig-2-horizon.svg)

| Cercle | Position | Ce que l'on voit |
|---|---|---|
| 1 à 3 | Au-dessus de l'horizon | Le dessous, de plus en plus ouvert vers le haut |
| 4 | Sur l'horizon | Un trait |
| 5 à 7 | Sous l'horizon | Le dessus, de plus en plus ouvert vers le bas |

Pour une tasse posée sur une table, plus basse que votre œil, la base est donc **plus ouverte** que le bord. Dessiner les deux pareilles, ou la base plus plate, donne un objet qui bascule.

## Conseils

- **Restez sur la verticale de M et gardez une boîte étroite.** De C à E, ne dépassez pas un tiers de la distance entre V1 et V2. Plus large, ou loin sur le côté, le cylindre se déforme comme vu de trop près. *(La limite d'un tiers est un choix de l'académie.)*
- **Tracez l'ellipse d'un seul mouvement ; si elle est ratée, annulez et recommencez.** Une courbe faite de petits morceaux garde des angles. *(Choix de l'académie.)*
- **Tracez toujours l'ellipse entière, même sa partie cachée.** Vous voyez tout de suite si l'arrière ne correspond pas à l'avant.
- **Contrôlez les deux ellipses par rapport à l'horizon.** Pour chacune, divisez sa hauteur par la distance entre son milieu et l'horizon. Pour un même cylindre, les deux résultats doivent être proches.
- **Essayez d'abord à main levée, puis comparez avec un assistant.** Krita propose un assistant « Ellipse en perspective » : placez ses quatre points sur les coins de votre carré.
- **Retournez l'affichage en miroir pour contrôler.** Une erreur que votre œil ne voyait plus ressort souvent. Dans Krita, c'est la touche M. *(Choix de l'académie.)*

## Erreurs fréquentes

![Quatre cylindres. A est juste. B a des ellipses pointues. C a une base aussi plate que le bord. D a une base droite.](fig-3-mistakes.svg)

| Ce que vous voyez | Cause probable | Correction |
|---|---|---|
| **B** : extrémités pointues | Deux arcs collés l'un à l'autre | Arrondissez les extrémités, en passant par K et L |
| **C** : le cylindre semble basculer | La base est une copie du bord | Ouvrez davantage l'ellipse la plus loin de l'horizon |
| **D** : fond droit | Vous dessinez ce que vous savez : il est posé à plat | Tracez l'ellipse entière, puis gardez l'avant |
| Un côté plus gonflé que l'autre | Un milieu est mal placé | Refaites les lignes qui passent par O |

## Exercices

**1. De base.** Construisez trois cylindres sur la verticale de M, chacun dans sa propre image : un sous l'horizon, un au-dessus, un traversé par l'horizon. Avec l'outil ligne pour la boîte.

**2. Si vous bloquez.** Dessinez seulement le dessus de la boîte et son ellipse, cinq fois, à cinq hauteurs différentes.

**3. À main levée.** Dessinez une tasse ou une boîte de conserve posée devant vous. Construisez ensuite sa boîte sur un autre calque pour vous corriger.

**4. Pour aller plus loin.** Dessinez un verre plus étroit en bas. Ses deux carrés n'ont pas la même taille, mais leurs centres sont sur une même verticale. Pour le petit carré, marquez sur la diagonale DF deux points à égale distance du centre, puis tracez par ces points des lignes vers V1 et V2. Les côtés du verre touchent les deux ellipses sans être verticaux. Le conseil sur la hauteur et la distance à l'horizon ne vaut pas ici, car les deux cercles n'ont pas la même taille.

**5. Pour votre projet.** Trouvez dans votre idée un objet rond : lampe, tronc, roue, chapeau. Dessinez-le à partir d'un cylindre, à la hauteur d'horizon de votre scène.

## Vérifier seul

Prenez un cylindre de l'exercice 1 dessiné sous l'horizon, puis répondez par oui ou par non.

- [ ] C et E sont à la même hauteur, à 10 px près.
  > Replacez E à la hauteur de C, sur la ligne de A vers V2. Refaites ensuite F, G et J, puis les deux ellipses.
- [ ] Chaque ellipse passe à moins de 10 px de ses huit points.
  > Refaites l'ellipse sur un nouveau calque, en visant le point manqué.
- [ ] Les ellipses n'ont ni pointe ni partie droite.
  > Arrondissez les extrémités : la courbe y tourne vite, mais sans angle.
- [ ] La base est plus ouverte que le dessus.
  > Reprenez les huit points de la base. Elle est plus loin de l'horizon, donc plus ouverte.
- [ ] Les deux côtés sont verticaux et touchent les ellipses sans les couper.
  > Placez chaque côté sur le point le plus à gauche ou à droite des ellipses, juste à l'extérieur de K ou L.

Un « non » ? Corrigez ce seul point et refaites un cylindre. Il n'y a pas de note.

*Les seuils de 10 px et les distances à l'horizon sont des choix de l'académie, à ajuster après les premiers essais.*

## Seconde évaluation

Dans quelques jours, dessinez deux nouveaux cylindres sans relire la leçon, à deux hauteurs différentes. Contrôlez-les, puis comparez avec les premiers.

## Références

- G. A. Storey, *The Theory and Practice of Perspective* (B-06) : chapitre XXII pour le carré à 45 degrés, LXXXVIII pour les huit points, LXXXIX pour l'ellipse et son centre, XCI pour les points des diagonales, XCVI et XCVII pour les déformations sur les côtés, XCVIII pour un cercle au-dessus d'un autre. [Texte intégral](https://www.gutenberg.org/ebooks/20165), en anglais.
- Manuel de Krita (S-04) : [assistants de peinture](https://docs.krita.org/en/user_manual/painting_with_assistants.html) et [vue en miroir](https://docs.krita.org/en/reference_manual/main_menu/view_menu.html), en anglais.
- La règle « C et E à la même hauteur », les huit points, l'alignement des extrémités et le rapport entre la hauteur des ellipses et leur distance à l'horizon ont été vérifiés par calcul avec une projection en trois dimensions.

---
*Relu par IA à partir des sources citées, non relu par un expert.*
