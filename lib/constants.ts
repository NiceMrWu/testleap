export const SITE = {
  title: '测跃 - 软件测试学习平台',
  shortTitle: '测跃',
  description: '从零基础到测试工程师，轻松跃迁。免费提供软件测试教程、在线测试工具、面试题库。',
  url: 'https://testleap.cn',
  ogImage: '/images/og-default.webp',
} as const;

export const CATEGORIES = {
  quickstart: { name: '快速入门', slug: 'quickstart', description: '从零开始学习软件测试基础知识' },
  skills: { name: '技能提升', slug: 'skills', description: '掌握测试工程师必备的技术技能' },
  automation: { name: '自动化进阶', slug: 'automation', description: '深入学习自动化测试框架与工具' },
  interview: { name: '面试题库', slug: 'interview', description: '大厂面试真题与答案解析' },
} as const;

export type CategorySlug = keyof typeof CATEGORIES;
