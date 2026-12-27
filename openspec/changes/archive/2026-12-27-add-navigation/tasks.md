# Tasks

> 执行约定：每个 Phase 结束后必须停下来，总结该阶段代码变更并等待用户确认，再继续下一个 Phase。

## 1. Phase 1：基础配置与数据层

- [x] 1.1 在 `src/index.css` 的 `:root` 定义 `--nav-height: 3.5rem`，并添加 `html { scroll-behavior: smooth; scroll-padding-top: var(--nav-height); }` 以及 `@media (prefers-reduced-motion: reduce)` 下 `html { scroll-behavior: auto; }`；验证：`npm run build` 通过，构建产物 CSS 包含 `scroll-behavior:smooth`、`scroll-padding-top` 与 reduced-motion 覆盖规则
- [x] 1.2 创建 `src/data/navigation.ts`，导出 `NavItem` 类型与 `navItems` 常量（首页 `#home`、项目 `#projects`、联系我 `#contact`）；验证：`npm run build` 类型检查通过，三项文案与 `href` 与 proposal.md 一致

## 2. Phase 2：导航栏组件与主题按钮调整

- [x] 2.1 修改 `src/components/Hero/ThemeToggle.tsx`：移除 `fixed top-[...] right-[...] z-50` 定位类，保留按钮尺寸、圆角、`aria-label`、`aria-pressed`、`focus-visible` 与 `dark:` 样式；验证：`npm run build` 与 `npm run lint` 通过，组件类名中不再出现 `fixed`
- [x] 2.2 创建 `src/components/Navbar/Navbar.tsx`：`<header>` + `<nav aria-label="主导航">`，左侧品牌名取 `profile.name`（非交互 `<span>`），右侧 `<ul>` 渲染 `navItems` 锚点链接并内联 `<ThemeToggle />`；毛玻璃样式 `bg-white/70 backdrop-blur-md border-b border-slate-200/70 dark:bg-slate-950/70 dark:border-slate-800/70`，`h-[var(--nav-height)]`、`z-50`、`px-3 sm:px-6`、链接 `text-sm` 单行紧凑、`focus-visible` 焦点环；验证：`npm run build` 与 `npm run lint` 通过，组件包含 `<nav aria-label="主导航">`，无下拉菜单/汉堡菜单代码

## 3. Phase 3：集成

- [x] 3.1 修改 `src/components/Hero/Hero.tsx` 给 `<section>` 增加 `id="home"`；修改 `src/App.tsx` 渲染 `<Navbar />` 与 `<Hero />` 并移除直接渲染的 `<ThemeToggle />`；验证：`npm run lint` 与 `npm run build` 通过，页面中导航栏位于顶部，主题切换按钮只出现一次且位于导航栏内

## 4. Phase 4：验收

- [x] 4.1 对照 `specs/navigation`、`specs/hero-section`、`specs/theme-switching` 逐条验收（桌面 1280px + 窄屏 320px）：导航栏固定顶部与层级、品牌名/链接/主题按钮顺序与文案、毛玻璃 `backdrop-filter` 生效、亮/暗主题配色与对比度 ≥ 4.5:1、点击“首页”平滑滚动（验收时可临时注入占位高度使页面可滚动）、`#projects`/`#contact` 点击不报错、reduced-motion 关闭平滑滚动、320px 单行无横向滚动且不遮挡姓名、键盘 Tab 顺序与焦点环、主题切换回归（切换/刷新持久化/多标签同步）；验证：每条场景记录明确的通过/失败结果，失败项修复后复验
- [x] 4.2 检查 out-of-scope 红线：无搜索、无下拉/汉堡菜单、无登录注册、无新增 `#projects`/`#contact` 区块、无 `transition`/`animate-` 动画类、无新增运行时依赖、未修改 `vite.config.ts`；验证：`git diff` 与 `src/` grep 结果符合预期

## Workflow follow-up

- 所有任务完成并验收通过后，归档 `add-navigation` 变更并更新主规范。
