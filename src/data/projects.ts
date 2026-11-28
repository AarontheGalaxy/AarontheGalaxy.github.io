// Projects shown on the site. Team projects (team: true) go in the smaller block without links.

export type Project = {
  title: string;
  subtitle?: string;
  summary: string;
  tags: string[];
  github?: string;
  team?: boolean;
};

export const projects: Project[] = [
  {
    title: 'Briefing',
    subtitle: 'Meeting intelligence web platform',
    summary:
      'Turns PDF, DOCX and TXT documents into summaries, action items and insights. Claude, OpenAI and local Ollama sit behind one swappable interface. GitHub Actions CI runs tests, secret scanning, dependency audits and container smoke tests.',
    tags: ['Python', 'FastAPI', 'React', 'TypeScript', 'Docker'],
    github: 'https://github.com/AarontheGalaxy/Briefing',
  },
  {
    title: 'Retail KPI Root Cause Analysis',
    subtitle: 'Data pipeline',
    summary:
      'Idempotent pipeline that processes 105,840 records end to end in 0.87 s. Drill down SQL analysis isolates the root cause of a KPI drop, and 18 pytest tests run in CI.',
    tags: ['Python', 'pandas', 'SQL', 'SQLite'],
    github: 'https://github.com/AarontheGalaxy/Retail-KPI-Root-Cause-Analysis',
  },
  {
    title: 'pwatch',
    subtitle: 'Terminal system monitor',
    summary:
      'Cross platform system monitor for macOS and Linux with 6 views. Peaks at 18 MB of memory while using 2.9% of one core, with 47 unit tests and CI on both platforms.',
    tags: ['Rust', 'Ratatui', 'Tokio'],
    github: 'https://github.com/AarontheGalaxy/pwatch',
  },
  {
    title: 'MacBroom',
    subtitle: 'Safety critical disk cleaner CLI',
    summary:
      'Interactive disk cleaner for macOS written in Bash. Strict path and symlink validation keeps every delete inside a fixed list of safe folders, backed by 59 tests in CI.',
    tags: ['Bash', 'bats', 'shellcheck'],
    github: 'https://github.com/AarontheGalaxy/MacBroom',
  },
  {
    title: 'AI Tech Radar',
    subtitle: 'Automated reporting workflow',
    summary:
      'Collects Hacker News, arXiv, GitHub Trending and Dev.to in parallel, then ranks the day\'s items with a local model and saves a daily report.',
    tags: ['Python', 'Ollama', 'Llama 3.1'],
    github: 'https://github.com/AarontheGalaxy/AI-Tech-Radar',
  },
  {
    title: 'Big Data Sentiment Analysis Pipeline',
    summary: 'University team project. Led a team of 3.',
    tags: ['Hadoop', 'MapReduce', 'PostgreSQL', 'Python'],
    team: true,
  },
  {
    title: 'SkillStream',
    subtitle: 'AI learning platform',
    summary:
      'University team project. Led a team of 4 through requirements, database schema, landing page and final pitch.',
    tags: ['PostgreSQL', 'Figma'],
    team: true,
  },
];
