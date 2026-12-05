'use client';

import React, { useState } from 'react';
import { TransitionLink } from '@/features/experience/TransitionLink';
import { cn } from '@ps/ui';
import {
  ArrowRight,
  Layers,
  Sparkles,
  Cloud,
  CheckCircle2,
  ShieldCheck,
  Terminal,
} from 'lucide-react';

interface BlueprintTrack {
  id: string;
  code: string;
  label: string;
  title: string;
  endpoint: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  ctaLabel: string;
  layers: { stage: string; detail: string; badge: string }[];
  guarantees: string[];
}

const tracks: BlueprintTrack[] = [
  {
    id: 'fullstack',
    code: '01',
    label: 'Full-Stack',
    title: 'Modular Type-Safe Web Platform',
    endpoint: 'architecture://web-core',
    icon: Layers,
    href: '/services/full-stack-development',
    ctaLabel: 'Explore Full-Stack Engineering',
    layers: [
      { stage: 'Edge & UI', detail: 'Next.js 15 App Router · React 19', badge: 'SSR / SSG' },
      { stage: 'API Contracts', detail: 'NestJS Modular Monolith · Zod', badge: 'Type-Safe' },
      { stage: 'Persistence', detail: 'PostgreSQL 16 · Prisma · Redis', badge: 'ACID' },
    ],
    guarantees: ['Strict TypeScript', 'WCAG 2.2 AA', '100% IP Ownership'],
  },
  {
    id: 'rag',
    code: '02',
    label: 'RAG AI',
    title: 'Private Hybrid Retrieval Engine',
    endpoint: 'pipeline://strideflow-rag',
    icon: Sparkles,
    href: '/services/genai-agentic-ai',
    ctaLabel: 'Explore GenAI & Agentic AI',
    layers: [
      { stage: 'Ingestion', detail: 'PDF, Markdown & OpenAPI Chunking', badge: 'Indexed' },
      { stage: 'Hybrid Search', detail: 'pgvector Dense + BM25 Fusion', badge: 'RRF' },
      { stage: 'Guardrails', detail: 'Sentence Citations · Local LLM', badge: 'Zero Leak' },
    ],
    guarantees: ['Verifiable Citations', 'Zod Output Schemas', 'On-Prem Ready'],
  },
  {
    id: 'infra',
    code: '03',
    label: 'Cloud Infra',
    title: 'Reproducible Production Topology',
    endpoint: 'infra://caddy-observability',
    icon: Cloud,
    href: '/services/cloud-deployment-integrations',
    ctaLabel: 'Explore Cloud & Infrastructure',
    layers: [
      { stage: 'Ingress', detail: 'Caddy Reverse Proxy · Auto TLS', badge: 'HTTP/3' },
      { stage: 'Runtime', detail: 'Docker Compose · Least-Privilege', badge: 'Isolated' },
      { stage: 'Telemetry', detail: 'Prometheus · Grafana · Loki Logs', badge: 'Alerted' },
    ],
    guarantees: ['Automated Backups', 'Zero Lock-In', 'CI/CD Hardened'],
  },
];

export const HeroArchitecturePanel: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('fullstack');
  const active = tracks.find((t) => t.id === activeId) ?? tracks[0]!;
  const ActiveIcon = active.icon;

  return (
    <div className="relative w-full">
      {/* Subtle ambient glow behind panel */}
      <div
        className="absolute -inset-3 rounded-3xl bg-primary/10 blur-2xl opacity-60 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative rounded-2xl border border-border bg-surface/95 backdrop-blur-md shadow-[inset_0_1px_0_0_rgb(var(--text-rgb)/0.06),var(--shadow-lg)] overflow-hidden">
        {/* Window Chrome Bar */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-border bg-bg-subtle/75">
          <div className="flex items-center gap-2 min-w-0">
            <Terminal className="w-3.5 h-3.5 text-primary shrink-0" />
            <span className="text-[11px] font-mono text-text-muted truncate">
              {active.endpoint}
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-success/10 border border-success/25 text-[10px] font-mono text-success shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-success" />
            <span>Production Spec</span>
          </span>
        </div>

        {/* Interactive Track Switcher */}
        <div
          className="grid grid-cols-3 gap-1 p-1.5 border-b border-border bg-bg/40"
          role="tablist"
          aria-label="Engineering architecture tracks"
        >
          {tracks.map((track) => {
            const isSelected = track.id === active.id;
            const Icon = track.icon;
            return (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(track.id)}
                className={cn(
                  'flex items-center justify-center gap-1.5 px-2 sm:px-2.5 py-2 rounded-lg text-[11px] sm:text-xs font-mono transition-all duration-150 touch-manipulation whitespace-nowrap',
                  isSelected
                    ? 'bg-surface text-text border border-border shadow-xs font-semibold'
                    : 'text-text-subtle hover:text-text hover:bg-surface/50 border border-transparent'
                )}
              >
                <Icon className={cn('hidden sm:block w-3.5 h-3.5 shrink-0', isSelected ? 'text-primary' : 'text-text-subtle')} />
                <span>{track.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Architecture Body */}
        <div className="p-5 sm:p-6 space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-primary font-semibold">
                Blueprint {active.code}
              </div>
              <h2 className="text-base sm:text-lg font-bold text-text mt-0.5 tracking-tight">
                {active.title}
              </h2>
            </div>
            <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/25 text-primary flex items-center justify-center shrink-0">
              <ActiveIcon className="w-4 h-4" />
            </div>
          </div>

          {/* 3-Layer Stack Pipeline */}
          <div className="space-y-2.5">
            {active.layers.map((layer, idx) => (
              <div
                key={layer.stage}
                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-bg-subtle/75 border border-border/90"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-6 h-6 rounded-md bg-surface border border-border font-mono text-[11px] text-primary font-semibold flex items-center justify-center shrink-0">
                    0{idx + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-text-subtle">
                      {layer.stage}
                    </div>
                    <div className="text-xs sm:text-[13px] font-medium text-text truncate">
                      {layer.detail}
                    </div>
                  </div>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-surface border border-border text-text-muted shrink-0">
                  {layer.badge}
                </span>
              </div>
            ))}
          </div>

          {/* Guarantees */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {active.guarantees.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 text-[11px] font-mono text-text-muted px-2.5 py-1 rounded-full bg-bg/70 border border-border"
              >
                <CheckCircle2 className="w-3 h-3 text-success shrink-0" />
                <span>{item}</span>
              </span>
            ))}
          </div>

          {/* Footer Link */}
          <div className="pt-3 border-t border-border flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-text-subtle">
              <ShieldCheck className="w-3.5 h-3.5 text-primary shrink-0" />
              <span>Open Standards</span>
            </div>
            <TransitionLink
              href={active.href}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary-hover transition-colors group"
            >
              <span>{active.ctaLabel}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </TransitionLink>
          </div>
        </div>
      </div>
    </div>
  );
};
