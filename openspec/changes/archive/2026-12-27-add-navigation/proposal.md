# Proposal

## Why

站点目前只有全屏 Hero 区块，访客无法从顶部快速定位到首页、项目、联系我等区域，主题切换按钮也独立悬浮在右上角，缺少统一的顶部导航结构。新增固定顶部导航栏，统一承载品牌名、导航链接与主题切换按钮，并为后续区块（项目、联系我）预留导航入口。

## What Changes

- 新增顶部固定导航栏（`<header>` + `<nav aria-label="主导航">`）：
  - 左侧显示个人品牌名“郭超”
  - 右侧依次为导航链接：首页（`#home`）、项目（`#projects`）、联系我（`#contact`），以及亮/暗主题切换按钮
  - 固定于页面顶部（`fixed top-0 inset-x-0`），层级高于 Hero 内容
- 导航栏采用毛玻璃效果：半透明背景 + `backdrop-blur`，页面内容滚动到导航栏下方时呈现模糊；亮/暗主题下配色同步适配
- 点击导航链接通过原生锚点 + 平滑滚动切换到对应 section；Hero 区块新增 `id="home"` 作为“首页”目标；`#projects`、`#contact` 目标区块不在本次范围（仅保留锚点链接，后续新增区块后自动生效）
- 全局设置 `scroll-padding-top` 偏移固定导航栏高度，避免未来区块锚点被导航栏遮挡；`prefers-reduced-motion: reduce` 时禁用平滑滚动
- 主题切换按钮从独立固定右上角改为导航栏右侧内联按钮（保留原有主题逻辑与可访问性）
- 窄屏（如 320px）下导航栏单行紧凑排列（品牌名 + 3 个链接 + 主题按钮），不换行、不溢出

### Out-of-Scope（严禁开发）

- 不做搜索
- 不做多级下拉菜单（含移动端汉堡菜单/抽屉）
- 不做用户登录和注册
- 不创建 `#projects`、`#contact` 区块的内容（项目列表、联系表单等），本次仅提供锚点链接
- 不做导航栏滚动显隐、链接高亮切换、缩放等动画效果
- 不改动 Hero 的粒子背景、CTA 提示逻辑与主题配色（仅新增 `id="home"`）
- 不修改 `vite.config.ts` 部署配置

## Capabilities

### New Capabilities

- `navigation`: 顶部固定毛玻璃导航栏的结构、品牌名与导航链接、锚点平滑滚动、窄屏单行响应式布局与可访问性

### Modified Capabilities

- `hero-section`: 移除“页面不提供导航栏”的约束，改为仅约束 CTA 按钮不提供真实项目跳转（导航栏由 `navigation` 能力负责）
- `theme-switching`: 主题切换按钮的位置要求由“右上角独立固定悬浮”改为“位于顶部固定导航栏右侧内联”，交互与持久化行为不变

## Impact

- **现有功能影响评估**：
  - `hero-section` 主规范中的“页面不提供导航栏与真实项目跳转”与新导航栏冲突，需移除并替换为仅约束 CTA 的版本；Hero 文案、CTA 占位提示、粒子背景与主题配色均不受影响
  - `theme-switching` 主规范中主题按钮的位置从独立固定改为导航栏内，主题解析、持久化、多标签页同步逻辑不变，仅调整 `ThemeToggle.tsx` 的定位样式
  - `particle-background` 不受影响
  - 320px 窄屏下 Hero 顶部已有 `py-16`（64px）内边距，需确认导航栏高度不超过该留白，避免遮挡姓名等内容
- **代码**：新增 `src/components/Navbar/Navbar.tsx`、`src/data/navigation.ts`；修改 `src/components/Hero/ThemeToggle.tsx`（去掉固定定位，改为导航栏内联）、`src/components/Hero/Hero.tsx`（`id="home"`）、`src/App.tsx`（渲染 Navbar，ThemeToggle 移入 Navbar）、`src/index.css`（平滑滚动、`scroll-padding-top`、reduced-motion）
- **依赖**：不引入新的运行时依赖
- **部署/兼容**：纯前端静态资源，不影响构建流程
