'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { TestimonialCard } from './testimonial-card';
import type { Database } from '@/types/database';

type DbTestimonial = Database['public']['Tables']['testimonials']['Row'];

interface TestimonialsSectionProps {
  testimonials: DbTestimonial[];
  title?: string;
  description?: string;
  featured?: boolean;
  maxCards?: number;
}

export function TestimonialsSection({
  testimonials,
  title = 'What Our Clients Say',
  description = "Trusted by photographers and brands worldwide. Here's what our clients have to say about working with us.",
  featured = false,
  maxCards = featured ? 3 : undefined,
}: TestimonialsSectionProps) {
  const displayTestimonials = maxCards ? testimonials.slice(0, maxCards) : testimonials;

  if (displayTestimonials.length === 0) {
    return (
      <section className="py-20 px-6 md:py-32">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="rounded-lg border border-border/30 bg-muted/30 p-12">
            <p className="text-muted-foreground">No testimonials available yet.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative py-20 md:py-32 px-6 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-background pointer-events-none" />

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-primary/10 border border-primary/30">
            <Star className="h-3.5 w-3.5 text-primary" />
            <span className="text-sm font-semibold text-primary">Client Reviews</span>
          </div>

          <h2 className="mb-6 text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            {title}
          </h2>

          <p className="max-w-2xl mx-auto text-lg text-muted-foreground leading-relaxed">
            {description}
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid gap-6 md:gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {displayTestimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
              index={index}
            />
          ))}
        </div>

        {/* View All CTA for featured */}
        {featured && testimonials.length > maxCards! && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mt-12 text-center"
          >
            <a
              href="/testimonials"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-primary/30 bg-primary/10 hover:bg-primary/20 text-primary font-semibold transition-colors duration-300"
            >
              View All Testimonials
              <span>→</span>
            </a>
          </motion.div>
        )}
      </div>
    </section>
  );
}
