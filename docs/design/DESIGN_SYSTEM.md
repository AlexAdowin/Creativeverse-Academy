# Design system

Version 0.1, à valider avec la [maquette](mockups/index.html). Valeurs de référence : [mockup.css](mockups/mockup.css).

## Idée directrice

L'interface reprend les codes de l'atelier : **bleu de construction** pour ce qui se trace, **rouge de correction** pour ce qui se vérifie, **encre** pour ce qui est définitif. La couleur porte toujours ce sens et ne décore pas.

## Couleurs

| Nom | Valeur | Emploi | Contraste sur le papier |
|---|---|---|---|
| Papier | `#f5f8fa` | Fond | — |
| Feuille | `#ffffff` | Fond des figures et exercices | — |
| Encre | `#17203a` | Texte, bouton principal | 15,1 |
| Encre légère | `#4c5872` | Texte secondaire | 6,7 |
| Bleu de construction | `#a4dded` | Geste clé, poignées, repères | Fond seulement ; encre dessus : 10,8 |
| Bleu lien | `#0b5c86` | Liens | 6,8 |
| Rouge de correction | `#b3261e` | À corriger, arêtes cachées | 6,1 |
| Vert acquis | `#1f6b45` | Critère atteint | 6,1 |

Un seul thème clair pour cette version : le fond modifie la perception des couleurs, ce qui fausserait les leçons de couleur. Une information n'est jamais portée par la couleur seule.

## Typographie

- Titres : Bricolage Grotesque. Texte : Atkinson Hyperlegible, conçue pour la lisibilité.
- Toutes deux sous licence SIL OFL, hébergées avec le site, sans appel à un service externe.
- Texte de 18 px, lignes de 66 caractères au plus.

## Espacement et grille

Pas de 8, 16, 24, 40, 64 et 96 px. Largeur maximale de 1216 px. Une seule colonne sous 832 px.

## Composants

| Composant | États |
|---|---|
| Bouton principal | Repos, survol, focus |
| Ligne de module | Prête, en préparation |
| Geste clé | Un seul par leçon |
| Critère oui/non | Vide, oui, non avec correction |
| Poignée | Repos, déplacement, focus |

Zones tactiles : 24 px au minimum, 44 px visés. Focus toujours visible. Animations absentes par défaut ; toute animation future respecte la réduction de mouvement.
