export type Project = {
  id: string
  name: string
  description: string
  stack: string[]
  link: string
  screenshot: string
}

export const projects: Project[] = [
  {
    id: 'portfolio-site',
    name: '个人作品集站点',
    description: '深色主题 + 响应式布局 + 平滑滚动动画，展示项目与技能。',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    link: 'https://example.com',
    screenshot: 'https://placehold.co/1200x720/png?text=Portfolio+Site',
  },
  {
    id: 'task-manager',
    name: '轻量任务管理',
    description: '支持任务列表、筛选与状态切换，兼顾移动端体验。',
    stack: ['React', 'TypeScript'],
    link: 'https://example.com',
    screenshot: 'https://placehold.co/1200x720/png?text=Task+Manager',
  },
  {
    id: 'data-dashboard',
    name: '数据看板 Demo',
    description: '面向性能与可读性：卡片布局、懒加载图片、渐进式呈现。',
    stack: ['Vite', 'Tailwind CSS'],
    link: 'https://example.com',
    screenshot: 'https://placehold.co/1200x720/png?text=Data+Dashboard',
  },
  {
    id: 'component-library',
    name: 'UI 组件库',
    description: '可复用组件与统一风格，便于后续持续迭代。',
    stack: ['React', 'TypeScript'],
    link: 'https://example.com',
    screenshot: 'https://placehold.co/1200x720/png?text=UI+Components',
  },
]

