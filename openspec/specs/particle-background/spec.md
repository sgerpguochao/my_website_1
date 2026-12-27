# particle-background Specification

## Purpose

定义 Hero 区块背景的视觉与降级行为：以 CSS 渐变底叠加 Canvas 静态粒子呈现科技感背景，配色随亮/暗主题同步变化，并在 Canvas 不可用时优雅降级为纯 CSS 渐变。

## Requirements

### Requirement: 背景由 CSS 渐变底与静止的 Canvas 粒子叠加组成
Hero 区块背景 SHALL 由 CSS 渐变底层与叠加其上的 Canvas 粒子层组成；粒子 MUST 保持静止，不随时间或帧刷新产生位移、闪烁或其他运动；背景层 MUST NOT 拦截 Hero 文本选择与按钮点击。

#### Scenario: 背景正常渲染
- **GIVEN** 访客在支持 Canvas 的现代浏览器中打开首页
- **WHEN** Hero 区块渲染完成
- **THEN** 背景显示 CSS 渐变底层与叠加的 Canvas 粒子，粒子位置在页面停留期间保持不变

#### Scenario: 粒子层不拦截交互（边界）
- **GIVEN** Hero 背景已渲染
- **WHEN** 访客点击 Hero 中的 CTA 按钮或选择介绍文本
- **THEN** 点击与文本选择正常生效，背景层不拦截指针事件

### Requirement: 背景配色随亮/暗主题同步变化
背景 MUST 根据当前主题使用对应的渐变与粒子配色；主题切换后背景 MUST 立即同步更新；两种主题下 Hero 正文文本与背景的对比度 MUST 不低于 4.5:1（WCAG AA）。

#### Scenario: 切换到暗色主题
- **GIVEN** 站点当前为亮色主题
- **WHEN** 用户将主题切换为暗色
- **THEN** 背景渐变与粒子颜色立即切换为暗色配色

#### Scenario: 亮色主题下文本对比度（边界）
- **GIVEN** 站点处于亮色主题
- **WHEN** Hero 文本显示在粒子渐变背景之上
- **THEN** 文本与背景的对比度不低于 4.5:1

### Requirement: Canvas 不可用时降级为纯 CSS 渐变
当浏览器不支持 Canvas 或无法获取 2D 上下文时，背景 SHALL 降级为纯 CSS 渐变，页面 MUST 正常渲染且不产生未捕获错误。

#### Scenario: Canvas 上下文获取失败（异常）
- **GIVEN** 浏览器不支持 Canvas 或获取 2D 上下文返回 null
- **WHEN** 访客打开首页
- **THEN** Hero 显示纯 CSS 渐变背景，个人信息与 CTA 正常显示，控制台无未捕获错误

#### Scenario: 窗口尺寸变化后重新绘制（边界）
- **GIVEN** 粒子背景已在桌面浏览器中渲染
- **WHEN** 用户调整浏览器窗口大小
- **THEN** Canvas 尺寸与粒子分布按新视口重新绘制，不出现拉伸模糊或超出视口
