# Proposal

## Why

个人品牌站目前仍是 Vite 默认模板（计数器示例），缺少能在第一眼传达个人身份与专业定位的首页内容。新增全屏 Hero 区块作为访客进入站点的第一屏，展示姓名、职业与一句话介绍，并以科技感粒子渐变背景和亮/暗主题切换建立个人品牌形象。

## What Changes

- 新增全屏高度的 Hero 区块（`min-h-dvh`），垂直水平居中展示：
  - 姓名：郭超
  - 职业：FDE 开发者
  - 一句话介绍：一个在人工智能领域摸爬滚打多年的“老鸟”。
- 新增 Hero 背景：CSS 渐变底 + Canvas 静态粒子叠加（粒子静止，不运动），颜色随主题变化；Canvas 不可用时降级为纯 CSS 渐变
- 新增 CTA 按钮：正常样式按钮，点击后在按钮下方直接显示“项目展示即将上线”提示，不跳转；提示直接显示/消失，无淡入淡出
- 新增亮/暗模式切换：首次访问跟随系统 `prefers-color-scheme`，用户手动切换后持久化到 `localStorage`；切换按钮固定在页面右上角（`fixed top-4 right-4`，兼容移动端安全区域）
- 配置 Tailwind CSS v4 class 暗色模式（`@custom-variant dark`）
- 替换 `src/App.tsx` 中的默认计数器示例
- 更新 `index.html` 基础元信息（`lang="zh-CN"`、站点标题）

### Out-of-Scope（严禁开发）

- **不做动画效果**：Canvas 粒子静止不运动；不做入场动画、滚动动画、淡入淡出等任何过渡（CTA 提示直接显示/消失）
- 不做导航栏
- 不做后端 API
- 不做“项目”区块：CTA 不跳转、不提供真实项目链接，点击仅显示占位提示
- 不做其他页面区块（关于我、联系方式等）
- 不修改 GitHub Pages 部署配置（如 `vite.config.ts` 的 `base`）

## Capabilities

### New Capabilities

- `hero-section`: 全屏 Hero 区块的内容展示（姓名、职业、一句话介绍）与 CTA 按钮的占位提示行为
- `particle-background`: Hero 的 CSS 渐变底 + Canvas 静态粒子背景，主题感知配色与无 Canvas 降级
- `theme-switching`: 亮/暗主题的默认跟随系统、手动切换与持久化行为

### Modified Capabilities

无。项目当前 `openspec/specs/` 为空，不存在已有规范需要修改。

## Impact

- **现有功能影响评估**：项目目前只有 Vite 默认模板演示（`src/App.tsx` 计数器），无已有业务功能；替换默认模板内容不会影响现有功能，`openspec/specs/` 为空，无已有规范需要修改。
- **代码**：新增 `src/components/Hero/*`、`src/hooks/useTheme.ts`、`src/data/profile.ts`；修改 `src/App.tsx`、`src/index.css`、`index.html`
- **依赖**：不引入新的运行时依赖，粒子背景使用原生 Canvas 2D 实现
- **主题持久化**：使用 `localStorage`，不可用时降级为内存状态，不报错
