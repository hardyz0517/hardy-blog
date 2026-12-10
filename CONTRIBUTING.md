# 内容发布指南

文章、笔记、动态和图片都存放在仓库文件中。日常写作可以使用文本编辑器和 GitHub Desktop 完成。

`blog/`、`docs/`、`moments/` 与 `static/img/` 存放发布内容和图片。`src/`、`docusaurus.config.ts`、`sidebars.ts` 和 `.github/` 管理网站代码、构建与部署。`scripts/` 存放维护命令。

## 写作命令

```bash
npm run new:post
npm run new:note
npm run new:moment
```

文章和笔记依次询问分类、标题、简短描述和文件名。标题可以用中文，描述和文件名可按回车使用默认值。命令以北京时间填入 `date`，文件名重名时追加 `-2`、`-3` 等序号。动态只询问可选标题，直接使用当天日期和序号命名。生成后打开终端显示的文件，换成自己的正文再提交。

## 新建博客文章

运行 `npm run new:post`，或将 [文章模板](templates/blog-post.mdx) 复制到 `blog/` 下的主题目录。题解放在 `solutions/`，算法文章放在 `algorithms/`，游记放在 `travel/`，生活随笔放在 `life/`。需要在 Problem 组件中显示题解时，使用题目 ID 作为 `.mdx` 文件名，例如 `P1000.mdx`。

每篇文章填写 `title`、`description`、`date`、`authors: author` 和 `tags`。日期使用带时区的 YAML 时间戳，如 `date: 2026-12-07T12:00:00+08:00`，不用引号。标签需先在 `blog/tags.yml` 中定义。可选的 `summary` 显示在文章摘要卡片中。在开头段落后放置 `{/* truncate */}`，控制博客列表中的摘要范围。

正文使用 Markdown 或 MDX。行内公式使用 `$...$`，独立公式使用 `$$...$$`。代码块注明语言，C++ 使用 `cpp`。

## 新建知识笔记

运行 `npm run new:note`，或手动创建带标题和简短描述的 `.md` 或 `.mdx` 文件。比赛记录放在 `docs/contest/`，算法笔记放在 `docs/note/`，项目文档放在 `docs/project/`。

```md
---
title: 笔记标题
description: 本文记录笔记主题和主要内容。
---

## 内容

从这里开始写。
```

侧边栏根据目录中的文件自动生成。一个主题需要多篇笔记时，可以新建子目录，内容写好后随文件一起发布。

题面可以通过 `Problem` 组件嵌入笔记。参照 [竞赛首页](docs/contest/index.mdx) 和 [题面示例](docs/contest/_problems/Example/index.mdx) 添加题目，同目录的代码文件会显示为独立标签页。

## 发布动态

运行 `npm run new:moment`，或复制 [动态模板](moments/_template.md)。首条动态可命名为 `moments/2026-12-07.md`，同一天的其他动态可命名为 `2026-12-07-2.md`、`2026-12-07-3.md`。

`date` 为必填项，支持 `2026-12-07` 这样的日期或带时区的时间戳，例如 `2026-12-07T12:00:00+08:00`。`title`、`location`、`images` 和 `links` 均可选，删去模板中暂时用不到的字段。网站按 `date` 倒序排列，同一时间按文件序号倒序排列。

多张图片依次添加到 `images` 列表，路径使用 `/img/moments/`。填写实际宽高可减少加载时的布局变化，图片支持点击预览。

```yaml
images:
  - src: /img/moments/2026/2026-12-07-01.jpg
    width: 1600
    height: 1200
    alt: 图片说明
```

## 添加图片

将图片放在 `static/img/` 下，按用途存入 `site/`、`blog/`、`moments/` 或 `gallery/`。文件名使用便于识别的小写英文，多张图片可以加日期和序号，例如 `2026-12-07-01.jpg`。

博客和笔记使用站内绝对路径引用图片。

```md
![图片说明](/img/blog/2026-12-07-diagram.png)
```

动态图片使用 Front Matter 中的 `images` 字段。源码统一写 `/img/`，Docusaurus 会为英文动态生成 `/en/img/` 路径。文章和笔记的图片由构建流程打包。笔记配图也可放在 `static/img/blog/`。

## 本地预览

安装 Node.js 24，在项目目录执行以下命令。

```bash
npm ci
npm start
```

开发服务器默认打开简体中文网站。使用 `npm run start:en` 预览英文。执行 `npm run check` 检查代码，执行 `npm run build` 构建两种语言并生成 Pagefind 搜索索引，再用 `npm run serve` 预览生产版本。搜索需要构建后的索引。

## 发布到网站

在 GitHub Desktop 中打开仓库并切换到 `main`。写好文件后，在 Changes 中检查修改，填写提交说明并点击 Commit to main，再点击 Push origin。仓库的 `Deploy to GitHub Pages` 工作流会构建两种语言、生成搜索索引、检查产物并发布。可以在 GitHub 的 Actions 页面查看结果，也可以在那里手动触发。

