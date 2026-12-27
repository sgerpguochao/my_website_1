# Design

## Context

动机与范围见 proposal.md，行为契约见 `specs/project-section`、`specs/hero-section`、`specs/navigation`。当前状态与约束：

- [src/App.tsx](../../../src/App.tsx) 目前渲染 `<Navbar />` 与 `<Hero />`
- [src/components/Hero/Hero.tsx](../../../src/components/Hero/Hero.tsx) 的 CTA 是 `<button type="button">` + `showHint` 状态 + 3 秒定时器 + `<p role="status">` 提示；文案取 `profile.ctaLabel`、`profile.ctaHint`
- [src/data/profile.ts](../../../src/data/profile.ts) 的 `Profile` 含 `ctaHint` 字段，仅 Hero 使用
- [src/index.css](../../../src/index.css) 已有 `--nav-height: 3.5rem`、`html { scroll-behavior: smooth; scroll-padding-top: var(--nav-height); }` 与 `prefers-reduced-motion: reduce` 关闭平滑滚动；`scroll-padding-top` 将首次对真实存在的 `#projects` 区块生效
- [src/data/navigation.ts](../../../src/data/navigation.ts) 的“项目”链接 `href="#projects"`，目前目标不存在
- [tsconfig.app.json](../../../tsconfig.app.json) 已配置 `"types": ["vite/client"]` 与 `"allowArbitraryExtensions": true`，可直接 `import` SVG 静态资源
- `src/assets/` 尚不存在；`public/` 仅有 favicon.svg、icons.svg
- 项目约束：样式只用 Tailwind（禁止内联 `style`）、支持 `dark:` 前缀、组件 PascalCase、TypeScript 函数式组件、所有图片 lazy loading、首屏 < 2 秒、不新增运行时依赖
- 上一变更 `add-hero-section` 的“不做动画”仅限其自身 out-of-scope；本次按用户明确需求加入卡片悬浮微特效

## Goals / Non-Goals

**Goals:**

- 在 Hero 下方新增 `id="projects"` 项目展示区：4 张卡片网格（桌面 4 列 / 平板 2 列 / 移动单列），内容为截图、名称、简介、GitHub 链接
- 截图使用本地 SVG 占位图，`loading="lazy"` + `alt` + 固定 16:9 比例防布局跳动
- 卡片悬浮微特效：上浮 + 阴影加深 + 边框高亮，约 200ms；`prefers-reduced-motion: reduce` 时不做位移
- Hero CTA 改为 `<a href="#projects">` 锚点链接，移除占位提示逻辑与 `ctaHint` 字段
- 亮/暗主题配色与对比度 ≥ 4.5:1，320px 窄屏无横向滚动

**Non-Goals:**

- 项目详情页、项目搜索、`#contact` 区块
- 后端/API 动态获取 GitHub 数据（静态配置）
- 导航栏结构、Hero 粒子背景、主题切换机制改动

## Decisions

### 1. 组件结构与数据

```
src/
  components/
    Projects/
      ProjectSection.tsx   # <section id="projects">：标题“我的项目” + 卡片网格
      ProjectCard.tsx      # 单张卡片：截图、名称、简介、GitHub 链接、悬浮微特效
  data/
    projects.ts            # Project 接口 + projects（4 个占位项目）
  assets/
    projects/
      project-1.svg        # 16:9（viewBox 0 0 800 450）本地 SVG 占位图
      project-2.svg
      project-3.svg
      project-4.svg
```

- `projects.ts` 导出：
  - `Project` 接口：`id: string`、`name: string`、`description: string`、`githubUrl: string`、`image: string`
  - `projects: Project[]` 共 4 项；第 1 项为真实仓库 `my_website_1`（`https://github.com/sgerpguochao/my_website_1`），第 2~4 项名称、简介为占位示例，`githubUrl` 指向 `https://github.com/sgerpguochao/<占位仓库名>`；文件内注释说明 2~4 为占位数据，后续替换真实信息只需改此文件
  - `image` 通过静态 `import project1 from '../assets/projects/project-1.svg'` 引入（Vite 处理哈希与 base 路径；不依赖尚未配置的 `vite.config.ts` `base`）
- 备选方案：占位图放 `public/projects/` 并用 `import.meta.env.BASE_URL` 拼接 → GitHub Pages 子路径部署时依赖 `base` 配置，且无法享受构建期哈希；放弃
- `App.tsx` 渲染顺序：`<Navbar />`、`<Hero />`、`<ProjectSection />`

### 2. 项目展示区布局与配色

- `<section id="projects" className="relative bg-slate-50 py-20 sm:py-24 dark:bg-slate-950">`
- 内容容器：`mx-auto max-w-6xl px-6`
- 标题：`<h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">我的项目</h2>`
- 卡片网格：`mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4`（1280px 4 列、平板 2 列、320px 单列）；卡片 `flex h-full flex-col` 使同行卡片等高
- 锚点偏移：复用现有 `html { scroll-padding-top: var(--nav-height) }`（56px），无需额外 `scroll-mt`，区块顶部不被固定导航栏遮挡
- 配色：卡片 `bg-white border border-slate-200 dark:bg-slate-900 dark:border-slate-800`；标题 `text-slate-900 dark:text-slate-100`；简介 `text-slate-700 dark:text-slate-300`；GitHub 链接 `text-cyan-700 hover:text-cyan-800 dark:text-cyan-300 dark:hover:text-cyan-200`；不新增 CSS 变量，沿用现有 slate/cyan 色板

