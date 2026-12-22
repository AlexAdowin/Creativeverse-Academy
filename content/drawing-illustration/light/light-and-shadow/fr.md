---
id: light-and-shadow
lang: fr
title: Séparer lumière et ombre
competency: DRW-10
level: beginner
prerequisites: [DRW-07, DRW-09]
status: ai-reviewed
sources: [S-16, B-03, B-11]
---

# Séparer lumière et ombre

Vous ajoutez des dégradés partout, et le volume reste confus ? Avant tout dégradé, il faut décider ce qui est dans la lumière et ce qui est dans l'ombre. Cette leçon vous l'apprend sur une boule.

## Objectifs

À la fin, vous saurez :

- nommer les zones de lumière et d'ombre d'une boule ;
- tracer la limite de l'ombre selon la direction de la lumière ;
- placer l'ombre que la boule fait sur le sol ;
- garder deux familles de gris bien séparées.

## Matériel

Un logiciel de dessin avec des calques, un outil ellipse, un outil de remplissage et des règles en pixels. Krita est gratuit et convient. Reprenez vos neuf gris de la leçon « Régler ses valeurs ». Créez une image de **1800 × 1200 px**.

## Le geste clé

**Tracez d'abord la limite entre lumière et ombre. Remplissez ensuite chaque côté d'un seul gris.**

## Comprendre

La lumière va tout droit. Avec une seule lampe, une partie de la boule la reçoit et l'autre non.

