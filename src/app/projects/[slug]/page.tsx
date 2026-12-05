import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ProjectCover, ProjectFacts, ProjectLinks } from '@/components/project-card'
import { projects } from '@/lib/data'

export const dynamicParams = false

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

function projectFor(slug: string) {
  const project = projects.find((item) => item.slug === slug)
  if (!project) notFound()
  return project
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = projectFor(slug)
  const image = project.gallery[0]
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.description,
      images: image ? [{ url: image.src, alt: image.alt }] : undefined,
    },
  }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = projectFor(slug)

  return (
    <main id="main" tabIndex={-1} className="frame inner-page detail">
      <Link className="text-action" href="/projects">← All projects</Link>
      <h1>{project.title}</h1>
      <ProjectFacts project={project} />
      <ProjectLinks project={project} />
      <ProjectCover image={project.gallery[0] ?? project.illustration} sizes="(max-width: 940px) 100vw, 900px" />
      {project.caseStudy && (
        <div className="case-details">
          {project.caseStudy.map(({ heading, text, points }) => (
            <section key={heading}>
              <h2>{heading}</h2>
              {text && <p>{text}</p>}
              {points && <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>}
            </section>
          ))}
        </div>
      )}
      {project.gallery.slice(1).map((image) => <ProjectCover key={image.src} image={image} sizes="(max-width: 940px) 100vw, 900px" />)}
    </main>
  )
}
