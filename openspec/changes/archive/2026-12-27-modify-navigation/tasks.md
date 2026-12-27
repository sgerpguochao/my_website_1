# Tasks

> 执行约定：每个 Phase 结束后必须停下来，总结该阶段代码变更并等待用户确认，再继续下一个 Phase。

## 1. Phase 1：导航数据修改

- [x] 1.1 修改 `src/data/navigation.ts`：第三项改为 `{ label: '关于我', href: '#about' }`；验证：`npm run build` 与 `npm run lint` 通过，文件包含“关于我”与 `#about` 且不再包含 `#contact` 与“联系我”

## 2. Phase 2：规范 Purpose 直接更新

- [x] 2.1 直接编辑 `openspec/specs/navigation/spec.md` 的 `## Purpose`，将链接列表“（首页、项目、联系我）”改为“（首页、项目、关于我）”，不修改其他内容（两条 Requirement 留待归档同步 delta 更新）；验证：Purpose 含“关于我”且不含“联系我”，`openspec validate modify-navigation --strict` 与 `openspec validate --specs --strict` 均通过

## 3. Phase 3：验收

- [x] 3.1 对照 `specs/navigation`、`specs/hero-section` 逐条验收：导航链接依次为 首页 `#home`、项目 `#projects`、关于我 `#about`；点击“关于我”平滑滚动到 `#about` 且区块顶部不被固定导航栏遮挡；三个导航锚点目标均存在、页面无 `#contact` 死锚点；reduced-motion 下点击三个链接均直接跳转；“首页/项目”平滑滚动回归；320px 单行无横向滚动；页面链接总数仍 8、Tab 顺序不变；关于我区内容（1 张照片 + 3 段简介 + 徽章“维超数科”）未变；验证：每条场景记录明确的通过/失败结果，失败项修复后复验
- [x] 3.2 检查 out-of-scope 红线：无联系方式/邮箱/电话展示（无 `mailto:`/`tel:`/表单）、不新增区块、关于我区布局与文案未改、Navbar 组件与样式未改、无新增运行时依赖、未修改 `vite.config.ts`；验证：`git diff` 与 `src/` grep 结果符合预期

## Workflow follow-up

- 所有任务完成并验收通过后，归档 `modify-navigation` 变更并同步主规范。
