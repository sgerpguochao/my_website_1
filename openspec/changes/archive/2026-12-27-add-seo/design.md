# Design

## Context

动机与范围见 proposal.md，行为契约见 `specs/seo`。当前状态与约束：

- [index.html](../../../index.html)：`<html lang="zh-CN">`，`<head>` 含 charset、favicon、viewport、`<title>郭超 | FDE 开发者</title>`、防 FOUC 主题内联脚本；**缺少** `meta description`、`canonical`、Open Graph / Twitter Card 标签
- `public/` 仅有 `favicon.svg`、`icons.svg`，**无 `robots.txt`**
- [src/App.tsx](../../../src/App.tsx) 渲染 `<Navbar />`、`<Hero />`、`<ProjectSection />`，**没有 `<main>` 地标**
- [src/components/Hero/Hero.tsx](../../../src/components/Hero/Hero.tsx) 的 `<section id="home">` **没有可访问名称**（未通过 `aria-labelledby` 关联 `<h1>`）
- [src/components/Projects/ProjectSection.tsx](../../../src/components/Projects/ProjectSection.tsx) 已有 `<section id="projects" aria-labelledby="projects-title">`；卡片为 `<article>` + `<h3>` + `<img alt>`
- 站点绝对地址（已确认）：`https://sgerpguochao.github.io/my_website_1/`；`vite.config.ts` 尚未配置 `base`（不在本次范围）
- 存在并行活跃变更 `add-about-section`（已 propose、尚未 apply），本次只基于当前已实现代码
- 项目约束：样式只用 Tailwind、组件 PascalCase、不新增运行时依赖、不修改视觉样式

## 语义化 HTML 审查报告（当前实现）

| 审查项 | 现状 | 结论 |
|--------|------|------|
| `html lang` | `<html lang="zh-CN">` | ✓ 已符合 |
| 文档头 | charset、viewport、title 齐全 | ✓ 已符合（缺 description/canonical/OG，由本次新增） |
| 地标 `<header>` | Navbar 使用 `<header>` | ✓ 已符合 |
| 导航 `<nav>` | `<nav aria-label="主导航">` + `<ul>/<li>/<a>` | ✓ 已符合 |
| 主内容 `<main>` | **缺失**，Hero 与项目区直接位于根节点 | ✗ 待修复：用 `<main>` 包裹 Hero 与项目区 |
| 区块可访问名称 | `#projects` 有 `aria-labelledby="projects-title"`；`#home` **无**可访问名称 | ✗ 待修复：`#home` 关联 `h1` |
| 标题层级 | 唯一 `h1`（郭超）→ `h2`（我的项目）→ `h3`（项目名），无跳级 | ✓ 已符合 |
| 卡片语义 | `<article>` + `<h3>` + `<p>` | ✓ 已符合 |
| 图片替代文本 | 4 张项目截图均有 `alt`（含项目名） | ✓ 已符合 |
| 交互元素可访问名称 | 导航链接、CTA、GitHub 链接、主题按钮均有可访问名称与 `focus-visible` | ✓ 已符合 |
| `id` 唯一性 | `home`、`projects`、`projects-title`、`root` 无重复 | ✓ 已符合 |
| 页脚 `<footer>` | 当前无页脚内容 | — 不新增（列为 out-of-scope） |

## Goals / Non-Goals

**Goals:**

- 在 `index.html` 补齐 description、canonical、Open Graph 与 Twitter Card 标签，并保证与 title/description 值一致
- 新增 `public/robots.txt` 允许所有爬虫（含 Googlebot）索引
- 修复语义化审查发现的两项问题（`<main>` 地标、`#home` 区块可访问名称），不改变任何视觉样式与既有行为

**Non-Goals:**

- `sitemap.xml`、`og:image`/`twitter:image`、JSON-LD、hreflang
- 新增 `<footer>` 内容
- 修改 `vite.config.ts` 的 `base`
- 改动 Hero/项目区/导航/主题的视觉与交互行为

## Decisions

### 1. 基础元信息与社交分享标签：集中写在 `index.html` `<head>`

- 在 `<title>` 之后依次新增：
  - `<meta name="description" content="郭超的个人品牌站：FDE 开发者，在人工智能领域摸爬滚打多年的“老鸟”，展示个人项目与作品。" />`
  - `<link rel="canonical" href="https://sgerpguochao.github.io/my_website_1/" />`
  - Open Graph：
    - `og:type` = `website`
    - `og:site_name` = `郭超 | FDE 开发者`
    - `og:title` = `郭超 | FDE 开发者`（与 `<title>` 一致）
    - `og:description` = 与 `meta description` 相同文案
    - `og:url` = `https://sgerpguochao.github.io/my_website_1/`（与 `canonical` 一致）
    - `og:locale` = `zh_CN`
  - Twitter Card：
    - `twitter:card` = `summary`
    - `twitter:title` = `郭超 | FDE 开发者`
    - `twitter:description` = 与 `meta description` 相同文案
