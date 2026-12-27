# Proposal

## Why

站点目前只有全屏 Hero 区块，访客无法看到任何作品展示；导航栏“项目”链接与 Hero CTA 按钮也没有真实落点。新增位于 Hero 下方的项目展示区，以卡片形式展示项目截图、名称、简介与 GitHub 链接，同时把 Hero CTA 从占位提示按钮改为跳转到项目展示区的锚点链接，让访客可以直达作品。

## What Changes

- 新增项目展示区（`<section id="projects">`），位于 Hero 区块（`#home`）下方：
  - 区块标题“我的项目”
  - 卡片式网格布局，至少展示 4 个项目卡片（桌面 4 列、平板 2 列、移动端单列）
  - 每张卡片包含：项目截图、项目名称、项目简介、GitHub 链接（新标签页打开，`rel="noopener noreferrer"`）
  - 项目数据集中配置在 `src/data/projects.ts`：4 个占位示例项目，名称与 GitHub 链接指向 `https://github.com/sgerpguochao` 下的仓库（其中 `my_website_1` 为真实仓库，其余为占位示例），简介与截图先用占位内容，后续替换无需改组件
  - 项目截图使用本地 SVG 占位图（`src/assets/projects/*.svg`），`<img loading="lazy">` + `alt` 文本 + 固定宽高比防布局跳动
- 悬浮微特效：鼠标悬浮卡片时轻微上浮、阴影加深、边框高亮（约 200ms 过渡）；`prefers-reduced-motion: reduce` 时取消位移，仅保留颜色/阴影变化
- 修改 Hero CTA 按钮：
  - 由 `<button type="button">` 占位提示按钮改为 `<a href="#projects">` 锚点链接，文案保持“查看我的作品”，复用全局 `scroll-behavior: smooth` 与 `scroll-padding-top` 平滑滚动到项目展示区
  - 移除点击后显示“项目展示即将上线”提示的行为（`showHint` 状态、3 秒定时器与 `profile.ctaHint`）
- 项目展示区亮/暗主题配色与现有主题体系一致（`dark:` 前缀 + slate/cyan 色板）

### Out-of-Scope（严禁开发）

- 不做项目的详情页（卡片不跳转站内详情路由）
- 不做项目搜索功能
- 不新增 `#contact` 区块（导航“联系我”链接保持现有占位行为）
- 不修改导航栏结构、品牌名、毛玻璃与主题切换逻辑
- 不改动 Hero 的粒子背景、主题配色与文案（除 CTA 按钮本身）
- 不通过后端/API 动态拉取 GitHub 仓库数据（项目数据为静态配置）
- 不引入新的运行时依赖，不修改 `vite.config.ts` 部署配置

## Capabilities

### New Capabilities

- `project-section`: Hero 下方项目展示区的卡片网格布局、卡片内容（截图/名称/简介/GitHub 链接）、图片懒加载与降级、外部链接安全属性、悬浮微特效与减少动效适配

### Modified Capabilities

- `hero-section`: 移除“CTA 按钮点击后直接显示占位提示”与“CTA 按钮不提供真实项目跳转”两条需求，替换为“CTA 按钮通过锚点跳转到项目区块”
- `navigation`: 更新“导航链接通过锚点平滑滚动到对应 section”需求：`#projects` 区块本次已创建，点击“项目”应平滑滚动到该区块且不被固定导航栏遮挡；仅 `#contact` 仍为不存在目标的边界场景

## Impact

- **现有功能影响评估**：
  - `hero-section`：CTA 从 `<button>` 变为 `<a href="#projects">`，移除提示状态与定时器逻辑；Hero 的布局、文案、粒子背景、主题配色与对比度不受影响；`profile.ts` 移除不再使用的 `ctaHint` 字段
  - `navigation`：导航栏结构不变；“项目”链接从“目标不存在、仅更新 hash”变为“真实平滑滚动到 `#projects`”；`scroll-padding-top: var(--nav-height)` 首次实际生效，确保区块顶部不被固定导航栏遮挡
  - `theme-switching`、`particle-background`：不受影响
  - 页面从单屏变为可滚动（Hero 全屏 + 项目展示区），导航“首页”链接的平滑滚动回顶部行为首次在真实滚动页面下生效
  - 320px 窄屏下新增项目卡片单列布局，需确认无横向滚动条且卡片内容不溢出
- **代码**：新增 `src/components/Projects/ProjectSection.tsx`、`src/components/Projects/ProjectCard.tsx`、`src/data/projects.ts`、`src/assets/projects/*.svg`（4 张占位图）；修改 `src/components/Hero/Hero.tsx`（CTA 改为锚点链接、移除提示逻辑）、`src/data/profile.ts`（移除 `ctaHint`）、`src/App.tsx`（在 Hero 下方渲染 `ProjectSection`）
- **依赖**：不引入新的运行时依赖；SVG 占位图由 Vite 作为静态资源打包
- **部署/兼容**：纯前端静态资源；占位图从 `src/assets` 导入由 Vite 处理哈希与 base 路径，不影响 GitHub Pages 子路径部署
