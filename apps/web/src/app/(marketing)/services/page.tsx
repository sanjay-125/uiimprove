import React from 'react';
import type { Metadata } from 'next';
import { Container, Card, Badge, buttonVariants } from '@ps/ui';
import { servicesData } from '@ps/content';
import { TransitionLink } from '@/features/experience/TransitionLink';
import { CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Engineering Services — Tailored Web, AI & Cloud Solutions',
  description:
    'Explore PinnacleStride services: Websites & Business Solutions, Full-Stack Applications, AI/ML, Generative AI & Agentic AI, and Cloud Infrastructure.',
};

export default function ServicesPage() {
  return (
    <div className="flex flex-col gap-14 sm:gap-20 py-12 sm:py-20 relative">
      {/* Services Header */}
      <section className="relative">
        <Container size="narrow">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-mono uppercase tracking-wider text-primary font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
              <span>Capabilities</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-text leading-[1.1]">
              Engineering Services{' '}
              <span className="text-primary">Built for Impact.</span>
            </h1>
            <p className="text-[15px] sm:text-lg text-text-muted leading-relaxed max-w-xl mx-auto">
              We deliver custom digital solutions engineered with strict type safety, open standards, and verifiable results. No cookie-cutter templates, no bloat.
            </p>
            {/* Scoping Note */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-border text-xs font-mono text-text-muted shadow-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-primary shrink-0" />
              <span>We scope projects to our team&apos;s real skills, timeline, and resources.</span>
            </div>

            {/* Quick Jump Anchor Strip */}
            <nav
              aria-label="Service categories"
              className="pt-3 flex flex-wrap items-center justify-center gap-2"
            >
              {servicesData.map((s, idx) => (
                <a
                  key={s.slug}
                  href={`#${s.slug}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface/90 hover:bg-surface-hover border border-border hover:border-primary/40 text-xs font-mono text-text-muted hover:text-text transition-colors"
                >
                  <span className="text-primary font-semibold">0{idx + 1}</span>
                  <span>{s.title.split('&')[0]?.trim()}</span>
                </a>
              ))}
            </nav>
          </div>
        </Container>
      </section>

      {/* Services Listing */}
      <section>
        <Container>
          <div className="space-y-6 sm:space-y-8">
            {servicesData.map((service, index) => (
              <Card
                key={service.slug}
                id={service.slug}
                hoverEffect={false}
                className="scroll-mt-24 p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row gap-8 items-start justify-between"
              >
                {/* Left Overview Column */}
                <div className="lg:max-w-xl space-y-4">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded-md bg-primary/10 border border-primary/25 text-primary">
                      0{index + 1}
                    </span>
                    <Badge variant="default">{service.serviceType.replace(/_/g, ' ')}</Badge>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold text-text tracking-tight">
                    {service.title}
                  </h2>

                  <p className="text-sm sm:text-[15px] font-medium text-primary leading-snug">
                    {service.tagline}
                  </p>

                  <p className="text-sm text-text-muted leading-relaxed">
                    {service.summary}
                  </p>

                  <div className="pt-1">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-text-subtle mb-1.5">
                      Business Problem Addressed
                    </div>
                    <p className="text-sm text-text-muted leading-relaxed bg-bg-subtle/80 p-3.5 rounded-xl border border-border">
                      {service.problemSolved}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <TransitionLink
                      href={`/contact?service=${service.serviceType}`}
                      className={buttonVariants({ size: 'sm', variant: 'cosmic' })}
                    >
                      <span>Discuss Requirements</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </TransitionLink>
                    <TransitionLink
                      href={`/services/${service.slug}`}
                      className={buttonVariants({ size: 'sm', variant: 'secondary' })}
                    >
                      <span>Service Details</span>
                    </TransitionLink>
                  </div>
                </div>

                {/* Right What We Build Column */}
                <div className="w-full lg:w-[360px] shrink-0 space-y-4 bg-bg-subtle/80 p-5 sm:p-6 rounded-xl border border-border">
                  <div>
                    <h3 className="text-[11px] font-mono uppercase tracking-wider text-text font-semibold mb-3">
                      What We Build
                    </h3>
                    <ul className="space-y-2.5">
                      {service.whatWeBuild.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-text-muted leading-snug">
                          <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3.5 border-t border-border">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-text-subtle mb-2">
                      Tech Focus
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {service.techFocus.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-surface border border-border text-text"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
