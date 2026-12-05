import type { Metadata } from 'next'
import { ArrowDown, ArrowRight, ArrowUpRight, Mail, MessageCircleMore, Phone } from 'lucide-react'
import Image from 'next/image'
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
          <p className="eyebrow hero-label">{profile.name} <span aria-hidden="true">/</span> {profile.role}</p>
          <h1 id="hero-title">Building practical software.<br /> <em>Solving real-world problems.</em></h1>
        </div>
        <div className="hero-intro">
          <p>I build modern web applications, responsive interfaces and reliable backend systems with a focus on usability and maintainability.</p>
          <div className="actions">
            <a className="button primary" href="#projects">View projects <ArrowDown size={17} aria-hidden="true" /></a>
            <a className="text-action" href="#contact">Get in touch <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <section className="frame section" id="projects" tabIndex={-1} aria-labelledby="projects-title">
        <div className="section-heading">
          <h2 id="projects-title">Featured work</h2>
          <Link className="text-action" href="/projects">All projects <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="featured-grid">
          {projects.filter((project) => project.featured).map((project) => <ProjectCard key={project.slug} project={project} large />)}
        </div>
      </section>

      <section className="frame section about" id="about" tabIndex={-1} aria-labelledby="about-title">
        <div className="about-intro">
          <Image className="about-portrait" src="/pic.png" alt={profile.name} width={112} height={112} />
          <div>
            <h2 id="about-title">About me</h2>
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
          <ul className="tags">{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
        </div>
      </section>

      <section className="frame section" id="building" aria-labelledby="building-title">
        <div className="current-project">
          <h2 id="building-title">Currently building</h2>
          <p className="entry-meta eyebrow">Phoenix SMS · Backend in development</p>
          <p>I’m working on the data model and API for student records, assessments, grading, and academic reporting.</p>
          <Link className="text-action" href="/projects/phoenix-sms">Explore Phoenix SMS <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="frame section contact" id="contact" tabIndex={-1} aria-labelledby="contact-title">
        <h2 id="contact-title">Let&apos;s build something together.</h2>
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
