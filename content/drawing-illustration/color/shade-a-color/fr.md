---
id: shade-a-color
lang: fr
title: Ombrer une couleur
competency: DRW-17
level: intermediate
prerequisites: [DRW-10, DRW-15]
status: ai-reviewed
sources: [S-16]
---

# Ombrer une couleur

Vos ombres sont grises et ternes, ou au contraire criardes ? Cette leçon vous apprend à trouver la bonne couleur d'ombre, puis à la contrôler avec des nombres.

## Objectifs

À la fin, vous saurez :

- créer une série de cinq tons, de la lumière à l'ombre ;
- reconnaître une ombre trop grise ou trop vive ;
- peindre un volume simple dont la couleur reste crédible ;
- savoir quand la règle ne suffit plus.

## Matériel

Un logiciel de dessin dont le sélecteur affiche **TSV** (HSV, aussi appelé HSB). Pas TSL (HSL) : la saturation n'y a pas le même sens. Une variante en peinture est proposée plus bas.

## Le geste clé

**Dans l'ombre, gardez la teinte et la saturation. Baissez seulement la luminosité.**

## Comprendre

Une balle orange reste orange quand elle passe dans l'ombre. Elle renvoie simplement moins de lumière, dans les mêmes proportions de rouge, de vert et de bleu.

En TSV, cela donne :

- **T**, la teinte : constante ;
- **S**, la saturation : constante ;
- **V**, la luminosité : elle baisse.

Attention à deux mots proches. La **saturation** reste fixe, mais la **chroma**, c'est-à-dire la force de la couleur face à un gris de même valeur, diminue avec la lumière. C'est pourquoi une ombre juste paraît moins colorée, sans être grise.

![Trois rangées de cinq tons, du clair au foncé. A garde la même saturation. B devient grise. C devient de plus en plus saturée.](fig-1-series.svg)

| Rangée | Ce qui change | Effet |
|---|---|---|
| **A** | V baisse seule | La même matière, moins éclairée |
| **B** | V et S baissent | L'ombre semble sale ou poussiéreuse |
| **C** | V baisse, S monte | L'ombre semble brûler ou briller |

## Démonstration