### 3. 卡片内容、图片与悬浮微特效

- 卡片根元素 `<article>`：
  `group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-[transform,translate,box-shadow,border-color] duration-200 ease-out hover:border-cyan-500/60 hover:shadow-lg motion-safe:hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-cyan-400/60`
  - 过渡只作用于位移动效（`transform`/`translate`）、`box-shadow`、`border-color`，时长 200ms（规范要求 150~300ms）；Tailwind v4 的 `translate-*` 工具输出 CSS `translate` 属性，故过渡属性同时包含 `transform` 与 `translate`
  - 位移使用 `motion-safe:hover:-translate-y-1`：仅在 `prefers-reduced-motion: no-preference` 时上浮；减少动效时仍保留阴影/边框颜色变化但无位移
- 截图：`<img src={project.image} alt={`${project.name} 截图`} loading="lazy" width={800} height={450} className="aspect-video w-full object-cover" />`
  - `aspect-video` + `width/height` 固定 16:9，加载前后及加载失败时布局不跳动；`loading="lazy"` 满足项目图片规范
  - 备选方案：`<img>` 外包 `div` 加 `bg` 占位 → 不需要，`aspect-video` 已固定比例
- 内容区：`flex flex-1 flex-col gap-2 p-4`；名称 `<h3>`；简介 `<p className="flex-1 text-sm leading-relaxed ...">`；底部 GitHub 链接：
  `<a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`在 GitHub 查看 ${project.name}`} className="inline-flex items-center gap-1 self-start text-sm font-medium ... focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500">在 GitHub 查看<span aria-hidden="true">↗</span></a>`
  - 可访问名称由 `aria-label` 提供并包含项目名；`target="_blank"` + `rel="noopener noreferrer"`

### 4. Hero CTA 改造为锚点链接

- [Hero.tsx](../../../src/components/Hero/Hero.tsx)：
  - 删除 `useState`/`useRef`/`useEffect` 导入、`CTA_HINT_DURATION_MS`、`showHint`、`hintTimerRef`、`handleCtaClick` 与 `<p role="status">` 提示区域
  - CTA 替换为 `<a href="#projects" className="rounded-lg bg-cyan-700 px-6 py-3 font-medium text-white hover:bg-cyan-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 dark:bg-cyan-400 dark:text-slate-950 dark:hover:bg-cyan-300">{profile.ctaLabel}</a>`
  - 复用全局 `scroll-behavior: smooth`、`scroll-padding-top` 与 reduced-motion 规则，无需 JS 滚动逻辑
- [profile.ts](../../../src/data/profile.ts)：`Profile` 接口与数据中移除 `ctaHint` 字段（仅 Hero 使用）
- 备选方案：保留 `<button>` + `onClick` 调用 `scrollIntoView` → 需要处理 reduced-motion 分支且失去原生锚点语义，与导航栏方案不一致，放弃

### 5. 占位图片资源

- 4 张 SVG（`viewBox="0 0 800 450"`，16:9），使用青/紫/蓝渐变色块 + 几何装饰 + 序号“01~04”，无外链字体、无位图，单张 < 2KB，首屏体积可忽略
- 由 Vite 作为静态资源打包（小文件内联为 data URI 或独立资源均可，两者都满足 `loading="lazy"` 与布局要求）

### 6. 性能与可访问性

- 不新增运行时依赖；项目区位于首屏下方，不阻塞 Hero LCP；截图全部 `loading="lazy"`
- 语义：`<section aria-labelledby>` 关联标题 id；卡片 `<article>` + `<h3>`；链接有 `aria-label` 与 `focus-visible` 焦点环
- 对比度预期：亮色标题 slate-900/白 ≈ 17:1、简介 slate-700/白 ≈ 9.3:1、链接 cyan-700/白 ≈ 5.4:1；暗色标题 slate-100/slate-950 ≈ 16:1、简介 slate-300/slate-900 ≈ 10:1、链接 cyan-300/slate-900 ≈ 11:1，均 ≥ 4.5:1

## Risks / Trade-offs

- [悬浮微特效在 reduced-motion 下仍产生位移] → 使用 `motion-safe:hover:-translate-y-1`，验收时模拟 `prefers-reduced-motion: reduce` + hover 检查 `transform` 无位移
- [截图加载失败导致布局塌陷] → `aspect-video` + `width/height` 固定比例，`alt` 文本兜底；验收时拦截图片请求模拟失败
- [占位 GitHub 仓库链接可能 404] → 数据集中在 `projects.ts` 并注释标明 2~4 为占位示例，替换真实仓库只需改数据
- [320px 窄屏卡片内容溢出或长名称撑破布局] → 单列布局 + `break-words`，验收 320px 无横向滚动
- [Hero CTA 改造破坏既有验收/规范] → 同步更新 `hero-section` 规范；回归验收 Hero 文案、粒子、主题、布局与对比度
- [亮/暗主题下项目区对比度不足] → 使用 slate/cyan 色板并实测最坏情况对比度 ≥ 4.5:1
- [导航“项目”链接首次真实滚动，固定导航栏可能遮挡区块顶部] → 复用 `scroll-padding-top: var(--nav-height)`；验收点击“项目”后 `#projects` 顶部 ≥ 56px（不被遮挡）

## Migration Plan

纯增量 UI 变更，无数据迁移。回滚：`git revert` 本次提交即可恢复 Hero 占位提示按钮并移除项目展示区；`localStorage` 无新增键。
