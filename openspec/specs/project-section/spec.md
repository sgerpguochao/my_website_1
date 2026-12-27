# project-section Specification

## Purpose

定义个人品牌站项目展示区的行为：位于 Hero 区块下方，以卡片网格展示至少 4 个项目的截图、名称、简介与 GitHub 链接，支持图片懒加载、加载失败降级、悬浮微特效与减少动效适配，并随亮/暗主题切换配色。

## Requirements

### Requirement: 项目展示区位于 Hero 下方并以卡片网格展示项目
页面 SHALL 在 Hero 区块（`#home`）下方渲染 `<section id="projects">` 项目展示区，标题为“我的项目”，并以卡片网格展示至少 4 个项目卡片；每张卡片 MUST 包含项目截图、项目名称、项目简介与 GitHub 链接四项内容。

#### Scenario: 访客滚动到项目展示区
- **GIVEN** 访客访问站点首页
- **WHEN** 访客滚动到 `#projects` 区块
- **THEN** 区块位于 Hero 区块（`#home`）下方，显示标题“我的项目”与至少 4 张项目卡片，每张卡片包含截图、名称、简介与 GitHub 链接

#### Scenario: 桌面端多列网格布局
- **GIVEN** 访客使用 1280px 桌面视口
- **WHEN** 项目展示区渲染完成
- **THEN** 至少 4 张项目卡片以多列网格排列且卡片间距一致，卡片高度对齐

#### Scenario: 移动端单列布局（边界）
- **GIVEN** 访客使用宽度为 320px 的移动设备
- **WHEN** 项目展示区渲染完成
- **THEN** 卡片单列纵向排列，页面无横向滚动条，卡片内文字与 GitHub 链接完整可见且不溢出

### Requirement: 项目截图使用懒加载并保持固定宽高比
每张项目卡片的截图 SHALL 使用 `<img>` 元素渲染，并设置 `loading="lazy"` 与包含项目名称的 `alt` 文本；截图 MUST 保持固定宽高比，加载前后不引起布局跳动；截图加载失败时卡片其余内容 MUST 正常显示且不产生未捕获错误。

#### Scenario: 截图懒加载与可访问性
- **GIVEN** 访客位于页面顶部且项目展示区尚未进入视口
- **WHEN** 页面加载完成
- **THEN** 所有项目截图 `<img>` 的 `loading` 属性为 `lazy`，且包含含项目名称的描述性 `alt` 文本

#### Scenario: 截图加载失败（异常）
- **GIVEN** 某张项目截图资源加载失败
- **WHEN** 卡片渲染完成
- **THEN** 卡片仍显示项目名称、简介与 GitHub 链接，布局不塌陷，控制台无未捕获错误

### Requirement: GitHub 链接为外部安全链接且可访问
每张卡片的 GitHub 链接 SHALL 使用 `<a>` 元素指向 `https://github.com/sgerpguochao` 下的仓库地址，并设置 `target="_blank"` 与 `rel="noopener noreferrer"`；链接 MUST 具有可识别的可访问名称（如“在 GitHub 查看 <项目名>”）。

#### Scenario: 点击 GitHub 链接
- **GIVEN** 访客位于项目展示区
- **WHEN** 访客点击某张卡片的 GitHub 链接
- **THEN** 链接在新标签页打开 `https://github.com/sgerpguochao` 下的对应仓库，原页面保持打开

#### Scenario: 键盘聚焦与安全属性（边界）
- **GIVEN** 访客仅使用键盘导航
- **WHEN** 用户按 Tab 聚焦到某张卡片的 GitHub 链接
- **THEN** 链接可聚焦并显示可见焦点样式，具有 `target="_blank"`、`rel="noopener noreferrer"` 与可识别的可访问名称

### Requirement: 卡片鼠标悬浮微特效并适配减少动效
项目卡片在鼠标悬浮时 SHALL 呈现轻微上浮、阴影加深与边框高亮效果，过渡时长 MUST 在 150~300ms 之间；当 `prefers-reduced-motion: reduce` 时 MUST 取消上浮/缩放等位移效果，仅保留阴影或边框颜色变化。

#### Scenario: 鼠标悬浮卡片
- **GIVEN** 访客在桌面端浏览项目展示区
- **WHEN** 鼠标悬浮到某张项目卡片上
- **THEN** 卡片轻微上浮、阴影加深且边框高亮，过渡时长在 150~300ms 之间

#### Scenario: 鼠标移出卡片恢复原状（边界）
- **GIVEN** 鼠标正悬浮在某张项目卡片上
- **WHEN** 鼠标移出该卡片
- **THEN** 卡片恢复未悬浮时的位置、阴影与边框样式

#### Scenario: 系统开启减少动态效果（边界）
- **GIVEN** 用户系统偏好为 `prefers-reduced-motion: reduce`
- **WHEN** 鼠标悬浮到某张项目卡片上
- **THEN** 卡片不产生上浮或缩放位移，仅保留阴影或边框颜色变化

### Requirement: 项目展示区配色随亮/暗主题切换且对比度达标
项目展示区的背景、卡片背景、标题、简介与链接颜色 MUST 随亮/暗主题切换同步更新，正文文本与背景的对比度 MUST 不低于 4.5:1（WCAG AA）。

#### Scenario: 切换主题
- **GIVEN** 访客位于项目展示区且当前为亮色主题
- **WHEN** 用户点击导航栏的主题切换按钮
- **THEN** 项目展示区背景、卡片与文字颜色立即切换为暗色主题配色

#### Scenario: 亮色主题下正文对比度（边界）
- **GIVEN** 站点处于亮色主题
- **WHEN** 项目展示区文本显示在区块背景或卡片背景之上
- **THEN** 文本与背景的对比度不低于 4.5:1
