'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CustomProjectsCTA() {
  return (
    <section className="py-16 md:py-24 bg-background border-t border-border/60">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="container mx-auto px-6"
      >
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Custom Projects</h3>
          <p className="text-muted-foreground mb-8">
            Need something unique? We specialize in custom solutions tailored to your specific vision and requirements.
          </p>
          <Button asChild variant="outline" size="lg" className="h-12 px-8 text-sm font-bold uppercase tracking-widest">
            <Link href="/contact">
              Let's Discuss Your Vision
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
