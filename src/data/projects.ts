export const projects = [
  {
    id: 'askcodzz',
    title: 'AskCodzz',
    subtitle: 'AI-Powered Programming Tutor',
    description:
      'An intelligent learning companion that guides developers through programming concepts using contextual explanations powered by the Gemini API.',
    longDescription:
      'AskCodzz transforms how students learn to code by providing conversational, context-aware tutoring. The platform analyzes user queries, generates structured explanations, and adapts difficulty based on learning patterns.',
    technologies: ['React', 'TypeScript', 'Gemini API', 'Node.js', 'Tailwind CSS'],
    achievements: [
      'Context-aware AI responses with conversation memory',
      'Structured learning paths for DSA topics',
      'Sub-second response streaming architecture',
    ],
    liveUrl: 'https://askcodzz.example.com',
    githubUrl: 'https://github.com/sureshkumar/askcodzz',
    accent: '#7C3AED',
    layout: 'left' as const,
  },
  {
    id: 'reboost',
    title: 'ReBoost',
    subtitle: 'Mobile Recharge Platform',
    description:
      'A MERN-based recharge ecosystem with secure transactions, operator integrations, and a polished mobile-first experience.',
    longDescription:
      'ReBoost streamlines mobile recharge workflows with real-time operator validation, transaction history, and admin dashboards for monitoring platform health.',
    technologies: ['MongoDB', 'Express', 'React', 'Node.js', 'JWT'],
    achievements: [
      'End-to-end payment flow with validation layers',
      'Admin dashboard with transaction analytics',
      'Responsive UI optimized for mobile users',
    ],
    liveUrl: 'https://reboost.example.com',
    githubUrl: 'https://github.com/sureshkumar/reboost',
    accent: '#3B82F6',
    layout: 'right' as const,
  },
  {
    id: 'codesprint',
    title: 'CodeSprint',
    subtitle: 'Real-Time Coding Practice',
    description:
      'A collaborative coding platform with live problem sessions, leaderboards, and synchronized code execution environments.',
    longDescription:
      'CodeSprint enables peer-to-peer coding practice with real-time synchronization, timed challenges, and performance analytics to track improvement over time.',
    technologies: ['React', 'WebSockets', 'Node.js', 'Redis', 'Monaco Editor'],
    achievements: [
      'Real-time collaborative code editing',
      'Live leaderboard with contest modes',
      'Integrated code execution sandbox',
    ],
    liveUrl: 'https://codesprint.example.com',
    githubUrl: 'https://github.com/sureshkumar/codesprint',
    accent: '#10B981',
    layout: 'left' as const,
  },
] as const
