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
  summary: 'I’m a software developer based in Lagos, Nigeria. I build responsive applications and APIs, and work with product teams to turn business workflows into usable software.',
  email: 'godricikeji@gmail.com',
  phone: '+234 916 0932 246',
  socials: [
    { label: 'GitHub', href: 'https://github.com/godric4' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/godricikeji/' },
    { label: 'X', href: 'https://x.com/fenatiq' },
  ],
}

export const skills = {
  Frontend: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Shopify', 'HTML', 'CSS', 'Tailwind CSS', 'Responsive design'],
  'Backend & data': ['Node.js', 'Express', 'Prisma', 'PostgreSQL', 'REST APIs', 'GraphQL'],
  'Testing & delivery': ['Git', 'Jest', 'React Testing Library', 'CI/CD fundamentals'],
}

export const experience: readonly TimelineEntry[] = [
  {
    title: 'Freelance Frontend Developer',
    organization: 'Self-employed',
    period: '2023–present',
    description: 'Builds responsive websites and web applications for startups and small businesses, with ongoing maintenance and interface improvements.',
  },
]

const screenshot = (src: string, alt: string): ProjectImage => ({ src, alt, kind: 'screenshot' })

export const projects: readonly Project[] = [
  {
    slug: 'kivesta', title: 'Kivesta', category: 'Business management · CRM · PWA',
    featured: true,
    description: 'A mobile-first workspace for small businesses to record sales, manage customers, and track credit and outstanding payments.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Dexie.js', 'IndexedDB', 'PWA'],
    gallery: [screenshot('/projects/kivesta-workspace.webp', 'Kivesta workspace overview with sales, customer records, outstanding payments, and payment charts')],
    links: { demo: 'https://kivesta.online/' },
    caseStudy: [
      { heading: 'Problem and approach', text: 'Small businesses need a straightforward way to track sales and what customers owe. Kivesta brings those records into a mobile-first workspace designed with intermittent connectivity in mind.' },
      { heading: 'What the preview shows', points: ['Sales, customer, and outstanding balance workflows', 'An overview dashboard for sales activity and payment collection', 'Reporting and a customer credit workflow'] },
      { heading: 'My contributions', text: 'I worked on frontend development as part of the product team.', points: ['Frontend architecture, project structure, and responsive interfaces', 'Authentication and onboarding interfaces', 'Dashboard and business management screens', 'PWA foundations, backend integration requirements, and technical documentation'] },
    ],
  },
  {
    slug: 'collaboboard', title: 'CollaboBoard', category: 'Productivity · Task management',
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
    featured: true,
    description: 'A school management system focused on student records, assessments, grading, and academic reports.',
    links: { demo: 'https://phoenix-sms.vercel.app/' },
    stack: ['Node.js', 'Express', 'TypeScript', 'Prisma', 'PostgreSQL'], gallery: [screenshot('/projects/phoenix.webp', 'Phoenix school management homepage with portal access')],
    caseStudy: [
      { heading: 'Problem and approach', text: 'Schools need a consistent workflow for academic records, assessment processing, and report publication. The current work focuses on the data model, business rules, and REST API.' },
      { heading: 'Development scope', points: ['Student and teacher records, classes, subjects, sessions, and terms', 'Configurable assessments and grading', 'Report generation, approval, and publishing workflows'] },
    ],
  },
  {
    slug: 'lorine', title: "Lorine", category: 'E-commerce',
    description: 'A storefront for searching and browsing products, reviewing their details, and adding items to a shopping cart.',
    stack: ['React'], featured: false,
    gallery: [screenshot('/projects/lorine.webp', 'Lorine dessert storefront and its featured products')],
    links: { demo: 'https://lorinecakes.netlify.app', github: 'https://github.com/godric4/lorine' },
  },
  {
    slug: 'allure', title: "Allure by Rita", category: 'Beauty services',
    description: 'A beauty parlor website featuring services, pricing, and booking.',
    stack: [], featured: false,
    gallery: [screenshot('/projects/allure.webp', 'Allure by Rita’s beauty services website')],
    links: { demo: 'https://allurebyrita.vercel.app/' },
  },
  {
    slug: 'bar-and-lounge', title: 'Godriche Bar & Lounge', category: 'Hospitality',
    description: 'A responsive venue website that introduces the lounge and presents its menu and events.',
    stack: ['JavaScript'], featured: false,
    gallery: [screenshot('/projects/bar-and-lounge.webp', 'The Godriché Bar and Lounge homepage')],
    links: { demo: 'https://godrichelounge.netlify.app/' },
  },
  {
    slug: 'content-marketer-portfolio', title: "Sylvia Omachi", category: 'Personal portfolio',
    description: 'A portfolio site for content marketer Sylvia Omachi.',
    stack: [], featured: false,
    gallery: [screenshot('/sy.png', 'Sylvia Omachi’s content marketing portfolio homepage')],
    links: { demo: 'https://thesylviaomachi.vercel.app' },
  },
]
