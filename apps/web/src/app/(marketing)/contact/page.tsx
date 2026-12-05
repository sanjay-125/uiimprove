import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { Container, Card } from '@ps/ui';
import { ContactForm } from '@/features/contact/ContactForm';
import {
  ShieldCheck,
  Mail,
  CheckCircle2,
  Lock,
  Sparkles,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Start a Project — Inquire & Consult With Us',
  description:
    'Start a conversation with PinnacleStride. Describe your requirements, timeline, and budget for your website, web application, or AI solution.',
};

export default function ContactPage() {
  const steps = [
    { num: '01', title: 'Request Received', desc: 'We review your brief.' },
    { num: '02', title: 'Scope Check', desc: 'Quick call to align on goals.' },
    { num: '03', title: 'Proposal', desc: 'Clear timeline and cost estimate.' },
    { num: '04', title: 'Kickoff', desc: 'Agree on terms and start building.' },
  ];

  return (
    <div className="py-10 sm:py-16 space-y-12 relative">
      {/* Page Header */}
      <Container size="narrow">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-primary/10 border border-primary/20 text-primary">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span>Contact</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-text leading-[1.1]">
            Start a Project
          </h1>
          <p className="text-[15px] sm:text-lg text-text-muted max-w-lg mx-auto">
            Share your requirements and we&apos;ll send an honest scope &amp; timeline within 2 business days.
          </p>
        </div>
      </Container>

      {/* 2-Column Section */}
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <Suspense fallback={<div className="p-12 text-center text-xs font-mono text-text-subtle">Loading form...</div>}>
              <ContactForm />
            </Suspense>
          </div>

          <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-24">
            <Card hoverEffect={false} className="p-6 space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-border">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-primary" />
                  <h2 className="text-xs font-bold text-text uppercase tracking-wider font-mono">
                    What Happens Next
                  </h2>
                </div>
                <span className="text-[11px] font-mono text-text-subtle">2-day SLA</span>
              </div>

              <div className="relative space-y-4 before:content-[''] before:absolute before:left-[13px] before:top-3 before:bottom-3 before:w-px before:bg-border">
                {steps.map((s) => (
                  <div key={s.num} className="relative flex items-start gap-3.5 text-sm">
                    <span className="relative z-10 w-7 h-7 rounded-lg bg-surface border border-primary/35 text-primary font-mono font-bold text-xs flex items-center justify-center shrink-0">
                      {s.num}
                    </span>
                    <div>
                      <div className="font-semibold text-text text-sm">{s.title}</div>
                      <div className="text-text-muted text-xs">{s.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-border space-y-2 text-xs text-text-muted">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0" />
                  <span>Honest feasibility check—no overpromising</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>Strict privacy &amp; mutual NDA available</span>
                </div>
              </div>

              <div className="pt-3 border-t border-border flex items-center gap-2 text-sm text-text font-mono">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <a
                  href="mailto:hello@pinnaclestride.com"
                  className="hover:text-primary transition-colors underline underline-offset-4"
                >
                  hello@pinnaclestride.com
                </a>
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
}
