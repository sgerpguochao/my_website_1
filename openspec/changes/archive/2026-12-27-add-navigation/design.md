# Design

## Context

动机与范围见 proposal.md，行为契约见 `specs/navigation`、`specs/hero-section`、`specs/theme-switching`。当前状态与约束：

- [src/App.tsx](../../../src/App.tsx) 目前只渲染 `<ThemeToggle />` 与 `<Hero />`
- [src/components/Hero/ThemeToggle.tsx](../../../src/components/Hero/ThemeToggle.tsx) 是 `fixed top-[max(1rem,env(safe-area-inset-top))] right-[max(1rem,env(safe-area-inset-right))] z-50` 的独立悬浮圆形按钮
- [src/components/Hero/Hero.tsx](../../../src/components/Hero/Hero.tsx) 的 `<section>` 没有 `id`，顶部内边距为 `py-16`（64px），内容层 `relative z-10`
- [src/data/profile.ts](../../../src/data/profile.ts) 已导出 `profile.name`（“郭超”）
- 项目约束：样式只用 Tailwind（禁止内联 `style`）、支持 `dark:` 前缀、组件 PascalCase、TypeScript 函数式组件、不引入动画、不新增运行时依赖
- 主题通过 `<html class="dark">` 切换，颜色 token 定义在 [src/index.css](../../../src/index.css) 的 `:root` / `.dark`

## Goals / Non-Goals

**Goals:**

- 固定顶部导航栏：左侧品牌名，右侧导航链接 + 主题切换按钮，单行布局适配 320px
- 毛玻璃背景（半透明 + `backdrop-blur`），亮/暗主题下对比度 ≥ 4.5:1
- 原生锚点 + CSS 平滑滚动，固定导航栏不遮挡锚点目标（`scroll-padding-top`）
- 不引入新依赖、不增加动画、不破坏现有 Hero / 主题 / 粒子行为

**Non-Goals:**

- 搜索、多级下拉菜单、汉堡菜单/抽屉、登录注册
- `#projects`、`#contact` 区块内容（后续变更）
- 滚动监听高亮当前链接（scroll spy）、导航栏滚动显隐动画

## Decisions

### 1. 组件结构与数据

```
src/
  components/
    Navbar/
      Navbar.tsx          # <header> + <nav aria-label="主导航">：品牌名 + 链接 + ThemeToggle
    Hero/
      ThemeToggle.tsx     # 去掉 fixed 定位，改为导航栏内联按钮
      Hero.tsx            # <section> 增加 id="home"
  data/
    navigation.ts         # navItems: { label, href }[]
  App.tsx                 # 渲染 <Navbar /> 与 <Hero />
  index.css               # --nav-height、平滑滚动、scroll-padding-top、reduced-motion
```

- `navigation.ts` 导出 `NavItem` 类型与 `navItems` 常量：
  `[{ label: '首页', href: '#home' }, { label: '项目', href: '#projects' }, { label: '联系我', href: '#contact' }]`
- 品牌名直接复用 `profile.name`，不新增重复文案
- 品牌名用非交互 `<span>`（`aria-hidden` 不需要，作为文本可读）：若做成 `<a href="#home">` 会与“首页”链接重复目标，并让“除三个导航链接外无其他链接”的规范难以逐字满足；备选方案是做成返回顶部链接，本次不做
- 链接使用 `<ul><li><a href={item.href}>` 语义列表；`<a>` 为原生锚点，无需 `onClick`

### 2. 主题切换按钮：从独立悬浮改为导航栏内联

- `ThemeToggle.tsx` 移除 `fixed top-[...] right-[...] z-50`，保留 `flex h-11 w-11 items-center justify-center rounded-full ...` 及全部 `aria-label`、`aria-pressed`、`focus-visible`、`dark:` 样式
- `App.tsx` 不再直接渲染 `ThemeToggle`，改由 `Navbar` 右侧渲染
- 组件内部 `useTheme` 逻辑不变；`MutationObserver` 监听 `<html>` class 的粒子重绘、多标签页同步均不受影响
- 备选方案：保留悬浮按钮、让导航链接避开它 → 窄屏拥挤且视觉不统一，放弃

### 3. 导航栏布局与毛玻璃样式

