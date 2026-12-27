# Tasks

> 执行约定：每个 Phase 结束后必须停下来，总结该阶段代码变更并等待用户确认，再继续下一个 Phase。

## 1. Phase 1：基础配置与数据层

- [x] 1.1 更新 `index.html`：设置 `lang="zh-CN"`、`<title>郭超 | FDE 开发者</title>`，并在 `<head>` 加入防 FOUC 的主题初始化内联脚本（读取 `localStorage.theme`，否则回退 `matchMedia('(prefers-color-scheme: dark)')`，给 `<html>` 添加 `.dark` class）；验证：`npm run build` 通过且构建产物 `dist/index.html` 包含该脚本与中文元信息
- [x] 1.2 在 `src/index.css` 中通过 `@custom-variant dark (&:where(.dark, .dark *));` 启用 Tailwind v4 class 暗色模式，并在 `:root` 与 `.dark` 中定义主题 CSS 变量（渐变、光晕、遮罩、粒子与连线颜色）；验证：`npm run build` 通过，在 DevTools 中给 `<html>` 增删 `dark` class 时变量值随之切换
- [x] 1.3 创建 `src/data/profile.ts`，导出姓名、职业、一句话介绍、CTA 按钮文案（“查看我的作品”）与提示文案（“项目展示即将上线”）；验证：`npm run build` 类型检查通过，文案与 proposal.md 一致

## 2. Phase 2：主题切换

- [x] 2.1 实现 `src/hooks/useTheme.ts`：用 `useSyncExternalStore` 按 `localStorage.theme` → `matchMedia` 顺序解析当前主题；`toggle` 写入相反的显式主题（读写包 `try/catch`，失败降级为内存状态）；监听 `matchMedia` 的 `change` 与 `window` 的 `storage` 事件；同步 `<html>` 的 `.dark` class；验证：首次访问跟随系统偏好、手动切换后刷新保持选择、两个标签页之间主题同步
- [x] 2.2 实现 `src/components/Hero/ThemeToggle.tsx`：`fixed` 固定于右上角并叠加 `env(safe-area-inset-*)` 偏移，inline SVG 太阳/月亮图标，带随主题变化的 `aria-label`、`aria-pressed`、`focus-visible` 焦点环与 `dark:` 样式；验证：键盘 Tab 可聚焦、Enter/Space 可切换，320px 宽度下不遮挡 Hero 内容

## 3. Phase 3：粒子背景与 Hero 区块

- [x] 3.1 实现 `src/components/Hero/ParticleField.tsx`：挂载时一次性绘制静态粒子与连线（不启动 `requestAnimationFrame`），`devicePixelRatio` 上限 2，粒子数量按视口面积自适应，`resize` 防抖 150ms 重绘，`MutationObserver` 监听 `<html>` class 变化重绘，`getContext('2d')` 失败时跳过绘制，容器加 `pointer-events-none`；验证：页面停留时粒子位置不变，缩放窗口后重新绘制无拉伸/溢出，模拟上下文为 `null` 时控制台无未捕获错误
- [x] 3.2 实现 `src/components/Hero/Hero.tsx`：使用 `min-h-dvh`（`min-h-screen` 回退）实现全屏高度，`flex` 垂直水平居中，依次渲染渐变底层、Canvas 粒子层、scrim 遮罩层与内容层（姓名、职业、一句话介绍，字号响应式）；验证：首屏占满视口且内容居中，320px 宽度下文本自动换行且无横向滚动条，移动端地址栏收起/展开时高度自适应
- [x] 3.3 在 `Hero.tsx` 中实现 CTA 按钮与占位提示：`<button type="button">` 点击后在按钮下方显示“项目展示即将上线”，3 秒后直接移除，重复点击先清定时器再重新计时保证仅一条，提示区域预留固定高度避免布局跳动，不加任何 `transition`/`animate-*` 类，使用 `role="status"` 与 `aria-live="polite"`；验证：点击后提示立即出现且 URL 不变，3 秒后消失，连续点击只显示一条提示

## 4. Phase 4：集成与验收

- [x] 4.1 更新 `src/App.tsx` 渲染 `ThemeToggle` 与 `Hero` 并移除计数器示例；验证：`npm run lint` 与 `npm run build` 均通过，页面不再出现计数器按钮或模板说明文字
- [x] 4.2 对照 `specs/hero-section`、`specs/particle-background`、`specs/theme-switching` 逐条人工验收，覆盖边界/异常场景（320px 窄屏、窗口缩放、模拟 `localStorage` 抛异常、暗色主题刷新无闪烁、亮/暗主题文本对比度 ≥ 4.5:1）；验证：每条场景记录明确的通过/失败结果，失败项修复后复验
- [x] 4.3 检查 out-of-scope 红线：页面无导航栏、无粒子运动与任何过渡动画、无后端/API 请求、未修改 `vite.config.ts` 的 `base`；验证：DevTools Network 面板无额外 API 请求，`git diff` 不包含 out-of-scope 文件

## Workflow follow-up

- 所有任务完成并验收通过后，归档 `add-hero-section` 变更并更新主规范。
