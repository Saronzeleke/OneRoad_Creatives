'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function ServicesCTA() {
  return (
    <section className="py-12 md:py-16 bg-background relative w-full border-t border-border/50">
      <div className="w-full px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Ready to Create Something Unforgettable?</h2>
          <p className="text-base md:text-lg text-muted-foreground mb-8 leading-relaxed">
            Explore packages or discuss a custom project tailored to your vision.
          </p>

          <div className="flex flex-col md:flex-row gap-3 justify-center">
            <Button asChild size="lg" className="h-12 px-8 text-xs font-bold uppercase tracking-widest">
              <Link href="/book">
                View Packages
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-12 px-8 text-xs font-bold uppercase tracking-widest"
            >
              <Link href="/contact">
                Custom Project
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