- 外层：`<header className="fixed inset-x-0 top-0 z-50">`，内部 `<nav aria-label="主导航" className="flex h-[var(--nav-height)] items-center justify-between gap-2 px-3 sm:px-6 ...">`
- 高度：在 `index.css` 的 `:root` 定义 `--nav-height: 3.5rem`（56px），导航栏用 `h-[var(--nav-height)]`，`scroll-padding-top` 复用同一变量，保证只有一处来源
- 毛玻璃：`bg-white/70 backdrop-blur-md border-b border-slate-200/70 dark:bg-slate-950/70 dark:border-slate-800/70`（可选 `shadow-sm`）；半透明 + 模糊让滚到下方的 Hero/未来区块内容呈现模糊
- 文字颜色：品牌名 `text-slate-900 dark:text-slate-100 font-semibold`；链接 `text-sm font-medium text-slate-700 hover:text-cyan-700 dark:text-slate-200 dark:hover:text-cyan-300`；`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500`
- 窄屏紧凑：链接容器 `flex items-center gap-3 sm:gap-6`，品牌名与链接 `whitespace-nowrap text-sm sm:text-base`；不设汉堡菜单；320px 下总宽约 190px（品牌 ~28px + 三个链接 ~122px + 主题按钮 44px），在 `px-3` 容器 296px 内单行放下
- 层级：`z-50` 高于 Hero 内容层 `z-10`；Hero 顶部 `py-16`（64px）> 导航栏 56px，内容不被遮挡
- 备选方案：毛玻璃用 CSS 变量 token 化 → 导航栏只在固定位置使用，直接使用 Tailwind 透明度类 + `dark:` 更简洁；对比度用所选 slate/cyan 色值实测

### 4. 平滑滚动：原生锚点 + CSS，无 JS 滚动逻辑

- `index.css` 增加：
  ```css
  html {
    scroll-behavior: smooth;
    scroll-padding-top: var(--nav-height);
  }
  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }
  }
  ```
- 点击“首页” → 浏览器滚动到 `<section id="home">`（位于页面顶部 y=0），`scroll-padding-top` 对未来 `#projects`、`#contact` 区块生效，避免被固定导航栏遮挡
- 目标不存在时（`#projects`、`#contact`）浏览器仅更新 URL hash，不滚动、不抛错；后续区块加上 `id` 后无需改导航代码即可自动生效
- 备选方案：JS `onClick` + `preventDefault` + `scrollIntoView({ behavior: 'smooth' })` → 需要处理目标不存在、reduced-motion 分支，且失去原生锚点的可访问性与右键/新标签行为，放弃
- Hero.tsx 只需给 `<section>` 加 `id="home"`，其余不动

### 5. 可访问性

- 地标：`<header>` + `<nav aria-label="主导航">`；链接用 `<ul>/<li>/<a>`
- 键盘顺序：品牌名（不可聚焦）→ 首页 → 项目 → 联系我 → 主题切换按钮，符合视觉顺序
- 所有可交互元素有 `focus-visible` 焦点环；主题按钮保留 `aria-label`（随主题变化）与 `aria-pressed`
- 导航链接不使用 `aria-current`（本次不做滚动高亮，避免声明与实际不符）

## Risks / Trade-offs

- [部分旧浏览器不支持 `backdrop-filter`] → 半透明背景 + 边框仍保证可读，渐变背景透出，降级可接受
- [320px 极窄屏或未来链接文案变长导致溢出] → 使用 `whitespace-nowrap` + 紧凑字号/间距，验收 320px 无横向滚动条；后续新增链接需重新验收
- [目标 section 不存在时点击会改变 URL hash] → 属已确认范围（仅做导航、不建 section），无滚动、无报错；区块补齐后自动平滑滚动
- [导航栏高度与 `scroll-padding-top` 不一致导致锚点被遮挡] → 两者共用 `--nav-height` 单一变量
- [毛玻璃叠加在粒子渐变上降低导航文字对比度] → 导航栏自带 70% 不透明度底色，验收时按最坏情况计算/实测对比度 ≥ 4.5:1
- [ThemeToggle 从独立固定变为导航栏内可能影响既有验收] → 主题相关逻辑与 aria 属性不变，仅位置样式调整；同步更新 `theme-switching` 规范并通过回归验收
- [导航栏覆盖 Hero 顶部内容] → 导航栏 56px < Hero 顶部 `py-16` 64px；320px 验收确认不遮挡姓名

## Migration Plan

纯增量 UI 变更，无数据迁移。回滚：`git revert` 本次提交即可恢复独立悬浮的 ThemeToggle 与无导航栏页面；`localStorage` 无新增键。
