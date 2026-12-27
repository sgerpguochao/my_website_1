# Design

## Context

动机与范围见 proposal.md，行为契约见 `specs/about-section`。当前状态与约束：

- [src/App.tsx](../../../src/App.tsx) 目前渲染 `<Navbar />`、`<Hero />`、`<ProjectSection />`
- 项目展示区 [src/components/Projects/ProjectSection.tsx](../../../src/components/Projects/ProjectSection.tsx) 为 `<section id="projects" className="relative bg-slate-50 py-20 sm:py-24 dark:bg-slate-950">`，容器 `mx-auto max-w-6xl px-6`
- 数据与占位图模式：[src/data/projects.ts](../../../src/data/projects.ts) + `src/assets/projects/*.svg`（静态 `import`，Vite 处理哈希与 base 路径）；[tsconfig.app.json](../../../tsconfig.app.json) 已配置 `"types": ["vite/client"]` 与 `"allowArbitraryExtensions": true`
- 当前页面链接总数 8 个（导航 3 + Hero CTA 1 + 项目卡片 GitHub 4）；Tab 焦点顺序为 导航 3 链接 → 主题按钮 → CTA → 4 个 GitHub 链接
- 主题通过 `<html class="dark">` 切换，配色使用 slate/cyan 色板 + `dark:` 前缀；[src/index.css](../../../src/index.css) 已有 `scroll-padding-top: var(--nav-height)`
- `src/assets/about/`、`src/components/About/` 尚不存在
- 项目约束：样式只用 Tailwind（禁止内联 `style`）、支持 `dark:` 前缀、组件 PascalCase、TypeScript 函数式组件、所有图片 lazy loading、首屏 < 2 秒、不新增运行时依赖

## Goals / Non-Goals

**Goals:**

- 在 `#projects` 下方新增 `#about` 关于我区：标题“关于我”，左照片右 3 段简介（桌面两栏、320px 单列），底部居中品牌徽章“维超数科”
- 照片使用本地 SVG 占位头像，`loading="lazy"` + `alt` 含姓名 + 固定 3:4 比例，加载失败不塌陷
- 3 段简介与品牌名集中在 `src/data/about.ts`，后续替换真实内容不改组件
- 品牌徽章为非交互元素，不改变页面链接总数（8）与 Tab 顺序
- 亮/暗主题配色与对比度 ≥ 4.5:1

**Non-Goals:**

- 联系我的表单、社交/联系方式链接、下载简历按钮
- 导航栏增加“关于我”链接（`navigation` 规范与组件不改）
- 照片轮播、入场动画等动效
- 改动 Hero、项目展示区、主题切换与导航栏实现

## Decisions

### 1. 组件结构与数据

```
src/
  components/
    About/
      AboutSection.tsx   # <section id="about" aria-labelledby="about-title">：标题 + 两栏 + 品牌徽章
      BrandBadge.tsx     # 品牌标签徽章（非交互 <span>）
  data/
    about.ts             # About 接口 + about 常量
  assets/
    about/
      portrait.svg       # 3:4（viewBox 0 0 480 640）本地 SVG 占位头像
```

- `about.ts` 导出：
  - `About` 接口：`title: string`、`photo: string`、`photoAlt: string`、`paragraphs: string[]`、`brandName: string`
  - `about: About`：`title: '关于我'`、`photo` 通过静态 `import portrait from '../assets/about/portrait.svg'` 引入、`photoAlt: '郭超的照片'`、`paragraphs` 为 3 段占位简介、`brandName: '维超数科'`；文件内注释说明简介为占位文案，替换真实内容只需改此文件
- 备选方案：把简介文案内联在 `AboutSection.tsx` → 与 `profile.ts`/`projects.ts` 的数据分离约定不一致，后续替换要改组件；放弃
- `portrait.svg`：`viewBox="0 0 480 640"`（3:4 竖版），青/紫渐变背景 + 抽象人物剪影（圆形头部 + 肩部弧形）+ 底部“照片占位”文字，无外链资源，单张 < 2KB；由 Vite 打包（可内联为 data URI）
- `App.tsx` 渲染顺序：`<Navbar />`、`<Hero />`、`<ProjectSection />`、`<AboutSection />`

### 2. 关于我区布局与配色

