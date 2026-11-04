'use client';

import { motion } from 'framer-motion';
import { Film, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function EmptyPortfolioState() {
  return (
    <section className="py-32 bg-muted">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          {/* Icon */}
          <motion.div
            className="mb-6 flex justify-center"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/15 border border-primary/30">
              <Film className="h-8 w-8 text-primary" />
            </div>
          </motion.div>

          {/* Heading */}
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            Portfolio Gallery Coming Soon
          </h2>

          {/* Description */}
          <p className="mb-8 text-lg text-muted-foreground leading-relaxed">
            We're currently curating our latest portfolio pieces. In the meantime, explore our services or reach out to discuss your project and view samples during a consultation.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-8 font-semibold"
            >
              <Link href="/services">
                Explore Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-border h-12 px-8 font-semibold"
            >
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>

          {/* Additional info */}
          <p className="mt-12 text-sm text-muted-foreground/70">
            Contact us at studio@oneroad.creative or call +251 93 115 3813 for custom portfolio samples.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
