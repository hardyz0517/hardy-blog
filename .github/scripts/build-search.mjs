import { join } from 'node:path';
import { close, createIndex } from 'pagefind';

const outDir = process.argv[2];
if (!outDir) throw new Error('Expected the Docusaurus output directory.');

try {
  const { index, errors } = await createIndex({ rootSelector: 'main' });
  if (!index || errors.length) {
    throw new Error(errors.join('\n') || 'Pagefind failed to create an index.');
  }

  const indexed = await index.addDirectory({ path: outDir });
  if (indexed.errors.length) throw new Error(indexed.errors.join('\n'));

  const written = await index.writeFiles({ outputPath: join(outDir, 'pagefind') });
  if (written.errors.length) throw new Error(written.errors.join('\n'));
  console.log(`[Pagefind] Generated search index in ${outDir}.`);
} finally {
  await close();
}
