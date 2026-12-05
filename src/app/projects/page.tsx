import type { Metadata } from 'next';
import { ProjectList } from '../../components/project-list';
import { projects } from '../../lib/data';

export const metadata: Metadata = { title: 'Projects', alternates: { canonical: '/projects' } };

export default function Projects() {
  return (
    <main id="main" tabIndex={-1} className="frame inner-page">
      <h1>Projects</h1>
      <ProjectList projects={projects} />
    </main>
  );
}
