export const navItems = [
  { label: 'Product', href: '#product' },
  { label: 'Workflow', href: '#workflow' },
  { label: 'Features', href: '#features' },
];

export const dashboardViews = {
  Overview: {
    eyebrow: 'Workspace overview',
    title: 'Good morning',
    description: 'Your workspace is moving. Here is what deserves attention next.',
    stats: [
      ['12', 'Active'], ['08', 'Today'], ['02', 'Blocked']
    ],
    tasks: [
      ['Design homepage', 'Done', 'High'],
      ['API integration', 'In progress', 'High'],
      ['Write documentation', 'Next', 'Medium'],
      ['Review pull request', 'Next', 'Low'],
    ]
  },
  Projects: {
    eyebrow: 'Projects',
    title: 'Everything in motion',
    description: 'Keep initiatives visible without turning planning into another job.',
    projects: [
      ['Website refresh', '82%', 'On track'],
      ['Mobile experience', '56%', 'In progress'],
      ['Launch campaign', '31%', 'Planning'],
    ]
  },
  Tasks: {
    eyebrow: 'Tasks',
    title: 'Your next moves',
    description: 'A focused queue, ordered by context and priority.',
    taskList: [
      ['Finalize onboarding flow', 'Today', 'P1'],
      ['Review API contract', 'Today', 'P1'],
      ['Prepare launch notes', 'Tomorrow', 'P2'],
      ['Clean up empty states', 'Friday', 'P3'],
    ]
  },
  'AI Assistant': {
    eyebrow: 'Context-aware AI',
    title: 'What should happen next?',
    description: 'Ask FlowForge to turn context into an executable plan.',
    ai: true
  }
};

export const features = [
  { number: '01', title: 'AI Planning', text: 'Turn vague ideas into actionable plans without losing the original context.', icon: 'sparkles' },
  { number: '02', title: 'Smart Priorities', text: 'Know what deserves attention next, based on urgency, dependencies and focus.', icon: 'target' },
  { number: '03', title: 'Team Flow', text: 'Keep work moving with shared context, clear ownership and fewer status meetings.', icon: 'users' },
];
