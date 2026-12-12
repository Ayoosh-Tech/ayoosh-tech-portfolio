// ─────────────────────────────────────────────────────────────
// SKILLS
// No proficiency percentages. `icon` keys are resolved in Skills.jsx.
// ─────────────────────────────────────────────────────────────

export const skillGroups = [
  {
    id: 'frontend',
    label: 'Frontend',
    items: [
      { name: 'HTML5', icon: 'html5' },
      { name: 'CSS3', icon: 'css3' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'React', icon: 'react' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Vite', icon: 'vite' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    items: [
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'Express.js', icon: 'express' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'REST APIs', icon: 'api' },
    ],
  },
  {
    id: 'tools',
    label: 'Development Tools',
    items: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'VS Code', icon: 'vscode' },
      { name: 'Git Bash', icon: 'terminal' },
      { name: 'Netlify', icon: 'netlify' },
      { name: 'Vercel', icon: 'vercel' },
      { name: 'Render', icon: 'render' },
    ],
  },
];

export const capabilities = [
  'Responsive Web Design',
  'Progressive Web Applications',
  'API Integration',
  'Authentication',
  'AI-assisted development',
];
