import type { Metadata } from 'next'
import { ArrowDown, ArrowRight, ArrowUpRight, Mail, MessageCircleMore, Phone } from 'lucide-react'
import Link from 'next/link'
import { ProjectCard } from '@/components/project-card'
import { experience, profile, projects, skills } from '@/lib/data'

export const metadata: Metadata = { alternates: { canonical: '/' } }

const phoneDigits = profile.phone.replace(/\D/g, '')
const contactOptions = [
  { label: 'WhatsApp', detail: 'Open a conversation', Icon: MessageCircleMore, href: `https://wa.me/${phoneDigits}` },
  { label: 'Email', detail: profile.email, Icon: Mail, href: `mailto:${profile.email}` },
  { label: 'Call', detail: profile.phone, Icon: Phone, href: `tel:+${phoneDigits}` },
]

export default function Page() {
  return (
    <main id="main" tabIndex={-1}>
      <section id="top" className="hero frame" aria-labelledby="hero-title">
        <div>
          <p className="eyebrow hero-label">{profile.role} / Lagos, Nigeria</p>
          <h1 id="hero-title">Godric<br />Ikeji<span>.</span></h1>
          <div className="hero-intro">
          <p>I build web applications and APIs for everyday work, from tracking sales to managing school records.</p>
          <div className="actions">
            <a className="button primary" href="#projects">View projects <ArrowDown size={17} aria-hidden="true" /></a>
            <a className="text-action" href={contactOptions[0].href}>Chat on WhatsApp <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
          </div>
        </div>
        <div className="editor" aria-hidden="true">
          <div><i /> <i /> <i /> <span>developer.ts</span></div>
          <pre>{`const developer = {
  name: "Godric Ikeji",
  basedIn: "Lagos, NG",
  builds: [
    "Web applications",
    "APIs"
  ]
}`}</pre>
          <b>&lt;/&gt;</b>
        </div>
      </section>

      <section className="frame section" id="projects" tabIndex={-1} aria-labelledby="projects-title">
        <div className="section-heading">
          <h2 id="projects-title">Selected <span>work</span></h2>
          <Link className="text-action" href="/projects">Filter projects <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="featured-grid">
          {projects.map((project) => <ProjectCard key={project.slug} project={project} large={project.featured} />)}
        </div>
      </section>

      <section className="frame section about" id="about" tabIndex={-1} aria-labelledby="about-title">
        <div className="about-intro">
          <div>
            <h2 id="about-title">From workflow to <mark>software</mark></h2>
            <p>{profile.summary}</p>
          </div>
        </div>
        <section className="about-block" id="experience" aria-labelledby="experience-title">
          <h3 id="experience-title">Professional experience</h3>
          {experience.map((entry) => (
            <div className="entry" key={entry.title}>
              <h4>{entry.title}</h4>
              <p className="entry-meta">{entry.organization} · {entry.period}</p>
              {entry.description && <p>{entry.description}</p>}
            </div>
          ))}
        </section>
        <div className="about-block">
          <h3>Technical skills</h3>
          {Object.entries(skills).map(([category, items]) => (
            <div className="skill" key={category}>
              <h4>{category}</h4>
              <ul className="tags">{items.map(skill => <li key={skill}>{skill}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section className="frame section contact" id="contact" tabIndex={-1} aria-labelledby="contact-title">
        <h2 id="contact-title">Let&apos;s build something <em>together.</em></h2>
        <p>Have a project in mind, a collaboration opportunity or simply want to connect? Reach out directly.</p>
        <ul className="contact-options">
          {contactOptions.map(({ label, detail, Icon, href }) => (
            <li key={label}>
              <a className="contact-option" href={href}>
                <Icon size={23} aria-hidden="true" />
                <span><strong>{label}</strong><span className="contact-detail">{detail}</span></span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
