# Proposal

## Why

站点目前只有基础 `<title>` 与 `lang`，缺少搜索引擎与社交分享所需的 `description`、`canonical`、Open Graph / Twitter Card 元信息，也没有 `robots.txt`；同时页面缺少 `<main>` 主内容地标，Hero 区块没有可访问名称。补全 SEO 基础元信息与爬虫声明，并完成语义化 HTML 审查与修复，提升搜索引擎收录与社交分享展示效果。

## What Changes

- 更新 `index.html` 的 `<head>`：
  - 新增 `<meta name="description">`（中文站点简介）
  - 新增 `<link rel="canonical" href="https://sgerpguochao.github.io/my_website_1/">`
  - 新增 Open Graph 标签：`og:type`（website）、`og:site_name`、`og:title`、`og:description`、`og:url`、`og:locale`（zh_CN）
  - 新增 Twitter Card 标签：`twitter:card`（summary）、`twitter:title`、`twitter:description`
  - 保持现有 `<title>`（郭超 | FDE 开发者）、`lang="zh-CN"`、viewport、charset 与防 FOUC 内联脚本不变
- 新增 `public/robots.txt`：`User-agent: *` + `Allow: /`，允许包括 Googlebot 在内的所有爬虫索引（构建后输出到 `dist/robots.txt`）
- 语义化 HTML 审查与修复（不改视觉样式）：
  - `App.tsx` 用 `<main>` 包裹 `<Hero />` 与 `<ProjectSection />`（`<Navbar />` 的 `<header>` 保留在 `<main>` 外）
  - `Hero.tsx` 为 `<h1>` 增加 `id="hero-title"`，`<section id="home">` 增加 `aria-labelledby="hero-title"`，使 Hero 区块具备可访问名称
  - 审查确认已符合项：`html lang="zh-CN"`、`<header>` + `<nav aria-label="主导航">` + `ul/li/a`、唯一 `h1` → `h2` → `h3` 标题层级、`#projects` 的 `aria-labelledby`、卡片 `<article>` + `<h3>`、所有 `<img>` 有 `alt`、链接/按钮可访问名称与 `focus-visible`、页面 `id` 唯一
  - 当前无页脚内容，不新增 `<footer>`；完整审查结论与修复记录写入 design.md

### Out-of-Scope（严禁开发）

- 不做 `sitemap.xml`
- 不做 `og:image` / `twitter:image` 等社交分享图片（无绝对图片资源）
- 不做 JSON-LD 结构化数据、hreflang 多语言标签
- 不新增页脚（`<footer>`）内容
- 不改动任何视觉样式、页面文案与现有功能行为（Hero、项目区、导航、主题切换、粒子背景）
- 不修改 `vite.config.ts` 部署配置（`base` 仍不在本次范围）
- 不包含并行变更 `add-about-section` 的“关于我”区域（尚未实现，不在本次范围）

## Capabilities

### New Capabilities

- `seo`: 页面基础元信息（title/description/canonical/lang）、Open Graph 与 Twitter Card 社交分享标签、robots.txt 爬虫声明、语义化 HTML 结构（`<main>` 地标、区块可访问名称、标题层级、图片 alt）

### Modified Capabilities

无。现有规范（`hero-section`、`navigation`、`project-section`、`particle-background`、`theme-switching`）对 DOM 结构、链接、锚点与主题行为的要求均不因本次改动而变化：`<main>` 包裹不改变布局与锚点目标，Hero 的 `aria-labelledby` 不改变视觉与 `#home` 锚点。

## Impact

- **现有功能影响评估**：
  - `index.html` 仅在 `<head>` 新增 meta/link 标签，现有 title、viewport、主题初始化脚本顺序与逻辑不变；主题切换与防 FOUC 不受影响
  - `App.tsx` 增加 `<main>` 包裹层（无样式类，block 容器不改变 Hero 全屏高度与项目区布局）；`<Navbar />` 的 `<header>` 保持在 `<main>` 外
  - `Hero.tsx` 仅新增 `h1` 的 `id` 与 `<section>` 的 `aria-labelledby`，不改变视觉、`#home` 锚点、粒子画布与 CTA
  - 页面链接总数仍为 8、Tab 顺序不变；`public/robots.txt` 为新增静态文件，不影响构建产物与首屏性能
  - 风险提示：GitHub Pages 项目站点部署在 `/my_website_1/` 子路径，`robots.txt` 将发布在 `https://sgerpguochao.github.io/my_website_1/robots.txt`，而爬虫默认读取域名根 `/robots.txt`（详见 design.md 风险说明）
- **代码**：修改 `index.html`、`src/App.tsx`、`src/components/Hero/Hero.tsx`；新增 `public/robots.txt`
- **依赖**：不引入新的运行时依赖
- **部署/兼容**：纯静态文件，不影响现有构建流程
