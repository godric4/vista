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

export function ProjectFacts({ project }: { project: Project }) {
  return (
    <>
      <p className="eyebrow project-meta">{project.category}</p>
      <p>{project.description}</p>
      {project.stack.length > 0 && <ul className="tags" aria-label="Technology stack">
        {project.stack.map((tool) => <li key={tool}>{tool}</li>)}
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

export function ProjectCard({ project, heading: Heading = 'h3', large = false }: { project: Project; heading?: 'h2' | 'h3'; large?: boolean }) {
  return (
    <article className="project-card">
      <ProjectCover image={project.gallery[0] ?? project.illustration}
        sizes={large ? "(max-width: 767px) 100vw, (max-width: 1320px) 50vw, 590px" : "(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 380px"} />
      <div className="project-body">
        <Heading className="project-title"><Link href={`/projects/${project.slug}`}>{project.title}</Link></Heading>
        <ProjectFacts project={project} />
        <ProjectLinks project={project} />
        <Link className="details" href={`/projects/${project.slug}`}>View details →</Link>
      </div>
    </article>
  );
}
