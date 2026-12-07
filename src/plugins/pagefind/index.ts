import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import type { LoadContext, Plugin } from '@docusaurus/types';

export default function pagefindPlugin({ siteDir }: LoadContext): Plugin {
  return {
    name: 'pagefind',
    postBuild({ outDir }) {
      // Keep Pagefind's ESM API outside Docusaurus's CommonJS plugin loader.
      execFileSync(process.execPath, [join(siteDir, '.github/scripts/build-search.mjs'), outDir], {
        stdio: 'inherit',
      });
    },
  };
}
