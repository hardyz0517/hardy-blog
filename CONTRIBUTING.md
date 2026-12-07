# 内容发布指南

文章、笔记、动态和图片都存放在仓库文件中。日常写作可以使用文本编辑器和 GitHub Desktop 完成。

## 新建博客文章

将 [文章模板](templates/blog-post.mdx) 复制到 `blog/` 下的主题目录，再修改文件开头的 Front Matter 和正文。题解放在 `solutions/`，算法文章放在 `algorithms/`，游记放在 `travel/`，生活随笔放在 `life/`。按实际内容创建目录。

每篇文章填写 `title`、`description`、带时区的 `date`、`authors: author` 和 `tags`。标签需先在 `blog/tags.yml` 中定义。可选的 `summary` 显示在文章摘要卡片中。在开头段落后放置 `{/* truncate */}`，控制博客列表中的摘要范围。

正文使用 Markdown 或 MDX。行内公式使用 `$...$`，独立公式使用 `$$...$$`。代码块注明语言，C++ 使用 `cpp`。

## 新建知识笔记

比赛记录放在 `docs/contest/`，算法笔记放在 `docs/note/`，项目文档放在 `docs/project/`。创建 `.md` 或 `.mdx` 文件，在开头填写标题和简短描述。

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

复制 [动态模板](moments/_template.md)，命名为 `moments/2026-12-07.md` 这样的日期文件。每天使用一个文件，同一天的补充内容可以写成新段落。

`date` 为必填项，支持 `2026-12-07` 这样的日期或带时区的时间戳，例如 `2026-12-07T12:00:00+08:00`。`title`、`location`、`images` 和 `links` 均可选，删去模板中暂时用不到的字段。正文支持 Markdown，网站自动读取文件并按时间倒序排列。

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

动态图片使用 Front Matter 中的 `images` 字段。图片与网站一起发布，构建时会添加 GitHub Pages 项目路径。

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

在 [个人资料配置](src/data/profile.ts) 中修改显示名称、头像路径、GitHub 主页和仓库链接。当前头像使用网站 Logo，可将自己的头像放入 `static/img/site/` 后修改配置。博客作者信息位于 `blog/authors.yml`。

配置自己的 GitHub Discussions 后，可以在 [评论配置](src/data/giscus.ts) 中填写 Giscus 所需信息并启用。当前评论默认关闭，搜索和订阅源可直接使用。