发布时，Markdown 和 MDX 的 Prettier 格式差异仅产生警告。若要在本地严格检查排版，可运行 `npm run format:check`。

网站地址为 [hardyzheng.com](https://hardyzheng.com/)，英文入口位于 `/en/`。

## 修改个人资料

| 要修改的内容                                     | 位置                                                                                      |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| 昵称、站点标题                                   | [profile.ts](src/data/profile.ts) 中的 `displayName`、`siteTitle`                         |
| 头像                                             | 图片放到 `static/img/site/`，在 `profile.ts` 的 `avatar` 填 `/img/site/文件名`            |
| About 开头的自我介绍                             | `profile.ts` 中的 `bio`。可用 `{name}` 引用昵称                                           |
| 首页社交按钮和源码链接                           | `profile.ts` 中的 `socialLinks`、`repositoryUrl`                                          |
| 首页搜索摘要、页脚简介、文章作者说明             | `profile.ts` 中的 `tagline`、`footerDescription`、`author`                                |
| 打字机、兴趣标签、信息卡片、导航卡片、头像问候语 | [home.ts](src/data/home.ts)                                                               |
| About 的其他段落、列表、链接和图片               | [中文版 MDX](src/pages/about/_content.mdx)、[英文版 MDX](src/pages/about/_content.en.mdx) |

配置字段带有中文注释。中英文共用的文案可以直接填字符串。需要翻译时，在同一个字段填写 `{ 'zh-Hans': '中文', en: 'English' }`。省略 `en` 时会显示中文。这适用于简介、作者说明和首页可翻译条目。昵称、图片路径和链接由两种语言共用。

About 正文使用 Markdown 语法，可直接添加段落、二级标题、列表和图片。两个版本中的 `{props.bio}` 都读取 `profile.ts` 的简介，`props.repositoryUrl` 都读取同一条源码链接。修改简介或链接时只需改配置。About 其余正文按语言分别编辑。

修改昵称、头像或作者说明时，只需提交 `profile.ts` 及新增的头像图片。启动本地预览和生产构建时，Docusaurus 会根据 `profile.ts` 为当前语言生成作者表。文章继续使用 `authors: author`。预览正在运行时，修改资料后重启预览即可查看更新后的文章作者卡片。

欢迎文章、README 和 `static/img/social-card.svg` 是独立内容。改名时可按需同步。仓库迁移还需更新 `docusaurus.config.ts` 中的 GitHub Pages 配置。

配置自己的 GitHub Discussions 后，可以在 [评论配置](src/data/giscus.ts) 中填写 Giscus 所需信息并启用。当前评论默认关闭，搜索和订阅源可直接使用。

## 绑定自定义域名

1. 在 GitHub 账户的 **Settings → Pages** 添加 `hardyzheng.com`。按提示为 `_github-pages-challenge-hardyz0517` 添加 TXT 记录，使用 GitHub 生成的值。完成验证后保留 TXT 记录。
2. 在仓库的 **Settings → Pages → Custom domain** 保存 `hardyzheng.com`，发布来源使用 **GitHub Actions**。在 DNS 服务商处为根域名 `@` 添加四条 A 记录 `185.199.108.153`、`185.199.109.153`、`185.199.110.153` 和 `185.199.111.153`。将 `www` 的 CNAME 指向 `hardyz0517.github.io`。DNS 检查成功且证书可用后启用 **Enforce HTTPS**。[GitHub Pages 域名指南](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
3. 更换域名时，同步 `docusaurus.config.ts`、`static/robots.txt`、`.github/scripts/validate-build.py`、隐私说明、README 和社交卡片。如果同时更换部署子路径，也要同步 `.github/scripts/check-performance.py` 的双语路径。
4. 构建并检查首页、`/en/`、图片、Pagefind、sitemap、订阅源和 canonical 地址，再推送 `main`。发布后检查旧网址跳转和 HTTPS。

## 选择性更新上游

先提交或暂存本地改动，再从同步后的 `main` 建临时分支。预先用 `git branch -r` 查明上游默认分支，以下以 `upstream/main` 为例。

```bash
git switch main
git pull --ff-only origin main
git fetch upstream
git switch -c codex/upstream-update
git log --oneline HEAD..upstream/main
git show --stat <commit>
git show <commit>
```

可直接使用的单个提交通过 `git cherry-pick -x <commit>` 引入。只需部分改动时，按 `git show` 中的差异手动应用所需片段，并在提交说明记录上游 SHA。检查冲突和引入的依赖，避免恢复上游个人内容、域名、统计、部署与第三方服务配置。跑完 `npm run check:ci` 和双语构建，再通过 PR 合入，或在 `main` 使用 `git merge --ff-only codex/upstream-update` 后推送。遇到难以解决的 cherry-pick 冲突可执行 `git cherry-pick --abort`。
