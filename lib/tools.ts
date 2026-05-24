export interface Tool {
  slug: string;
  name: string;
  description: string;
  icon: string;
  available: boolean;
}

export const TOOLS: Tool[] = [
  {
    slug: 'case-gen',
    name: '测试用例生成器',
    description: '输入需求简述，AI自动生成标准测试用例，支持Excel导出',
    icon: '📋',
    available: false,
  },
  {
    slug: 'regex-tester',
    name: '正则表达式测试台',
    description: '实时正则匹配高亮，内置常用表达式模板库',
    icon: '🔍',
    available: false,
  },
  {
    slug: 'mock-data',
    name: 'JSON数据模拟器',
    description: '一键生成中文假数据，支持自定义字段和批量导出',
    icon: '🎲',
    available: false,
  },
  {
    slug: 'qps-calc',
    name: '性能测试QPS计算器',
    description: '根据响应时间和并发数计算理论最大QPS',
    icon: '⚡',
    available: false,
  },
  {
    slug: 'xpath-trainer',
    name: 'XPath/CSS选择器练习场',
    description: '内置DOM示例，实时高亮匹配元素，附练习题',
    icon: '🎯',
    available: false,
  },
  {
    slug: 'report-tpl',
    name: '测试报告模板库',
    description: '在线编辑并下载专业测试报告（Markdown/PDF格式）',
    icon: '📝',
    available: false,
  },
];
