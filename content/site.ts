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
    'I have more than 18 years of experience building software for retail, payments, credit and security, with truly international experience: I have worked in India, Singapore, Germany and the United States. I lead by building: setting the architecture, writing code alongside the team and seeing it through to production.',
};

// The three areas on the landing page. Keep each one backed by a role below.
export const areas = [
  {
    title: 'Retail',
    text: 'Pricing at Lowe’s, then last-mile delivery, package sortation and third-party logistics at Staples.',
  },
  {
    title: 'Cybersecurity',
    text: 'Identity and access management, Zero Trust and Ping Identity: making sure the right people, and only those people, can get to a system.',
  },
  {
    title: 'Credit finance',
    text: 'Business credit software at Credit2B, credit decision systems at Equifax and payments at Visa.',
  },
];

// Countries worked in, in order. Keep each one backed by a role below.
export const countries = [
  { name: 'India', text: 'Oracle, Capgemini, Mercedes-Benz and Qvantel' },
  { name: 'Germany', text: 'Mercedes-Benz' },
  { name: 'Singapore', text: 'NTT Data, Equinix, Visa and Kaplan' },
  { name: 'United States', text: 'MGL Americas, Equifax, Credit2B, Lowe’s, Staples and Bank of America' },
];

export type Role = {
  org: string;
  title: string;
  dates: string;
  place: string;
  summary: string;
};

// Newest first. Match your resume, LinkedIn and employment letters exactly.
export const roles: Role[] = [
  {
    org: 'Bank of America, via Innova Solutions Inc.',
    title: 'IT Security Specialist',
    dates: 'May 2026 to present',
    place: 'Charlotte, NC',
    summary: 
      'Cybersecurity work in financial services. I build identity and access management applications with Zero Trust principles and Ping Identity, review designs and code, and mentor other engineers.',
  },
  {
    org: 'Staples',
    title: 'Lead Software Engineer',
    dates: 'December 2022 to January 2026',
    place: 'Framingham, MA',
    summary:
      'Led the five-engineer team behind the package sortation application, across web and mobile, as part of Staples’ last-mile delivery platform. I was also technical lead for the third-party logistics program, which connected warehouses, logistics partners and online marketplaces. Built with Java, Spring Boot, Kafka, React and Azure.',
  },
  {
    org: 'Lowe’s',
    title: 'Senior Software Engineer',
    dates: 'December 2019 to December 2022',
    place: 'North Carolina',
    summary:
      'Built services and screens for the central pricing system that supplies prices to Lowes.com and stores, including price recommendations for pricing analysts. Mentored two junior engineers. Built with Java, Spring Boot, Angular, Kafka and Google Cloud.',
  },
  {
    org: 'Credit2B, a division of Billtrust',
    title: 'Senior Software Engineer / Architect',
    dates: 'August 2017 to December 2019',
    place: 'New Jersey',
    summary:
      'Led CreditApp 2.0 from design to release, front end and back end, with eight engineers: three onsite and five offshore. Designed the new architecture for the business credit platform. Built with Java, Spring Boot, Angular and AWS.',
  },
  {
    org: 'Equifax, via UST Global',
    title: 'Senior Systems Analyst',
    dates: 'May 2016 to August 2017',
    place: 'Alpharetta, GA',
    summary:
      'Gathered requirements, designed solutions and built web services for a platform that helps lenders automate credit and risk decisions.',
  },
  {
    org: 'Kaplan',
    title: 'Integration Specialist',
    dates: 'April 2015 to May 2016',
    place: 'Singapore',
    summary:
      'Put single sign-on and access control in place across in-house applications and student portals with ForgeRock, and connected payment, finance and student systems with MuleSoft.',
  },
];

// Shown as a short list under the main roles.
export const earlierRoles = [
  { title: 'Senior Software Engineer', org: 'Visa, Singapore', dates: '2013 to 2015' },
  { title: 'Senior Technical Consultant', org: 'NTT Data, Singapore', dates: '2012 to 2013' },
  { title: 'Senior Technical Lead', org: 'Equinix, Singapore, via Helius Technologies', dates: '2012' },
  { title: 'Technical Lead', org: 'NTT Data, Singapore, via ITCAN', dates: '2011 to 2012' },
  { title: 'Technical Lead', org: 'Qvantel Software Solutions, Bangalore', dates: '2011' },
  { title: 'Senior Lead Engineer', org: 'Mercedes-Benz Research & Development, India and Germany', dates: '2010 to 2011' },
  { title: 'Consultant / Lead', org: 'Sony Pictures Entertainment, via Sony India', dates: '2009 to 2010' },
  { title: 'Programmer Analyst', org: 'MGL Americas, New Jersey', dates: '2008 to 2009' },
  { title: 'Consultant', org: 'Capgemini, Pune', dates: '2007 to 2008' },
  { title: 'Staff Consultant', org: 'Oracle, Bangalore', dates: '2006 to 2007' },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Leadership', items: ['Leading onsite and offshore teams', 'Architecture and code reviews', 'Mentoring and technical interviewing', 'Agile delivery'] },
  { group: 'Security and identity', items: ['OAuth 2.0, OIDC and SAML', 'Single sign-on and role-based access', 'Zero Trust', 'Ping Identity, ForgeRock and Okta'] },
  { group: 'Back end', items: ['Java and Spring Boot', 'Microservices and REST APIs', 'Kafka and event-driven systems', 'MuleSoft'] },
  { group: 'Front end', items: ['React and Next.js', 'Angular', 'TypeScript'] },
  { group: 'Cloud and data', items: ['Azure, Google Cloud and AWS', 'Docker, Kubernetes and Terraform', 'GitHub Actions and Jenkins', 'Oracle, PostgreSQL and MongoDB'] },
  { group: 'AI', items: ['Spring AI and LangChain4j', 'Retrieval-augmented generation (RAG)', 'AI agents and MCP'] },
];

export const credentials = [
  { title: 'PMI Agile Certified Practitioner (PMI-ACP)', detail: 'Project Management Institute' },
  { title: 'Post Graduate Diploma in Information Technology', detail: 'Symbiosis, Pune, India, 2011' },
  { title: 'B.E. in Computer Science', detail: 'Biju Patnaik University of Technology, Odisha, India, 2003' },
];

// Placeholder pages. Each one becomes a menu tab and its own address.
// Set show to false to take a page out of the menu.
// When a section is ready, give it a real page at app/<slug>/page.tsx.
export const sections = [
  { slug: 'research', title: 'Research', text: 'Papers, talks and peer review work will be listed here.', show: true },
  { slug: 'open-source', title: 'Open source', text: 'Projects I build and share under open licenses will be listed here.', show: true },
  { slug: 'writing', title: 'Writing', text: 'Posts on software, security and what I’m learning will appear here.', show: true },
  { slug: 'music', title: 'Music', text: 'I write songs as a hobby. I’ll share them here, free to listen to.', show: true },
];
