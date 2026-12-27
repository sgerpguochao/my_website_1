# navigation Specification

## Purpose

定义个人品牌站顶部固定导航栏的行为：展示品牌名与导航链接（首页、项目、联系我），以毛玻璃背景固定在页面顶部，支持通过锚点平滑滚动到对应 section，并在窄屏下保持单行紧凑与可访问。

## Requirements

### Requirement: 顶部固定导航栏展示品牌名与导航链接
页面 SHALL 在顶部渲染固定定位的导航栏（`<header>` 内包含 `<nav aria-label="主导航">`），左侧显示个人品牌名“郭超”，右侧依次展示“首页”“项目”“联系我”三个导航链接以及亮/暗主题切换按钮；导航栏 MUST 固定在视口顶部且层级高于页面内容。

#### Scenario: 访客打开首页
- **GIVEN** 访客访问站点首页
- **WHEN** 页面加载完成
- **THEN** 视口顶部固定显示导航栏，左侧显示“郭超”，右侧依次显示“首页”“项目”“联系我”链接与主题切换按钮

#### Scenario: 页面滚动后导航栏保持可见（边界）
- **GIVEN** 访客位于首页且页面可滚动
- **WHEN** 访客向下滚动页面
- **THEN** 导航栏仍固定在视口顶部，不随内容滚出视口

#### Scenario: 语义与键盘可访问性
- **GIVEN** 访客使用辅助技术或键盘浏览
- **WHEN** 使用键盘 Tab 遍历页面
- **THEN** 导航栏位于 `<header>` 内的 `<nav aria-label="主导航">` 中，三个导航链接与主题按钮均可聚焦并显示可见焦点样式

### Requirement: 导航栏采用毛玻璃背景并随主题适配
导航栏背景 SHALL 使用半透明底色与 `backdrop-blur` 模糊效果，页面内容滚动到导航栏下方时 MUST 呈现背景模糊；导航栏文字与背景在亮/暗主题下的对比度 MUST 不低于 4.5:1。

#### Scenario: 内容滚到导航栏下方呈现毛玻璃
- **GIVEN** 导航栏固定顶部且页面内容可滚动到其下方
- **WHEN** 页面内容进入导航栏区域
- **THEN** 导航栏半透明背景后方的下方内容被模糊处理

#### Scenario: 亮/暗主题下配色适配（边界）
- **GIVEN** 访客将主题在亮色与暗色之间切换
- **WHEN** 导航栏重新渲染
- **THEN** 导航栏背景、边框与文字颜色立即切换为对应主题配色，且文字与背景对比度不低于 4.5:1

### Requirement: 导航链接通过锚点平滑滚动到对应 section
导航链接 SHALL 使用指向 `#home`、`#projects`、`#contact` 的锚点；点击“首页”时 MUST 平滑滚动到 Hero 区块（`id="home"`）；页面 MUST 设置 `scroll-padding-top` 以偏移固定导航栏高度；当 `prefers-reduced-motion: reduce` 时 MUST 关闭平滑滚动；目标 section 尚不存在时（当前 `#projects`、`#contact`）点击 MUST NOT 抛出错误或导致页面异常滚动。

#### Scenario: 点击「首页」平滑滚动到 Hero
- **GIVEN** 访客位于首页且页面可滚动
- **WHEN** 访客点击导航栏的“首页”链接
- **THEN** 页面平滑滚动到 `#home`（Hero 区块顶部），该区块顶部不被固定导航栏遮挡

#### Scenario: 目标 section 尚不存在（边界）
- **GIVEN** 当前页面不存在 `id="projects"` 与 `id="contact"` 的区块
- **WHEN** 访客点击“项目”或“联系我”链接
- **THEN** 页面不抛出错误且不发生异常滚动，两个链接的 `href` 分别为 `#projects`、`#contact`

#### Scenario: 系统开启减少动态效果（边界）
- **GIVEN** 用户系统偏好为 `prefers-reduced-motion: reduce`
- **WHEN** 访客点击“首页”链接
- **THEN** 页面直接跳转到目标位置，不使用平滑滚动动画

### Requirement: 窄屏下导航栏单行紧凑排列
导航栏在 320px 宽度及以上的视口 MUST 保持单行排列（品牌名 + 3 个导航链接 + 主题按钮），MUST NOT 换行、不出现横向滚动条，且 MUST NOT 提供下拉菜单或汉堡菜单。

#### Scenario: 320px 窄屏展示
- **GIVEN** 访客使用宽度为 320px 的移动设备
- **WHEN** 页面加载完成
- **THEN** 品牌名、3 个导航链接与主题按钮在同一行完整可见，导航栏高度保持不变，页面无横向滚动条，且导航栏不遮挡 Hero 的姓名文本

#### Scenario: 无下拉/汉堡菜单（边界）
- **GIVEN** 访客在 320px 窄屏下浏览
- **WHEN** 查看导航栏
- **THEN** 页面不存在展开式菜单按钮、下拉菜单或抽屉菜单
