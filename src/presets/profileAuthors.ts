import { join, relative, resolve } from 'node:path';
import classic, { type Options } from '@docusaurus/preset-classic';
import type { LoadContext } from '@docusaurus/types';
import { generate } from '@docusaurus/utils';
import { localizeText, siteProfile } from '../data/profile';

export default async function profileAuthorsPreset(context: LoadContext, options: Options) {
  if (options.blog === false) return classic(context, options);

  const { generatedFilesDir, i18n, siteDir } = context;
  const locale = i18n.currentLocale;
  const file = `profile-authors/${locale}.json`;
  const { displayName, avatar, author } = siteProfile;
  const authors = {
    author: {
      name: displayName,
      title: localizeText(author.title, locale),
      description: localizeText(author.description, locale),
      image_url: avatar,
      page: false,
    },
  };

  // The Blog plugin resolves its author file as it initializes, after presets run.
  await generate(generatedFilesDir, file, JSON.stringify(authors));
  const blogDir = resolve(siteDir, options.blog?.path ?? 'blog');
  return classic(context, {
    ...options,
    blog: { ...options.blog, authorsMapPath: relative(blogDir, join(generatedFilesDir, file)) },
  });
}
