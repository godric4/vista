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
  featuredOrder?: number
  features?: readonly string[]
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
  role: 'Frontend Developer',
  summary: 'I’m a frontend developer based in Lagos, Nigeria. I work with product teams to make everyday tasks easier through responsive websites and web applications.',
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
    featuredOrder: 1,
    description: 'A mobile-first workspace where small businesses record sales, manage customers and track unpaid balances.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'React', 'Tailwind CSS', 'PostgreSQL', 'Dexie.js', 'IndexedDB', 'PWA'],
    gallery: [screenshot('/projects/kivesta-workspace.webp', 'Kivesta workspace overview with sales, customer records, outstanding payments, and payment charts')],
    links: { demo: 'https://kivesta.online/' },
    features: ['Sales and payment dashboard', 'Customer credit records', 'Reports on outstanding balances'],
  },
  {
    slug: 'collaboboard', title: 'CollaboBoard', category: 'Productivity · Task management',
    description: 'A Kanban board for organizing tasks, setting priorities and tracking deadlines.',
    stack: ['Next.js', 'TypeScript', 'Zustand', 'React', 'Tailwind CSS'], featuredOrder: 3,
    gallery: [
      screenshot('/projects/collaboboard.webp', 'CollaboBoard workspace and boards dashboard'),
      screenshot('/projects/collaboboard-empty-workspace.webp', 'CollaboBoard empty workspace with the Create your first board action'),
    ],
    links: { demo: 'https://collabo-board-flame.vercel.app/', github: 'https://github.com/godric4/collabo-board' },
    features: ['Custom boards and columns', 'Task tags, Markdown descriptions and due dates', 'Keyboard controls and locally saved boards'],
  },
  {
    slug: 'phoenix-sms', title: 'Phoenix SMS', category: 'Education technology · School administration',
    featuredOrder: 2,
    description: 'A school management system focused on student records, assessments, grading, and academic reports.',
    links: { demo: 'https://phoenix-sms.vercel.app/' },
    stack: ['Node.js', 'Express', 'PostgreSQL', 'TypeScript', 'Prisma'], gallery: [screenshot('/projects/phoenix.webp', 'Phoenix school management homepage with portal access')],
    features: ['Class and subject records', 'Configurable assessments and grading', 'Report approval and publishing'],
  },
  {
    slug: 'lorine', title: "Lorine", category: 'E-commerce',
    description: 'A dessert shop where customers can search the menu, view product details and add treats to their cart.',
    stack: ['React'],
    gallery: [screenshot('/projects/lorine.webp', 'Lorine dessert storefront and its featured products')],
    links: { demo: 'https://lorinecakes.netlify.app', github: 'https://github.com/godric4/lorine' },
  },
  {
    slug: 'allure', title: "Allure by Rita", category: 'Beauty services',
    description: 'A salon website where clients can compare services, check prices and book an appointment.',
    stack: [], featuredOrder: 4,
    gallery: [screenshot('/projects/allure.webp', 'Allure by Rita’s beauty services website')],
    links: { demo: 'https://allurebyrita.vercel.app/' },
  },
  {
    slug: 'bar-and-lounge', title: 'Godriche Bar & Lounge', category: 'Hospitality',
    description: 'A guide to the lounge, its menu and upcoming events.',
    stack: ['JavaScript'],
    gallery: [screenshot('/projects/bar-and-lounge.webp', 'The Godriché Bar and Lounge homepage')],
    links: { demo: 'https://godrichelounge.netlify.app/' },
  },
  {
    slug: 'content-marketer-portfolio', title: "Sylvia Omachi", category: 'Personal portfolio',
    description: 'A portfolio showcasing Sylvia Omachi’s content marketing services and client work.',
    stack: [],
    gallery: [screenshot('/sy.png', 'Sylvia Omachi’s content marketing portfolio homepage')],
    links: { demo: 'https://thesylviaomachi.vercel.app' },
  },
]

export const featuredProjects = projects
  .filter(project => project.featuredOrder !== undefined)
  .sort((a, b) => (a.featuredOrder ?? Infinity) - (b.featuredOrder ?? Infinity))
  .slice(0, 4)
