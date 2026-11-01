import { PageLayout } from '@/components/layout/page-layout';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';

export const metadata = {
  title: '404 - Page Not Found',
  description: 'The page you are looking for could not be found.',
};

export default function NotFound() {
  return (
    <PageLayout>
      <div className="container mx-auto px-6 py-32 flex flex-col items-center justify-center min-h-[70vh]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl"
        >
          <div className="mb-8">
            <h1 className="mb-4 text-9xl font-bold text-primary">404</h1>
            <div className="h-1 w-24 bg-gradient-to-r from-primary to-accent mx-auto" />
          </div>

          <h2 className="mb-4 text-4xl font-bold text-foreground md:text-5xl">
            Page Not Found
          </h2>

          <p className="mb-8 text-lg text-muted-foreground leading-relaxed">
            We couldn't find the page you're looking for. It might have been moved or deleted, 
            or perhaps there's a typo in the URL.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-8 font-semibold"
            >
              <Link href="/">Go Home</Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-border h-12 px-8 font-semibold"
            >
              <Link href="/portfolio">View Portfolio</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </PageLayout>
  );
}
