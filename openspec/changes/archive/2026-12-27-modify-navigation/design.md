# Design

## Context

动机与范围见 proposal.md，行为契约见 `specs/navigation`、`specs/hero-section`。当前状态与约束：

- [src/data/navigation.ts](../../../src/data/navigation.ts) 导出 `NavItem` 接口与 `navItems`：首页 `#home`、项目 `#projects`、联系我 `#contact`
- [src/components/Navbar/Navbar.tsx](../../../src/components/Navbar/Navbar.tsx) 通过 `navItems.map` 渲染 `<ul><li><a href>`，无需改动组件即可生效
- 关于我区 [src/components/About/AboutSection.tsx](../../../src/components/About/AboutSection.tsx) 为 `<section id="about" aria-labelledby="about-title">`，位于 `#projects` 下方（页面顺序 `#home` → `#projects` → `#about`）
- [src/index.css](../../../src/index.css) 已有 `html { scroll-behavior: smooth; scroll-padding-top: var(--nav-height); }`（`--nav-height: 3.5rem`）与 `prefers-reduced-motion: reduce` 关闭平滑滚动
- 页面中当前不存在 `id="contact"` 的元素；`openspec/specs/navigation/spec.md` 的 `## Purpose`、两条 Requirement 以及 `openspec/specs/hero-section/spec.md` 的一条场景中仍写有“联系我”/`#contact`
- 其他主规范（`seo`、`about-section`、`project-section`、`particle-background`、`theme-switching`）不含“联系我”或 `#contact` 字样
- 项目约束：样式只用 Tailwind、组件 PascalCase、不新增运行时依赖、不展示联系方式与邮箱

## Goals / Non-Goals

**Goals:**

- 导航第三项文案改为“关于我”、锚点改为 `#about`，点击平滑滚动到关于我区顶部且不被固定导航栏遮挡
- 消除 `#contact` 死锚点，三个导航锚点目标全部存在
- 同步更新 `navigation` 与 `hero-section` 主规范中的链接文案与锚点描述；直接更新 `navigation` 主规范 `## Purpose` 措辞
- 不改变导航栏视觉、320px 单行布局、Tab 顺序、链接总数（8）与关于我区内容

**Non-Goals:**

- 展示联系方式、邮箱、电话或任何联系信息
- 新增“联系我”区块或修改关于我区
- 新增导航链接、修改导航栏样式/毛玻璃/主题按钮
- 改动 Hero、项目区、SEO 元信息、粒子背景、主题切换

## Decisions

### 1. 数据层修改：`src/data/navigation.ts`

- 第三项由 `{ label: '联系我', href: '#contact' }` 改为 `{ label: '关于我', href: '#about' }`，最终为：
  `[{ label: '首页', href: '#home' }, { label: '项目', href: '#projects' }, { label: '关于我', href: '#about' }]`
- `Navbar.tsx` 不改：链接由 `navItems` 数据驱动渲染
- 备选方案：在关于我区内新增 `id="contact"` 锚点并保留“联系我”文案 → 会让同一区块出现两个语义 id 且导航文案与区块标题“关于我”不一致，用户已选择“文案改关于我”，放弃

### 2. 滚动与偏移

- 复用现有原生锚点 + `html { scroll-behavior: smooth; scroll-padding-top: var(--nav-height); }` 与 `prefers-reduced-motion: reduce` 规则，不写 JS 滚动逻辑
- 关于我区 `id="about"` 已存在；页面高度足够让 `#about` 顶部精确对齐到 `scroll-padding-top`（56px）：`#about` 绝对顶部约 1401px，目标 `scrollY ≈ 1345`，最大可滚动约 1467px
- 固定导航栏 `<header>` 含 1px 底部边框总高 57px，区块顶部落在 56px 时仅 1px 边框与区块顶部内边距相接，标题不被遮挡（验收以 `|top - 56| ≤ 2` 且 `top ≥ navBottom - 1` 判定，与此前验收口径一致）

### 3. 规范更新策略

- `specs/navigation/spec.md`（delta）：`## MODIFIED Requirements` 携带完整更新块
  - 「顶部固定导航栏展示品牌名与导航链接」：链接列表“联系我”→“关于我”
  - 「导航链接通过锚点平滑滚动到对应 section」：锚点 `#contact`→`#about`，新增「点击「关于我」平滑滚动到关于我区」场景，将「目标 section 尚不存在」边界场景替换为「导航锚点目标均存在（边界）」（无 `#contact` 死锚点），减少动效场景覆盖三个链接
- `specs/hero-section/spec.md`（delta）：`## MODIFIED Requirements` 携带「CTA 按钮通过锚点跳转到项目区块」完整更新块，仅把边界场景中的“联系我”改为“关于我”
- `openspec/specs/navigation/spec.md` 的 `## Purpose`：delta 的 Purpose 对已有能力无效，需在 apply 阶段直接编辑主规范，把链接列表“联系我”改为“关于我”
- 其他主规范无需修改

### 4. 兼容性与回归

- “关于我”与“联系我”同为 3 个汉字，320px 单行布局宽度不变
- 导航栏仍为 3 个链接，页面链接总数仍为 8（3 导航 + 1 CTA + 4 GitHub），Tab 顺序不变
- 关于我区不改动：无联系方式、邮箱、电话或表单；品牌徽章“维超数科”保持不变
- `src/` 与页面 DOM 中不再出现 `#contact` 引用

## Risks / Trade-offs

- [规范中残留“联系我”或 `#contact` 描述] → 归档同步时更新两条 navigation Requirement 与一条 hero-section Requirement，并在 apply 阶段直接更新 navigation Purpose；验收 grep `openspec/specs/` 确认无 `#contact` 死链描述与过时“联系我”导航文案
- [滚动目标不可达或被子导航遮挡] → 页面高度足够，验收点击“关于我”后 `#about` 顶部落在 56px（容差 2px）且不被遮挡
- [320px 窄屏布局变化] → 同字数替换，验收 320px 单行且无横向滚动条
- [误展示联系方式] → out-of-scope 明确禁止，验收检查无 `mailto:`/`tel:`/表单/邮箱文本

## Migration Plan

纯数据文案与锚点变更，无数据迁移。回滚：`git revert` 本次提交即可恢复“联系我”/`#contact` 配置；`localStorage` 无变化。
