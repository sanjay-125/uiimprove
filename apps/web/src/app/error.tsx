'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { Container, Button, buttonVariants } from '@ps/ui';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application runtime error boundary caught:', error);
  }, [error]);

  return (
    <div className="py-20 sm:py-28 flex items-center justify-center">
      <Container size="narrow">
        <div className="text-center space-y-5 p-8 sm:p-12 rounded-2xl border border-border bg-surface/90 shadow-md">
          <div className="w-12 h-12 rounded-xl bg-danger/10 border border-danger/25 text-danger flex items-center justify-center mx-auto shadow-xs">
            <AlertTriangle className="w-5 h-5" />
          </div>

          <div className="font-mono text-xs uppercase tracking-wider text-danger font-medium">
            500 · System Error
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-text">
            Something unexpected occurred
          </h1>

          <p className="text-sm text-text-muted max-w-md mx-auto leading-relaxed">
            Our telemetry has automatically logged this incident. You can try refreshing the current view.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Button size="sm" variant="cosmic" onClick={() => reset()}>
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Try Again</span>
            </Button>
            <Link href="/" className={buttonVariants({ size: 'sm', variant: 'secondary' })}>
              <Home className="w-3.5 h-3.5" />
              <span>Return Home</span>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
