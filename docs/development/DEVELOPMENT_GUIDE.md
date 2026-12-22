# Continuer le projet sur un autre appareil

Tout ce qui est nécessaire est dans le dépôt : contenus, décisions, état, agents et skills. L'historique des conversations n'est pas transféré et n'est pas nécessaire. N'importe quel compte Claude convient.

## Première installation

1. Installer Git, Python 3.8 ou plus récent, et Claude Code.
2. Donner à l'appareil l'accès en écriture au dépôt : ajouter sa clé SSH au compte GitHub propriétaire, ou inviter un autre compte GitHub comme collaborateur. Le compte Claude et le compte GitHub sont indépendants.
3. Cloner et entrer dans le dossier :

   ```bash
   git clone git@github.com:AlexAdowin/Creativeverse-Academy.git
   cd Creativeverse-Academy
   ```

4. Vérifier l'identité utilisée pour les commits. Elle est visible sur un dépôt public :

   ```bash
   git config user.name
   git config user.email
   ```

5. Ouvrir Claude Code dans ce dossier, accepter de lui faire confiance, puis taper `/resume-project`.

Aucune application n'existe encore : il n'y a ni dépendance à installer ni variable d'environnement.

## Changer d'appareil

| Moment | À faire |
|---|---|
| Avant de quitter un appareil | `/session-checkpoint` : état mis à jour, commit et push |
| En arrivant sur l'autre | `/resume-project` : récupère les changements et indique la prochaine tâche |

Ce qui n'est pas poussé reste sur l'ancien appareil. Évitez de travailler sur deux appareils en même temps.

## Commandes

| Commande | Rôle |
|---|---|
| `python3 tools/fetch_sources.py` | Télécharge les textes sources dans `.sources/`. Utile seulement pour rédiger ou relire une leçon |
| `python3 tools/build_two_point_box_figures.py` | Recalcule les figures de la leçon « boîte » |
| `python3 tools/build_shade_a_color_figures.py` | Recalcule les figures de la leçon « ombrer » |

## Ce qui n'est pas dans le dépôt

- Les textes sources, pour des raisons de droits : le script les récupère.
- Les secrets. Quand l'application en aura besoin, un fichier `.env.example` listera les noms, sans les valeurs.
- La mémoire automatique et les réglages personnels de Claude Code, propres à chaque appareil. Rien d'important ne doit y rester.
