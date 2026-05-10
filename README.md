# 我的博客

基于 **Vue 3 + Vite + Tailwind CSS** 构建的纯静态个人博客，文章以 Markdown 撰写，一键部署到 Vercel。

## 功能

- **Markdown 文章** — 在 `posts/` 目录下写 `.md` 文件，自动渲染为文章
- **标签分类** — 文章通过 frontmatter 声明标签，支持按标签筛选
- **全文搜索** — 客户端实时搜索，匹配标题、标签和摘要
- **暗色模式** — 跟随系统偏好，可手动切换，偏好持久化到 localStorage
- **评论系统** — 集成 Giscus，基于 GitHub Discussions
- **RSS 订阅** — 构建时自动生成 `rss.xml`
- **响应式设计** — Tailwind CSS 移动端适配

## 项目结构

```
boke/
├── posts/                    # Markdown 文章（文件名即 URL slug）
│   └── hello-world.md
├── src/
│   ├── main.js               # 入口
│   ├── App.vue               # 根组件
│   ├── router/index.js       # Vue Router 路由配置
│   ├── layouts/
│   │   └── DefaultLayout.vue # 公共布局（Header + Footer）
│   ├── pages/
│   │   ├── HomePage.vue      # 首页：文章列表 + 搜索
│   │   ├── PostPage.vue      # 文章详情 + 评论
│   │   ├── TagPage.vue       # 按标签筛选文章
│   │   └── AboutPage.vue     # 关于页
│   ├── components/
│   │   ├── PostCard.vue      # 文章卡片
│   │   ├── PostList.vue      # 文章列表容器
│   │   ├── TagBadge.vue      # 标签徽章
│   │   ├── SearchBar.vue     # 搜索栏
│   │   ├── ThemeToggle.vue   # 暗色模式切换
│   │   └── CommentSection.vue # Giscus 评论
│   ├── composables/
│   │   ├── usePosts.js       # 文章加载与解析
│   │   ├── useSearch.js      # 搜索逻辑
│   │   └── useTheme.js       # 主题切换
│   └── styles/
│       └── main.css          # Tailwind 入口 + 自定义样式
├── scripts/
│   └── generate-rss.js       # RSS 生成脚本
├── docs/                     # 设计文档存档
├── public/                   # 静态资源（RSS 输出）
├── index.html                # HTML 入口
├── vite.config.js            # Vite 配置
├── tailwind.config.js        # Tailwind 配置
├── postcss.config.js         # PostCSS 配置
├── vercel.json               # Vercel 部署配置
└── package.json
```

## 快速开始

### 环境要求

- **Node.js** >= 18
- **npm** >= 9

### 本地开发

```bash
# 克隆项目
git clone https://github.com/<你的用户名>/<你的仓库>.git
cd <你的仓库>

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

浏览器访问 `http://localhost:5173` 即可看到博客。

### 构建生产版本

```bash
npm run build
```

构建产物输出到 `dist/` 目录，可直接部署到任何静态托管平台。

### 预览构建结果

```bash
npm run preview
```

## 撰写文章

在 `posts/` 目录下创建 `.md` 文件，文件名即为文章 URL（例如 `my-first-post.md` → `/post/my-first-post`）。

每篇文章需要包含 YAML frontmatter：

```markdown
---
title: 文章标题
date: 2026-05-10
tags: [标签1, 标签2]
excerpt: 文章摘要，会显示在首页卡片和搜索结果中
---

文章正文（Markdown）...
```

| 字段 | 必填 | 说明 |
|------|------|------|
| `title` | 是 | 文章标题 |
| `date` | 是 | 发布日期，格式 `YYYY-MM-DD` |
| `tags` | 否 | 标签数组，用于分类和筛选 |
| `excerpt` | 否 | 摘要，显示在首页卡片中 |

## 评论系统（Giscus）

本项目使用 Giscus 作为评论系统，基于 GitHub Discussions。

### 配置步骤

1. 在 GitHub 上创建一个**公开仓库**（或使用已有仓库）
2. 进入仓库 → Settings → General，勾选 **Discussions** 功能
3. 访问 [Giscus](https://giscus.app/zh-CN)，按指引配置
4. 在 Giscus 配置页面获取以下信息：
   - `data-repo` — 仓库名，如 `owner/repo`
   - `data-repo-id` — 仓库 ID
   - `data-category` — Discussion 分类名，推荐 `Announcements`
   - `data-category-id` — 分类 ID
5. 将获取到的值填入 `src/components/CommentSection.vue` 中的对应位置

```javascript
// src/components/CommentSection.vue
script.setAttribute('data-repo', '你的用户名/你的仓库')
script.setAttribute('data-repo-id', 'R_kgDOxxxxx')
script.setAttribute('data-category', 'Announcements')
script.setAttribute('data-category-id', 'DIC_kwDOxxxxx')
```

> 开发环境下评论不会加载（Giscus 需要真实域名）。部署后即可正常使用。

## 部署到 Vercel

### 准备工作

1. [注册 Vercel 账号](https://vercel.com/signup)（推荐使用 GitHub 账号注册）
2. 将项目代码推送到 GitHub 仓库

### Git & GitHub 设置

```bash
# 在项目目录下初始化 Git
git init
git add .
git commit -m "初始化个人博客"

# 在 GitHub 上创建新仓库（不要勾选 README、.gitignore 等模板文件）

# 关联远程仓库并推送
git remote add origin https://github.com/<你的用户名>/<你的仓库>.git
git branch -M main
git push -u origin main
```

### 一键部署

1. 登录 [Vercel](https://vercel.com/dashboard)
2. 点击 **Add New** → **Project**
3. 从列表中选择你的博客仓库，点击 **Import**
4. Vercel 会自动识别 Vite 项目，无需修改任何配置
5. 点击 **Deploy**，等待构建完成

部署完成后 Vercel 会提供一个 `https://xxx.vercel.app` 域名。

### 自定义域名（可选）

1. 在 Vercel 项目面板 → Settings → Domains
2. 添加你的域名，如 `blog.example.com`
3. 在域名 DNS 服务商处添加 Vercel 要求的 CNAME 记录
4. 等待 DNS 生效，Vercel 会自动签发 SSL 证书

### 自动部署

之后每次 `git push` 到 `main` 分支，Vercel 都会自动重新构建和部署。

## 自定义

### 修改博客名称

- `index.html` — `<title>` 标签
- `src/layouts/DefaultLayout.vue` — Header 中的博客名称
- `scripts/generate-rss.js` — RSS feed 标题和链接

### 修改关于页

编辑 `src/pages/AboutPage.vue` 中的 HTML 内容。

### 修改 RSS 链接

编辑 `scripts/generate-rss.js`，将 `https://example.com/` 替换为你的实际域名。

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | Vue 3 (Composition API) |
| 构建 | Vite |
| 路由 | Vue Router 4 |
| 样式 | Tailwind CSS 4 |
| Markdown | markdown-it |
| 评论 | Giscus |
| RSS | feed |
| 部署 | Vercel |
