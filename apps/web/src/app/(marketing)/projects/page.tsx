import React from 'react';
import type { Metadata } from 'next';
import { Container } from '@ps/ui';
import { projectsData } from '@ps/content';
import { ProjectFilterGrid } from '@/features/projects/ProjectFilterGrid';

export const metadata: Metadata = {
  title: 'Portfolio & Case Studies — Verified Engineering Work',
  description:
    'Explore PinnacleStride’s portfolio of internal software products, RAG systems, full-stack web platforms, and experimental prototypes.',
};

export default function ProjectsPage() {
  return (
    <div className="py-10 sm:py-16 space-y-10 sm:space-y-12">
      <Container size="narrow">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-mono uppercase tracking-wider text-primary font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
            <span>Case Studies</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-text leading-[1.1]">
            Portfolio &amp; Case Studies
          </h1>
          <p className="text-[15px] sm:text-lg text-text-muted max-w-lg mx-auto">
            Software systems engineered and maintained by our team.
          </p>
        </div>
      </Container>

      <Container>
        <ProjectFilterGrid projects={projectsData} />
      </Container>
    </div>
  );
}
