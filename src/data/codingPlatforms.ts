export const codingPlatforms = [
  {
    id: 'leetcode',
    name: 'LeetCode',
    stats: { problems: '620+', rating: 'Contest Ready', rank: 'Active Solver' },
    color: '#FFA116',
    position: { x: 78, y: 22 },
  },
  {
    id: 'skillrack',
    name: 'SkillRack',
    stats: { problems: '1230+', rating: 'Top Performer', rank: 'Institutional' },
    color: '#7C3AED',
    position: { x: 22, y: 22 },
  },
  {
    id: 'codechef',
    name: 'CodeChef',
    stats: { problems: '130+', rating: 'Contestant', rank: 'Problem Solver' },
    color: '#5B4638',
    position: { x: 22, y: 78 },
  },
  {
    id: 'hackerrank',
    name: 'HackerRank',
    stats: { problems: '200+', rating: 'Verified', rank: 'Skill Badges' },
    color: '#00EA64',
    position: { x: 78, y: 78 },
  },
] as const

/** Diagonal cross links (X) between opposite platforms */
export const platformCrossLinks = [
  { x1: 22, y1: 22, x2: 78, y2: 78 },
  { x1: 78, y1: 22, x2: 22, y2: 78 },
] as const

export const codingEcosystemCenter = {
  label: 'Problem Solving',
  sublabel: 'Contest Ratings · Achievements · Daily Practice',
} as const
