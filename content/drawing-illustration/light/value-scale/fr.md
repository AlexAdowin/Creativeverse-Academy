---
id: value-scale
lang: fr
title: Régler ses valeurs
competency: DRW-09
level: beginner
prerequisites: [DRW-01]
status: ai-reviewed
sources: [S-16, S-18, B-03, B-04, B-05, B-09, S-04]
---

# Régler ses valeurs

Un dessin paraît plat ou boueux ? Le problème vient souvent des valeurs, c'est-à-dire du clair et du foncé. Cette leçon vous apprend à créer neuf gris réguliers à l'œil, puis à vous contrôler avec des nombres.

## Objectifs

À la fin, vous saurez :

- trouver le gris moyen entre deux gris ;
- créer une échelle de neuf valeurs régulières ;
- donner un numéro à une zone claire ou foncée d'une image ;
- éviter deux pièges : les gris voisins et les couleurs vives.

## Matériel

Un logiciel de dessin avec des calques, des règles en pixels, une sélection rectangulaire, une pipette et un sélecteur qui affiche **TSV** (HSV ou HSB). Krita est gratuit et convient. Créez une image de **2700 × 1300 px** à fond blanc : elle contiendra trois bandes de 300 px de haut.

## Le geste clé

**Trouvez d'abord le milieu, puis coupez chaque écart en deux.**

## Comprendre

La **valeur** dit si une zone est claire ou foncée. Pour parler des valeurs, on les range sur une échelle. La nôtre a neuf cases : **1** pour le noir, **9** pour le blanc et **5** pour le gris moyen.

Régulière veut dire que le saut entre deux cases voisines **semble** toujours le même. Choisir neuf gris d'un coup est difficile. Trouver un milieu est bien plus simple : il suffit de recommencer.

### L'œil se trompe selon les voisins

C'est le **contraste simultané**.

![Deux carrés du même gris. A est posé sur un fond foncé et paraît plus clair. B est posé sur un fond clair et paraît plus foncé.](fig-2-context.svg)

Les deux petits carrés ont exactement le même gris. Une valeur se juge donc toujours avec ce qui l'entoure.

### V mesure bien les gris, pas les couleurs

Le sélecteur donne trois nombres. **T** est la teinte. **S**, la saturation, vaut 0 pour un gris. **V**, la luminosité, va de 0 à 100. Malgré son initiale, V n'est pas la valeur au sens du dessin.

Pour un gris, V suffit : des écarts égaux de V donnent des sauts assez réguliers pour l'œil.

Pour une couleur, V est trompeur.

![Trois couleurs vives au-dessus d'un gris aussi clair qu'elles. A, jaune : gris presque blanc. B, rouge : gris moyen. C, bleu : gris foncé.](fig-3-colors.svg)

Ce jaune, ce rouge et ce bleu ont tous V 100. Pourtant, leurs valeurs vont du presque blanc au gris foncé.

## Démonstration

![Trois bandes. A contient les cases 1, 5 et 9. B ajoute les cases 3 et 7. C contient les neuf cases, du noir au blanc.](fig-1-method.svg)

Travaillez à l'œil : ne regardez ni les nombres du sélecteur, ni la position du curseur. Prenez un calque par bande. Placez les bandes à 100, 500 et 900 px du haut : le blanc entre elles évite qu'elles s'influencent.

Pour chaque case, sélectionnez un rectangle à l'aide des règles, puis remplissez-le. Pour changer un gris, choisissez-en un autre et remplissez de nouveau la case. Les cases d'une bande se touchent, sans espace ni contour.

1. **Bande A, trois cases de 900 px.** Remplissez la première en noir et la dernière en blanc. Au milieu, cherchez le gris qui semble aussi loin du noir que du blanc. C'est la case 5.
2. **Bande B, cinq cases de 540 px.** Reprenez vos trois gris à la pipette, dans les cases 1, 5 et 9. Cherchez la case 3, à mi-chemin entre 1 et 5, puis la case 7, à mi-chemin entre 5 et 9.
3. **Bande C, neuf cases de 300 px.** Reprenez vos cinq gris. Trouvez les cases 2, 4, 6 et 8 de la même façon.
4. **Le contrôle.** Prélevez chaque case à la pipette et lisez V.

| Case | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| **V visé** | 0 | 12 | 25 | 38 | 50 | 62 | 75 | 88 | 100 |

*Ce tableau est simplifié : sur l'échelle de clarté L, conçue pour l'œil, ses sauts vont de 11 à 15 points.*

Entraînez-vous ici avant de passer à votre logiciel. Les nombres restent cachés jusqu'à la vérification.

<!-- interactive: value-scale -->

## Conseils

- **Plissez les yeux.** Les détails s'effacent et les grandes différences de valeur ressortent.
- **Gardez le même fond du début à la fin.** Si le fond change, les mêmes gris paraissent espacés autrement.
- **Enregistrez vos neuf gris dans une palette.** Vous vous en servirez dans tout le module.
- **Pour estimer la valeur d'une couleur, passez une copie de l'image en gris**, avec le réglage « désaturer » ou « niveaux de gris » de votre logiciel. Dans Krita, c'est Ctrl + Maj + U, puis une option « Luminosity ». Le résultat est proche pour les couleurs douces, mais trop foncé pour un rouge ou un bleu très vifs. Évitez « Lightness », qui donne le même gris au jaune vif et au bleu vif.

