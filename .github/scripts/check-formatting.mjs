import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';
import prettier from 'prettier';

const warnMarkdown = process.argv.includes('--warn-markdown');
const baseSha = process.env.FORMAT_BASE_SHA;
const markdownExtensions = new Set(['.md', '.mdx']);
const prettierExtensions = new Set([
  ...markdownExtensions,
  '.css',
  '.html',
  '.js',
  '.json',
  '.mjs',
  '.scss',
  '.ts',
  '.tsx',
  '.yml',
  '.yaml',
]);

function git(args) {
  return execFileSync('git', args, { encoding: 'utf8' });
}

const base = baseSha || git(['rev-list', '--parents', '-1', 'HEAD']).trim().split(' ')[1];
const diff = ['diff', '--name-only', '-z', '--diff-filter=ACMR'];
const committedFiles =
  base && !/^0+$/.test(base) ? git([...diff, base, 'HEAD', '--']) : git(['ls-files', '-z']);
const changedFiles = new Set(
  [
    committedFiles,
    git([...diff, 'HEAD', '--']),
    git(['ls-files', '-z', '--others', '--exclude-standard']),
  ].flatMap((output) => output.split('\0'))
);
const formatFiles = [...changedFiles]
  .filter((file) => prettierExtensions.has(extname(file)) && existsSync(file))
  .sort();
const markdownWarnings = [];
const invalidFiles = [];

for (const file of formatFiles) {
  const source = await readFile(file, 'utf8');
  const config = await prettier.resolveConfig(file);
  if (!(await prettier.check(source, { ...config, filepath: file }))) {
    const results =
      warnMarkdown && markdownExtensions.has(extname(file)) ? markdownWarnings : invalidFiles;
    results.push(file);
  }
}

if (markdownWarnings.length > 0) {
  console.warn(`Prettier warnings for Markdown files:\n${markdownWarnings.join('\n')}`);
}

if (invalidFiles.length > 0) {
  console.error(`Prettier check failed for changed files:\n${invalidFiles.join('\n')}`);
  process.exitCode = 1;
} else if (markdownWarnings.length === 0) {
  console.log(`Prettier check passed for ${formatFiles.length} changed files.`);
}
