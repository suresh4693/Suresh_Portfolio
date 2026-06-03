export type Metric = {
  id: string
  value: number
  suffix: string
  label: string
  description: string
  highlight?: boolean
}

export const metrics: Metric[] = [
  {
    id: 'leetcode',
    value: 620,
    suffix: '+',
    label: 'LeetCode Problems Solved',
    description: 'Consistent daily practice across data structures and algorithms.',
  },
  {
    id: 'skillrack',
    value: 1230,
    suffix: '+',
    label: 'SkillRack Problems Solved',
    description: 'Structured problem-solving with institutional benchmarks.',
  },
  {
    id: 'codechef',
    value: 130,
    suffix: '+',
    label: 'CodeChef Problems Solved',
    description: 'Contest-oriented thinking and optimization under pressure.',
  },
  {
    id: 'rank',
    value: 1,
    suffix: '',
    label: 'Ranking Assessment',
    description: 'First rank in structured ranking assessment.',
    highlight: true,
  },
] as const
