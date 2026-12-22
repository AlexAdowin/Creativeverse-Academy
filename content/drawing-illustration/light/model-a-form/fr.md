---
id: model-a-form
lang: fr
title: Modeler un volume sans contour
competency: DRW-11
level: intermediate
prerequisites: [DRW-10]
status: ai-reviewed
sources: [B-03, B-05, S-16]
---

# Modeler un volume sans contour

Vos dégradés semblent flous ou sales ? Un beau modelé ne commence pas par un dégradé, mais par quelques tons unis bien placés. Cette leçon vous apprend à les poser, puis à les fondre, jusqu'à pouvoir retirer tous les traits de contour.

## Objectifs

À la fin, vous saurez :

- découper la lumière en plans de gris uni ;
- donner à ces plans la bonne forme et le bon ordre ;
- fondre leurs bords sans salir les gris ;
- rendre un volume lisible sans aucun contour.

## Matériel

Le fichier de la boule de la leçon « Séparer lumière et ombre », en **1800 × 1200 px**, et vos neuf gris. Il vous faut aussi un pinceau rond à bord doux, dont vous pouvez baisser l'opacité, l'outil ellipse, le pot de peinture et la pipette. Krita est gratuit et convient.

Vous n'avez plus le fichier ? Refaites d'abord l'exercice 1 de « Séparer lumière et ombre ».

## Le geste clé

**Posez les plans en gris unis, du plus foncé au plus clair. Fondez leurs bords seulement à la fin.**

## Comprendre

Une surface est très claire quand elle fait face à la lampe. Plus elle se détourne, plus elle s'assombrit. La baisse est d'abord presque invisible, puis de plus en plus rapide à l'approche de l'ombre.

