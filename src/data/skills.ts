export const skillCategories = [
  {
    id: 'frontend',
    label: 'Frontend',
    skills: [
      { name: 'React', level: 90 },
      { name: 'TypeScript', level: 88 },
      { name: 'Tailwind CSS', level: 92 },
      { name: 'Next.js', level: 75 },
      { name: 'Framer Motion', level: 85 },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    skills: [
      { name: 'Node.js', level: 88 },
      { name: 'Express', level: 85 },
      { name: 'REST APIs', level: 90 },
      { name: 'WebSockets', level: 78 },
      { name: 'Python', level: 82 },
    ],
  },
  {
    id: 'programming',
    label: 'Programming',
    skills: [
      { name: 'C++', level: 88 },
      { name: 'Java', level: 85 },
      { name: 'JavaScript', level: 92 },
      { name: 'Data Structures', level: 90 },
      { name: 'Algorithms', level: 88 },
    ],
  },
  {
    id: 'database',
    label: 'Database',
    skills: [
      { name: 'MongoDB', level: 85 },
      { name: 'MySQL', level: 80 },
      { name: 'Redis', level: 72 },
      { name: 'Firebase', level: 78 },
    ],
  },
  {
    id: 'ai-data',
    label: 'AI & Data',
    skills: [
      { name: 'Machine Learning', level: 80 },
      { name: 'NumPy / Pandas', level: 82 },
      { name: 'Gemini API', level: 85 },
      { name: 'Data Visualization', level: 78 },
      { name: 'TensorFlow', level: 70 },
    ],
  },
] as const
