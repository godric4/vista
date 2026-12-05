'use client';

import { useState } from 'react';
import type { Project } from '../lib/data';
import { ProjectCard } from './project-card';

export function ProjectList({ projects }: { projects: readonly Project[] }) {
  const [technology, setTechnology] = useState('');
  const technologies = [...new Set(projects.flatMap((project) => project.stack))].sort();
  const visible = technology ? projects.filter((project) => project.stack.includes(technology)) : projects;

  return (
    <>
      <label className="project-filter">
        Filter by technology
        <select value={technology} onChange={(event) => setTechnology(event.target.value)}>
          <option value="">All technologies</option>
          {technologies.map((item) => <option key={item}>{item}</option>)}
        </select>
      </label>
      <span className="sr-only" role="status">{visible.length} projects shown</span>
      <div className="project-grid">
        {visible.map((project) => <ProjectCard key={project.slug} project={project} heading="h2" />)}
      </div>
    </>
  );
}
