import React from 'react';
import Link from 'next/link';
import { Container, buttonVariants } from '@ps/ui';
import { Compass, Home, PhoneCall, Layers } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="py-20 sm:py-28 flex items-center justify-center relative">
      <Container size="narrow">
        <div className="text-center space-y-5 p-8 sm:p-12 rounded-2xl border border-border bg-surface/90 shadow-md">
          <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/25 text-primary flex items-center justify-center mx-auto shadow-xs">
            <Compass className="w-5 h-5" />
          </div>

          <div className="font-mono text-xs uppercase tracking-wider text-text-subtle font-medium">
            404 · Resource Not Found
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-text">
            Page does not exist
          </h1>

          <p className="text-sm text-text-muted max-w-md mx-auto leading-relaxed">
            The page or resource you are looking for has been moved, renamed, or is unavailable.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link href="/" className={buttonVariants({ size: 'sm', variant: 'cosmic' })}>
              <Home className="w-3.5 h-3.5" />
              <span>Return Home</span>
            </Link>
            <Link href="/services" className={buttonVariants({ size: 'sm', variant: 'secondary' })}>
              <Layers className="w-3.5 h-3.5" />
              <span>Services</span>
            </Link>
            <Link href="/contact" className={buttonVariants({ size: 'sm', variant: 'outline' })}>
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Contact</span>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
