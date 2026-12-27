# Spec Delta

## REMOVED Requirements

### Requirement: 页面不提供导航栏与真实项目跳转
**Reason**: 站点已通过 `add-navigation` 变更新增顶部固定导航栏，原“页面不渲染导航栏或顶部菜单链接”的约束不再成立。
**Migration**: 导航栏行为由 `navigation` 能力规范定义；CTA 不跳转真实项目的约束由下方新增的“CTA 按钮不提供真实项目跳转”继续保障。

## ADDED Requirements

### Requirement: CTA 按钮不提供真实项目跳转
Hero 区块的 CTA 按钮 MUST NOT 链接到任何真实项目页面或外部地址，也 MUST NOT 触发路由切换；页面除顶部导航栏外 SHALL NOT 渲染其他菜单或导航链接。

#### Scenario: CTA 语义检查
- **GIVEN** 站点已完成本次变更
- **WHEN** 访客浏览首页 Hero 区块
- **THEN** CTA 按钮不是指向外部地址或站内路由的链接，点击后页面不发生跳转

#### Scenario: 除顶部导航外无其他导航链接（边界）
- **GIVEN** 站点已完成本次变更
- **WHEN** 访客浏览整个页面
- **THEN** 页面中除顶部导航栏内的“首页”“项目”“联系我”链接外，不存在其他菜单或导航链接
