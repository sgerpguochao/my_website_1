# Tasks

> 执行约定：每个 Phase 结束后必须停下来，总结该阶段代码变更并等待用户确认，再继续下一个 Phase。

## 1. Phase 1：关于我数据与占位头像

- [x] 1.1 创建占位头像 `src/assets/about/portrait.svg`（`viewBox="0 0 480 640"` 3:4 竖版，青/紫渐变 + 抽象人物剪影 + “照片占位”文字，无外链资源）；验证：`npm run build` 通过，文件存在且小于 2KB
- [x] 1.2 创建 `src/data/about.ts`，导出 `About` 接口（`title`/`photo`/`photoAlt`/`paragraphs`/`brandName`）与 `about` 常量（`title: '关于我'`、`photoAlt: '郭超的照片'`、3 段占位简介、`brandName: '维超数科'`、`photo` 通过静态 `import` 引入 SVG，注释标明简介为占位文案）；验证：`npm run build` 类型检查通过，`paragraphs.length === 3` 且字段齐全

## 2. Phase 2：关于我组件

- [x] 2.1 创建 `src/components/About/BrandBadge.tsx`：非交互 `<span>` 圆角胶囊徽章，类 `inline-flex items-center gap-2 rounded-full border border-cyan-600/30 bg-cyan-50 px-4 py-1.5 text-sm font-semibold tracking-wide text-cyan-800 dark:border-cyan-400/30 dark:bg-cyan-950/60 dark:text-cyan-200` + 装饰圆点（`aria-hidden="true"`），无 `<a>`/`<button>`/`onClick`/`tabIndex`；验证：`npm run build` 与 `npm run lint` 通过，组件无链接或按钮元素
- [x] 2.2 创建 `src/components/About/AboutSection.tsx`：`<section id="about" aria-labelledby="about-title">`，`bg-white py-20 sm:py-24 dark:bg-slate-900`，容器 `mx-auto max-w-6xl px-6`，`<h2 id="about-title">关于我</h2>`，网格 `grid grid-cols-1 items-center gap-10 md:grid-cols-[20rem_minmax(0,1fr)] md:gap-12 lg:grid-cols-[24rem_minmax(0,1fr)]`，左列照片 `<img loading="lazy" alt={about.photoAlt} width={480} height={640} className="aspect-[3/4] w-full rounded-2xl object-cover">`，右列 3 段 `<p>`，下方 `mt-12 flex justify-center` 渲染 `<BrandBadge name={about.brandName} />`；验证：`npm run build` 与 `npm run lint` 通过，组件包含 `id="about"`、`loading="lazy"`、`aspect-[3/4]`

## 3. Phase 3：集成

- [x] 3.1 修改 `src/App.tsx`：在 `<ProjectSection />` 下方渲染 `<AboutSection />`；验证：`npm run build` 与 `npm run lint` 通过，页面中 `#about` 区块位于 `#projects` 下方

## 4. Phase 4：验收

- [x] 4.1 对照 `specs/about-section` 逐条验收（桌面 1280px + 窄屏 320px + 亮/暗主题）：`#about` 位于 `#projects` 下方、标题“关于我”、左侧照片右侧 3 段简介（桌面同一行）、底部居中徽章“维超数科”、320px 单列无横向滚动、照片 `loading="lazy"` + `alt` 含“郭超” + 3:4 比例、模拟照片加载失败布局不塌陷、徽章非交互且页面链接总数仍 8、Tab 顺序不变、亮/暗主题配色切换与对比度 ≥ 4.5:1、回归 Hero/项目区/导航/主题切换；验证：每条场景记录明确的通过/失败结果，失败项修复后复验
- [x] 4.2 检查 out-of-scope 红线：无联系表单、无导航“关于我”链接、无社交/联系方式链接、无下载简历按钮、无照片轮播/动画、无新增运行时依赖、未修改 `vite.config.ts` 与 Navbar/Hero/Projects/useTheme/index.css；验证：`git diff` 与 `src/` grep 结果符合预期

## Workflow follow-up

- 所有任务完成并验收通过后，归档 `add-about-section` 变更并更新主规范。
