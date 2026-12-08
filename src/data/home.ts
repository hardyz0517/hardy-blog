import type { LocalizedText } from './profile';

type InterestTag = {
  // 标签上显示的文字。
  label: LocalizedText;
  // 标签图标，格式为 `图标集:图标名`。
  icon: string;
};

type InfoRow = {
  // 此行显示的文字。
  value: LocalizedText;
  // 此行的图标名称。
  icon: string;
  // 可选的链接。省略时显示普通文字。
  href?: string;
};

type NavigationCard = {
  // 卡片显示的标题。
  title: LocalizedText;
  // 站内路径，以 `/` 开头，语言前缀会自动添加。
  href: string;
  // 卡片图标名称。
  icon: string;
};

type HomeContent = {
  topicPrefix: LocalizedText;
  topics: LocalizedText[];
  interestTags: InterestTag[];
  navigationCards: [NavigationCard, NavigationCard, NavigationCard, NavigationCard];
  infoRows: InfoRow[];
  mascotGreeting: LocalizedText;
};

export const homeContent: HomeContent = {
  // 打字机文字前的固定短语。英文若需要分隔，保留末尾空格。
  topicPrefix: { 'zh-Hans': '记录', en: 'Writing about ' },
  // 轮播文字按顺序播放。置空数组可隐藏整行。
  topics: [
    { 'zh-Hans': 'OI 题解', en: 'OI Solutions' },
    { 'zh-Hans': '算法', en: 'Algorithms' },
    { 'zh-Hans': '项目', en: 'Projects' },
    { 'zh-Hans': '旅行与日常', en: 'Travel and everyday life' },
  ],
  // 昵称下的兴趣标签，建议使用少量短标签。
  interestTags: [
    { label: 'OI', icon: 'lucide:trophy' },
    { label: { 'zh-Hans': '算法', en: 'Algorithms' }, icon: 'lucide:binary' },
    { label: { 'zh-Hans': '笔记', en: 'Notes' }, icon: 'lucide:notebook-pen' },
    { label: { 'zh-Hans': '旅行', en: 'Travel' }, icon: 'lucide:map' },
    { label: { 'zh-Hans': '生活', en: 'Life' }, icon: 'lucide:coffee' },
  ],
  // Bento 网格右侧的四张导航卡片，顺序与显示位置一致。
  navigationCards: [
    { title: { 'zh-Hans': '博客', en: 'Blog' }, href: '/blog', icon: 'lucide:pen-line' },
    { title: { 'zh-Hans': '笔记', en: 'Notes' }, href: '/docs/note', icon: 'lucide:book-open' },
    {
      title: { 'zh-Hans': '动态', en: 'Moments' },
      href: '/blog/moments',
      icon: 'lucide:messages-square',
    },
    { title: { 'zh-Hans': '关于', en: 'About' }, href: '/about', icon: 'lucide:user-round' },
  ],
  // 底部信息卡片的各行，按数组顺序显示。
  infoRows: [
    { value: 'Markdown · MDX', icon: 'lucide:file-text' },
    { value: 'GitHub Pages', icon: 'simple-icons:githubpages', href: 'https://pages.github.com' },
  ],
  // 点开头像后显示的问候语。
  mascotGreeting: { 'zh-Hans': '你好呀，欢迎来玩！', en: 'Hello.' },
};
