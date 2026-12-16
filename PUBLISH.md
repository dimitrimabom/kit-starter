# Publier @altplus/kit-starter

Étapes manuelles. Ce fichier n'est pas inclus dans le paquet.

Avant : fusionner `improve-cli` dans `main`, se placer sur `main`, arbre git propre
(`pnpm publish` refuse sinon), et vérifier le contenu avec `pnpm pack --dry-run`.

1. Créer l'organisation npm `altplus` (gratuite) : https://www.npmjs.com/org/create
2. Activer l'authentification à deux facteurs : npmjs.com > Account > Two-Factor Authentication.
3. Se connecter et vérifier le compte (doit afficher `dimitrimabom`) :
   ```bash
   npm login
   npm whoami
   ```
4. Publier :
   ```bash
   pnpm publish --access public
   ```
5. Marquer l'ancien paquet comme obsolète, une fois le nouveau visible sur npm :
   ```bash
   npm deprecate kit-starter "Déplacé vers @altplus/kit-starter"
   ```
6. Tester dans un dossier vide :
   ```bash
   pnpm dlx @altplus/kit-starter
   ```
