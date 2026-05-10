# 个人博客网站 — 设计文档

**日期**: 2026-05-10
**状态**: 已确认

---

## 概述

一个基于 Vue 3 + Vite 的纯静态个人博客网站。文章以 Markdown 文件管理，构建时导入，客户端渲染。部署到 Vercel。

## 技术栈

| 类别 | 选择 | 说明 |
|------|------|------|
| 框架 | Vue 3 (Composition API) | 组件化开发 |
| 构建 | Vite | 快速开发 + 构建 |
| 路由 | Vue Router 4 | SPA 客户端路由 |
| 样式 | Tailwind CSS 3 | 原子化 CSS + 暗色模式 |
| Markdown | markdown-it | 客户端解析渲染 |
| 评论 | Giscus | GitHub Discussions 驱动 |
| RSS | feed | 构建脚本生成 |
| 部署 | Vercel | Git push 自动部署 |

## 项目结构

```
boke/
├── posts/                    # Markdown 文章源文件
│   └── *.md                  # 文件名即 slug
├── public/                   # 静态资源
│   └── rss.xml              # 构建生成
├── src/
│   ├── main.js
│   ├── App.vue
│   ├── router/
│   │   └── index.js
│   ├── layouts/
│   │   └── DefaultLayout.vue # Header + 内容区 + Footer
│   ├── pages/
│   │   ├── HomePage.vue      # 文章列表 + 搜索
│   │   ├── PostPage.vue      # 文章详情 + 评论
│   │   ├── TagPage.vue       # 按标签筛选
│   │   └── AboutPage.vue     # 关于页
│   ├── components/
│   │   ├── PostCard.vue      # 文章卡片
│   │   ├── PostList.vue      # 文章列表容器
│   │   ├── TagBadge.vue      # 标签徽章
│   │   ├── SearchBar.vue     # 搜索栏
│   │   ├── CommentSection.vue # Giscus 评论
│   │   └── ThemeToggle.vue   # 暗色模式切换
│   ├── composables/
│   │   ├── usePosts.js       # 文章加载 + 解析
│   │   ├── useSearch.js      # 搜索过滤逻辑
│   │   └── useTheme.js       # 主题切换
│   └── styles/
│       └── main.css          # Tailwind 指令
├── docs/                     # 设计存档
│   └── superpowers/specs/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── vercel.json
└── package.json
```

## 路由设计

| 路径 | 组件 | 说明 |
|------|------|------|
| `/` | HomePage | 文章列表，支持 `?q=` 搜索和 `?tag=` 筛选 |
| `/post/:slug` | PostPage | 文章详情，渲染 Markdown 内容 + 评论区 |
| `/tag/:tag` | TagPage | 展示该标签下的所有文章 |
| `/about` | AboutPage | 静态关于页面 |

所有路由包裹在 DefaultLayout 中，共享 Header / Footer。

## 数据流

### Markdown 文件格式

```md
---
title: 我的第一篇文章
date: 2026-05-10
tags: [Vue, 前端]
excerpt: 这是一篇关于 Vue 的文章...
---

文章正文 Markdown...
```

### 加载流程

```
构建时:
  posts/*.md  ── import.meta.glob ──→  Map<slug, { frontmatter, rawMarkdown }>

运行时:
  usePosts.js:
    1. rawMarkdown → markdown-it → HTML
    2. frontmatter 提取: title, date, tags, excerpt
    3. 按 date 倒序排列
```

### 搜索流程

```
用户输入关键词 → useSearch 过滤:
  - 匹配 title (优先级高)
  - 匹配 tags
  - 匹配 excerpt
→ 实时更新文章列表
```

## 功能详情

### 1. 文章列表 (HomePage)
- 按日期倒序展示所有文章
- 每篇文章显示: 标题、日期、标签、摘要
- 搜索栏实时过滤
- URL query 参数驱动: `?q=xxx` 或 `/?tag=vue`

### 2. 文章详情 (PostPage)
- 根据 `:slug` 加载对应 Markdown
- markdown-it 渲染，支持代码高亮
- 底部嵌入 Giscus 评论区
- 显示标签，点击跳转到 TagPage

### 3. 标签筛选 (TagPage)
- 展示该标签下所有文章
- 标签云组件可复用

### 4. 关于页 (AboutPage)
- 静态页面，Markdown 或 Vue 组件均可

### 5. 暗色模式
- Tailwind `class` 策略: `<html class="dark">`
- ThemeToggle 按钮切换，状态存入 localStorage
- 首次访问检测 `prefers-color-scheme`

### 6. 评论 (Giscus)
- 需要用户在 GitHub 仓库安装 Giscus app
- 配置 data-repo、data-repo-id、data-category、data-category-id
- 通过环境变量或配置文件注入

### 7. 搜索
- 纯客户端过滤，无需后端
- 实时响应输入，无防抖用于即时反馈

### 8. RSS
- 构建脚本: `scripts/generate-rss.js`
- 使用 `feed` 包生成 RSS 2.0
- 输出到 `public/rss.xml`
- `vite.config.js` 中 hook 构建流程

## 部署

Vercel 一键部署：
1. 推送代码到 GitHub
2. 在 Vercel 中导入项目
3. Vercel 自动识别 Vite 项目，无需额外配置
4. 每次 push 自动部署

`vercel.json`:
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist"
}
```

## 验证方式

1. `npm run dev` 启动开发服务器
2. 浏览首页查看文章列表
3. 点击文章进入详情页
4. 搜索功能正常工作
5. 标签筛选正常工作
6. 暗色模式切换正常
7. `npm run build` 构建成功，dist/ 产出静态文件
8. 构建后 rss.xml 生成正确
