# Tasks

> 执行约定：每个 Phase 结束后必须停下来，总结该阶段代码变更并等待用户确认，再继续下一个 Phase。

## 1. Phase 1：SEO 元信息与 robots.txt

- [x] 1.1 更新 `index.html` `<head>`：在 `<title>` 之后添加 `<meta name="description">`、`<link rel="canonical" href="https://sgerpguochao.github.io/my_website_1/">`、Open Graph 标签（`og:type`/`og:site_name`/`og:title`/`og:description`/`og:url`/`og:locale`）与 Twitter Card 标签（`twitter:card`/`twitter:title`/`twitter:description`），保留现有 charset、favicon、viewport、title 与防 FOUC 主题脚本不变；验证：`npm run build` 通过，`dist/index.html` 包含全部标签且 `og:title`=`title`、`og:description`=`meta description`=`twitter:description`、`og:url`=`canonical`
- [x] 1.2 创建 `public/robots.txt`，内容为 `User-agent: *` 与 `Allow: /`（不含 `Disallow: /` 与 `Sitemap`）；验证：`npm run build` 后 `dist/robots.txt` 存在且内容正确，开发服务器 `/robots.txt` 返回 200 且包含 `Allow: /`

## 2. Phase 2：语义化 HTML 修复

- [x] 2.1 修改 `src/App.tsx`：用 `<main>` 包裹 `<Hero />` 与 `<ProjectSection />`（`<Navbar />` 保留在 `<main>` 外），不添加任何样式类；验证：`npm run build` 与 `npm run lint` 通过，页面存在唯一 `<main>` 且包含 `#home` 与 `#projects`，`<header>` 不在 `<main>` 内
- [x] 2.2 修改 `src/components/Hero/Hero.tsx`：`<h1>` 增加 `id="hero-title"`，`<section id="home">` 增加 `aria-labelledby="hero-title"`；验证：`npm run build` 与 `npm run lint` 通过，`#home` 的 `aria-labelledby` 指向存在的 `h1`（文本“郭超”），`#home` 锚点不变

## 3. Phase 3：验收

- [x] 3.1 对照 `specs/seo` 逐条验收：head 元信息与 Open Graph / Twitter Card 标签值及一致性、`/robots.txt` 返回 200 与内容、唯一 `<main>` 与 `<header>` 在外、所有 `<section>` 可访问名称、标题层级（唯一 `h1`、无跳级）、所有 `<img>` 非空 `alt`、页面 `id` 唯一；并回归 Hero 全屏高度、项目区 4 列/320px 单列无横向滚动、导航固定与锚点平滑滚动、主题切换与粒子重绘、页面链接总数 8 与 Tab 顺序；验证：每条场景记录明确的通过/失败结果，失败项修复后复验
- [x] 3.2 检查 out-of-scope 红线：无 `sitemap.xml`、无 `og:image`/`twitter:image`、无 JSON-LD、无新增 `<footer>`、未改视觉样式与页面文案、未改 `vite.config.ts`、无新增运行时依赖、未触碰 `add-about-section` 的关于我区；验证：`git diff` 与 `src/` grep 结果符合预期

## Workflow follow-up

- 所有任务完成并验收通过后，归档 `add-seo` 变更并更新主规范。
