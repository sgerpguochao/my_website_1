import portrait from '../assets/about/portrait.svg'

export interface About {
  title: string
  photo: string
  photoAlt: string
  paragraphs: string[]
  brandName: string
}

// 说明：以下 3 段简介为占位文案，替换为真实个人简介时只需修改本文件，无需改动组件。
export const about: About = {
  title: '关于我',
  photo: portrait,
  photoAlt: '郭超的照片',
  paragraphs: [
    '我是郭超，一名 FDE（Forward Deployed Engineer）开发者，长期扎根在人工智能一线，把大模型能力落地到真实业务场景中。',
    '过去多年里，我参与过从 0 到 1 的 AI 应用交付，擅长在模糊需求中梳理边界、快速验证并推动方案上线，习惯用工程化手段解决落地过程中的各种“脏活累活”。',
    '工作之外，我喜欢把踩过的坑整理成笔记与开源项目，也乐于把经验分享给同样在 AI 领域探索的伙伴。',
  ],
  brandName: '维超数科',
}
