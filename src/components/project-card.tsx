import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import type { Project, ProjectImage } from '../lib/data';

export function ProjectCover({ image, sizes }: { image?: ProjectImage; sizes: string }) {
  if (!image) return null;
  return (
    <figure className="project-cover">
      <Image src={image.src} alt={image.alt} fill sizes={sizes} />
      {image.kind === 'illustration' && <figcaption>Illustration</figcaption>}
    </figure>
  );
}

export function ProjectFacts({ project, context = 'detail' }: { project: Project; context?: 'featured' | 'listing' | 'detail' }) {
  const stack = context === 'listing' ? project.stack.slice(0, 3) : project.stack;
  return (
    <>
      <p className="eyebrow project-meta">{project.category}</p>
      <p>{project.description}</p>
      {context !== 'featured' && stack.length > 0 && <ul className="tags" aria-label="Technology stack">
        {stack.map((tool) => <li key={tool}>{tool}</li>)}
      </ul>}
    </>
  );
}

export function ProjectLinks({ project }: { project: Project }) {
  const links = [
    ['Live demo', project.links?.demo],
    ['GitHub', project.links?.github],
    ['Case study', project.links?.caseStudy],
  ];

  return links.some(([, href]) => href) && (
    <ul className="inline-links">
      {links.map(([label, href]) => href && (
        <li key={label}><a href={href} aria-label={`${project.title} — ${label}`}>
          {label} <ArrowUpRight size={15} aria-hidden="true" />
        </a></li>
      ))}
    </ul>
  );
}

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const Heading = featured ? 'h3' : 'h2';
  return (
    <article className="project-card">
      <ProjectCover image={project.gallery[0] ?? project.illustration}
        sizes="(max-width: 831px) 100vw, (max-width: 1320px) 50vw, 600px" />
      <div className="project-body">
        <Heading className="project-title"><Link href={`/projects/${project.slug}`}>{project.title}</Link></Heading>
        <ProjectFacts project={project} context={featured ? 'featured' : 'listing'} />
        <ProjectLinks project={project} />
        <Link className="details" href={`/projects/${project.slug}`}>View details →</Link>
      </div>
    </article>
  );
}
