#!/usr/bin/env node

import inquirer from 'inquirer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import createDirectoryContents, {
  assertTargetIsFree,
  UserError,
} from './createDirectoryContents.js';

const CURR_DIR = process.cwd();
const TEMPLATES_DIR = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  'templates'
);

// Ordre et libellés du menu. Un dossier absent de cette liste apparaît à la fin, sous son nom.
const LABELS = {
  'vite+reactJS': 'Vite + React (JavaScript)',
  'vite+reactTS': 'Vite + React (TypeScript)',
  'vite+react+tailwindJS': 'Vite + React + Tailwind CSS (JavaScript)',
  'vite+react+tailwindTS': 'Vite + React + Tailwind CSS (TypeScript)',
  nextjs: 'Next.js + Tailwind CSS (TypeScript)',
  flutter: 'Flutter (light/dark, FR/EN)',
  'android-java': 'Android (Java, no Gradle)',
};
const ORDER = Object.keys(LABELS);
const rank = (name) => (ORDER.includes(name) ? ORDER.indexOf(name) : ORDER.length);

const CHOICES = fs
  .readdirSync(TEMPLATES_DIR, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort((a, b) => rank(a) - rank(b) || a.localeCompare(b))
  .map((value) => ({ name: LABELS[value] || value, value }));

const detectPackageManager = () => {
  const agent = (process.env.npm_config_user_agent || '').split('/')[0];
  return ['pnpm', 'npm', 'yarn', 'bun'].includes(agent) ? agent : 'pnpm';
};

const nextSteps = (targetPath) => {
  const has = (file) => fs.existsSync(path.join(targetPath, file));
  if (has('package.json')) {
    const pm = detectPackageManager();
    return [`${pm} install`, pm === 'npm' || pm === 'bun' ? `${pm} run dev` : `${pm} dev`];
  }
  if (has('pubspec.yaml')) return ['flutter create .', 'flutter pub get', 'flutter run'];
  if (has('build.sh')) return ['bash build.sh'];
  return [];
};

const QUESTIONS = [
  {
    name: 'template',
    type: 'list',
    message: 'What project template would you like to generate?',
    choices: CHOICES,
    pageSize: 10,
  },
  {
    name: 'name',
    type: 'input',
    message: 'Project name:',
    validate(input) {
      if (!/^(\.|[A-Za-z\d_-]+)$/.test(input)) {
        return 'Project name may only include letters, numbers, underscores and hyphens.';
      }
      try {
        assertTargetIsFree(path.resolve(CURR_DIR, input));
      } catch (error) {
        return error.message;
      }
      return true;
    },
  },
];

inquirer
  .prompt(QUESTIONS)
  .then(({ template, name }) => {
    const targetPath = path.resolve(CURR_DIR, name);
    createDirectoryContents(path.join(TEMPLATES_DIR, template), targetPath);

    const steps = [...(name === '.' ? [] : [`cd ${name}`]), ...nextSteps(targetPath)];
    console.log(`\nProject created in ${targetPath}`);
    if (steps.length) console.log(`\nNext steps:\n  ${steps.join('\n  ')}\n`);
  })
  .catch((error) => {
    console.error(error instanceof UserError ? error.message : error);
    process.exitCode = 1;
  });
