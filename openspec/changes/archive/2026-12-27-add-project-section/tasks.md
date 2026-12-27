# Tasks

> 执行约定：每个 Phase 结束后必须停下来，总结该阶段代码变更并等待用户确认，再继续下一个 Phase。

## 1. Phase 1：项目数据与占位图片

- [x] 1.1 创建 4 张 SVG 占位图 `src/assets/projects/project-1.svg` ~ `project-4.svg`（`viewBox="0 0 800 450"` 16:9，青/紫/蓝渐变 + 几何装饰 + 序号 01~04，无外链资源）；验证：`npm run build` 通过，4 个文件存在且每个小于 2KB
- [x] 1.2 创建 `src/data/projects.ts`，导出 `Project` 接口（`id`/`name`/`description`/`githubUrl`/`image`）与 `projects` 常量（4 项：第 1 项为真实仓库 `my_website_1` 链接，第 2~4 项为占位名称/简介与 `https://github.com/sgerpguochao/<占位仓库>` 链接，`image` 通过静态 `import` 引入 SVG，注释标明占位数据）；验证：`npm run build` 类型检查通过，4 项字段齐全且链接均以 `https://github.com/sgerpguochao` 开头

## 2. Phase 2：项目卡片与展示区组件

- [x] 2.1 创建 `src/components/Projects/ProjectCard.tsx`：`<article>` 卡片包含截图 `<img loading="lazy" alt={`${project.name} 截图`} width={800} height={450} className="aspect-video w-full object-cover">`、名称 `<h3>`、简介 `<p>`、GitHub 链接（`target="_blank"`、`rel="noopener noreferrer"`、`aria-label={`在 GitHub 查看 ${project.name}`}`、`focus-visible` 焦点环）；悬浮类 `transition-[transform,box-shadow,border-color] duration-200 ease-out hover:border-cyan-500/60 hover:shadow-lg motion-safe:hover:-translate-y-1 dark:...`；验证：`npm run build` 与 `npm run lint` 通过，组件包含 `loading="lazy"`、`rel="noopener noreferrer"`、`motion-safe:hover:-translate-y-1`
- [x] 2.2 创建 `src/components/Projects/ProjectSection.tsx`：`<section id="projects" aria-labelledby="projects-title">`，`bg-slate-50 py-20 sm:py-24 dark:bg-slate-950`，容器 `mx-auto max-w-6xl px-6`，`<h2 id="projects-title">我的项目</h2>`，网格 `grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4` 渲染 `projects`；验证：`npm run build` 与 `npm run lint` 通过，组件包含 `id="projects"` 与标题“我的项目”

## 3. Phase 3：Hero CTA 改造与集成

- [x] 3.1 修改 `src/components/Hero/Hero.tsx`：移除 `useState`/`useRef`/`useEffect`、`CTA_HINT_DURATION_MS`、`showHint`/`hintTimerRef`/`handleCtaClick` 与提示 `<p role="status">`，CTA 改为 `<a href="#projects">` 并保留按钮样式与 `focus-visible` 焦点环；修改 `src/data/profile.ts`：移除 `ctaHint` 字段；验证：`npm run build` 与 `npm run lint` 通过，Hero 中不再有 `role="status"` 与 `setTimeout`，CTA 为 `<a href="#projects">`
- [x] 3.2 修改 `src/App.tsx`：在 `<Hero />` 下方渲染 `<ProjectSection />`；验证：`npm run build` 与 `npm run lint` 通过，页面中 `#projects` 区块位于 `#home` 下方且展示 4 张卡片

## 4. Phase 4：验收

- [x] 4.1 对照 `specs/project-section`、`specs/hero-section`、`specs/navigation` 逐条验收（桌面 1280px + 窄屏 320px + 亮/暗主题）：`#projects` 位于 Hero 下方、4 张卡片含截图/名称/简介/GitHub 链接、桌面 4 列/平板 2 列/320px 单列无横向滚动、图片 `loading="lazy"` + `alt` + 16:9 固定比例、模拟图片加载失败布局不塌陷、GitHub 链接属性与键盘焦点、hover 上浮/阴影/边框与 150~300ms 过渡、移出恢复、reduced-motion 无位移、亮/暗对比度 ≥ 4.5:1、CTA 点击平滑滚动到 `#projects` 不被导航遮挡且无提示、导航“项目”平滑滚动到 `#projects`、`#contact` 仍不报错、回归 Hero 粒子/主题切换/导航；验证：每条场景记录明确的通过/失败结果，失败项修复后复验
- [x] 4.2 检查 out-of-scope 红线：无项目详情页/路由、无搜索、无 `#contact` 区块、无后端/API 请求、无新增运行时依赖、未修改 `vite.config.ts`、导航栏与 Hero 粒子/主题代码未改（仅 CTA 与 `ctaHint`）；验证：`git diff` 与 `src/` grep 结果符合预期

## Workflow follow-up

- 所有任务完成并验收通过后，归档 `add-project-section` 变更并更新主规范。