![Boule posée sur un sol, éclairée depuis le haut à gauche. A est sur la partie claire, B sur la partie sombre de la boule, C sur l'ombre au sol, D sur la ligne entre A et B, E sous la boule.](fig-1-zones.svg)

| Repère | Nom | Ce que c'est |
|---|---|---|
| **A** | Lumière | La partie tournée vers la lampe |
| **B** | Ombre propre | La partie de la boule tournée de l'autre côté |
| **C** | Ombre portée | La partie du sol que la boule prive de lumière |
| **D** | Terminateur | La limite entre la lumière et l'ombre propre |
| **E** | Ombre de contact | La zone très sombre où la boule touche le sol |

### Le terminateur dépend de la lampe et de la forme

Sur une boule, le terminateur est un cercle vu de biais : on en voit une moitié d'ellipse. Il coupe toujours la direction de la lumière à angle droit.

Sa courbe dépend de la place de la lampe :

- **lampe de votre côté** : la limite se courbe vers l'ombre, et l'ellipse est d'autant plus large que la lampe vous fait face ;
- **lumière exactement de travers** : la limite est droite ;
- **contre-jour**, lampe derrière la boule : la limite se courbe vers la lampe.

Sur les autres volumes :

- **cylindre** : une ligne parallèle à son axe ;
- **cône** : une ligne qui part de la pointe ;
- **boîte** : il suit les arêtes, et chaque face est entièrement dans la lumière ou dans l'ombre.

### L'ombre n'est pas noire partout

Le sol et les murs renvoient un peu de lumière dans l'ombre. C'est la **lumière réfléchie**. Elle existe, mais elle reste faible : si vous la peignez trop claire, l'ombre se casse en morceaux et le volume disparaît.

### Essayez

Tournez la lumière et observez le terminateur et l'ombre au sol.

<!-- interactive: sphere-light -->

## Démonstration

![Quatre étapes : le cercle et la direction de la lumière, l'ellipse du terminateur, l'ombre portée et l'ombre de contact, puis les zones remplies de gris.](fig-2-steps.svg)

La lampe est en haut à gauche. Le sol est vu légèrement d'en haut. La lumière arrive donc un peu de votre côté. Créez quatre calques, de bas en haut : sol, ombre portée, boule, traits.

1. **La boule et la lumière.** Tracez un cercle de 600 px de large, centré à 700 px de la gauche et 550 px du haut. Ajoutez une flèche du point (280, 230) au point (425, 340), en pixels depuis la gauche et le haut. Elle vise le centre et descend d'environ 37 degrés.
2. **Le terminateur.** Sur un nouveau calque, tracez une ellipse de 160 px de large et 600 px de haut, au même centre. Tournez-la de 37 degrés dans le sens des aiguilles d'une montre autour de son centre : son grand axe est alors à angle droit avec la flèche. Fusionnez ce calque avec celui des traits. Seule sa moitié la plus éloignée de la lampe est le terminateur.
3. **L'ombre portée.** Sur son calque, tracez une ellipse de 930 × 250 px, centrée à 1060 px de la gauche et 820 px du haut. Ajoutez l'ombre de contact : une ellipse de 210 × 90 px, centrée à 700 px de la gauche et 820 px du haut. La boule cache presque toute l'ombre de contact.
4. **Les gris.** Remplissez des formes entières, de l'arrière vers l'avant :
   - le calque du sol, en gris 7 ;
   - la grande ellipse d'ombre en gris 2, puis la petite en gris 1 ;
   - sur le calque de la boule, le cercle entier en gris 3 ;
   - sur ce même calque, toute l'ellipse du terminateur en gris 8 ;
   - avec le pot de peinture réglé sur ce seul calque, l'espace entre l'ellipse et le bord, du côté de la lampe, en gris 8.

   Masquez ensuite le calque des traits.

| Zone | Sol | Lumière | Ombre propre | Ombre portée | Ombre de contact |
|---|---|---|---|---|---|
| **Gris** | 7 | 8 | 3 | 2 | 1 |

*Ces gris sont un choix de l'académie.*

La boule paraît déjà ronde, sans aucun dégradé.

## Conseils

- **Gardez un écart entre les deux familles.** Ici, la lumière utilise les gris 6 à 9 et l'ombre les gris 1 à 4. Le 5 reste vide. *(Choix de l'académie, pour un objet clair.)*
- **Plissez les yeux.** Vous devez voir deux masses, une claire et une sombre. L'ombre propre et l'ombre portée se rejoignent.
- **Utilisez une seule lampe pour vos modèles.** Plusieurs lampes donnent plusieurs ombres qui se croisent.
- **Le reflet brillant n'est pas le point le plus éclairé.** Il se place entre ce point et le centre visible de la boule. Ajoutez-le en dernier, et seulement si la surface brille.

## Erreurs fréquentes

![Trois boules. A a deux masses nettes. B a un bord très clair dans l'ombre. C a une ombre portée séparée de la boule.](fig-3-mistakes.svg)

| Ce que vous voyez | Cause probable | Correction |
|---|---|---|
| **B** : l'ombre semble percée | La lumière réfléchie est aussi claire que la lumière | Ramenez-la au gris 4 au plus |
| **C** : la boule flotte | L'ombre portée ne passe pas sous elle | Replacez l'ombre sous la boule et ajoutez l'ombre de contact |
| La boule semble coupée en deux | Le terminateur est droit alors que la lumière n'arrive pas exactement de travers | Courbez-le vers l'ombre si la lampe est de votre côté, vers la lampe si elle est derrière la boule |
| La lumière semble venir de deux endroits | Le terminateur et l'ombre portée ne suivent pas la même lampe | Redessinez la flèche, puis les deux limites |

## Exercices

**1. De base.** Construisez la boule de la démonstration, avec ses cinq gris.

**2. Si vous bloquez.** Dans l'outil de la leçon, gardez la lumière à gauche et cochez « Montrer les zones ». Faites une capture d'écran. Dans votre logiciel, repassez les limites sur un nouveau calque, puis remplissez les zones.

**3. À l'œil.** Posez une orange ou une balle mate sur une table, éclairez-la avec une seule lampe placée à un mètre au moins, éteignez les autres et photographiez-la. Passez la photo en gris. Sur un calque au-dessus, tracez le terminateur et le bord de l'ombre portée. Remplissez les zones avec trois gris unis. L'exercice est réussi si, yeux plissés, votre version et la photo montrent les mêmes deux masses.

**4. Pour aller plus loin.** Dans l'outil, choisissez une autre lumière. Observez la boule, cachez l'outil, puis dessinez les limites dans votre logiciel. Cochez ensuite « Montrer les zones » et comparez. Recommencez avec un contre-jour.

**5. Pour votre projet.** Reprenez votre coin de pièce, ou l'objet de la leçon « Assembler des volumes ». Choisissez une lumière lointaine, comme le soleil par une fenêtre : la même flèche sert alors pour tous les objets. Pour chacun, décidez quelles faces sont dans la lumière et lesquelles sont dans l'ombre, puis remplissez-les de deux gris. **Gardez cette image.**

## Vérifier seul

Prenez la boule de l'exercice 1, puis répondez par oui ou par non.

- [ ] Le terminateur touche le contour en deux points opposés.
  > Reliez ces deux points : la ligne doit passer par le centre. Sinon, recentrez l'ellipse.
- [ ] La ligne entre ces deux points est à angle droit avec la flèche, à 5 degrés près.
  > Dupliquez la flèche et tournez la copie de 90 degrés : la ligne doit lui être parallèle. Sinon, tournez l'ellipse et redessinez la limite.
- [ ] L'ombre portée passe sous la boule et part à l'opposé de la lampe.
  > Déplacez-la : elle doit commencer sous la boule, puis s'éloigner de la lampe.
- [ ] Le gris le plus clair de l'ombre reste plus foncé que le gris le plus foncé de la lumière.
  > Lisez V à la pipette. Gardez V 38 au plus dans l'ombre et V 62 au moins dans la lumière.
- [ ] Yeux plissés, vous voyez une masse claire et une masse sombre.
  > Rapprochez les gris de l'ombre entre eux, et éloignez-les de ceux de la lumière.

Un « non » ? Corrigez cette seule zone. Il n'y a pas de note.

*Les seuils de 5 degrés, V 38 et V 62, et la distance d'un mètre, sont des choix de l'académie, à ajuster après les premiers essais.*

## Seconde évaluation

Dans quelques jours, dessinez une boule éclairée depuis la droite, sans relire la leçon. Contrôlez-la, puis comparez avec la première.

## Références

- David Briggs, *The Dimensions of Colour* (S-16), en anglais : [1.3](http://www.huevaluechroma.com/013.php) pour les yeux plissés ; [2.1](http://www.huevaluechroma.com/021.php) pour la place du reflet brillant ; [2.2](http://www.huevaluechroma.com/022.php) pour les zones et le terminateur selon la forme ; [2.3](http://www.huevaluechroma.com/023.php) pour l'ombre portée, l'ombre de contact (*crevice shadow*), la lumière réfléchie et les lampes multiples.
- Harold Speed, *The Practice and Science of Drawing* (B-03), chapitre VIII : l'ombre sur un volume simple et la lumière réfléchie. [Texte intégral](https://www.gutenberg.org/ebooks/14264), en anglais.
- Anson K. Cross, *Free-Hand Drawing*, 1892 (B-11), page 17 : ombre propre et ombre portée réunies en une masse, reflets trop clairs. [Texte numérisé](https://archive.org/details/freehanddrawingl00crosiala), en anglais.
- Les mesures de la démonstration ont été calculées pour une boule vue de loin, 25 degrés au-dessus du sol, avec une lampe éloignée, à gauche et à 40 degrés de hauteur.

---
*Relu par IA à partir des sources citées, non relu par un expert.*
