import { execFileSync } from 'node:child_process';

const status = execFileSync('git', ['status', '--porcelain=v1', '--untracked-files=all'], {
  encoding: 'utf8',
});

if (status.trim()) {
  console.error(`Repository contains uncommitted changes:\n${status}`);
  process.exitCode = 1;
} else {
  console.log('Repository is clean.');
}
