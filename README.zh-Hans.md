<div align="center">
  <h1>Hardy's Blog</h1>
  <p><a href="README.md">English</a> · <strong>简体中文</strong></p>
  <p>
    <a href="https://github.com/hardyz0517/hardy-blog/actions/workflows/deploy.yml"><img alt="GitHub Pages 部署" src="https://img.shields.io/github/actions/workflow/status/hardyz0517/hardy-blog/deploy.yml?branch=main&style=flat-square" /></a>
    <img alt="最近提交" src="https://img.shields.io/github/last-commit/hardyz0517/hardy-blog?style=flat-square" />
    <img alt="主要语言" src="https://img.shields.io/github/languages/top/hardyz0517/hardy-blog?style=flat-square" />
    <img alt="仓库大小" src="https://img.shields.io/github/repo-size/hardyz0517/hardy-blog?style=flat-square" />
    <img alt="代码格式：Prettier" src="https://img.shields.io/badge/code_style-prettier-ff69b4?style=flat-square" />
    <img alt="MIT 许可协议" src="https://img.shields.io/github/license/hardyz0517/hardy-blog?style=flat-square" />
  </p>
</div>

## 网站简介

Hardy's Blog 是一个以简体中文为默认语言的个人网站，用于发布 OI 题解、算法笔记、项目文档、旅行记录和日常随笔。网站地址为 [Hardy's Blog on GitHub Pages](https://hardyz0517.github.io/hardy-blog/)。

本站基于 [lailai0916 的 Docusaurus 网站](https://github.com/lailai0916/lailai0916.github.io) 继续开发，保留了其 MIT 许可协议和源代码历史。

## 网站特性

📝 **文件写作** — 博客文章、知识笔记和动态均以 Markdown 或 MDX 文件管理。

🔎 **本地搜索** — Pagefind 在构建时为博客和文档生成静态索引，无需搜索服务账号。

📚 **知识库** — 比赛记录、算法笔记和项目文档使用 Docusaurus Docs 管理。

🖼️ **本地图片** — 博客、动态和相册图片存放在 `static/img/`，随网站一起发布。

🌗 **主题设置** — 保留深色模式和外观偏好设置。

💬 **可选评论** — 保留 Giscus 接入能力，配置 GitHub Discussions 前默认关闭。

📦 **GitHub Pages** — GitHub Actions 使用 Node.js 24 构建两种语言，并在推送到 `main` 后部署静态网站。

🎨 **复用原有界面** — 保留 Docusaurus 页面布局，并使用已发布的 [@lailai0916/ui](https://github.com/lailai0916/ui) 组件库。

## 快速开始

```bash
git clone https://github.com/hardyz0517/hardy-blog.git
cd hardy-blog
npm ci
npm start
```

使用 Node.js 24。开发服务器默认打开简体中文页面。运行 `npm run start:en` 可预览英文。运行 `npm run build` 构建双语站点并生成 Pagefind 索引，再用 `npm run serve` 在本地测试搜索。

运行 `npm run new:post`、`npm run new:note` 或 `npm run new:moment` 按提示建文件，也可手动创建 Markdown 文件。推送 `main` 后由 GitHub Actions 自动发布。[维护指南](CONTRIBUTING.md) 涵盖写作、配图、个人资料、自定义域名和选择性更新上游。

## 项目结构

```bash
hardy-blog/
├── .github/                        # 构建与部署自动化
│   ├── scripts/                    # 构建和内容检查
│   └── workflows/                  # GitHub Pages 部署
├── blog/                           # 长文章
├── docs/                           # 比赛、笔记和项目文档
├── moments/                        # 每条动态使用一个文件
├── scripts/                        # 写作命令与作者同步
├── src/                            # Docusaurus 页面、组件和主题
├── static/                         # 本地图片和静态文件
├── templates/                      # 写作模板
├── docusaurus.config.ts            # 网站和语言配置
├── package-lock.json               # npm 依赖锁定文件
├── package.json                    # 命令和依赖
└── sidebars.ts                     # 文档导航
```

修改 `src/data/profile.ts` 更新个人资料，再运行 `npm run sync:profile` 生成 Docusaurus 作者表。

[依赖安全审计](DEPENDENCY-AUDIT.md)记录了已修复项、剩余风险和升级条件。

## 许可协议

本项目代码采用 [MIT 许可协议](LICENSE)，网站内容采用 [CC BY 4.0 许可协议](LICENSE-docs)。
