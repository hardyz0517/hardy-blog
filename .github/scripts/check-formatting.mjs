import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import prettier from 'prettier';

const changedFiles = new Set();
const fileLists = [
  ['diff', ['diff', '--name-only', '--diff-filter=ACMR', 'HEAD']],
  ['commit', ['diff', '--name-only', '--diff-filter=ACMR', 'HEAD^', 'HEAD']],
  ['untracked', ['ls-files', '--others', '--exclude-standard']],
];
const prettierExtensions = new Set([
  '.css',
  '.html',
  '.js',
  '.json',
  '.md',
  '.mdx',
  '.mjs',
  '.scss',
  '.ts',
  '.tsx',
  '.yml',
  '.yaml',
]);

for (const [label, args] of fileLists) {
  try {
    const output = execFileSync('git', args, { encoding: 'utf8' });
    for (const file of output.split(/\r?\n/).filter(Boolean)) changedFiles.add(file);
  } catch (error) {
    if (label !== 'commit') throw error;
  }
}

const formatFiles = [...changedFiles]
  .filter((file) => existsSync(file) && prettierExtensions.has(file.slice(file.lastIndexOf('.'))))
  .sort();
const invalidFiles = [];

for (const file of formatFiles) {
  const source = await readFile(file, 'utf8');
  const config = await prettier.resolveConfig(file);
  if (!(await prettier.check(source, { ...config, filepath: file }))) {
    invalidFiles.push(file);
  }
}

if (invalidFiles.length > 0) {
  console.error(`Prettier check failed for changed files:\n${invalidFiles.join('\n')}`);
  process.exitCode = 1;
} else {
  console.log(`Prettier check passed for ${formatFiles.length} changed files.`);
}
