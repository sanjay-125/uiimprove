import React from 'react';
import type { Metadata } from 'next';
import { Container, Card, Badge, buttonVariants } from '@ps/ui';
import { productsData } from '@ps/content';
import { TransitionLink } from '@/features/experience/TransitionLink';
import {
  CheckCircle2,
  Cpu,
  Database,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Search,
  Lock,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Products — In-Development Software',
  description:
    'Explore StrideFlow Knowledge Engine, PinnacleStride’s flagship private RAG platform currently in active development.',
};

export default function ProductsPage() {
  const activeProduct =
    productsData.find((p) => p.slug === 'stride-flow-rag' || p.productStatus === 'IN_DEVELOPMENT') ||
    productsData[0]!;

  return (
    <div className="py-10 sm:py-16 space-y-12">
      {/* Header */}
      <Container size="narrow">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-primary/10 border border-primary/20 text-primary">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span>Products</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-text leading-[1.1]">
            Our Software Products
          </h1>
          <p className="text-[15px] sm:text-lg text-text-muted max-w-lg mx-auto">
            Independent tools we build and run in-house.
          </p>
        </div>
      </Container>

      {/* Flagship Product Showcase */}
      <Container>
        <Card hoverEffect={false} className="p-6 sm:p-10 shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-mono text-primary uppercase tracking-wider font-semibold">
                    Flagship Product
                  </span>
                  <Badge variant="status-amber" size="sm">
                    In Development
                  </Badge>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-text tracking-tight">
                  {activeProduct.name}
                </h2>
                <p className="text-sm sm:text-base font-medium text-primary leading-snug">
                  {activeProduct.tagline}
                </p>
              </div>

              <p className="text-[15px] text-text-muted leading-relaxed">
                A self-hosted AI search engine for your internal docs, codebases, and PDFs—delivering cited answers without sending private data to outside servers.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-xl bg-bg-subtle border border-border space-y-1">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-text-subtle font-semibold">
                    Built For
                  </div>
                  <p className="text-sm text-text-muted">
                    Engineering, architecture &amp; support teams
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-bg-subtle border border-border space-y-1">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-text-subtle font-semibold">
                    Key Value
                  </div>
                  <p className="text-sm text-text-muted">
                    Local privacy + sentence-level citations
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                <div className="text-xs font-mono uppercase tracking-wider text-text font-semibold">
                  Capabilities
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {activeProduct.features.slice(0, 4).map((feature, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm text-text-muted">
                      <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-5 w-full">
              <div className="p-6 rounded-xl bg-bg-subtle border border-border space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-border">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/25 text-primary flex items-center justify-center">
                      <Cpu className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-text">StrideFlow Stack</div>
                      <div className="text-xs font-mono text-text-subtle">Hybrid Search</div>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-success/10 text-success border border-success/25">
                    Active
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="p-3 rounded-lg bg-surface border border-border flex items-center justify-between">
                    <span className="flex items-center gap-2 text-text font-mono">
                      <Database className="w-3.5 h-3.5 text-primary" />
                      Storage
                    </span>
                    <span className="font-mono text-text-subtle">PostgreSQL + pgvector</span>
                  </div>

                  <div className="p-3 rounded-lg bg-surface border border-border flex items-center justify-between">
                    <span className="flex items-center gap-2 text-text font-mono">
                      <Search className="w-3.5 h-3.5 text-primary" />
                      Search
                    </span>
                    <span className="font-mono text-text-subtle">Dense + BM25</span>
                  </div>

                  <div className="p-3 rounded-lg bg-surface border border-border flex items-center justify-between">
                    <span className="flex items-center gap-2 text-text font-mono">
                      <ShieldCheck className="w-3.5 h-3.5 text-success" />
                      Guardrails
                    </span>
                    <span className="font-mono text-text-subtle">Exact Citations</span>
                  </div>

                  <div className="p-3 rounded-lg bg-surface border border-border flex items-center justify-between">
                    <span className="flex items-center gap-2 text-text font-mono">
                      <Lock className="w-3.5 h-3.5 text-primary" />
                      Privacy
                    </span>
                    <span className="font-mono text-text-subtle">Local LLM (Ollama)</span>
                  </div>
                </div>

                <TransitionLink
                  href="/contact"
                  className={buttonVariants({ size: 'md', variant: 'cosmic', className: 'w-full' })}
                >
                  <span>Request Early Access</span>
                  <ArrowRight className="w-4 h-4" />
                </TransitionLink>
              </div>
            </div>
          </div>
        </Card>
      </Container>
    </div>
  );
}
