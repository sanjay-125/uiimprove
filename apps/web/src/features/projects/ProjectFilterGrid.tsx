'use client';

import React, { useState } from 'react';
import { Card } from '@ps/ui';
import { Project } from '@ps/schemas';
import { TransitionLink } from '@/features/experience/TransitionLink';
import { ArrowRight, ExternalLink, Github, Terminal, Sparkles, Layers, Cpu } from 'lucide-react';

interface Props {
  projects: Project[];
}

const categories: { label: string; value: string }[] = [
  { label: 'All Work', value: 'ALL' },
  { label: 'GenAI & RAG', value: 'GENAI_AGENTIC' },
  { label: 'Full-Stack Platforms', value: 'FULL_STACK_APP' },
  { label: 'Web Applications', value: 'BUSINESS_WEBSITE' },
  { label: 'Infrastructure', value: 'EXPERIMENTAL' },
];

export const ProjectFilterGrid: React.FC<Props> = ({ projects }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const activeProjects = projects.filter((p) => p.slug !== 'internal-knowledge-rag-assistant');

  const filteredProjects =
    selectedCategory === 'ALL'
      ? activeProjects
      : activeProjects.filter((p) => p.category === selectedCategory);

  const visibleCategories = categories.filter(
    (cat) => cat.value === 'ALL' || activeProjects.some((p) => p.category === cat.value)
  );

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'GENAI_AGENTIC':
        return <Sparkles className="w-3.5 h-3.5 text-primary" />;
      case 'FULL_STACK_APP':
        return <Layers className="w-3.5 h-3.5 text-primary" />;
      case 'BUSINESS_WEBSITE':
        return <Terminal className="w-3.5 h-3.5 text-primary" />;
      default:
        return <Cpu className="w-3.5 h-3.5 text-primary" />;
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'GENAI_AGENTIC':
        return 'GenAI & RAG';
      case 'FULL_STACK_APP':
        return 'Full-Stack App';
      case 'BUSINESS_WEBSITE':
        return 'Web Platform';
      case 'EXPERIMENTAL':
        return 'Cloud & Infra';
      default:
        return category.replace(/_/g, ' ');
    }
  };

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Category Filter Tabs */}
      <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-2 sm:pb-0">
        <div
          className="flex items-center gap-1 p-1 rounded-xl border border-border bg-surface/95 shadow-xs text-xs font-mono shrink-0"
          role="tablist"
        >
          {visibleCategories.map((cat) => {
            const isActive = selectedCategory === cat.value;
            const count =
              cat.value === 'ALL'
                ? activeProjects.length
                : activeProjects.filter((p) => p.category === cat.value).length;
            return (
              <button
                key={cat.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(cat.value)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-all duration-150 whitespace-nowrap touch-manipulation ${
                  isActive
                    ? 'bg-primary text-primary-fg shadow-sm'
                    : 'text-text-muted hover:text-text hover:bg-surface-hover'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    isActive ? 'bg-primary-fg/20 text-primary-fg' : 'bg-bg-subtle text-text-subtle'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid of Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {filteredProjects.map((project) => (
          <Card
            key={project.slug}
            className="flex flex-col justify-between p-6 group"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono text-primary bg-primary/10 border border-primary/25 whitespace-nowrap">
                  {getCategoryIcon(project.category)}
                  <span>{getCategoryLabel(project.category)}</span>
                </div>
                <span className="text-[11px] font-mono text-text-subtle whitespace-nowrap">
                  Engineering Spec
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-text group-hover:text-primary transition-colors leading-snug">
                {project.title}
              </h3>

              <p className="text-sm text-text-muted leading-relaxed line-clamp-2">
                {project.summary}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.technologies.slice(0, 3).map((t) => (
                  <span
                    key={t}
                    className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-bg-subtle border border-border text-text-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 mt-5 border-t border-border/80 flex items-center justify-between">
              <TransitionLink
                href={`/projects/${project.slug}`}
                className="inline-flex items-center min-h-[44px] lg:min-h-0 text-sm font-medium text-text group-hover:text-primary transition-colors"
              >
                <span>Read Case Study</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-0.5" />
              </TransitionLink>

              <div className="flex items-center gap-2">
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Repository"
                    className="min-w-[44px] min-h-[44px] lg:min-w-0 lg:min-h-0 flex items-center justify-center p-2 rounded-lg text-text-subtle hover:text-text hover:bg-surface-hover border border-border transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Live Demo"
                    className="min-w-[44px] min-h-[44px] lg:min-w-0 lg:min-h-0 flex items-center justify-center p-2 rounded-lg text-text-subtle hover:text-text hover:bg-surface-hover border border-border transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
