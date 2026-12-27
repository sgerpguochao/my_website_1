# Spec Delta

## MODIFIED Requirements

### Requirement: 导航链接通过锚点平滑滚动到对应 section
导航链接 SHALL 使用指向 `#home`、`#projects`、`#contact` 的锚点；点击“首页”时 MUST 平滑滚动到 Hero 区块（`id="home"`），点击“项目”时 MUST 平滑滚动到项目展示区块（`id="projects"`）且区块顶部不被固定导航栏遮挡；页面 MUST 设置 `scroll-padding-top` 以偏移固定导航栏高度；当 `prefers-reduced-motion: reduce` 时 MUST 关闭平滑滚动；目标 section 尚不存在时（当前仅 `#contact`）点击 MUST NOT 抛出错误或导致页面异常滚动。

#### Scenario: 点击「首页」平滑滚动到 Hero
- **GIVEN** 访客位于项目展示区且页面可滚动
- **WHEN** 访客点击导航栏的“首页”链接
- **THEN** 页面平滑滚动到 `#home`（Hero 区块顶部），该区块顶部不被固定导航栏遮挡

#### Scenario: 点击「项目」平滑滚动到项目展示区
- **GIVEN** 访客位于页面顶部且页面可滚动
- **WHEN** 访客点击导航栏的“项目”链接
- **THEN** 页面平滑滚动到 `#projects` 区块顶部，区块顶部不被固定导航栏遮挡

#### Scenario: 目标 section 尚不存在（边界）
- **GIVEN** 当前页面不存在 `id="contact"` 的区块
- **WHEN** 访客点击“联系我”链接
- **THEN** 页面不抛出错误且不发生异常滚动，链接的 `href` 为 `#contact`

#### Scenario: 系统开启减少动态效果（边界）
- **GIVEN** 用户系统偏好为 `prefers-reduced-motion: reduce`
- **WHEN** 访客点击“首页”或“项目”链接
- **THEN** 页面直接跳转到目标位置，不使用平滑滚动动画
