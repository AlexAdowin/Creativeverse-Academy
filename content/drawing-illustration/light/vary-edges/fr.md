---
id: vary-edges
lang: fr
title: Varier les contours
competency: DRW-12
level: intermediate
prerequisites: [DRW-11]
status: ai-reviewed
sources: [B-03, S-16]
---

# Varier les contours

Votre objet est bien modelé, mais il ressemble à un autocollant ? Ses bords sont sans doute tous aussi nets. Cette leçon vous apprend à choisir où un bord coupe, où il s'adoucit et où il disparaît.

## Objectifs

À la fin, vous saurez :

- reconnaître un bord net, fondu ou perdu ;
- choisir l'état d'un bord selon les gris voisins, la forme et la distance ;
- adoucir ou perdre un bord sans abîmer le volume ;
- réunir plusieurs objets dans une nature morte en noir et blanc.

## Matériel

Le fichier de la boule modelée de la leçon « Modeler un volume sans contour », en **1800 × 1200 px**, avec ses calques : sol, ombre portée, boule et traits. Il vous faut aussi un pinceau et une gomme à bord doux. Krita est gratuit et convient.

Vous n'avez plus le fichier ? Refaites d'abord l'exercice 1 de « Modeler un volume sans contour ».

## Le geste clé

**Avant de toucher un bord, comparez ses deux gris.**

- Égaux : le bord est perdu.
- Différents : cherchez ce qui fait le bord. Un pli, ou un objet qui s'arrête devant un autre, le rend net. Une courbe, ou une ombre qui s'éloigne, le rend fondu.

## Comprendre

Un bord est la limite entre deux gris. Il peut avoir trois états :

- **net** : le gris change d'un coup ;
- **fondu** : le gris change peu à peu, sur une certaine largeur ;
- **perdu** : les deux gris sont égaux, et le bord ne se voit plus.

![Boule éclairée depuis la gauche. A montre son contour du côté de la lampe, net. B montre le passage de la lumière à l'ombre, fondu. C montre l'endroit où la boule touche son ombre au sol, sans bord visible. D montre le bout de cette ombre, fondu.](fig-1-edges.svg)

| Bord | Où | État | Raison |
|---|---|---|---|
| **A** | Contour éclairé | **Net** | La boule s'arrête là, devant un sol bien plus foncé |
| **B** | Terminateur | **Fondu** | La surface tourne peu à peu |
| **C** | Boule contre son ombre portée | **Perdu** | Les deux ombres ont le même gris |
| **D** | Bout de l'ombre portée | **Fondu** | L'ombre s'adoucit en s'éloignant de la boule |

*Garder A net et perdre C sont des choix de l'académie : ils rendent la boule lisible et posée au sol.*

### Un pli donne un bord net, une courbe un bord fondu

![Trois volumes éclairés depuis la gauche. A, boîte : la lumière s'arrête net sur l'arête. B, boîte aux arêtes arrondies : une bande étroite de gris fondus. C, cylindre : un passage large.](fig-2-forms.svg)

- **A, boîte** : l'arête est vive, le bord est net ;
- **B, boîte arrondie** : la courbe est serrée, le passage est étroit ;
- **C, cylindre** : la courbe est large, le passage aussi.

### L'ombre portée s'adoucit avec la distance

Une lampe a une certaine largeur. Au bord de l'ombre, une partie seulement de la lampe est cachée : le gris y est intermédiaire. Cette zone s'élargit quand l'ombre s'éloigne de l'objet, ou quand la lampe paraît plus grande.

Pour notre boule de 600 px et un abat-jour de 20 cm placé à 2,3 m, le calcul donne environ **110 px** au bout de l'ombre et **20 px** sur ses longs côtés. Il est le plus étroit sous la boule, à gauche : moins de 10 px.

### Alternez

Harold Speed conseille de mélanger les deux. Si tout est net, l'image paraît raide ; si tout est flou, elle manque de force. Suivez un bord net du regard : y a-t-il un endroit où il peut s'adoucir ?

L'accent le plus net n'est pas forcément sur le sujet principal. Speed remarque que des peintres vénitiens le plaçaient souvent sur un détail secondaire, comme un tissu, à côté d'un visage aux bords fondus.

