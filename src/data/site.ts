// Personal details shown on the site. Edit the text here, the components only read it.

import photo from '../../public/photo.jpg';

export const site = {
  name: 'Eren Taskin',
  pitch: 'Software Engineering student building tested, CI backed projects in Python, Rust and TypeScript.',
  about: [
    "I'm a Software Engineering student at the University of Europe for Applied Sciences in Potsdam, Germany.",
    'I build LLM powered web platforms, data pipelines and systems tools in Rust.',
    'Every project comes with automated tests and a CI pipeline that runs them.',
    "Right now I'm looking for a working student (Werkstudent) or internship role in software or data engineering.",
  ],
  availability: 'Available now, up to 20 hours a week during term and full time in semester breaks.',
  contact: "If you have a working student or internship role in mind, I'd be glad to hear from you.",
  email: 'taskineren24@gmail.com',
  github: 'https://github.com/AarontheGalaxy',
  linkedin: 'https://linkedin.com/in/eren-ta%C5%9Fk%C4%B1n-7b6229350',
  cv: '/cv.pdf',
  photo,
};

export type Education = {
  degree: string;
  school: string;
  place: string;
  period: string;
  grade?: string;
};

export const education: Education[] = [
  {
    degree: 'BSc Software Engineering',
    school: 'University of Europe for Applied Sciences',
    place: 'Potsdam, Germany',
    period: 'Sep 2025 to Aug 2028 (expected)',
    grade: 'GPA 95.33/100 (German grade approx. 1.3)',
  },
];

export type Language = { name: string; level: string };

export const languages: Language[] = [
  { name: 'Turkish', level: 'Native' },
  { name: 'English', level: 'Fluent, degree taught and assessed in English' },
  { name: 'German', level: 'Beginner' },
];

export const skills: string[] = [
  'Python',
  'Rust',
  'TypeScript',
  'SQL',
  'Bash',
  'FastAPI',
  'React',
  'pandas',
  'PostgreSQL',
  'Git',
  'GitHub Actions',
  'Docker',
  'Linux',
  'AWS',
  'pytest',
];

export type Certification = { issuer: string; year: number; courses: string[] };

export const certifications: Certification[] = [
  {
    issuer: 'Amazon Web Services',
    year: 2025,
    courses: [
      'Building Language Models on AWS',
      'Customizing and Evaluating LLMs (SageMaker JumpStart)',
      'Foundations of Prompt Engineering',
      'AWS Technical Essentials',
      'AWS Educate: Cloud 101',
    ],
  },
  {
    issuer: 'The Open University',
    year: 2025,
    courses: ['Network Security', 'Information Security', 'Successful IT Systems'],
  },
];
