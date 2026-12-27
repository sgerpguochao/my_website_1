# Spec Delta

## REMOVED Requirements

### Requirement: 右上角固定主题切换按钮支持鼠标与键盘操作
**Reason**: 主题切换按钮已从独立固定于右上角改为内联于顶部固定导航栏右侧（见 `add-navigation` 变更），原位置要求不再成立。
**Migration**: 按钮的鼠标点击、键盘操作与 `aria-label` / `aria-pressed` 行为由下方新增的“导航栏内主题切换按钮支持鼠标与键盘操作”继续保障；按钮所在位置与导航栏结构见 `navigation` 能力规范。

## ADDED Requirements

### Requirement: 导航栏内主题切换按钮支持鼠标与键盘操作
页面 SHALL 在顶部固定导航栏右侧提供主题切换按钮，按钮 MUST 可通过键盘聚焦并触发，并 MUST 向辅助技术暴露操作名称与当前主题状态（`aria-label`、`aria-pressed`）。

#### Scenario: 点击切换主题
- **GIVEN** 站点当前为亮色主题
- **WHEN** 用户点击导航栏右侧的主题切换按钮
- **THEN** 页面立即切换为暗色主题，按钮状态同步更新

#### Scenario: 键盘操作（边界）
- **GIVEN** 用户仅使用键盘导航
- **WHEN** 用户按 Tab 聚焦到导航栏内的主题切换按钮并按 Enter 或 Space
- **THEN** 主题完成切换且按钮焦点样式可见

#### Scenario: 窄屏下按钮完整可见（边界）
- **GIVEN** 访客使用宽度为 320px 的移动设备
- **WHEN** 页面加载完成
- **THEN** 主题切换按钮完整显示在导航栏右侧且可点击，不被裁切
