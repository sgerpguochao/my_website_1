# Design

## Context

动机与范围见 proposal.md，行为契约见 `specs/hero-section`、`specs/particle-background`、`specs/theme-switching`。当前状态与约束：

- 项目是 Vite 默认模板：[src/App.tsx](../../../src/App.tsx) 为计数器示例，[src/index.css](../../../src/index.css) 仅 `@import "tailwindcss";`，[index.html](../../../index.html) 为 `lang="en"` 与默认标题
- Tailwind CSS v4 通过 `@tailwindcss/vite` 接入，未配置 class 暗色模式
- 无路由、无状态管理库、无测试框架；运行时依赖仅 react / react-dom
- 项目约束：首屏 < 2 秒；组件为 TypeScript 函数式组件 + PascalCase 文件名；样式只用 Tailwind，禁止内联 `style`；支持 `dark:` 前缀；不引入动画

## Goals / Non-Goals

**Goals:**

- 用零新增运行时依赖的方式实现全屏 Hero、静态粒子渐变背景与主题切换
- 主题状态在首屏绘制前就绪，避免 FOUC
- 粒子背景只绘制一次（挂载、尺寸变化、主题变化时重绘），无动画循环
- 满足可访问性：键盘可操作、`aria` 语义完整、文本对比度 ≥ 4.5:1

**Non-Goals:**

- 粒子运动、入场/滚动/淡入淡出等任何动画
- 导航栏、项目区块、真实 CTA 跳转、后端 API
- 修改 GitHub Pages 部署配置（`vite.config.ts` 的 `base`）
- 多语言（i18n）

## Decisions

### 1. 粒子背景：原生 Canvas 2D 静态绘制 + CSS 渐变底层

- 底层用 Tailwind 渐变工具类（`bg-linear-to-br` 等）配合 CSS 变量实现；上层 `ParticleField` 组件在挂载、窗口尺寸变化（防抖 150ms）、主题变化时**一次性绘制**粒子，不启动 `requestAnimationFrame` 循环
- 粒子数量按视口面积自适应（桌面约 70、移动端约 30），`devicePixelRatio` 上限取 2，避免高分屏 canvas 过大
- Canvas 容器加 `pointer-events-none`，不拦截 CTA 点击和文本选择
- `canvas.getContext('2d')` 返回 `null` 或抛异常时直接跳过绘制，CSS 渐变层照常显示
- 备选方案：
  - tsParticles 等粒子库 → 体积 50KB+ 且默认带动画，超出首屏预算与“不做动画”约束，放弃
  - 纯 CSS 粒子（多层 `radial-gradient`）→ 零 JS，但难以表现“粒子点阵 + 连线”的科技感，作为底层渐变补充而非主方案
  - Three.js / WebGL → 明显过度设计，放弃

### 2. 主题状态：`localStorage` 显式选择 + `prefers-color-scheme` 跟随

- 存储键 `theme`，值仅 `'light' | 'dark'`；**不存在键 = 跟随系统**（不是存 `'system'`），简化状态模型并天然满足“未手动选择时系统主题变化实时同步”
- `useTheme` 用 `useSyncExternalStore` 订阅 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件与 `window` 的 `storage` 事件（多标签页同步）
- 应用主题的方式：切换 `<html>` 的 `.dark` class；Tailwind v4 在 `index.css` 中通过 `@custom-variant dark (&:where(.dark, .dark *));` 启用 class 暗色模式
- 切换按钮逻辑：读取当前实际主题 → 写入相反的显式值到 `localStorage`（写入包 `try/catch`，失败时用内存状态降级）
- 防 FOUC：在 `index.html` `<head>` 放一段同步内联脚本，在 CSS/React 之前按同样规则（读 `localStorage` → 否则 `matchMedia`）给 `<html>` 加上 `.dark`。React 挂载时 `useTheme` 以同一套逻辑计算初始快照，与 DOM 保持一致
- 备选方案：
  - 只用 CSS `prefers-color-scheme` 媒体查询 → 无法支持用户手动覆盖，放弃
  - 三态（light / dark / system）存储 → 交互更复杂（需要三态切换 UI），且当前需求只有二态按钮，放弃
  - 主题状态放 React Context → 当前仅一个消费者（ThemeToggle）和背景层，`useSyncExternalStore` 读取外部源即可，避免多余 Provider

### 3. 主题感知配色：CSS 变量作为唯一来源

