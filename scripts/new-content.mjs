import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative, resolve } from 'node:path';
import { createInterface } from 'node:readline';
import { stdin, stdout } from 'node:process';
import prettier from 'prettier';
import { toShanghaiDateTimeString } from '../src/utils/dateTime.ts';

const root = resolve(import.meta.dirname, '..');
const postTags = {
  solutions: ['oi', 'solution'],
  algorithms: ['algorithm'],
  travel: ['travel'],
  life: ['life'],
};
const noteCategories = ['contest', 'note', 'project'];
const reservedName = /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])$/i;

async function writeContent(directory, stem, extension, content) {
  const destination = join(root, directory);
  await mkdir(destination, { recursive: true });
  const filepath = join(destination, `${stem}.${extension}`);
  const formatted = await prettier.format(content, {
    ...(await prettier.resolveConfig(filepath)),
    filepath,
  });

  for (let number = 1; ; number += 1) {
    const filename = number === 1 ? stem : `${stem}-${number}`;
    const path = join(destination, `${filename}.${extension}`);
    const alternate = join(destination, `${filename}.${extension === 'md' ? 'mdx' : 'md'}`);
    if (existsSync(alternate)) continue;

    try {
      await writeFile(path, formatted, { encoding: 'utf8', flag: 'wx' });
      console.log(`已创建 ${relative(root, path)}`);
      return;
    } catch (error) {
      if (error.code !== 'EEXIST') throw error;
    }
  }
}

async function createContent(kind, ask) {
  const timestamp = toShanghaiDateTimeString(new Date());
  const date = timestamp.slice(0, 10);
  if (kind === 'moment') {
    const title = await ask('动态标题（可留空）');
    const fields = [`date: ${JSON.stringify(timestamp)}`];
    if (title) fields.push(`title: ${JSON.stringify(title)}`);
    await writeContent('moments', date, 'md', `---\n${fields.join('\n')}\n---\n\n在这里写动态。\n`);
    return;
  }

  const isPost = kind === 'post';
  const choices = isPost ? Object.keys(postTags) : noteCategories;
  const defaultCategory = isPost ? 'life' : 'note';
  const category =
    (await ask(`分类（${choices.join(' / ')}，默认 ${defaultCategory}）`)) || defaultCategory;
  if (!choices.includes(category)) throw new Error(`无效的分类 ${category}`);

  const title = await ask('标题');
  if (!title) throw new Error('请填写标题。');
  const description = (await ask('简短描述（默认使用标题）')) || title;
  const defaultStem = `${kind}-${date}`;
  const stem = (await ask(`文件名（可留空，默认 ${defaultStem}）`)) || defaultStem;
  if (
    !/^[a-z0-9]+(?:[-_][a-z0-9]+)*$/i.test(stem) ||
    reservedName.test(stem) ||
    stem.length > 100
  ) {
    throw new Error('文件名请使用英文字母、数字、连字符或下划线，且不带扩展名。');
  }

  const fields = [
    `title: ${JSON.stringify(title)}`,
    `description: ${JSON.stringify(description)}`,
    `date: ${timestamp}`,
  ];
  let body = '\n## 内容\n\n从这里开始写。\n';
  if (isPost) {
    fields.push('authors: author', `tags: [${postTags[category].join(', ')}]`);
    const template = await readFile(join(root, 'templates/blog-post.mdx'), 'utf8');
    body = template.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
    if (body === template || !body.trim()) throw new Error('文章模板缺少 Front Matter 或正文。');
  }

  await writeContent(
    `${isPost ? 'blog' : 'docs'}/${category}`,
    stem,
    isPost ? 'mdx' : 'md',
    `---\n${fields.join('\n')}\n---\n${body}`
  );
}

const kind = process.argv[2];
if (!['post', 'note', 'moment'].includes(kind)) {
  throw new Error('请使用 npm run new:post、npm run new:note 或 npm run new:moment。');
}

const input = createInterface({
  input: stdin,
  output: stdout,
  terminal: Boolean(stdin.isTTY && stdout.isTTY),
});
const lines = input[Symbol.asyncIterator]();
try {
  await createContent(kind, async (prompt) => {
    stdout.write(`${prompt} > `);
    const line = await lines.next();
    if (line.done) throw new Error('输入已结束，未创建文件。');
    return line.value.trim();
  });
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  input.close();
}
