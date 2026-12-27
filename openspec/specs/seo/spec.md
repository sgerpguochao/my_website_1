# seo Specification

## Purpose

定义个人品牌站的 SEO 基础能力：页面基础元信息（title、description、canonical、lang）、Open Graph 与 Twitter Card 社交分享标签、允许所有爬虫索引的 robots.txt，以及语义化 HTML 结构（main 地标、区块可访问名称、标题层级、图片 alt）。

## Requirements

### Requirement: 页面提供基础 SEO 元信息标签
页面 `<head>` SHALL 包含 `<title>`、非空的 `<meta name="description">`、指向站点绝对地址的 `<link rel="canonical">`，并保留 `<html lang="zh-CN">`、`<meta charset="UTF-8">` 与 viewport 元信息；title 与 description MUST NOT 包含模板占位字样（如“Vite”“my-website”）。

#### Scenario: 爬虫读取页面基础元信息
- **GIVEN** 站点构建产物 `dist/index.html`（或开发服务器首页）
- **WHEN** 解析 `<head>` 中的基础元信息标签
- **THEN** `<html lang="zh-CN">`、`<title>郭超 | FDE 开发者</title>`、非空 `<meta name="description">` 与 `<link rel="canonical" href="https://sgerpguochao.github.io/my_website_1/">` 均存在

#### Scenario: 元信息不含模板占位内容（边界）
- **GIVEN** 站点已完成本次变更
- **WHEN** 检查 title 与 description 的文本内容
- **THEN** 两者均为非空中文描述，且不包含“Vite”“my-website”“React + Vite”等模板字样

### Requirement: 页面提供 Open Graph 与 Twitter Card 社交分享标签
页面 `<head>` SHALL 包含 `og:type`（website）、`og:site_name`、`og:title`、`og:description`、`og:url`、`og:locale`（zh_CN）与 `twitter:card`（summary）、`twitter:title`、`twitter:description`；其中 `og:title` 与 `<title>` 一致、`og:description` 与 `<meta name="description">` 一致、`og:url` 与 `canonical` 一致。

#### Scenario: 社交平台抓取分享标签
- **GIVEN** 站点构建产物 `dist/index.html`
- **WHEN** 解析 Open Graph 与 Twitter Card 标签
- **THEN** `og:type` 为 `website`、`og:locale` 为 `zh_CN`、`twitter:card` 为 `summary`，`og:title`/`og:description`/`og:url` 分别与 `title`/`description`/`canonical` 完全一致

#### Scenario: 标签值不含未解析占位符（边界）
- **GIVEN** 站点已完成本次变更
- **WHEN** 检查所有 Open Graph 与 Twitter Card 标签的 `content` 属性
- **THEN** 所有标签值非空且不包含模板占位符（如 `%VITE_`、`undefined`、`TODO`）

### Requirement: robots.txt 允许所有爬虫索引站点
站点 SHALL 在站点根目录发布 `robots.txt`（源文件 `public/robots.txt`，构建后为 `dist/robots.txt`），内容 MUST 包含 `User-agent: *` 与 `Allow: /`，MUST NOT 包含禁止全站抓取的 `Disallow: /`；包括 Googlebot 在内的所有爬虫 MUST 被允许索引。

#### Scenario: 爬虫读取 robots.txt
- **GIVEN** 站点已完成构建
- **WHEN** 请求 `/robots.txt`（或读取 `dist/robots.txt`）
- **THEN** 返回 200 且内容包含 `User-agent: *` 与 `Allow: /`

#### Scenario: 不屏蔽任何路径（边界）
- **GIVEN** 爬虫解析 `robots.txt`
- **WHEN** 检查 Disallow 规则
- **THEN** 文件中不存在 `Disallow: /` 或针对 Googlebot 的禁止规则

### Requirement: 页面语义化 HTML 结构与标题层级
页面 SHALL 使用语义化地标与标题结构：`<header>` 内含 `<nav aria-label="主导航">`，主内容（Hero 与项目展示区）MUST 被包裹在唯一的 `<main>` 中；每个 `<section>` MUST 具有可访问名称（`aria-labelledby` 指向其标题或 `aria-label`）；标题层级 MUST 为唯一 `<h1>` 且不跳级（`h1` → `h2` → `h3`）；所有 `<img>` MUST 具有非空 `alt`；页面 `id` MUST 唯一。

#### Scenario: 页面地标与区块可访问名称
- **GIVEN** 访客或爬虫加载首页
- **WHEN** 检查页面的地标与 section 元素
- **THEN** 页面存在唯一 `<main>` 并包含 `#home` 与 `#projects`，`<header>` 位于 `<main>` 之外，`<nav aria-label="主导航">` 存在，`#home` 与 `#projects` 均通过 `aria-labelledby` 关联到各自的标题

#### Scenario: 标题层级与图片替代文本
- **GIVEN** 站点已完成本次变更
- **WHEN** 审查页面标题与图片元素
- **THEN** 页面有且仅有 1 个 `<h1>`（“郭超”），`h2` 为“我的项目”，卡片标题为 `h3`，无跳级；所有 `<img>` 均具有非空 `alt`

#### Scenario: id 唯一且语义修复不改变视觉（边界）
- **GIVEN** 站点已完成本次变更
- **WHEN** 在桌面 1280px 与窄屏 320px 下检查页面
- **THEN** 页面所有 `id` 唯一无重复，Hero 全屏高度、项目区 4 列/单列布局、导航固定、锚点滚动与主题切换行为与变更前一致，无横向滚动条
