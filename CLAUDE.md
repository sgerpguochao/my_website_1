# CLAUDE.md — OpenSpec 工作流规则

## 核心纪律

1. **先读后做**：执行任何 OpenSpec 命令前，先读取：
   - openspec/config.yaml（项目约束）
   - openspec/specs/ 目录下相关域的规范（当前系统行为）
   - openspec/changes/ 当前活跃的变更（如果存在）

2. **不要猜测需求**：如果 spec 中没有明确定义某个行为，问我，不要自行补充。

3. **out-of-scope 是红线**：proposal.md 中标注为 out-of-scope 的功能，严禁实现。

## Apply 阶段规则

1. 每完成一个 tasks.md 中的 Phase，停下来。
2. 总结当前阶段的代码变更（改了什么文件、为什么这么改）。
3. 等待我 review 并确认后，再继续下一 Phase。
4. 严禁一次性实现所有任务。

## 代码标准

- 所有组件使用 TypeScript + 函数式组件
- 样式全部使用 Tailwind CSS，禁止内联 style
- 支持暗色模式（dark: 前缀）
- 所有图片使用 lazy loading
- 组件文件名使用 PascalCase

## Git 提交规范

提交前必须读取并遵循 `.cursor/rules/github-commit-rules.mdc`：

- 提交信息遵循 [Conventional Commits](https://www.conventionalcommits.org/)，使用 `feat:`、`fix:`、`docs:`、`style:`、`refactor:`、`perf:`、`test:`、`chore:` 等前缀
- 提交前检查 `.gitignore`，禁止提交 `.env`、`*_token*` 等敏感文件
- 使用环境变量 `GITHUB_TOKEN`，禁止硬编码 token
- 仅在用户明确要求时执行 commit / push，不要主动提交
