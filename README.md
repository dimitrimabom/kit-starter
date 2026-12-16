# Kit-Starter

Un outil en ligne de commande pour démarrer un projet à partir de mes modèles.

## Utilisation

```bash
pnpm dlx @altplus/kit-starter
```

ou avec npm :

```bash
npx @altplus/kit-starter
```

Choisir un modèle (flèches puis Entrée), puis donner un nom au projet, ou `.` pour le dossier courant.
Le dossier cible doit être vide (un `.git` seul est accepté) : rien n'est jamais écrasé.

Pour un modèle web, ensuite :

```bash
cd mon-projet
pnpm install
pnpm dev
```

pnpm est conseillé. Lancé avec npm, yarn ou bun, le CLI affiche les commandes de ce gestionnaire.

## Modèles

| Dossier                 | Contenu                                           | Prérequis          |
| ----------------------- | ------------------------------------------------- | ------------------ |
| `vite+reactJS`          | Vite 8, React 19, ESLint                          | Node 20.19+/22.12+ |
| `vite+reactTS`          | Vite 8, React 19, TypeScript, ESLint              | Node 20.19+/22.12+ |
| `vite+react+tailwindJS` | + Tailwind CSS 4, Prettier                        | Node 20.19+/22.12+ |
| `vite+react+tailwindTS` | + Tailwind CSS 4, Prettier, TypeScript            | Node 20.19+/22.12+ |
| `nextjs`                | Next.js 16 (App Router), Tailwind, TypeScript     | Node 20.9+         |
| `flutter`               | Thème clair/sombre, français et anglais           | Flutter            |
| `android-java`          | Java, `build.sh`, sans Gradle                     | JDK 17+, SDK 36    |

Le CLI lui-même fonctionne avec Node 18+ ; les prérequis ci-dessus concernent les projets générés.

## Ajouter un modèle

1. Créer un dossier dans `templates/` : il apparaît automatiquement dans le menu.
2. Facultatif : lui donner un libellé et une position dans `LABELS`, en haut de `index.js`.
3. Nommer son `.gitignore` `_gitignore` (npm exclut les `.gitignore` du paquet) ; il est renommé à la copie.
4. Pour un modèle Node : ajouter `packageManager` au `package.json`. Les scripts d'installation
   à autoriser se déclarent dans un `pnpm-workspace.yaml` (clé `allowBuilds`), voir `templates/nextjs/`.
5. Ne jamais y mettre de clé ni de secret : seulement un `.env.example`.
6. Vérifier le contenu du paquet avec `pnpm pack --dry-run`.
