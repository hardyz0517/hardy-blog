export type LocalizedText =
  | string
  | {
      // 简体中文文案，也用于未提供英文时的回退。
      'zh-Hans': string;
      // 可选的英文文案。两个语言共用的文字直接写成字符串。
      en?: string;
    };

type SocialLink = {
  // 社交平台名称，用于无障碍朗读。
  label: LocalizedText;
  // 个人主页的完整网址。
  href: string;
  // 图标名称，格式为 `图标集:图标名`。
  icon: string;
};

type SiteProfile = {
  displayName: string;
  siteTitle: string;
  avatar: string;
  bio: LocalizedText;
  tagline: string;
  footerDescription: LocalizedText;
  socialLinks: SocialLink[];
  repositoryUrl: string;
  author: { title: LocalizedText; description: LocalizedText };
};

export const siteProfile: SiteProfile = {
  // 昵称，用于首页、导航栏、动态、页脚和文章作者。
  displayName: 'Hardy',
  // 网站标题，用于页面标题和订阅源。
  siteTitle: "Hardy's Blog",
  // 头像放在 `static/img/site/`，此处填写以 `/img/` 开头的路径。
  avatar: '/img/site/avatar.jpg',
  // About 页顶部的简短介绍。`{name}` 会替换为上面的昵称，可省略。
  bio: {
    'zh-Hans': '{name} 在这里发布 OI 题解、算法文章、知识笔记、项目文档和个人随笔。',
    en: '{name} uses this site to publish OI solutions, algorithm articles, notes, project documentation, and personal writing.',
  },
  // 首页搜索引擎摘要。
  tagline: '发布 OI 题解、算法文章、项目文档与生活随笔。',
  // 页脚中的站点简介。
  footerDescription: {
    'zh-Hans': '分享技术笔记、项目经验与学习思考的个人网站。',
    en: 'OI solutions, algorithm notes, project documentation, and everyday writing.',
  },
  // 首页社交按钮按此顺序显示。只填写愿意公开的账号。
  socialLinks: [
    { label: 'GitHub', href: 'https://github.com/hardyz0517', icon: 'simple-icons:github' },
  ],
  // 站点源码仓库，用于 About、页脚和文章编辑链接。
  repositoryUrl: 'https://github.com/hardyz0517/hardy-blog',
  // 博客作者表的附加资料。编辑后运行 `npm run sync:profile`。
  author: {
    // 作者卡片上的身份说明。
    title: { 'zh-Hans': '博客作者', en: 'Blog Author' },
    // Docusaurus 作者表中的简短说明。
    description: { 'zh-Hans': '个人网站与博客', en: 'Website and blog author' },
  },
};

export function localizeText(text: LocalizedText, locale: string): string {
  if (typeof text === 'string') return text;
  return locale === 'en' ? (text.en ?? text['zh-Hans']) : text['zh-Hans'];
}
