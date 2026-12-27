import project1 from '../assets/projects/project-1.svg'
import project2 from '../assets/projects/project-2.svg'
import project3 from '../assets/projects/project-3.svg'
import project4 from '../assets/projects/project-4.svg'

export interface Project {
  id: string
  name: string
  description: string
  githubUrl: string
  image: string
}

// 说明：第 1 项为真实仓库 my_website_1；第 2~4 项为占位示例项目（名称、简介与仓库名为占位），
// 后续替换为真实项目信息时只需修改本文件，无需改动组件。
export const projects: Project[] = [
  {
    id: 'my-website-1',
    name: '个人品牌站 my_website_1',
    description:
      '基于 React 19 + Vite + Tailwind CSS v4 的个人品牌站，包含全屏 Hero、静态粒子背景、亮/暗主题切换与顶部导航栏。',
    githubUrl: 'https://github.com/sgerpguochao/my_website_1',
    image: project1,
  },
  {
    id: 'ai-agent-workbench',
    name: 'AI Agent 工作台（示例）',
    description: '占位示例项目：面向 FDE 场景的多智能体编排与调试工作台，后续替换为真实项目简介。',
    githubUrl: 'https://github.com/sgerpguochao/ai-agent-workbench',
    image: project2,
  },
  {
    id: 'fde-notes',
    name: 'FDE 学习笔记（示例）',
    description: '占位示例项目：整理 FDE 学习方法论与实践案例的知识库，后续替换为真实项目简介。',
    githubUrl: 'https://github.com/sgerpguochao/fde-notes',
    image: project3,
  },
  {
    id: 'data-pipeline-kit',
    name: '数据管道工具集（示例）',
    description: '占位示例项目：轻量级数据采集、清洗与可视化脚本集合，后续替换为真实项目简介。',
    githubUrl: 'https://github.com/sgerpguochao/data-pipeline-kit',
    image: project4,
  },
]
