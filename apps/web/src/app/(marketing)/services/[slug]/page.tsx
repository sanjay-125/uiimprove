import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Container, Card, Badge, buttonVariants } from '@ps/ui';
import { servicesData } from '@ps/content';
import { TransitionLink } from '@/features/experience/TransitionLink';
import { CheckCircle2, ArrowRight, ShieldCheck, ArrowLeft } from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) return { title: 'Service Not Found' };

  return {
    title: `${service.title} — PinnacleStride Services`,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-12 sm:gap-16 py-12 sm:py-16">
      <Container size="narrow">
        <TransitionLink
          href="/services"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-text-muted hover:text-text mb-6 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to all services</span>
        </TransitionLink>

        <div className="space-y-4">
          <Badge variant="default">{service.serviceType.replace(/_/g, ' ')}</Badge>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-text leading-tight">
            {service.title}
          </h1>
          <p className="text-[15px] sm:text-base font-medium text-primary leading-snug">
            {service.tagline}
          </p>
          <p className="text-[15px] text-text-muted leading-relaxed">
            {service.summary}
          </p>

          <div className="p-3.5 rounded-xl bg-surface/90 border border-border text-xs font-mono text-text-muted flex items-center gap-2.5 shadow-xs">
            <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
            <span>{service.scopingNote}</span>
          </div>
        </div>
      </Container>

      {/* Deep Dive Section */}
      <section className="bg-bg-subtle/60 py-12 sm:py-14 border-y border-border">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Business Problem */}
            <Card hoverEffect={false} className="p-6 sm:p-7 space-y-3">
              <div className="text-[11px] font-mono uppercase tracking-wider text-text-subtle font-semibold">
                Context
              </div>
              <h2 className="text-lg font-bold text-text">
                The Business Problem
              </h2>
              <p className="text-sm text-text-muted leading-relaxed">
                {service.problemSolved}
              </p>
            </Card>

            {/* Expected Deliverables */}
            <Card hoverEffect={false} className="p-6 sm:p-7 space-y-3">
              <div className="text-[11px] font-mono uppercase tracking-wider text-primary font-semibold">
                Outcomes
              </div>
              <h2 className="text-lg font-bold text-text">
                Standard Deliverables
              </h2>
              <ul className="space-y-2.5">
                {service.deliverables.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-text-muted leading-snug">
                    <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </Container>
      </section>

      {/* What We Build & Tech Stack */}
      <Container size="narrow">
        <div className="space-y-10">
          <div>
            <h2 className="text-lg font-bold text-text mb-4">
              What We Build Under This Service
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.whatWeBuild.map((item, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-surface/90 border border-border text-sm text-text flex items-start gap-2.5 shadow-xs"
                >
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span className="leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-text-subtle mb-3">
              Core Technologies Used
            </h3>
            <div className="flex flex-wrap gap-2">
              {service.techFocus.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg bg-surface border border-border text-xs font-mono font-medium text-text"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action CTA */}
          <Card hoverEffect={false} className="p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-text">
                Ready to review requirements?
              </h3>
              <p className="text-sm text-text-muted mt-0.5">
                We&apos;ll review your scope and provide a transparent feasibility response.
              </p>
            </div>
            <TransitionLink
              href={`/contact?service=${service.serviceType}`}
              className={buttonVariants({ size: 'md', variant: 'cosmic', className: 'shrink-0' })}
            >
              <span>Discuss Requirements</span>
              <ArrowRight className="w-4 h-4" />
            </TransitionLink>
          </Card>
        </div>
      </Container>
    </div>
  );
}