![Trois cubes éclairés par le dessus. A paraît d'une seule couleur. B a des faces sombres grises. C a des faces sombres trop saturées.](fig-2-cubes.svg)

1. Choisissez la couleur en pleine lumière. Ici : T 15, S 70, V 90.
2. Ne touchez plus à T ni à S. Baissez V pour obtenir quatre autres tons : 72, 54, 36 et 20.
3. Dessinez un cube. Donnez le ton 1 à la face la plus éclairée, le ton 3 à la suivante, le ton 5 à la face dans l'ombre.
4. Comparez avec les cubes B et C : seul A semble fait d'une seule matière.

## Conseils

- **Le noir n'est pas interdit en numérique.** Un calque noir plus ou moins transparent, en mode RVB, garde T et S et ne baisse que V. C'est un raccourci exact.
- **En peinture, le noir seul ternit.** Il affaiblit la couleur plus vite qu'il ne l'assombrit. Rajoutez un peu de la couleur pure pour compenser, et corrigez la teinte si elle a dérivé.
- **Assombrissez tous les objets dans le même rapport.** Si l'ombre divise V par deux sur la balle, elle le divise aussi par deux sur la table, sous la même lumière.
- **Jugez l'ombre à côté de la lumière, jamais seule.** Une couleur change d'aspect selon ses voisines.

## Erreurs fréquentes

| Ce que vous voyez | Cause probable | Correction |
|---|---|---|
| Ombre grise, sale | S a baissé avec V | Remettez S à sa valeur de départ |
| Ombre criarde | S a augmenté | Même correction |
| L'objet semble changer de matière | T a dérivé sans raison | Remettez T, sauf si une autre lumière l'explique |
| Volume plat | Écarts de V trop faibles | Éloignez les tons 1, 3 et 5 |

## Quand la règle ne suffit plus

Elle décrit une surface mate, d'une seule couleur, sous une seule lumière. Trois cas s'en écartent :

- **Le reflet brillant** prend la couleur de la source, pas celle de l'objet. Certains métaux colorés, comme l'or, font exception *(remarque de l'académie, hors source citée)*.
- **Une seconde lumière** colorée peut éclairer l'ombre et changer sa teinte *(déduit par l'académie des sections 10.4 et 10.5)*.
- **Une lumière colorée** modifie toutes les couleurs de la scène.

Commencez par la série simple, puis ajoutez ces effets quand vous pouvez dire d'où vient la lumière.

## Exercices

**1. De base.** Choisissez trois couleurs très différentes. Pour chacune, créez cinq tons en ne changeant que V, puis peignez un cube.

**2. Si vous bloquez.** Reproduisez la rangée A avec les nombres de la démonstration. Changez ensuite uniquement T et recommencez.

**3. À l'œil.** Cachez les nombres et créez une série de cinq tons. Affichez-les ensuite pour vous corriger.

**4. Pour aller plus loin.** Peignez deux objets de couleurs différentes traversés par la même ombre portée. Appliquez le même rapport de V aux deux.

**5. Variante en peinture.** Préparez cinq mélanges, du clair au foncé. Comparez l'effet du noir seul et du noir corrigé avec un peu de couleur pure.

**6. Pour votre projet.** Prenez la couleur principale de votre idée et créez sa série d'ombrage. Gardez-la : elle servira à votre palette.

## Vérifier seul

Relevez T, S et V de vos cinq tons, puis répondez par oui ou par non.

<!-- interactive: shading-series -->

- [ ] T varie de 3 degrés au plus, pour une couleur dont S vaut au moins 40.
  > Remettez T à sa valeur de départ sur le ton qui s'écarte.
- [ ] S varie de 5 points au plus avec les nombres affichés, 10 points à l'œil.
  > Remettez S à sa valeur de départ. Plus bas, l'ombre devient grise ; plus haut, criarde.
- [ ] V baisse à chaque ton.
  > Assombrissez le ton qui n'est pas plus foncé que le précédent.
- [ ] Sur le cube, on devine d'où vient la lumière.
  > Éloignez les tons des trois faces : prenez les tons 1, 3 et 5.
- [ ] Le cube semble fait d'une seule matière.
  > Comparez T et S des trois faces : l'une d'elles a changé.

Un « non » ? Corrigez ce seul nombre et comparez avant et après. Il n'y a pas de note.

*Ces seuils sont des choix de l'académie, à ajuster après les premiers essais. Dans les tons presque noirs, et pour les couleurs pâles, les nombres sont moins fiables à cause des arrondis. T tourne en cercle : 359 et 1 n'ont que 2 degrés d'écart. En peinture, jugez à l'œil avec les deux derniers critères.*

## Seconde évaluation

Dans quelques jours, refaites l'exercice 3 avec une nouvelle couleur, sans relire la leçon. Comparez vos écarts de S avec les premiers.

## Références

- David Briggs, *The Dimensions of Colour* (S-16), en anglais : [10.1, séries d'ombrage](http://www.huevaluechroma.com/101.php), y compris le reflet brillant, le calque noir et le noir en peinture ; [10.2, rapports constants](http://www.huevaluechroma.com/102.php) ; [9.3, espace HSB](http://www.huevaluechroma.com/093.php) ; [10.4, lumière colorée](http://www.huevaluechroma.com/104.php) ; [10.5, plusieurs lumières](http://www.huevaluechroma.com/105.php) ; [3.5, contraste simultané](http://www.huevaluechroma.com/035.php).
- Les couleurs des figures sont calculées ; les rapports de la rangée A ont été vérifiés.

---
*Relu par IA à partir des sources citées, non relu par un expert.*
