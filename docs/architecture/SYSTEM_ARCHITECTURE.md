# Architecture système

Statut : **proposition**. Rien n'est installé. Le choix définitif relève de la phase 3 et de votre validation.

## Forme générale

Un monolithe modulaire : une seule application, une seule base, des modules métier aux frontières nettes. Une petite équipe n'a rien à gagner à exploiter plusieurs services.

| Module | Responsabilité |
|---|---|
| `identity` | Comptes, profils, rôles |
| `catalog` | Écoles, parcours, compétences, prérequis |
| `content` | Cours, leçons, sources, cycle de publication |
| `learning` | Inscriptions, progression |
| `assessment` | Travaux, soumissions, grilles, preuves, compétences acquises |
| `portfolio` | Présentation publique des travaux |
| `labs` | Laboratoires interactifs, chargés à la demande |
| `assistant` | Assistant IA derrière une interface indépendante du fournisseur |

Un module n'accède pas aux tables d'un autre : il passe par ses fonctions publiques.

## Modèle métier : points structurants

- Une compétence appartient à plusieurs parcours. Les relations parcours–cours et cours–compétence sont de type plusieurs-à-plusieurs.
- Les prérequis forment un graphe orienté sans cycle, à contrôler à l'écriture.
- `LearningProgress` (consultation) et `CompetencyRecord` (maîtrise) restent séparés. Un `CompetencyRecord` pointe toujours vers des preuves.
- Une soumission évaluée n'est jamais écrasée : chaque tentative est une nouvelle ligne.
- Une évaluation conserve la version de la grille utilisée.
- Chaque preuve porte son origine : `automatic`, `self_assessment` ou `project`.
- Les textes pédagogiques sont stockés par langue (`fr`, `en`) sous un même identifiant de leçon. La progression ne dépend pas de la langue.

Le schéma complet attend la validation du modèle métier (phase 3).

## Options techniques

Versions relevées sur npm le 2026-12-22.

| Sujet | Proposition | Alternatives | Motif |
|---|---|---|---|
| Application | Next.js 16 (16.5.3), React 19 | React Router, Astro | Couvre pages de contenu et espace connecté |
| Langage | TypeScript **6.0**, strict | TypeScript 7.1 | Voir ci-dessous |
| Style | Tailwind CSS 4 et composants accessibles sans style imposé | Bibliothèque complète | Permet une identité propre |
| Base | PostgreSQL | — | Données très relationnelles |
| Hébergement des données | Supabase (base, authentification, fichiers) | PostgreSQL managé, Better Auth et stockage S3 | Moins de services à assembler |
| Accès aux données | Drizzle ORM | Prisma | Proche du SQL ; Prisma 8 est en version candidate sur npm |
| Administration du contenu | À comparer : Payload CMS ou développement interne | Fichiers MDX dans Git | Brouillons et rôles existent déjà dans Payload |
| Laboratoires | Canvas 2D, puis Three.js | — | Three.js uniquement pour la 3D |
| Tests | Vitest, Playwright | — | Unitaire et parcours complets |

Framer Motion est aujourd'hui publié sous le nom `motion`. Il ne sera ajouté que si les transitions CSS ne suffisent pas.

## Contraintes constatées

1. **TypeScript 7.1 n'est pas utilisable avec l'outillage actuel.** `typescript-eslint` et `eslint-config-next` déclarent accepter `>=4.8.4 <6.1.0`. On fige donc TypeScript 6.0.x.
2. **Playwright ne liste plus Ubuntu 20.04** : sa documentation indique Ubuntu 22.04, 24.04 et 26.04. Les tests navigateur risquent de ne pas tourner sur ce poste. Solutions : mettre le système à jour, ou les exécuter en intégration continue.
3. **Node 22 arrive en fin de vie le 2027-04-30.** Node 24 est maintenu jusqu'au 2028-04-30 : il est préférable de démarrer dessus.
4. **Docker et PostgreSQL sont absents du poste.** L'environnement Supabase local repose sur des conteneurs. Il faudra installer Docker ou employer une base de développement distante.
5. **Mémoire limitée** : 7,6 Gio au total, environ 1,5 Gio disponible lors du contrôle. Faire tourner Docker, Next.js et un navigateur ensemble sera difficile.
6. **Offre gratuite de Supabase** : base de 500 Mo, 1 Go de fichiers, deux projets actifs, mise en pause après une semaine de faible activité ([tarifs](https://supabase.com/pricing)). Suffisant pour développer, pas pour stocker des portfolios.

## Sécurité, dès la conception

- Autorisations contrôlées dans la couche métier du serveur. Les règles RLS de PostgreSQL servent de seconde barrière.
- Fichiers téléversés : type réel et taille contrôlés, noms régénérés, accès par URL signée.
- Clés d'API côté serveur uniquement.
- Journal des actions d'administration et d'évaluation.

`SECURITY.md`, `DATABASE_SCHEMA.md` et `API_DESIGN.md` seront rédigés en phase 3.
