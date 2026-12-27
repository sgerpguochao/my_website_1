# Spec Delta

## MODIFIED Requirements

### Requirement: 顶部固定导航栏展示品牌名与导航链接
页面 SHALL 在顶部渲染固定定位的导航栏（`<header>` 内包含 `<nav aria-label="主导航">`），左侧显示个人品牌名“郭超”，右侧依次展示“首页”“项目”“关于我”三个导航链接以及亮/暗主题切换按钮；导航栏 MUST 固定在视口顶部且层级高于页面内容。

#### Scenario: 访客打开首页
- **GIVEN** 访客访问站点首页
- **WHEN** 页面加载完成
- **THEN** 视口顶部固定显示导航栏，左侧显示“郭超”，右侧依次显示“首页”“项目”“关于我”链接与主题切换按钮

#### Scenario: 页面滚动后导航栏保持可见（边界）
- **GIVEN** 访客位于首页且页面可滚动
- **WHEN** 访客向下滚动页面
- **THEN** 导航栏仍固定在视口顶部，不随内容滚出视口

#### Scenario: 语义与键盘可访问性
- **GIVEN** 访客使用辅助技术或键盘浏览
- **WHEN** 使用键盘 Tab 遍历页面
- **THEN** 导航栏位于 `<header>` 内的 `<nav aria-label="主导航">` 中，三个导航链接与主题按钮均可聚焦并显示可见焦点样式

### Requirement: 导航链接通过锚点平滑滚动到对应 section
导航链接 SHALL 使用指向 `#home`、`#projects`、`#about` 的锚点；点击“首页”时 MUST 平滑滚动到 Hero 区块（`id="home"`），点击“项目”时 MUST 平滑滚动到项目展示区块（`id="projects"`），点击“关于我”时 MUST 平滑滚动到关于我区块（`id="about"`），目标区块顶部均 MUST 不被固定导航栏遮挡；页面 MUST 设置 `scroll-padding-top` 以偏移固定导航栏高度；当 `prefers-reduced-motion: reduce` 时 MUST 关闭平滑滚动；所有导航链接的锚点目标 MUST 存在于页面中（无死链），目标缺失时点击 MUST NOT 抛出错误或导致页面异常滚动。

#### Scenario: 点击「首页」平滑滚动到 Hero
- **GIVEN** 访客位于项目展示区或关于我区且页面可滚动
- **WHEN** 访客点击导航栏的“首页”链接
- **THEN** 页面平滑滚动到 `#home`（Hero 区块顶部），该区块顶部不被固定导航栏遮挡

#### Scenario: 点击「项目」平滑滚动到项目展示区
- **GIVEN** 访客位于页面顶部且页面可滚动
- **WHEN** 访客点击导航栏的“项目”链接
- **THEN** 页面平滑滚动到 `#projects` 区块顶部，区块顶部不被固定导航栏遮挡

#### Scenario: 点击「关于我」平滑滚动到关于我区
- **GIVEN** 访客位于页面顶部且页面可滚动
- **WHEN** 访客点击导航栏的“关于我”链接
- **THEN** 页面平滑滚动到 `#about` 区块顶部，区块顶部不被固定导航栏遮挡

#### Scenario: 目标 section 尚不存在（边界）
- **GIVEN** 页面中某个导航链接指向的 section 尚不存在（未来扩展场景）
- **WHEN** 访客点击该链接
- **THEN** 页面不抛出错误且不发生异常滚动，其他导航链接的锚点滚动不受影响

#### Scenario: 导航锚点目标均存在（边界）
- **GIVEN** 站点已完成本次变更
- **WHEN** 检查导航栏三个链接的 `href`
- **THEN** 分别为 `#home`、`#projects`、`#about`，且页面中均存在对应 `id` 的目标区块，不存在 `#contact` 死锚点

#### Scenario: 系统开启减少动态效果（边界）
- **GIVEN** 用户系统偏好为 `prefers-reduced-motion: reduce`
- **WHEN** 访客点击“首页”“项目”或“关于我”链接
- **THEN** 页面直接跳转到目标位置，不使用平滑滚动动画