## Erreurs fréquentes

| Ce que vous voyez | Cause probable | Correction |
|---|---|---|
| Deux cases foncées se confondent | Elles sont trop proches | Vérifiez d'abord la case 3, à mi-chemin entre 1 et 5, puis les cases 2 et 4 |
| Un grand saut près du blanc | La case 5 est trop foncée | Corrigez la case 5 d'abord, puis 7, puis 6 et 8 |
| Un gris paraît bleu ou rose | S n'est pas à 0 | Remettez S à 0 |
| Tout paraît terne | Il manque du vrai noir ou du vrai blanc | Remettez la case 1 à V 0 et la case 9 à V 100 |

## Exercices

**1. De base.** Créez les trois bandes à l'œil. Avant toute correction, notez V pour les neuf cases de la bande C. Corrigez ensuite une copie de l'image avec le tableau.

**2. Si vous bloquez.** Remplissez les cases 1, 3, 5, 7 et 9 avec les nombres du tableau. Cherchez seulement les quatre autres à l'œil.

**3. À l'œil.** Prenez une photo d'un objet simple près d'une fenêtre et passez-en une copie en gris. Rendez-la un peu floue, choisissez cinq zones presque unies et donnez-leur un numéro de 1 à 9. Lisez ensuite V à la pipette : le bon numéro est celui du V le plus proche dans le tableau. L'exercice est réussi si quatre numéros sur cinq sont justes à un près.

**4. Pour aller plus loin.** Peignez au pinceau une bande qui passe du noir au blanc sans saut visible. Si un saut se voit, repassez dessus avec un gris intermédiaire. Comparez ensuite avec un dégradé fait par l'outil de votre logiciel.

**5. Pour votre projet.** Résumez votre idée dans une image de 800 × 600 px, avec cinq grandes zones de gris uni prises dans votre échelle. Notez le numéro de chaque zone. **Gardez cette image :** elle guidera les ombres et la composition.

## Vérifier seul

Prenez les V notés à l'exercice 1, avant correction, puis répondez par oui ou par non.

- [ ] La case 1 est à V 0 et la case 9 à V 100.
  > Remettez ces deux nombres : ils fixent les limites de l'échelle.
- [ ] La case 5 est entre V 45 et V 55.
  > Corrigez-la avant les autres : elles en dépendent.
- [ ] Les autres cases sont à 5 points au plus du V visé.
  > Corrigez dans l'ordre : 3 (milieu de 1 et 5), 7 (milieu de 5 et 9), puis 2, 4, 6 et 8, chacune au milieu de ses deux voisines.
- [ ] Entre deux voisines, V monte de 8 à 17 points.
  > Un saut trop petit confond deux cases, un saut trop grand crée une marche. Déplacez la case la plus loin du V visé.
- [ ] S vaut 0 dans les neuf cases.
  > Remettez S à 0 : vous comparez alors seulement du clair et du foncé.
- [ ] Yeux plissés, vous distinguez encore les neuf cases.
  > Éclaircissez la plus claire des deux cases qui se confondent, ou assombrissez la plus foncée. Si leurs nombres sont justes, augmentez la luminosité de l'écran ou réduisez les reflets.

Un « non » ? Corrigez cette case, puis revérifiez celles qui en dépendent. Il n'y a pas de note.

*Les seuils de 5, 8 et 17 points, et celui de l'exercice 3, sont des choix de l'académie, à ajuster après les premiers essais.*

## Seconde évaluation

Dans quelques jours, refaites la bande C à l'œil, sans relire la leçon. Comptez les cases à 5 points au plus du V visé, puis comparez avec les V notés à l'exercice 1.

## Références

- David Briggs, *The Dimensions of Colour* (S-16), en anglais : [1.3](http://www.huevaluechroma.com/013.php) pour la valeur, l'effet du fond et les yeux plissés ; [8.1](http://www.huevaluechroma.com/081.php) pour l'échelle de neuf valeurs de Denman Ross et sa construction par moitiés.
- W3C, [*CSS Color Module Level 4*](https://www.w3.org/TR/css-color-4/#cie-lab) (S-18), en anglais : l'échelle de clarté L, dont les écarts égaux paraissent égaux.
- Arthur W. Dow, *Composition* (B-04) : chapitre XII pour la recherche du gris moyen, XIII pour l'échelle de cinq puis sept valeurs. [Texte intégral](https://www.gutenberg.org/ebooks/45410), en anglais.
- A. H. Munsell, *A Color Notation* (B-09) : l'estimation du gris moyen varie d'une personne à l'autre. [Texte intégral](https://www.gutenberg.org/ebooks/26054), en anglais.
- John Ruskin, *The Elements of Drawing* (B-05) : exercice III pour le dégradé régulier du blanc au noir. [Texte intégral](https://www.gutenberg.org/ebooks/30325), en anglais.
- Harold Speed, *The Practice and Science of Drawing* (B-03) : les yeux mi-clos pour juger les valeurs. [Texte intégral](https://www.gutenberg.org/ebooks/14264), en anglais.
- Manuel de Krita (S-04), en anglais : [filtre Désaturer](https://docs.krita.org/en/reference_manual/filters/adjust.html).
- Les gris des figures sont calculés. Les écarts du tableau ont été vérifiés sur l'échelle L.

---
*Relu par IA à partir des sources citées, non relu par un expert.*
