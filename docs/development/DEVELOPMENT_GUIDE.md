# Continuer le projet sur un autre appareil

Tout ce qui est nécessaire est dans le dépôt : contenus, décisions, état, agents et skills. L'historique des conversations n'est pas transféré et n'est pas nécessaire. N'importe quel compte Claude convient.

## Première installation

1. Installer Git, Node.js 22.12 ou plus récent, Python 3.8 ou plus récent, Firefox (pour `npm run e2e`) et Claude Code.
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

## Lancer l'application

```bash
cd web
npm ci
npm run dev
```

Ouvrir ensuite <http://localhost:3000>. Les dépendances occupent environ 700 Mo. Aucune variable d'environnement n'est nécessaire. La progression reste dans le navigateur : pour la retrouver sur un autre appareil, l'exporter puis l'importer depuis la page « Ma progression ». Les dessins de l'atelier restent aussi dans le navigateur et ne sont pas dans cet export : les enregistrer en PNG.

## Changer d'appareil

| Moment | À faire |
|---|---|
| Avant de quitter un appareil | `/session-checkpoint` : état mis à jour, commit et push |
| En arrivant sur l'autre | `/resume-project` : récupère les changements et indique la prochaine tâche |

Ce qui n'est pas poussé reste sur l'ancien appareil. Évitez de travailler sur deux appareils en même temps.

## Commandes

Les commandes `npm` se lancent dans `web/`, les scripts Python à la racine.

| Commande | Rôle |
|---|---|
| `npm run dev` | Lance l'application en local |
| `npm test` | Tests des contenus, de la progression et de la géométrie |
| `npm run e2e` | Joue les parcours dans Firefox sur le site construit, avec contrôle d'accessibilité. `npm run e2e -- app cylinder` en choisit quelques-uns. Firefox doit être installé ; `FIREFOX_PATH` indique un autre emplacement |
| `SHOW_DRAFTS=1 npm run dev` | Montre aussi les leçons en brouillon |
| `npm run lint` et `npm run typecheck` | Contrôles du code |
| `npm run build` | Construit le site dans `web/out/`. Échoue si une leçon est incomplète |
| `python3 tools/fetch_sources.py` | Télécharge les textes sources dans `.sources/`. Utile seulement pour rédiger ou relire une leçon |
| `python3 tools/build_<leçon>_figures.py` | Recalcule les figures d'une leçon |

## Ce qui n'est pas dans le dépôt

- Les textes sources, pour des raisons de droits : le script les récupère.
- Les secrets. Quand l'application en aura besoin, un fichier `.env.example` listera les noms, sans les valeurs.
- La mémoire automatique et les réglages personnels de Claude Code, propres à chaque appareil. Rien d'important ne doit y rester.
