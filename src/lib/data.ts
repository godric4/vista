export interface ProjectImage {
  src: string
  alt: string
  kind: 'screenshot' | 'illustration'
}

export interface Project {
  slug: string
  title: string
  description: string
  category: string
  stack: readonly string[]
  status: 'Public demo' | 'Live' | 'Live preview · Active development' | 'In development · Backend'
  featured: boolean
  caseStudy?: readonly { heading: string; text?: string; points?: readonly string[] }[]
  gallery: readonly ProjectImage[]
  illustration?: ProjectImage
  links?: { github?: string; demo?: string; caseStudy?: string }
}

type Profile = {
  name: string
  role: string
  summary: string
  email: string
  phone: string
  location: string
  resume?: string
  socials: readonly { label: string; href: string }[]
}

type TimelineEntry = {
  title: string
  organization: string
  period: string
  description?: string
}

export const profile: Profile = {
  name: 'Godric Ikeji',
  role: 'Software developer',
  summary: 'I’m a software developer based in Lagos, Nigeria. My work spans responsive frontend applications, API development, and collaborative software products.',
  email: 'godricikeji@gmail.com',
  phone: '+234 916 0932 246',
  location: 'Lagos, Nigeria',
  socials: [
    { label: 'GitHub', href: 'https://github.com/godric4' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/godricikeji/' },
    { label: 'X', href: 'https://x.com/fenatiq' },
  ],
}

export const skills = [
  'JavaScript', 'TypeScript', 'React', 'Next.js', 'Shopify', 'HTML', 'CSS', 'Tailwind CSS',
  'Git', 'REST APIs', 'GraphQL', 'Responsive design', 'Jest', 'React Testing Library', 'CI/CD fundamentals',
]

export const interests = ['Chess', 'UI/UX design', 'Learning new technologies', 'Gaming']

export const experience: readonly TimelineEntry[] = [
  {
    title: 'Freelance Frontend Developer',
    organization: 'Self-employed',
    period: '2023–present',
    description: 'Builds responsive websites and web applications for startups and small businesses, with ongoing maintenance and interface improvements.',
  },
]

export const education: readonly TimelineEntry[] = [
  {
    title: 'B.Eng. Electrical/Electronics Engineering',
    organization: 'Caritas University, Enugu',
    period: '2012–2017',
  },
  {
    title: 'Google Africa Developer Scholarship',
    organization: 'Google / Andela',
    period: '2020–2021',
    description: 'Web development program covering JavaScript and modern frontend technologies.',
  },
  { title: 'Online coursework', organization: 'Udemy', period: '2020–present' },
]

const screenshot = (src: string, alt: string): ProjectImage => ({ src, alt, kind: 'screenshot' })

export const projects: readonly Project[] = [
  {
    slug: 'kivesta', title: 'Kivesta', category: 'Business management · CRM · PWA',
    status: 'Live preview · Active development', featured: true,
    description: 'A mobile-first workspace for small businesses to record sales, manage customers, and track credit and outstanding payments.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Dexie.js', 'IndexedDB', 'PWA'],
    gallery: [screenshot('/projects/kivesta-workspace.webp', 'Kivesta workspace overview with sales, customer records, outstanding payments, and payment charts')],
    links: { demo: 'https://kivesta.vercel.app/' },
    caseStudy: [
      { heading: 'Problem and approach', text: 'Small businesses need a straightforward way to track sales and what customers owe. Kivesta brings those records into a mobile-first workspace designed with intermittent connectivity in mind.' },
      { heading: 'What the preview shows', points: ['Sales, customer, and outstanding balance workflows', 'An overview dashboard for sales activity and payment collection', 'Reporting and a customer credit workflow'] },
      { heading: 'My contributions', text: 'I worked on frontend development as part of the product team.', points: ['Frontend architecture, project structure, and responsive interfaces', 'Authentication and onboarding interfaces', 'Dashboard and business management screens', 'PWA foundations, backend integration requirements, and technical documentation'] },
      { heading: 'Development status', text: 'The project is in active development. The preview uses a browser-local demo workspace. Production offline synchronisation remains unverified.' },
    ],
  },
  {
    slug: 'collaboboard', title: 'CollaboBoard', category: 'Productivity · Task management', status: 'Live',
    description: 'A Kanban-style workspace for organizing tasks into columns, tracking priorities and due dates, and keeping work visible.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Zustand'], featured: true,
    gallery: [
      screenshot('/projects/collaboboard.webp', 'CollaboBoard workspace and boards dashboard'),
      screenshot('/projects/collaboboard-empty-workspace.webp', 'CollaboBoard empty workspace with the Create your first board action'),
    ],
    links: { demo: 'https://collabo-board-flame.vercel.app/', github: 'https://github.com/godric4/collabo-board' },
    caseStudy: [
      { heading: 'Problem and approach', text: 'A visual board gives users one place to organize work and track progress. Columns represent workflow stages and cards carry task information.' },
      { heading: 'Key features', points: ['Board, column, and task management', 'Tags, Markdown task descriptions, and due dates', 'Persistent local board state and keyboard-accessible controls'] },
      { heading: 'Technical decisions', text: 'Zustand manages the board state. Browser storage persists the workspace and BroadcastChannel simulates updates across tabs in the same browser.' },
    ],
  },
  {
    slug: 'phoenix-sms', title: 'Phoenix SMS', category: 'Education technology · School administration',
    status: 'In development · Backend', featured: false,
    description: 'A school management system in backend development, focused on student records, assessments, grading, and academic reports.',
    stack: ['Node.js', 'Express', 'TypeScript', 'Prisma', 'PostgreSQL'], gallery: [],
    caseStudy: [
      { heading: 'Problem and approach', text: 'Schools need a consistent workflow for academic records, assessment processing, and report publication. The current work focuses on the data model, business rules, and REST API.' },
      { heading: 'Development scope', points: ['Student and teacher records, classes, subjects, sessions, and terms', 'Configurable assessments and grading', 'Report generation, approval, and publishing workflows'] },
    ],
  },
  {
    slug: 'lorine', title: 'E-commerce Platform', category: 'E-commerce', status: 'Public demo',
    description: 'A storefront for searching and browsing products, reviewing their details, and adding items to a shopping cart.',
    stack: ['React'], featured: false,
    gallery: [screenshot('/projects/lorine.webp', 'Lorine dessert storefront and its featured products')],
    links: { demo: 'https://lorinecakes.netlify.app', github: 'https://github.com/godric4/lorine' },
  },
  {
    slug: 'allure', title: 'Beauty Parlor', category: 'Beauty services', status: 'Public demo',
    description: 'A beauty parlor website featuring services, pricing, and booking.',
    stack: [], featured: false,
    gallery: [screenshot('/projects/allure.webp', 'Allure by Rita’s beauty services website')],
    links: { demo: 'https://allurebyrita.vercel.app/' },
  },
  {
    slug: 'bar-and-lounge', title: 'Bar & Lounge Website', category: 'Hospitality', status: 'Public demo',
    description: 'A responsive venue website that introduces the lounge and presents its menu and events.',
    stack: ['JavaScript'], featured: false,
    gallery: [screenshot('/projects/bar-and-lounge.webp', 'The Godriché Bar and Lounge homepage')],
    links: { demo: 'https://godrichelounge.netlify.app/' },
  },
  {
    slug: 'content-marketer-portfolio', title: 'Portfolio Website', category: 'Personal portfolio', status: 'Public demo',
    description: 'A portfolio site for content marketer Sylvia Omachi.',
    stack: [], featured: false,
    gallery: [screenshot('/sy.png', 'Sylvia Omachi’s content marketing portfolio homepage')],
    links: { demo: 'https://thesylviaomachi.vercel.app' },
  },
]
