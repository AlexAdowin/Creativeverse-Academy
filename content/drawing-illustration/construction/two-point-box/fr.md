---
id: two-point-box
lang: fr
title: Construire une boîte en perspective à deux points de fuite
competency: DRW-05
level: beginner
prerequisites: [DRW-01]
status: ai-reviewed
sources: [B-06, S-04]
---

# Construire une boîte en perspective à deux points de fuite

Une boîte bien construite sert de base à presque tout : un meuble, une maison, une voiture, une tête. Cette leçon vous apprend à en dessiner une, puis à vérifier vous-même qu'elle est juste.

## Objectifs

À la fin, vous saurez :

- placer un horizon et deux points de fuite ;
- construire une boîte complète, arêtes cachées comprises ;
- montrer une boîte vue de dessus, de face ou de dessous ;
- trouver une erreur sans l'aide de personne.

## Matériel

Un logiciel de dessin avec des calques, un outil ligne droite et des règles en pixels. Krita est gratuit et convient. Créez une image de **2800 × 2100 px**, à la souris ou à la tablette. Prenez un calque pour les lignes de construction et un autre pour la boîte.

## Le geste clé

**Chaque arête qui s'éloigne vise un point de fuite. Les arêtes verticales restent verticales.**

## Comprendre

Regardez une boîte posée devant vous, un angle tourné vers vous. Ses arêtes suivent trois directions : une verticale et deux horizontales.

- Les **verticales** restent verticales sur le dessin, tant que vous regardez droit devant vous.
- Les arêtes horizontales parties vers la gauche semblent se rejoindre en un point, **V1**.
- Celles parties vers la droite se rejoignent en un autre point, **V2**.
- V1 et V2 sont tous deux sur la **ligne d'horizon H**, qui correspond à la hauteur de votre œil.

Si vous levez ou baissez fortement la tête, les verticales convergent aussi. C'est un autre cas, que cette leçon ne traite pas.

## Démonstration

![Quatre étapes : l'arête proche AB sous l'horizon, les lignes vers V1 et V2, les deux faces visibles, puis le dessus et les arêtes cachées.](fig-1-steps.svg)

1. Tracez l'horizon H. Placez V1 et V2 sur les bords gauche et droit de l'image. Entre les deux et sous l'horizon, dessinez une verticale **AB** : c'est l'arête la plus proche de vous.
2. Reliez légèrement A et B à V1, puis à V2.
3. Coupez ces lignes par deux verticales, **CD** à gauche et **EF** à droite. Vous choisissez ainsi la largeur des deux faces.
4. Reliez C à V2 et E à V1 : ces lignes se croisent en **G**, le coin arrière du dessus. Reliez de même D à V2 et F à V1 pour trouver **J**, le coin arrière du dessous. Sur le calque de la boîte, repassez les arêtes visibles et laissez en pointillé celles qui sont cachées.

**Le contrôle caché dans la construction :** G et J doivent se trouver sur une même verticale. Vous ne l'avez pas décidé, cela découle du reste. S'ils sont décalés, une ligne est fausse.

## La place de l'horizon change tout

<!-- interactive: two-point-box -->

