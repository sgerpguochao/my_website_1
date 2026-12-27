# Proposal

## Why

站点目前只有 Hero、顶部导航栏与项目展示区，访客无法了解站点主人的背景与品牌归属。新增“关于我”区域，以左图右文的布局展示个人照片与 3 段个人简介，并在区块底部展示品牌标签“维超数科”，补全个人品牌站的信息结构。

## What Changes

- 新增“关于我”区域（`<section id="about">`），位于项目展示区（`#projects`）下方：
  - 区块标题“关于我”（`<h2 id="about-title">`）
  - 左侧：一张个人照片（`<img loading="lazy">` + 含姓名的 `alt` 文本 + 固定 3:4 竖版比例防布局跳动）；先使用本地 SVG 占位头像 `src/assets/about/portrait.svg`，后续替换真实照片只需替换文件或数据
  - 右侧：3 段个人简介文字（先使用占位文案，集中在 `src/data/about.ts`，后续替换无需改组件）
  - 两栏下方：居中显示品牌标签徽章“维超数科”（圆角胶囊徽章，非交互 `<span>`，不是链接或按钮）
- 桌面端（`md` 及以上）为左右两栏（照片在左、简介在右），移动端（如 320px）为单列上下堆叠，无横向滚动条
- 亮/暗主题配色与现有主题体系一致（`dark:` 前缀 + slate/cyan 色板），正文对比度 ≥ 4.5:1

### Out-of-Scope（严禁开发）

- 不做联系我的表单
- 不在顶部导航栏增加“关于我”链接（导航栏保持现有“首页 / 项目 / 联系我”3 个链接，不修改 `navigation` 规范）
- 不做社交链接、邮箱/电话等联系方式、下载简历按钮
- 不做照片轮播、入场动画等动效
- 不改动 Hero、项目展示区、主题切换与导航栏的现有逻辑
- 不引入新的运行时依赖，不修改 `vite.config.ts` 部署配置

## Capabilities

### New Capabilities

- `about-section`: 项目展示区下方的“关于我”区域——左照片右简介的响应式布局、照片懒加载与加载失败降级、底部居中品牌标签徽章“维超数科”、亮/暗主题配色与对比度

### Modified Capabilities

无。现有 `hero-section`（除导航、CTA 与项目卡片链接外无其他链接）与 `navigation`（3 个导航链接、单行紧凑）要求均不受影响：关于我区不包含任何链接、按钮或表单，页面链接总数保持 8 个。

## Impact

- **现有功能影响评估**：
  - `src/App.tsx` 在 `<ProjectSection />` 之后追加 `<AboutSection />`，页面变长但原本已可滚动；导航“首页 / 项目”平滑滚动、CTA 跳转 `#projects` 不受影响
  - 页面链接总数保持 8 个（3 导航 + 1 CTA + 4 GitHub），新增品牌徽章为非交互元素，不改变 Tab 焦点顺序
  - `hero-section`、`navigation`、`project-section`、`particle-background`、`theme-switching` 规范与实现均不改动
  - 320px 窄屏下新增单列布局，需确认无横向滚动条且照片、3 段简介与徽章完整可见
- **代码**：新增 `src/components/About/AboutSection.tsx`、`src/components/About/BrandBadge.tsx`、`src/data/about.ts`、`src/assets/about/portrait.svg`；修改 `src/App.tsx`（在 `<ProjectSection />` 下方渲染 `<AboutSection />`）
- **依赖**：不引入新的运行时依赖；SVG 占位头像由 Vite 作为静态资源打包
- **部署/兼容**：纯前端静态资源；占位头像从 `src/assets` 导入由 Vite 处理哈希与 base 路径，不影响 GitHub Pages 子路径部署