- `<section id="about" aria-labelledby="about-title" className="relative bg-white py-20 sm:py-24 dark:bg-slate-900">`（与项目区 `bg-slate-50 dark:bg-slate-950` 交替形成区块分隔）
- 内容容器：`mx-auto max-w-6xl px-6`
- 标题：`<h2 id="about-title" className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">关于我</h2>`
- 两栏布局：`mt-10 grid grid-cols-1 items-center gap-10 md:grid-cols-[20rem_minmax(0,1fr)] md:gap-12 lg:grid-cols-[24rem_minmax(0,1fr)]`
  - 1280px：左列照片 384px（`lg` 24rem），右列简介自适应，两列同一行
  - 320px：单列（`grid-cols-1`），照片在上、简介在下
- 左列照片容器：`mx-auto w-full max-w-[16rem] md:mx-0 md:max-w-none`（移动端居中限宽 256px，桌面占满左列）
- 右列简介：`flex flex-col gap-4 text-base leading-relaxed text-slate-700 dark:text-slate-300`，`paragraphs.map` 渲染 3 个 `<p>`
- 品牌徽章容器：`mt-12 flex justify-center`
- 配色：标题 `text-slate-900 dark:text-slate-100`；简介 `text-slate-700 dark:text-slate-300`；徽章见决策 4；不新增 CSS 变量，沿用 slate/cyan 色板

### 3. 个人照片

- `<img src={about.photo} alt={about.photoAlt} loading="lazy" width={480} height={640} className="aspect-[3/4] w-full rounded-2xl object-cover" />`
- `aspect-[3/4]` + `width/height` 固定 3:4 比例，加载前后及加载失败时布局不跳动；`loading="lazy"` 满足项目图片规范
- 备选方案：使用 CSS `background-image` → 无法获得 `alt` 与 `loading="lazy"` 语义，放弃

### 4. 品牌标签徽章

- `BrandBadge.tsx`：接收 `name: string`，渲染非交互 `<span>`：
  `<span className="inline-flex items-center gap-2 rounded-full border border-cyan-600/30 bg-cyan-50 px-4 py-1.5 text-sm font-semibold tracking-wide text-cyan-800 dark:border-cyan-400/30 dark:bg-cyan-950/60 dark:text-cyan-200"><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-cyan-500 dark:bg-cyan-400" />{name}</span>`
- 使用 `<span>` 而非 `<a>`/`<button>`：保证不可聚焦、不改变链接总数（8）与 Tab 顺序
- 对比度预期：亮色 cyan-800 (#155e75) / cyan-50 (#ecfeff) ≈ 6.8:1；暗色 cyan-200 (#a5f3fc) / cyan-950 (#083344) ≈ 12:1，均 ≥ 4.5:1

### 5. 集成与既有功能

- `App.tsx` 仅在 `<ProjectSection />` 后追加 `<AboutSection />`
- 不修改 `Navbar.tsx`、`Hero.tsx`、`ProjectSection.tsx`、`ProjectCard.tsx`、`useTheme.ts`、`index.css`、`data/navigation.ts`、`data/profile.ts`、`data/projects.ts`
- 页面链接总数保持 8、Tab 顺序不变；导航“首页 / 项目”与 CTA 的锚点目标（`#home` / `#projects`）不受影响；`#about` 作为预留锚点，供后续导航扩展使用

### 6. 性能与可访问性

- 不新增运行时依赖；关于我区位于首屏下方，照片 `loading="lazy"`，不阻塞 Hero LCP
- 语义：`<section aria-labelledby>` 关联标题 id、`<h2>` 标题、3 个 `<p>` 简介、徽章为纯文本 `<span>`

## Risks / Trade-offs

- [320px 窄屏照片或长文本溢出] → 单列布局 + 照片 `max-w-[16rem]` + 简介 `break-words`，验收 320px 无横向滚动
- [照片加载失败导致布局塌陷] → `aspect-[3/4]` + `width/height` 固定比例，`alt` 文本兜底；验收模拟失败
- [亮/暗主题下对比度不足] → slate/cyan 色板并实测对比度 ≥ 4.5:1
- [新增元素改变链接数量或 Tab 顺序] → 徽章用非交互 `<span>`；验收链接总数仍为 8、Tab 顺序不变
- [占位照片与占位文案后续替换成本] → 集中在 `about.ts` 与 `portrait.svg`，替换真实内容不改组件

## Migration Plan

纯增量 UI 变更，无数据迁移。回滚：`git revert` 本次提交即可移除关于我区；`localStorage` 无新增键。
