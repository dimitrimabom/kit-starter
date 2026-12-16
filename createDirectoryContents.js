import fs from 'fs';
import path from 'path';

// Une erreur "prévue" : affichée à l'utilisateur sans pile d'appels.
export class UserError extends Error {}

// Un dossier qui ne contient que `.git` (git init, dépôt tout juste cloné) est considéré vide.
export const assertTargetIsFree = (targetPath) => {
  if (!fs.existsSync(targetPath)) return;
  if (!fs.statSync(targetPath).isDirectory()) {
    throw new UserError(`"${targetPath}" already exists and is not a folder.`);
  }
  if (fs.readdirSync(targetPath).some((entry) => entry !== '.git')) {
    throw new UserError(
      `"${targetPath}" already exists and is not empty. Nothing was written.\n` +
        'Choose another name, or run the command in an empty folder.'
    );
  }
};

const restoreGitignores = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git') continue;
    const entryPath = path.join(dir, entry.name);
    if (entry.isDirectory()) restoreGitignores(entryPath);
    else if (entry.name === '_gitignore') {
      fs.renameSync(entryPath, path.join(dir, '.gitignore'));
    }
  }
};

const createDirectoryContents = (templatePath, targetPath) => {
  assertTargetIsFree(targetPath);
  fs.cpSync(templatePath, targetPath, {
    recursive: true,
    force: false,
    errorOnExist: true,
  });
  restoreGitignores(targetPath);
};

export default createDirectoryContents;
