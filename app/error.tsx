'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { AlertTriangle } from 'lucide-react';
import { logError } from '@/lib/utils/errors';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error for monitoring
    logError('Application error occurred', {
      digest: error.digest,
      message: error.message,
      page: 'global',
    }, error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 py-32">
      <div className="text-center max-w-2xl">
        <div className="mb-6 flex justify-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
            <AlertTriangle className="h-8 w-8 text-destructive" />
          </div>
        </div>

        <h1 className="mb-4 text-4xl font-bold text-foreground md:text-5xl">
          Something Went Wrong
        </h1>

        <p className="mb-8 text-lg text-muted-foreground">
          We encountered an unexpected error. Our team has been notified and is working on a fix.
        </p>

        {process.env.NODE_ENV === 'development' && error.message && (
          <div className="mb-8 rounded-lg bg-destructive/10 p-4 text-left text-sm text-destructive font-mono border border-destructive/20">
            <p className="font-semibold mb-2">Error Details (Development Only):</p>
            <p className="break-words">{error.message}</p>
            {error.digest && (
              <p className="mt-2 text-xs text-destructive/60">ID: {error.digest}</p>
            )}
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={reset}
            className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-8 font-semibold"
          >
            Try Again
          </Button>

          <Button
            asChild
            variant="outline"
            className="border-border h-12 px-8 font-semibold"
          >
            <a href="/">Go Home</a>
          </Button>
        </div>

        <p className="mt-8 text-xs text-muted-foreground/60">
          Error ID: {error.digest || 'unknown'}
        </p>
      </div>
    </div>
  );
}
