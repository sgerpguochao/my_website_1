# hero-section Specification

## Purpose

定义个人品牌站首页 Hero 区块的展示与交互行为：以全屏高度居中展示姓名、职业与一句话介绍，提供 CTA 占位按钮及其点击提示，并确保页面不包含导航栏或真实项目跳转。

## Requirements

### Requirement: Hero 区块以全屏高度居中展示个人信息
Hero 区块 SHALL 以全屏高度（视口高度）占满首屏，并在水平和垂直方向居中展示姓名、职业和一句话介绍三项信息；文本 MUST 在常见屏幕宽度下完整可读且不被裁剪。

#### Scenario: 访客打开首页
- **GIVEN** 访客访问站点首页
- **WHEN** 页面完成加载
- **THEN** Hero 区块占满首屏视口高度，居中显示姓名“郭超”、职业“FDE 开发者”和一句话介绍“一个在人工智能领域摸爬滚打多年的“老鸟”。”

#### Scenario: 移动端窄屏与长文本换行（边界）
- **GIVEN** 访客使用宽度为 320px 的移动设备
- **WHEN** 页面加载完成
- **THEN** 姓名、职业与介绍文本自动换行且不出现横向滚动条，CTA 按钮仍完整可见

#### Scenario: 移动端可视高度变化（边界）
- **GIVEN** 访客在移动端浏览器中打开首页
- **WHEN** 浏览器地址栏收起或展开导致可视高度变化
- **THEN** Hero 区块高度随可视高度自适应，不出现内容被遮挡或溢出首屏

### Requirement: 首页不再展示默认模板内容
站点首页 SHALL NOT 展示 Vite 默认模板的计数器示例、模板标题或模板说明文字。

#### Scenario: 访客打开首页不再看到模板计数器
- **GIVEN** 站点已完成本次变更
- **WHEN** 访客访问首页
- **THEN** 页面不出现计数器按钮、“Count is”文本或模板说明文字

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
- **THEN** 页面中除顶部导航栏的“首页”“项目”“关于我”链接、Hero CTA 链接与项目卡片内的 GitHub 链接外，不存在其他链接