- 在 `index.css` 的 `:root` 与 `.dark` 中定义主题 token（如 `--hero-from`、`--hero-to`、`--hero-glow`、`--hero-scrim`、`--particle-color`、`--particle-line`）
- 渐变与遮罩层用 Tailwind 任意值引用变量（如 `from-(--hero-from)`）；Canvas 绘制时通过 `getComputedStyle(document.documentElement).getPropertyValue(...)` 读取粒子颜色
- 好处：主题切换只需切换 `.dark` class，所有层自动联动；Canvas 在主题变化时监听 `MutationObserver`（观察 `html` 的 `class` 属性）触发一次重绘
- 备选方案：在 TypeScript 中维护两套颜色常量传给 Canvas → 样式来源分裂（CSS 一份、TS 一份），主题新增颜色要改两处，放弃

### 4. 布局与组件结构

```
src/
  components/
    Hero/
      Hero.tsx           # 语义化 <section>，全屏居中布局，渲染文案与 CTA
      ParticleField.tsx  # Canvas 静态粒子层
      ThemeToggle.tsx    # 右上角固定切换按钮（inline SVG 图标，无图片资源）
  hooks/
    useTheme.ts          # 主题读写、系统联动、多标签页同步
  data/
    profile.ts           # name / title / tagline / ctaLabel / ctaHint
```

- Hero 高度用 `min-h-dvh`，并用 `min-h-screen` 作为旧浏览器回退；内容用 `flex flex-col items-center justify-center` 居中
- 文本字号响应式（如 `text-4xl sm:text-6xl lg:text-7xl`），容器限宽（`max-w-3xl`）+ 居中对齐，保证 320px 窄屏换行不溢出
- 背景分三层：渐变底（`absolute inset-0`）→ Canvas（`absolute inset-0 pointer-events-none`）→ 遮罩 scrim（`absolute inset-0`，用主题 token 控制透明度）；内容层 `relative z-10`
- ThemeToggle 使用 `fixed right-4 top-4` 并叠加 `env(safe-area-inset-*)` 偏移；按钮带 `aria-label`（随主题变化：“切换到暗色模式 / 切换到亮色模式”）、`aria-pressed`、`focus-visible` 焦点环
- `index.html` 设置 `lang="zh-CN"`、`<title>郭超 | FDE 开发者</title>`；`App.tsx` 只渲染 `ThemeToggle` + `Hero`，删除计数器示例

### 5. CTA 占位提示：本地状态 + 定时器，无动画类

- 使用 `<button type="button">`（不跳转，语义上是动作而非导航）
- 状态 `showHint: boolean` + `setTimeout` 3 秒自动隐藏；重复点击先 `clearTimeout` 再重新计时，保证只有一条提示
- 提示元素固定渲染一个占位高度区域（`min-h-6`），文本用 `role="status"` + `aria-live="polite"` 暴露给读屏；不加任何 `transition` / `animate-*` 类，显示与消失都是瞬时的
- 按钮文案与提示文案来自 `profile.ts`，后续接入真实项目链接时只需改数据层

### 6. 性能与首屏预算

- 不新增运行时依赖；唯一新增的内联脚本是 `<head>` 中的主题初始化脚本（< 1KB）
- Canvas 只做一次绘制，无持续帧开销；主题切换重绘与 resize 重绘均为一次性
- Hero 文本是 LCP 元素，不依赖异步资源；图标用 inline SVG，不引入图片懒加载需求

## Risks / Trade-offs

- [静态粒子科技感弱于动态粒子] → 通过 CSS 渐变光晕 + 遮罩层次 + 粒子密度弥补；后续若需要动态效果，作为新变更在 `ParticleField` 内加 `requestAnimationFrame` 循环即可，不影响其他层
- [内联主题脚本与 React 状态不一致导致闪烁或状态错乱] → 两者使用完全相同的解析逻辑（`localStorage.theme` → `matchMedia`），`useSyncExternalStore` 快照直接从 DOM/外部源读取
- [亮色主题下粒子渐变降低文本对比度] → 遮罩 scrim 使用主题 token 固定不透明度，验收时按 WCAG AA 4.5:1 实测
- [隐私模式或禁用存储导致 `localStorage` 抛异常] → 所有读写包 `try/catch`，失败时降级为内存状态
- [`min-h-dvh` 在旧浏览器不支持] → 同时提供 `min-h-screen` 回退；现代浏览器（Vite 目标范围）均支持 `dvh`
- [高分屏大视口 Canvas 内存占用] → `devicePixelRatio` 上限 2，粒子数量按面积自适应
- [无自动化测试框架，规范场景靠人工验收] → 在 tasks 中安排逐条对照 spec 场景的验收步骤

## Migration Plan

这是站点首个变更，不涉及数据迁移。回滚方式：`git revert` 本次提交即可恢复 Vite 默认模板；`localStorage` 中的 `theme` 键为新增，无需清理。
