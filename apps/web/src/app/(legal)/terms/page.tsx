import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Container, Card } from '@ps/ui';
import { legalDocuments } from '@ps/content';
import { FileText } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Terms of Service — PinnacleStride',
  description: 'Terms and conditions governing use of the PinnacleStride website and services.',
};

export default function TermsPage() {
  const doc = legalDocuments.terms!;

  return (
    <div className="py-12 sm:py-16">
      <Container size="narrow">
        <div className="space-y-4 pb-8 border-b border-border">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-mono uppercase tracking-wider text-primary font-semibold">
              Legal &amp; Terms
            </span>
            <nav aria-label="Legal documents" className="flex items-center gap-1.5 text-xs font-mono">
              <Link href="/privacy" className="px-2.5 py-1 rounded-md text-text-muted hover:text-text hover:bg-surface-hover border border-transparent">
                Privacy
              </Link>
              <Link href="/terms" className="px-2.5 py-1 rounded-md bg-primary/10 text-primary border border-primary/25 font-semibold">
                Terms
              </Link>
              <Link href="/cookies" className="px-2.5 py-1 rounded-md text-text-muted hover:text-text hover:bg-surface-hover border border-transparent">
                Cookies
              </Link>
            </nav>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-text">
            {doc.title}
          </h1>
          <div className="text-xs font-mono text-text-muted">
            Last Updated: {doc.lastUpdated}
          </div>

          <Card hoverEffect={false} className="p-4 sm:p-5 text-sm leading-relaxed flex items-start gap-3">
            <FileText className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-text">Summary: </span>
              <span className="text-text-muted">{doc.summary}</span>
            </div>
          </Card>
        </div>

        {/* Sections */}
        <div className="py-8 space-y-8">
          {doc.sections.map((section, idx) => (
            <div key={idx} className="space-y-2.5">
              <h2 className="text-base sm:text-lg font-bold text-text">
                {section.heading}
              </h2>
              <p className="text-sm sm:text-[15px] text-text-muted leading-relaxed whitespace-pre-line">
                {section.content}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