### Essayez

Chaque bord a trois états possibles. Essayez-les tous : les mauvais choix montrent bien à quoi sert chaque bord.

<!-- interactive: edge-choice -->

## Démonstration

![Quatre étapes : la boule modelée avec une ombre nette, l'ombre portée au même gris que l'ombre propre, le bout de l'ombre adouci, puis le bord droit de la boule légèrement adouci.](fig-3-steps.svg)

1. **Préparer.** Enregistrez une copie de votre fichier, puis travaillez dans cette copie. Masquez le calque des traits.
2. **Perdre un bord.** Procédez en deux temps :
   - sur le calque de l'ombre portée, prenez le pot de peinture, réglé sur ce seul calque et avec une tolérance basse. Cliquez dans la grande ellipse, hors de la partie noire, pour la remplir en gris 3 ;
   - sur le calque de la boule, vérifiez que la transparence est verrouillée. Avec un pinceau doux de 60 px, à 100 % d'opacité, passez du gris 3 sur la lumière réfléchie, là où la boule touche l'ombre portée.

   Le bord disparaît. L'ombre de contact, en gris 1, reste visible sous la boule.
3. **Adoucir l'ombre portée.** Revenez sur son calque et vérifiez que sa transparence n'est pas verrouillée. Prenez une gomme douce, à 30 % d'opacité environ :
   - au bout de l'ombre, gomme de 200 px, centrée sur le bord ;
   - sur les deux longs côtés, gomme de 40 px ;
   - sous la boule, à gauche, ne touchez à rien.

   Faites 5 à 8 passages, pas plus. La gomme n'adoucit que l'intérieur de l'ombre : prenez-la environ deux fois plus large que le fondu voulu.
4. **Adoucir le bord sombre.** Sur le calque de la boule, déverrouillez la transparence. Avec une gomme douce de 20 px, suivez le bord droit, du haut du terminateur jusqu'à l'ombre portée. Un ou deux passages suffisent. Verrouillez ensuite de nouveau la transparence.
5. **Regarder l'ensemble.** Affichez l'image à 25 %. La boule doit se lire du premier coup d'œil, même sans le bord perdu.

*Le gris 3 de l'ombre portée, l'opacité, la taille de la gomme et l'étape 4 sont des choix de l'académie.*

## Conseils

- **Commencez par des bords nets.** Quand vous débutez, Speed préfère des bords trop nets à des bords trop flous : une erreur de construction se voit alors tout de suite.
- **Regardez l'ensemble, pas chaque bord.** Si vous fixez un détail, son bord paraît presque toujours net. Plissez les yeux devant toute la scène pour voir les bords se perdre.
- **Changez le gris avant d'adoucir.** Un bord se perd quand ses deux gris sont égaux. L'adoucir ne suffit pas : on voit encore deux tons.
- **Gardez un repère près d'un bord perdu.** Ici, l'ombre de contact montre où la boule se pose.

## Erreurs fréquentes

![Trois boules. A a des bords variés. B a tous ses bords nets, même entre les gris de la lumière. C est floue partout.](fig-4-mistakes.svg)

| Ce que vous voyez | Cause probable | Correction |
|---|---|---|
| **B** : la boule semble découpée dans du papier | Tous les bords sont nets | Fondez le terminateur, puis le bout de l'ombre |
| **C** : la boule semble floue comme une photo ratée | Tout a été adouci | Repartez du fichier d'origine, faites-en une nouvelle copie et gardez net le contour éclairé |
| Une tache pâle apparaît près du bord perdu | La gomme a touché l'ombre portée : le sol se voit | Repeignez cet endroit en gris 3 sur le calque de l'ombre portée |
| La boule flotte | L'ombre de contact a disparu | Reposez-la en gris 1 sur le calque de l'ombre portée |

## Exercices

**1. De base.** Suivez la démonstration : perdez C et adoucissez D. Vérifiez que A est resté net et B fondu.

**2. Si vous bloquez.** Perdez seulement C, avec les étapes 1 et 2. Pour avoir un modèle, mettez A net, B fondu et C perdu dans l'outil, puis gardez son image à côté de la vôtre.

**3. À l'œil.** Photographiez un œuf ou une pomme sur une table sombre, sous une seule lampe. Passez la photo en gris. Sur un calque au-dessus, repassez les bords en plissant les yeux : en rouge les bords nets, en bleu les bords fondus, rien sur les bords perdus. Contrôlez à la pipette deux endroits laissés vides : les deux gris doivent être proches.

**4. Pour aller plus loin.** Dessinez une boîte et un cylindre sous la même lampe, à gauche. Donnez un bord net à l'arête de la boîte et un passage large au cylindre.

**5. Pour votre projet : la nature morte.** C'est la réalisation du module 3. Dans une image de 1800 × 1200 px, réunissez trois objets : une boîte, un cylindre et l'objet de votre idée modelé dans la leçon précédente.
   - Gardez la lampe de votre objet déjà modelé et tracez sa direction sur un calque.
   - Posez les objets en gris unis. Faites passer un objet devant un autre.
   - Ajoutez les ombres portées. Pour la boîte et le cylindre, posez des objets semblables sous une lampe et observez la forme de l'ombre. Chaque ombre part à l'opposé de la lampe et touche son objet.
   - Modelez les parties courbes.
   - Choisissez l'état de chaque bord. Gardez au moins un bord net, un fondu et un perdu.

   **Gardez cette image et son fichier :** elle montre tout ce que vous avez appris dans ce module.

## Vérifier seul

Prenez la boule de l'exercice 1, puis répondez par oui ou par non.

- [ ] À la pipette, V diffère de 5 points au plus entre la boule, au point (880, 770), et son ombre portée, au point (930, 800).
  > Repassez du gris 3 des deux côtés, puis mesurez de nouveau.
- [ ] L'ombre de contact est intacte : sous la boule, au point (700, 858), V reste à 12 au plus.
  > Reposez l'ombre de contact en gris 1 : une ellipse de 210 × 90 px, centrée en (700, 820), sur le calque de l'ombre portée.
- [ ] Au bout de l'ombre portée, à la hauteur 820, V passe de 25 à 38 sur 40 px au moins.
  > Retracez l'ellipse de 930 × 250 px, centrée en (1060, 820), en gris 3, puis l'ombre de contact en gris 1. Gommez de nouveau en 5 à 8 passages.
- [ ] Le contour éclairé est intact : à taille réelle, il est net et sans halo.
  > Reprenez le calque de la boule dans le fichier d'origine, puis refaites les étapes 2 et 4.
- [ ] À 25 %, aucune ligne nette ne sépare la lumière de l'ombre sur la boule.
  > Verrouillez la transparence de la boule, puis fondez encore le terminateur avec un pinceau doux de 30 px.

Un « non » ? Corrigez ce seul endroit. Il n'y a pas de note.

*Les seuils de 5 points, de V 12 et de 40 px sont des choix de l'académie, à ajuster après les premiers essais.*

## Seconde évaluation

Dans quelques jours, ouvrez votre nature morte. Sur un calque au-dessus, repassez les bords nets en rouge et les bords fondus en bleu. Pour chacun, dites la raison : les gris voisins, la forme ou la distance. Corrigez ceux qui n'en ont pas.

## Références

- Harold Speed, *The Practice and Science of Drawing* (B-03), chapitre XIII, « Variety of Edges » : l'alternance des bords nets et fondus, les accents sur des parties secondaires, la vue d'ensemble, et le conseil aux élèves. [Texte intégral](https://www.gutenberg.org/ebooks/14264), en anglais.
- David Briggs, *The Dimensions of Colour* (S-16), en anglais : [1.3](http://www.huevaluechroma.com/013.php) pour les yeux plissés ; [2.2](http://www.huevaluechroma.com/022.php) pour le terminateur, doux sur une courbe et net sur un pli ; [2.3](http://www.huevaluechroma.com/023.php) pour le bord de l'ombre portée, qui s'élargit avec la distance et la taille apparente de la lampe.
- Les largeurs de 110 et 20 px sont calculées pour la boule de la leçon et une lampe vue sous 5 degrés. L'effet de la gomme a été simulé, pas essayé dans un logiciel.

---
*Relu par IA à partir des sources citées, non relu par un expert.*
