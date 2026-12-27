# Proposal

## Why

导航栏第三项“联系我”指向不存在的 `#contact` 锚点，点击只会更新 URL hash 而不会滚动；站点没有独立的“联系我”区块，访客了解品牌与归属的最佳落点是“关于我”区块（含品牌标签“维超数科”）。将导航项改为“关于我”并指向 `#about`，消除死锚点，让导航与页面现有区块一一对应。

## What Changes

- 修改 `src/data/navigation.ts`：第三项由 `{ label: '联系我', href: '#contact' }` 改为 `{ label: '关于我', href: '#about' }`；导航仍为 3 个链接：首页 `#home`、项目 `#projects`、关于我 `#about`
- 点击“关于我”通过原生锚点 + 全局平滑滚动定位到关于我区（`<section id="about">`），复用 `scroll-padding-top: var(--nav-height)` 与 `prefers-reduced-motion` 规则；导航栏结构、样式与主题按钮不变
- 更新 `navigation` 主规范：
  - 「顶部固定导航栏展示品牌名与导航链接」：链接文案“联系我”→“关于我”
  - 「导航链接通过锚点平滑滚动到对应 section」：锚点 `#contact`→`#about`，点击“关于我”平滑滚动到关于我区；将“目标 section 尚不存在”边界场景替换为“导航锚点目标均存在（无死链）”边界场景；减少动效场景覆盖三个链接
  - 直接更新 `openspec/specs/navigation/spec.md` 的 `## Purpose` 措辞（链接列表“联系我”→“关于我”）
- 更新 `hero-section` 主规范：「CTA 按钮通过锚点跳转到项目区块」的边界场景中“除顶部导航栏的‘首页’‘项目’‘联系我’链接…”更新为“‘关于我’链接”

### Out-of-Scope（严禁开发）

- 不展示联系方式、邮箱、电话或任何联系信息
- 不新增“联系我”区块，不修改关于我区的布局、文案与视觉
- 不新增导航链接（仍为 3 个），不改导航栏样式、毛玻璃、主题切换按钮与 320px 单行布局
- 不改动 Hero、项目展示区、SEO 元信息、粒子背景与主题切换逻辑
- 不引入新的运行时依赖，不修改 `vite.config.ts`

## Capabilities

### New Capabilities

无。

### Modified Capabilities

- `navigation`: 导航第三项文案“联系我”改为“关于我”，锚点 `#contact` 改为 `#about`；三个导航锚点目标均存在；`## Purpose` 措辞同步更新
- `hero-section`: 「CTA 按钮通过锚点跳转到项目区块」边界场景中的导航链接名称“联系我”更新为“关于我”

## Impact

- **现有功能影响评估**：
  - `src/data/navigation.ts` 修改后 `Navbar` 自动渲染“关于我”链接；导航栏组件、样式、Tab 顺序不变；320px 单行布局不受影响（“关于我”与“联系我”同为 3 个汉字，宽度一致）
  - 点击“关于我”平滑滚动到 `#about`（区块顶部不被固定导航栏遮挡，沿用 `scroll-padding-top`）；页面中不再存在 `#contact` 死锚点
  - 页面链接总数仍为 8、所有 `<section>` 可访问名称不变；关于我区实现、文案与视觉不变（不新增任何联系方式/邮箱）
  - 回归：导航“首页/项目”锚点滚动、Hero CTA 跳转、主题切换、项目展示区、粒子背景不受影响
- **代码**：修改 `src/data/navigation.ts`；更新 `openspec/specs/navigation/spec.md`（归档同步 + Purpose 直接编辑）与 `openspec/specs/hero-section/spec.md`（归档同步）
- **依赖**：无新增
- **部署/兼容**：纯数据文案与锚点变更，不影响构建与部署