- 保留现有 charset、favicon、viewport、`<title>`、防 FOUC 内联脚本的顺序与逻辑不变
- 备选方案：用 Vite 插件在构建期注入 meta → 引入依赖/配置且当前站点为纯静态，无收益，放弃
- 不添加 `og:image`：仓库无绝对地址的社交分享图（`public/favicon.svg` 为图标），列为 out-of-scope，后续如需可补充 `og:image` 与 `twitter:image`
- 说明：`description`/`og:description`/`twitter:description` 为同一文案，手工维护一致性，验收脚本会校验三者一致

### 2. robots.txt：`public/robots.txt` 静态文件

- 内容：
  ```
  User-agent: *
  Allow: /
  ```
- Vite 会把 `public/` 下文件原样复制到 `dist/` 根目录，构建产物为 `dist/robots.txt`，开发服务器 `/robots.txt` 可直接访问
- 不写 `Disallow` 规则、不写 `Sitemap`（本次不做 sitemap）
- 备选方案：运行时路由生成 `/robots.txt` → 静态站无服务端，放弃

### 3. 语义化修复：`<main>` 地标与 Hero 区块可访问名称

- [src/App.tsx](../../../src/App.tsx)：用 `<main>` 包裹 `<Hero />` 与 `<ProjectSection />`，`<Navbar />` 保持在 `<main>` 外：
  ```tsx
  <>
    <Navbar />
    <main>
      <Hero />
      <ProjectSection />
    </main>
  </>
  ```
  - `<main>` 不加任何样式类，block 容器不改变 Hero 全屏高度与项目区布局
  - 后续 `add-about-section` 实现时，`<AboutSection />` 应放在 `<main>` 内、`<ProjectSection />` 之后（在设计文档中注明，供后续变更参考）
- [src/components/Hero/Hero.tsx](../../../src/components/Hero/Hero.tsx)：`<h1>` 增加 `id="hero-title"`，`<section id="home">` 增加 `aria-labelledby="hero-title"`：
  - 使 `#home` 成为带可访问名称（“郭超”）的 region 地标
  - 不改变 `#home` 锚点、视觉、粒子画布与 CTA
- 备选方案：给 `<section>` 加 `aria-label="首页"` → `aria-labelledby` 直接复用可见标题更符合语义且避免重复文案，放弃
- 不新增 `<footer>`：当前没有页脚内容，避免为审查项而制造空语义元素

### 4. 验收方式

- 静态检查：`dist/index.html` 中所有 meta/link 标签存在且值一致；`dist/robots.txt` 存在且内容符合；开发服务器 `/robots.txt` 返回 200 且为纯文本
- 无头 Chrome DOM 审查：唯一 `<main>`、`<header>` 在 `<main>` 外、`<nav aria-label="主导航">`、所有 `<section>` 有可访问名称（`aria-labelledby` 目标存在）、唯一 `h1` 与标题层级、所有 `<img>` 非空 `alt`、所有 `id` 唯一
- 回归：Hero 全屏高度、项目区 4 列/320px 单列无横向滚动、导航固定、CTA/导航锚点平滑滚动、主题切换与粒子重绘、页面链接总数 8 与 Tab 顺序不变

## Risks / Trade-offs

- [GitHub Pages 项目站点位于 `/my_website_1/` 子路径，爬虫默认读取域名根 `/robots.txt`，不会自动读取 `/my_website_1/robots.txt`] → 文件仍随站点发布并可访问；若需域名根生效，需后续使用自定义域名或 user site 根路径部署，属于部署配置（out-of-scope），在归档/交付说明中提示
- [缺少 `og:image`，社交平台分享无预览图] → 已列为 out-of-scope；后续可添加绝对地址分享图与 `og:image`/`twitter:image`
- [`<main>` 包裹层可能影响布局或样式选择器] → `<main>` 无样式类，验收对比 Hero 高度、项目区位置与 320px 布局
- [meta 文案多处重复（description/og/twitter）可能不一致] → 验收脚本校验 `og:title`=`title`、`og:description`=`meta description`=`twitter:description`、`og:url`=`canonical`
- [与并行变更 `add-about-section` 的交互] → 本次仅基于当前代码修改 `App.tsx`/`Hero.tsx`；后续 apply `add-about-section` 时需把 `<AboutSection />` 放入 `<main>` 内

## Migration Plan

纯增量静态文件与无样式包裹层，无数据迁移。回滚：`git revert` 本次提交即可移除新增 meta/robots.txt 与语义化修复；`localStorage` 无变化。
