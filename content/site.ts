// Everything you'll want to edit is in this file.

export const person = {
  name: 'Rudra Narayan Garnaik',
  headline:
    'Software engineering leader building the future of technology across retail, cybersecurity and credit finance.',
  location: 'Charlotte, North Carolina',
  email: 'rudra@garnaik.com',
  linkedin: 'https://linkedin.com/in/rudra',
  github: 'https://github.com/rngarnaik',
  intro:
    'I have spent more than 20 years in software and IT, working in Singapore, Germany and the United States. I lead by building: setting the architecture, writing code alongside the team and seeing it through to production.',
};

// The three areas on the landing page. Keep each one backed by a role below.
export const areas = [
  {
    title: 'Retail',
    text: 'Package sortation, order processing and third-party logistics software at Staples, and retail systems at Lowe’s.',
  },
  {
    title: 'Cybersecurity',
    text: 'Identity and access management in financial services: making sure the right people, and only those people, can get to a system.',
  },
  {
    title: 'Credit finance',
    text: 'Led the CreditApp product at Billtrust, front end and back end, with onsite and offshore engineers.',
  },
];

export type Role = {
  org: string;
  title: string;
  dates?: string; // e.g. 'March 2022 to June 2024'. Hidden while empty.
  place?: string; // e.g. 'Charlotte, NC'. Hidden while empty.
  summary: string;
};

// Newest first. Match your resume, LinkedIn and employment letters exactly.
export const roles: Role[] = [
  {
    org: 'Financial services',
    title: 'Identity and access management',
    dates: '',
    place: '',
    summary: 'Current work, in security engineering.',
  },
  {
    org: 'Staples',
    title: 'Lead Software Engineer',
    dates: '',
    place: '',
    summary:
      'Led the package sortation application across its web and mobile teams, about five engineers. Owned requirements, design, architecture, development, CI/CD and deployment to Azure. Also led the third-party logistics project, integrating Pipe17 for order processing.',
  },
  {
    org: 'Lowe’s',
    title: 'Software engineering',
    dates: '',
    place: '',
    summary: 'Built retail software, guided two junior engineers and ran technical interviews.',
  },
  {
    org: 'Billtrust',
    title: 'Technical lead, CreditApp',
    dates: '',
    place: '',
    summary:
      'Led front end and back end with a team of eight, three onsite and five offshore. Ran technical interviews for engineering hires.',
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Security', items: ['Identity and access management', 'Retail and logistics security'] },
  { group: 'Engineering', items: ['Java', 'Microservices', 'React', 'TypeScript', 'System architecture'] },
  { group: 'Cloud and data', items: ['Microsoft Azure', 'CI/CD', 'Oracle Database', 'Capacity planning'] },
  { group: 'Leadership', items: ['Leading onsite and offshore teams', 'Requirements and design', 'Technical interviewing', 'Agile delivery'] },
];

export const credentials = [
  { title: 'PMI Agile Certified Practitioner (PMI-ACP)', detail: 'Project Management Institute' },
  { title: 'Post Graduate Diploma in Information Technology', detail: 'Symbiosis, Pune, India, 2011' },
  { title: 'B.E. in Computer Science', detail: 'Biju Patnaik University of Technology, India, 2003' },
];

// Placeholder pages. Each one becomes a menu tab and its own address.
// When a section is ready, give it a real page at app/<slug>/page.tsx.
export const sections = [
  { slug: 'research', title: 'Research', text: 'Papers, talks and peer review work will be listed here.' },
  { slug: 'open-source', title: 'Open source', text: 'Projects I build and share under open licenses will be listed here.' },
  { slug: 'writing', title: 'Writing', text: 'Posts on software, security and what I’m learning will appear here.' },
  { slug: 'music', title: 'Music', text: 'I write songs as a hobby. I’ll share them here, free to listen to.' },
];
