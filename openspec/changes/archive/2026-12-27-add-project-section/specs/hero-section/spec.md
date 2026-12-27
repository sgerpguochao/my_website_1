# Spec Delta

## REMOVED Requirements

### Requirement: CTA 按钮点击后直接显示占位提示
**Reason**: Hero CTA 改为跳转到项目展示区的锚点链接，不再显示“项目展示即将上线”占位提示。
**Migration**: CTA 的新行为见下方新增的“CTA 按钮通过锚点跳转到项目区块”。

### Requirement: CTA 按钮不提供真实项目跳转
**Reason**: CTA 现在链接到站内 `#projects` 锚点，不再完全不跳转；仍需禁止外部地址与路由跳转。
**Migration**: CTA 的锚点跳转与外部链接约束见下方新增的“CTA 按钮通过锚点跳转到项目区块”。

## ADDED Requirements

### Requirement: CTA 按钮通过锚点跳转到项目区块
Hero 区块的 CTA 按钮 SHALL 为指向 `#projects` 的锚点链接，文案保持“查看我的作品”；点击后 MUST 平滑滚动到项目展示区块，MUST NOT 跳转外部地址或触发路由切换；页面除顶部导航栏、CTA 与项目卡片 GitHub 链接外 SHALL NOT 渲染其他菜单或导航链接。

#### Scenario: 访客点击 CTA 按钮
- **GIVEN** 访客位于首页 Hero 区块且页面存在 `id="projects"` 区块
- **WHEN** 访客点击 CTA 按钮
- **THEN** 页面平滑滚动到 `#projects` 区块顶部且不被固定导航栏遮挡，不跳转外部地址

#### Scenario: CTA 语义检查
- **GIVEN** 站点已完成本次变更
- **WHEN** 访客查看 Hero 区块的 CTA
- **THEN** CTA 为 `<a href="#projects">` 锚点链接，不是外部地址或站内路由

#### Scenario: 系统开启减少动态效果（边界）
- **GIVEN** 用户系统偏好为 `prefers-reduced-motion: reduce`
- **WHEN** 访客点击 CTA 按钮
- **THEN** 页面直接跳转到 `#projects` 区块，不使用平滑滚动动画

#### Scenario: 除顶部导航、CTA 与项目卡片链接外无其他链接（边界）
- **GIVEN** 站点已完成本次变更
- **WHEN** 访客浏览整个页面
- **THEN** 页面中除顶部导航栏的“首页”“项目”“联系我”链接、Hero CTA 链接与项目卡片内的 GitHub 链接外，不存在其他链接