![Trois boîtes : la 1 au-dessus de l'horizon montre son dessous, la 2 traversée par l'horizon ne montre ni dessus ni dessous, la 3 sous l'horizon montre son dessus.](fig-2-horizon.svg)

| Boîte | Position | Ce que l'on voit |
|---|---|---|
| 1 | Au-dessus de l'horizon | Le dessous, comme un placard en hauteur |
| 2 | Traversée par l'horizon | Ni dessus ni dessous, comme une armoire à hauteur d'œil |
| 3 | Sous l'horizon | Le dessus, comme un carton au sol |

La construction est la même partout ; seules changent les arêtes à repasser. Au-dessus de l'horizon, repassez DJ et FJ et laissez CG et EG en pointillé. Quand l'horizon traverse la boîte, ces quatre arêtes sont cachées. GJ l'est toujours.

## Conseils

- **Éloignez V1 et V2.** S'ils sont trop proches, la boîte paraît étirée, comme vue de trop près. Agrandissez l'image sur les côtés si besoin, et recadrez à la fin.
- **Baissez l'opacité du calque de construction.** Vous repassez la boîte par-dessus, sans rien effacer.
- **À main levée, partez du coin et regardez le point de fuite, pas le curseur.** Votre main suit plus facilement une cible. *(Choix de l'académie : essayez et gardez ce qui marche pour vous.)*
- **Dessinez toujours les arêtes cachées pendant l'apprentissage.** Elles donnent le contrôle G–J.
- **Gardez les assistants de perspective pour la suite.** Krita en propose pour un ou deux points de fuite. Construisez d'abord quelques boîtes sans eux, pour comprendre ce qu'ils font. *(Choix de l'académie.)*
- **Retournez l'affichage en miroir pour contrôler.** Une erreur que votre œil ne voyait plus ressort souvent. Dans Krita, c'est la touche M. *(Choix de l'académie.)*

## Erreurs fréquentes

| Ce que vous voyez | Cause probable | Correction |
|---|---|---|
| La boîte s'élargit vers l'arrière | Une arête ne vise pas son point de fuite | Prolongez chaque arête avec l'outil ligne |
| La boîte penche | Une verticale est inclinée | Comparez-la à un repère vertical, glissé depuis la règle |
| G et J ne sont pas alignés | Une ligne vise le mauvais point | Contrôlez les huit lignes : A et B vers V1 et V2, C et D vers V2, E et F vers V1 |
| La boîte semble déformée | V1 et V2 sont trop proches | Écartez-les ou dessinez plus petit |

## Exercices

**1. De base.** Dans une image, un horizon, deux points de fuite et trois boîtes : une au-dessus, une traversée, une au-dessous. Avec l'outil ligne.

**2. Si vous bloquez.** Reproduisez seulement la figure 1, une étape par calque. Ne passez à la suivante que si l'étape est juste.

**3. À main levée.** Refaites l'exercice 1 sans l'outil ligne, puis contrôlez avec lui.

**4. Pour aller plus loin.** Transformez une boîte en objet : tiroirs, porte, étagères. Chaque nouvelle arête horizontale parallèle à la boîte vise V1 ou V2. Les pentes d'un toit suivent une autre règle, vue plus tard.

**5. Pour votre projet.** Trouvez dans votre idée un élément qui tient dans une boîte. Dessinez sa boîte sous deux hauteurs d'horizon et notez celle qui raconte le mieux votre scène.

## Vérifier seul

Sur un nouveau calque, prolongez vos arêtes avec l'outil ligne, puis répondez par oui ou par non. Notez l'endroit précis de chaque « non ».

- [ ] V1 et V2 sont sur l'horizon.
  > Replacez les deux points sur la même ligne horizontale.
- [ ] Toutes les verticales sont parallèles au bord de l'image.
  > Comparez chaque verticale à un repère vertical et redressez celle qui penche.
- [ ] Chaque arête horizontale prolongée passe à moins de 30 px de son point de fuite avec l'outil ligne, 100 px à main levée.
  > Refaites seulement l'arête qui s'écarte, en visant son point de fuite.
- [ ] G et J sont sur une même verticale.
  > Contrôlez les huit lignes : A et B vers V1 et V2, C et D vers V2, E et F vers V1.
- [ ] La boîte montre la bonne face selon sa position par rapport à l'horizon.
  > Sous l'horizon, repassez les arêtes du dessus. Au-dessus, celles du dessous.

Un « non » ? Corrigez cette seule ligne et refaites une boîte. Il n'y a pas de note.

*Les seuils de 30 et 100 px sont des choix de l'académie, à ajuster après les premiers essais.*

## Seconde évaluation

Dans quelques jours, dessinez trois nouvelles boîtes sans relire la leçon. Contrôlez-les, puis comparez avec les premières.

## Références

- G. A. Storey, *The Theory and Practice of Perspective* (B-06) : règle 2 pour les verticales, règle 7 pour les points de fuite des horizontales, règle 8 pour les lignes en pente, règle 9 pour la distance, règle 10 pour les parallèles, chapitre XXI (texte autour de la figure 69) pour le cube et l'horizon. [Texte intégral](https://www.gutenberg.org/ebooks/20165), en anglais.
- Manuel de Krita (S-04), en anglais : [assistants de peinture](https://docs.krita.org/en/user_manual/painting_with_assistants.html) et [vue en miroir](https://docs.krita.org/en/reference_manual/main_menu/view_menu.html).
- L'alignement de G et J a été vérifié par calcul lors de la création des figures.

---
*Relu par IA à partir des sources citées, non relu par un expert.*
