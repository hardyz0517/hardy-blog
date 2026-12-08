import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

import { execSync } from 'child_process';
import { simpleHash } from '@docusaurus/utils';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import remarkProblem from './src/remark/remarkProblem';
import { toShanghaiDateTimeString } from './src/utils/dateTime';
import { siteProfile } from './src/data/profile';

const defaultLocale = 'zh-Hans';
const siteUrl = 'https://hardyz0517.github.io';
const baseUrl = '/hardy-blog/';
const siteTitle = "Hardy's Blog";
const storageNamespace = simpleHash(`${siteUrl}/hardy-blog/`, 3);

function safeGit(cmd: string, fallback = ''): string {
  try {
    return execSync(cmd, { stdio: ['ignore', 'pipe', 'ignore'] })
      .toString()
      .trim();
  } catch {
    return fallback;
  }
}

const BUILD_TIME = toShanghaiDateTimeString(new Date());
const GIT_SHA = safeGit('git rev-parse --short=8 HEAD', 'dev');
const GIT_COUNT = safeGit('git rev-list --count HEAD', '0');
const DEBUG_ID = `${GIT_SHA}-${GIT_COUNT}`;

const config: Config = {
  title: siteTitle,
  tagline: '发布 OI 题解、算法文章、项目文档与生活随笔。',
  favicon: 'img/logo.svg',
  headTags: [
    {
      tagName: 'link',
      attributes: {
        rel: 'apple-touch-icon',
        href: `${baseUrl}img/logo.svg`,
      },
    },
  ],

  future: {
    v4: true,
    faster: true,
  },

  url: siteUrl,
  baseUrl,

  storage: { namespace: storageNamespace },

  organizationName: 'hardyz0517',
  projectName: 'hardy-blog',

  trailingSlash: false,
  onBrokenLinks: 'throw',

  customFields: {
    buildTime: BUILD_TIME,
    debugId: DEBUG_ID,
  },

  i18n: {
    defaultLocale,
    locales: [defaultLocale, 'en'],
    localeConfigs: {
      'zh-Hans': { baseUrl: '/hardy-blog/' },
      en: { baseUrl: '/hardy-blog/en/' },
    },
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',

          // showLastUpdateAuthor: true,
          showLastUpdateTime: true,
          editUrl: 'https://github.com/hardyz0517/hardy-blog/edit/main/',

          remarkPlugins: [
            remarkMath,
            remarkProblem,
            [require('@docusaurus/remark-plugin-npm2yarn'), { sync: true }],
          ],
          rehypePlugins: [rehypeKatex],
          admonitions: { extendDefaults: true, keywords: ['example'] },
        },
        blog: {
          showReadingTime: true,
          blogTitle: 'Blog',
          blogDescription: siteTitle,
          postsPerPage: 'ALL',
          blogSidebarCount: 0,
          // Logical pinning: frontmatter `pinned: true` floats the post to the
          // top of the listing while preserving its real publish date.
          processBlogPosts: async ({ blogPosts }) => {
            const pinned = blogPosts.filter((p) => p.metadata.frontMatter.pinned === true);
            const rest = blogPosts.filter((p) => p.metadata.frontMatter.pinned !== true);
            return [...pinned, ...rest];
          },
          feedOptions: {
            title: siteTitle,
            description: siteTitle,
            type: 'all',
            xslt: true,
          },

          // showLastUpdateAuthor: true,
          showLastUpdateTime: true,
          editUrl: 'https://github.com/hardyz0517/hardy-blog/edit/main/',

          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',

          remarkPlugins: [
            remarkMath,
            remarkProblem,
            [require('@docusaurus/remark-plugin-npm2yarn'), { sync: true }],
          ],
          rehypePlugins: [rehypeKatex],
          admonitions: { extendDefaults: true, keywords: ['example'] },
        },
        pages: {
          remarkPlugins: [
            remarkMath,
            remarkProblem,
            [require('@docusaurus/remark-plugin-npm2yarn'), { sync: true }],
          ],
          rehypePlugins: [rehypeKatex],
          admonitions: { extendDefaults: true, keywords: ['example'] },
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/social-card.svg',
    navbar: {
      hideOnScroll: true,
      title: siteProfile.displayName,
      logo: {
        alt: siteProfile.displayName,
        src: 'img/logo.svg',
      },
      items: [
        { label: '博客', to: '/blog', position: 'left' },
        {
          label: '笔记',
          position: 'left',
          items: [
            { label: '竞赛', to: '/docs/contest' },
            { label: '算法笔记', to: '/docs/note' },
            { label: '项目文档', to: '/docs/project' },
          ],
        },
        { label: '动态', to: '/blog/moments', position: 'left' },
        { label: '关于', to: '/about', position: 'left' },
        { label: '设置', to: '/settings', position: 'right' },
        { type: 'localeDropdown', position: 'right' },
      ],
    },
    footer: {
      links: [
        {
          title: '内容',
          items: [
            { label: '竞赛', to: '/docs/contest' },
            { label: '算法笔记', to: '/docs/note' },
            { label: '项目文档', to: '/docs/project' },
            { label: '博客', to: '/blog' },
            { label: '动态', to: '/blog/moments' },
          ],
        },
        {
          title: '页面',
          items: [
            { label: '关于', to: '/about' },
            { label: '设置', to: '/settings' },
            { label: '隐私说明', to: '/privacy' },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} <a href="${siteProfile.repositoryUrl}">${siteProfile.displayName}</a>. Built with&nbsp;<a href="https://docusaurus.io/" target="_blank">Docusaurus</a>.`,
    },
    prism: {
      theme: prismThemes.vsLight,
      darkTheme: prismThemes.vsDark,
    },
    docs: {
      sidebar: {
        hideable: true,
        // autoCollapseCategories: true,
      },
    },
    colorMode: {
      respectPrefersColorScheme: true,
    },
    // announcementBar: {
    //   id: 'announcement',
    //   content: 'Happy New Year!',
    // },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 4,
    },
  } satisfies Preset.ThemeConfig,

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
    mermaid: true,
  },

  clientModules: [
    require.resolve('./src/clientModules/applyPreferences.ts'),
    require.resolve('./src/clientModules/katexCopyTex.ts'),
    require.resolve('./src/clientModules/consoleSignature.ts'),
    require.resolve('./src/clientModules/konami.ts'),
  ],

  themes: ['@docusaurus/theme-mermaid', '@docusaurus/theme-live-codeblock'],

  plugins: [
    require.resolve('./src/plugins/pagefind/index.ts'),
    require.resolve('./src/plugins/privacyLastUpdate/index.ts'),
    require.resolve('./src/plugins/externalFonts/index.ts'),
    require.resolve('./src/plugins/problemChunks/index.ts'),
    require.resolve('./src/plugins/mermaidChunks/index.ts'),
    require.resolve('./src/plugins/blogCatalog/index.ts'),
  ],
};

export default config;
