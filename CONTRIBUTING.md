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

动态图片使用 Front Matter 中的 `images` 字段。源码统一写 `/img/`，构建后会使用 `/hardy-blog/img/` 或 `/hardy-blog/en/img/`。笔记配图也可放在 `static/img/blog/`。

## 本地预览

安装 Node.js 24，在项目目录执行以下命令。

```bash
npm ci
npm start
```

开发服务器默认打开简体中文网站。使用 `npm run start:en` 预览英文。执行 `npm run check` 检查代码，执行 `npm run build` 构建两种语言并生成 Pagefind 搜索索引，再用 `npm run serve` 预览生产版本。搜索需要构建后的索引。

## 发布到网站

在 GitHub Desktop 中打开仓库并切换到 `main`。写好文件后，在 Changes 中检查修改，填写提交说明并点击 Commit to main，再点击 Push origin。仓库的 `Deploy to GitHub Pages` 工作流会构建两种语言、生成搜索索引、检查产物并发布。可以在 GitHub 的 Actions 页面查看结果，也可以在那里手动触发。

网站地址为 [Hardy's Blog](https://hardyz0517.github.io/hardy-blog/)，英文入口位于 `/en/`。

## 修改个人资料

在 [个人资料配置](src/data/profile.ts) 中修改显示名称、站点标题、头像路径、GitHub 主页、仓库链接和双语作者说明。头像可放入 `static/img/site/`，并把 `avatar` 改为 `/img/site/头像文件名`。运行 `npm run sync:profile` 生成中英文作者表，将 `blog/authors.yml` 和 `i18n/en/docusaurus-plugin-content-blog/authors.yml` 随配置一起提交。文章继续使用 `authors: author`。

欢迎文章、README 和 `static/img/social-card.svg` 是独立内容。改名时可按需同步。仓库迁移还需更新 `docusaurus.config.ts` 中的 GitHub Pages 配置。

配置自己的 GitHub Discussions 后，可以在 [评论配置](src/data/giscus.ts) 中填写 Giscus 所需信息并启用。当前评论默认关闭，搜索和订阅源可直接使用。

## 绑定自定义域名

1. 在 GitHub 账户的 **Settings → Pages** 验证你拥有的域名。在仓库的 **Settings → Pages → Custom domain** 填写要绑定的域名，保留 **GitHub Actions** 作为发布来源。
2. 按 GitHub 的说明添加 DNS 记录。子域名通常添加 `CNAME` 指向 `hardyz0517.github.io`，根域名使用 GitHub Pages 指定的记录。等待 DNS 检查成功后启用 **Enforce HTTPS**。Actions 部署无需在仓库中添加 `CNAME` 文件。[GitHub Pages 域名指南](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
3. 若域名直接提供本站，将 `docusaurus.config.ts` 的 `siteUrl` 改为新域名的 HTTPS 地址，`baseUrl` 改为 `/`。同步 `static/robots.txt` 的 sitemap URL、`.github/scripts/validate-build.py` 的 `SITE_HOST` 与 `SITE_BASE`（根路径使用空字符串），以及 `.github/scripts/check-performance.py` 的双语路径。更新隐私说明、README 和社交卡片中的旧网址。
4. 构建并检查首页、`/en/`、图片、Pagefind、sitemap、订阅源和 canonical 地址，再推送 `main`。若域名继承自账号网站且依然使用项目子路径，保留实际的 `/hardy-blog/` 前缀。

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
