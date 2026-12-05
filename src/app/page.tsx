import type { Metadata } from 'next'
import { ArrowDown, ArrowRight, ArrowUpRight, Mail, Phone } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import Contact from '@/components/Contact'
import { ProjectCard } from '@/components/project-card'
import { education, experience, interests, profile, projects, skills } from '@/lib/data'

export const metadata: Metadata = { alternates: { canonical: '/' } }

export default function Page() {
  return (
    <main id="main" tabIndex={-1}>
      <section id="top" className="hero frame" aria-labelledby="hero-title">
        <p className="eyebrow hero-label">{profile.name} <span aria-hidden="true">/</span> {profile.role}</p>
        <h1 id="hero-title">Turning ideas into<br className="hero-break" /> <em>digital experiences.</em></h1>
        <p>I build responsive interfaces, backend systems, and software that helps teams get work done.</p>
        <div className="actions">
          <a className="button primary" href="#projects">View projects <ArrowDown size={17} aria-hidden="true" /></a>
          {profile.resume ? <a className="button secondary" href={profile.resume}>View résumé</a>
            : <a className="button secondary" href={`mailto:${profile.email}?subject=R%C3%A9sum%C3%A9%20request`}>Request résumé</a>}
          <a className="text-action" href="#contact">Get in touch <ArrowUpRight size={17} aria-hidden="true" /></a>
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

      <section className="frame section split" id="about" tabIndex={-1} aria-labelledby="about-title">
        <div>
          <Image className="about-portrait" src="/pic.png" alt={profile.name} width={144} height={144} />
          <h2 id="about-title">About me</h2>
          <p>{profile.summary}</p>
        </div>
        <div className="about-skills">
          <h3>Technical skills</h3>
          <ul className="tags">{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
          <h3>Interests</h3>
          <ul className="tags">{interests.map((interest) => <li key={interest}>{interest}</li>)}</ul>
        </div>
      </section>

      <section className="frame section split" id="experience" tabIndex={-1} aria-labelledby="experience-title">
        <div>
          <h2 id="experience-title">Professional experience</h2>
          {experience.map((entry) => (
            <div className="entry" key={entry.title}>
              <h3>{entry.title}</h3>
              <p className="entry-meta">{entry.organization} · {entry.period}</p>
              {entry.description && <p>{entry.description}</p>}
            </div>
          ))}
        </div>
        <div>
          <h2>Education and certifications</h2>
          {education.map((entry) => (
            <div className="entry" key={entry.title}>
              <h3>{entry.title}</h3>
              <p className="entry-meta">{entry.organization} · {entry.period}</p>
              {entry.description && <p>{entry.description}</p>}
            </div>
          ))}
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

      <section className="frame section split contact" id="contact" tabIndex={-1} aria-labelledby="contact-title">
        <div className="contact-details">
          <h2 id="contact-title">Let’s talk</h2>
          <p>Have a project or an opportunity in mind?</p>
          <a className="text-action" href={`mailto:${profile.email}`}><Mail size={18} aria-hidden="true" /> {profile.email}</a>
          <a className="text-action" href={`tel:${profile.phone.replace(/ /g, '')}`}><Phone size={18} aria-hidden="true" /> {profile.phone}</a>
        </div>
        <Contact />
      </section>
    </main>
  )
}
