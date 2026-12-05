import React from 'react';
import type { Metadata } from 'next';
import { Container, Card, SectionHeading, buttonVariants } from '@ps/ui';
import { processContent } from '@/features/process-3d/processContent';
import { ProcessFlythrough } from '@/features/process-3d/ProcessFlythrough';
import { TransitionLink } from '@/features/experience/TransitionLink';
import {
  ArrowRight,
  ShieldCheck,
  MessageSquare,
  Terminal,
} from 'lucide-react';

export const metadata: Metadata = {
  title: processContent.seo.title,
  description: processContent.seo.description,
};

export default function HowWeWorkPage() {
  const { principlesSection, faqsSection, cta } = processContent;

  const principleIcon = {
    'message-square': MessageSquare,
    'shield-check': ShieldCheck,
    terminal: Terminal,
  } as const;

  const principleToneClass = {
    primary: 'bg-primary/10 border-primary/25 text-primary',
    emerald: 'bg-success/10 border-success/25 text-success',
    sky: 'bg-surface-hover border-border text-text',
  } as const;

  return (
    <div className="flex flex-col relative">
      <noscript>
        <style>{`
          .process-runway-shell { height: auto !important; padding-bottom: 3rem; }
          .process-runway-sticky { position: static !important; height: auto !important; overflow: visible !important; }
          .process-station-card { opacity: 1 !important; position: static !important; transform: none !important; pointer-events: auto !important; margin: 1.25rem auto 0 auto !important; max-width: 48rem !important; }
        `}</style>
      </noscript>

      {/* 1. Immersive 3D Fly-Through Process Journey */}
      <ProcessFlythrough content={processContent} />

      {/* 2. Delivery Model & Code Ownership Commitments */}
      <section className="bg-bg-subtle/75 py-16 sm:py-20 border-y border-border relative">
        <Container>
          <SectionHeading
            eyebrow={principlesSection.eyebrow}
            title={principlesSection.title}
            description={principlesSection.description}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {principlesSection.items.map((item, idx) => {
              const Icon = principleIcon[item.iconKey];
              return (
                <Card
                  key={item.id}
                  hoverEffect={false}
                  className="space-y-3.5 p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center ${
                        principleToneClass[item.accentTone]
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono text-text-subtle">0{idx + 1}</span>
                  </div>
                  <h3 className="text-base font-bold text-text">{item.title}</h3>
                  <p className="text-[15px] text-text-muted leading-relaxed">
                    {item.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 3. Frequently Asked Questions */}
      <section className="py-14 sm:py-16 bg-bg">
        <Container size="narrow">
          <SectionHeading
            eyebrow={faqsSection.eyebrow}
            title={faqsSection.title}
            description="Key answers on pricing, timelines, ownership, and support."
          />

          <div className="space-y-3.5">
            {faqsSection.items.map((faq, idx) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-border bg-surface p-5 sm:p-6 shadow-xs open:shadow-sm transition-shadow"
              >
                <summary className="list-none cursor-pointer flex items-center justify-between gap-4 font-bold text-text text-base">
                  <span className="flex items-center gap-2.5">
                    <span className="text-xs font-mono text-primary">Q0{idx + 1}</span>
                    <span>{faq.question}</span>
                  </span>
                  <span className="text-xs font-mono text-text-subtle group-open:rotate-45 transition-transform select-none">+</span>
                </summary>
                <p className="text-sm text-text-muted leading-relaxed pt-3 mt-3 border-t border-border/70">
                  {faq.answerMd}
                </p>
              </details>
            ))}
          </div>

          <div className="mt-12 text-center">
            <TransitionLink
              href={cta.href}
              className={buttonVariants({ size: 'lg', variant: 'cosmic' })}
            >
              <span>{cta.label}</span>
              <ArrowRight className="w-4 h-4" />
            </TransitionLink>
          </div>
        </Container>
      </section>
    </div>
  );
}
