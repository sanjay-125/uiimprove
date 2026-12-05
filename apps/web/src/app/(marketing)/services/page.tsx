import React from 'react';
import type { Metadata } from 'next';
import { Container, Card, Badge, buttonVariants } from '@ps/ui';
import { servicesData } from '@ps/content';
import { TransitionLink } from '@/features/experience/TransitionLink';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Engineering Services — Tailored Web, AI & Cloud Solutions',
  description:
    'Explore PinnacleStride services: Websites & Business Solutions, Full-Stack Applications, AI/ML, Generative AI & Agentic AI, and Cloud Infrastructure.',
};

export default function ServicesPage() {
  return (
    <div className="flex flex-col gap-12 sm:gap-16 py-10 sm:py-16 relative">
      {/* Services Header */}
      <section className="relative">
        <Container size="narrow">
          <div className="text-center space-y-3.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-mono uppercase tracking-wider text-primary font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
              <span>Services</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-text leading-[1.1]">
              Engineering Built for{' '}
              <span className="text-primary">Real Impact.</span>
            </h1>
            <p className="text-[15px] sm:text-lg text-text-muted leading-relaxed max-w-lg mx-auto">
              Custom web apps, AI workflows, and cloud setups scoped honestly to your goals.
            </p>

            {/* Quick Jump Anchor Strip */}
            <nav
              aria-label="Service categories"
              className="pt-2 flex flex-wrap items-center justify-center gap-2"
            >
              {servicesData.map((s, idx) => (
                <a
                  key={s.slug}
                  href={`#${s.slug}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface hover:bg-surface-hover border border-border hover:border-primary/40 text-xs font-mono text-text-muted hover:text-text transition-colors"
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
          <div className="space-y-6">
            {servicesData.map((service, index) => (
              <Card
                key={service.slug}
                id={service.slug}
                hoverEffect={false}
                className="scroll-mt-24 p-6 sm:p-8 flex flex-col lg:flex-row gap-7 items-start justify-between"
              >
                {/* Left Overview Column */}
                <div className="lg:max-w-xl space-y-3.5">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded-md bg-primary/10 border border-primary/25 text-primary">
                      0{index + 1}
                    </span>
                    <Badge variant="default">{service.serviceType.replace(/_/g, ' ')}</Badge>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold text-text tracking-tight">
                    {service.title}
                  </h2>

                  <p className="text-sm sm:text-[15px] text-text-muted leading-relaxed">
                    {service.tagline}
                  </p>

                  {/* Actions */}
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <TransitionLink
                      href={`/contact?service=${service.serviceType}`}
                      className={buttonVariants({ size: 'sm', variant: 'cosmic' })}
                    >
                      <span>Start Project</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </TransitionLink>
                    <TransitionLink
                      href={`/services/${service.slug}`}
                      className={buttonVariants({ size: 'sm', variant: 'secondary' })}
                    >
                      <span>Full Details</span>
                    </TransitionLink>
                  </div>
                </div>

                {/* Right What We Build Column */}
                <div className="w-full lg:w-[360px] shrink-0 space-y-4 bg-bg-subtle/85 p-5 rounded-xl border border-border">
                  <div>
                    <h3 className="text-[11px] font-mono uppercase tracking-wider text-text font-semibold mb-2.5">
                      What We Build
                    </h3>
                    <ul className="space-y-2">
                      {service.whatWeBuild.slice(0, 3).map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-text-muted leading-snug">
                          <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-border flex flex-wrap gap-1.5">
                    {service.techFocus.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-surface border border-border text-text"
                      >
                        {tech}
                      </span>
                    ))}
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