![Boule sans contour. De la lampe vers l'ombre, quatre bandes courbes portent les gris 8, 7, 6 et 5, puis l'ombre propre porte le gris 3. L'ombre au sol porte le gris 2.](fig-1-planes.svg)

| Plan | Gris | V |
|---|---|---|
| Pleine lumière | **8** | 88 |
| Lumière moyenne | **7** | 75 |
| Demi-teinte claire | **6** | 62 |
| Demi-teinte sombre | **5** | 50 |
| Ombre propre | **3** | 25 |

Dans la leçon précédente, le gris 5 restait vide pour séparer deux masses. Il sert maintenant de passage, juste avant l'ombre. Les deux masses restent lisibles, car le passage du gris 5 au gris 3 reste étroit.

### La forme des plans dépend du volume

![Quatre volumes sous la même lumière. A, boule : bandes courbes. B, cylindre : bandes droites et parallèles, dessus d'un seul gris. C, cône : bandes qui partent de la pointe. D, boîte : un gris par face.](fig-3-forms.svg)

Les plans suivent la même règle que le terminateur :

- **A, boule** : des bandes courbes, toutes tournées dans le même sens ;
- **B, cylindre** : des bandes droites, parallèles à l'axe ; son dessus est plat, donc d'un seul gris ;
- **C, cône** : des bandes qui partent de la pointe ;
- **D, boîte** : un seul gris par face.

### Un bord n'a pas besoin de trait

On voit un objet parce qu'il est plus clair ou plus foncé que ce qui l'entoure. Avec des plans unis, le sol en gris 4 est plus foncé que toute la lumière et plus clair que l'ombre : la boule se détache partout. Après le fondu, le bord peut s'effacer un peu aux deux bouts du terminateur. C'est normal si le passage reste court.

### Essayez

Réglez trois plans à l'œil. La seconde boule montre vos gris fondus : un plan qui n'est pas à sa place s'y voit souvent comme une tache.

<!-- interactive: tone-planes -->

## Démonstration

![Quatre étapes : la boule en deux gris, l'ajout de la demi-teinte claire, les quatre plans de lumière, puis les plans fondus.](fig-2-steps.svg)

1. **Préparer.** Remplissez le sol en gris 4. Sur le calque de la boule, repassez toute la lumière du gris 8 au gris 5 avec le pot de peinture. Si un liseré clair reste, augmentez un peu la tolérance du pot. Verrouillez la transparence de ce calque : rien ne dépassera du cercle.
2. **Le premier plan.** Procédez en trois temps :
   - sur un nouveau calque, tracez une ellipse pleine avec les mesures du tableau, puis tournez-la de 37 degrés dans le sens des aiguilles d'une montre autour de son centre ;
   - sélectionnez son contenu (dans Krita : clic droit sur le calque, « Select Opaque »), masquez ce calque, revenez sur celui de la boule et remplissez la sélection en gris 6 ;
   - désélectionnez. Avec le pot de peinture réglé sur ce seul calque, remplissez en gris 6 l'espace entre l'ellipse et le bord, du côté de la lampe. Si le gris déborde, annulez et allongez un peu l'ellipse.
3. **Les autres plans.** Recommencez en gris 7, puis en gris 8. Pour le gris 8, l'espace près du bord est très mince, environ 16 px : agrandissez l'affichage avant de le remplir. Masquez le calque des traits et plissez les yeux : la boule doit déjà paraître ronde.
4. **Fondre.** Dupliquez le calque de la boule et masquez la copie. Prélevez à la pipette le gris d'un plan. Avec un pinceau doux d'environ 60 px, à 30 % d'opacité environ, suivez le bord qui le sépare du plan voisin. Recommencez avec le gris de l'autre côté. Pour le terminateur, prenez environ 30 px : le passage doit rester étroit.
5. **La lumière réfléchie.** Dans l'ombre propre, passez très légèrement le gris 4 le long du bord opposé à la lampe. L'ombre reste plus foncée près du terminateur. Arrêtez-vous avant V 32 : le bord doit rester plus foncé que le sol.

| Plan | Taille de l'ellipse | Centre, depuis la gauche et le haut |
|---|---|---|
| Gris **6** | 155 × 575 px | (620, 490) |
| Gris **7** | 135 × 510 px | (570, 450) |
| Gris **8** | 95 × 355 px | (510, 405) |

*Les gris, les limites des plans, l'ordre du plus foncé au plus clair, l'opacité et la taille du pinceau sont des choix de l'académie.*

## Conseils

- **Commencez par trois tons.** Lumière, demi-teinte, ombre : si le volume se lit déjà, ajoutez les autres.
- **Prenez un pinceau large, mais plus étroit que la bande.** Trop petit, il laisse des traces. Trop grand, il efface le plan.
- **Gardez la copie d'avant le fondu.** Vous pourrez comparer et reprendre un plan perdu.
- **Fondez vers les deux voisins, pas sur tout le plan.** Le centre de chaque plan garde son gris exact.

## Erreurs fréquentes

![Trois boules. A est bien modelée. B est foncée tout autour et claire au centre. C a une lumière presque aussi foncée que l'ombre.](fig-4-mistakes.svg)

| Ce que vous voyez | Cause probable | Correction |
|---|---|---|
| **B** : la boule ressemble à un coussin | Les tons suivent le contour, pas la lampe | Repartez du terminateur : toutes les bandes ont la même inclinaison |
| **C** : la boule paraît terne | Les gris de la lumière sont trop proches de l'ombre | Remettez les gris 8, 7, 6 et 5 |
| Le dégradé est sale | Vous avez fondu avant de placer les plans | Reposez les plans en gris unis (étapes 1 à 3), puis fondez bord par bord |
| Le bord disparaît | Le sol a le même gris que l'objet | Éclaircissez ou assombrissez le sol |

## Exercices

**1. De base.** Modelez la boule de la démonstration, puis masquez tous les traits.

**2. Si vous bloquez.** Gardez trois tons. Remplissez toute la lumière en gris 6. Placez une seule ellipse : celle du gris 7 dans le tableau, mais remplie en gris 8, puis remplissez aussi l'espace du côté de la lampe. L'ombre garde le gris 3. Fondez seulement le bord entre 8 et 6.

**3. À l'œil.** Photographiez un œuf ou une pomme de terre sous une seule lampe, puis passez la photo en gris. À côté, peignez l'objet avec cinq gris unis, sans tracer de contour. Plissez les yeux devant les deux images : les mêmes masses doivent ressortir.

**4. Pour aller plus loin.** Modelez un cylindre et un cône éclairés depuis la gauche. Servez-vous de la figure des quatre volumes pour orienter les bandes.

**5. Pour votre projet.** Choisissez un objet de votre idée. Posez ses plans en gris unis, fondez seulement les parties courbes et supprimez le calque des traits. **Gardez cette image :** elle entrera dans votre nature morte.

## Vérifier seul

Prenez la boule de l'exercice 1, puis répondez par oui ou par non.

- [ ] À la pipette, V est à 5 points au plus de 88 au point (510, 405), de 75 en (585, 463), de 62 en (652, 513) et de 50 en (724, 568).
  > Reprenez la copie du calque et corrigez le plan le plus éloigné du tableau.
- [ ] Sur la copie d'avant le fondu, les bandes ont toutes la même inclinaison que le terminateur.
  > Reposez en gris uni la bande qui suit le bord de la boule, puis fondez de nouveau.
- [ ] Dans l'ombre propre, hors du passage fondu au terminateur, V reste à 32 au plus.
  > Passez du gris 3 sur la lumière réfléchie : elle est trop forte.
- [ ] À taille réelle, aucune marche ne se voit dans la lumière.
  > Passez un gris intermédiaire sur la marche, dans le sens de la bande.
- [ ] Traits masqués, vous pouvez suivre tout le bord de la boule, sauf peut-être aux deux bouts du terminateur.
  > Côté lumière, éclaircissez le plan. Côté ombre, repassez du gris 3 le long du bord.

Un « non » ? Corrigez ce seul endroit. Il n'y a pas de note.

*Les seuils de 5 points et de V 32 sont des choix de l'académie, à ajuster après les premiers essais.*

## Seconde évaluation

Dans quelques jours, modelez une boule éclairée depuis la droite, sans relire la leçon. Contrôlez-la, puis comparez avec la première.

## Références

- Harold Speed, *The Practice and Science of Drawing* (B-03), chapitre IX : trois masses de tons pour commencer, puis de grands plans, de plus petits, et des bords fondus. [Texte intégral](https://www.gutenberg.org/ebooks/14264), en anglais.
- David Briggs, *The Dimensions of Colour* (S-16), en anglais : [2.2](http://www.huevaluechroma.com/022.php) pour la baisse de la lumière selon l'inclinaison, les zones de demi-lumière et le terminateur selon la forme ; [2.3](http://www.huevaluechroma.com/023.php) pour la lumière réfléchie.
- John Ruskin, *The Elements of Drawing* (B-05), exercice VIII : dessiner une pierre ronde par ses tons, sans partir du contour. [Texte intégral](https://www.gutenberg.org/ebooks/30325), en anglais.
- Les plans des figures sont calculés pour une surface mate. Les mesures du tableau ont été vérifiées en simulant le remplissage, même avec une ellipse décalée de 3 px.

---
*Relu par IA à partir des sources citées, non relu par un expert.*
