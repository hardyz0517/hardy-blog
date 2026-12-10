import { execFileSync } from 'node:child_process';

const status = execFileSync(
  'git',
  ['status', '--porcelain=v1', '--untracked-files=all', '--', 'i18n/zh-Hans'],
  { encoding: 'utf8' }
);

if (status.trim()) {
  console.error(`Chinese translation files differ from HEAD:\n${status}`);
  process.exitCode = 1;
} else {
  console.log('Chinese translation files match HEAD.');
}
