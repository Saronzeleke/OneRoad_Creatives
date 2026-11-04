'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import Image from 'next/image';
import type { Database } from '@/types/database';

type DbTestimonial = Database['public']['Tables']['testimonials']['Row'];

interface TestimonialCardProps {
  testimonial: DbTestimonial;
  index?: number;
}

export function TestimonialCard({ testimonial, index = 0 }: TestimonialCardProps) {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut' as const,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      transition={{ delay: index * 0.1 }}
      className="group relative h-full"
    >
      {/* Card background with gradient */}
      <div className="relative h-full rounded-lg border border-border/30 bg-gradient-to-br from-muted/50 to-muted/30 p-8 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:bg-gradient-to-br hover:from-muted/70 hover:to-muted/50">
        {/* Stars */}
        {testimonial.rating && testimonial.rating > 0 && (
          <div className="mb-4 flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < (testimonial.rating || 0)
                    ? 'fill-yellow-500 text-yellow-500'
                    : 'text-muted-foreground/30'
                }`}
              />
            ))}
          </div>
        )}

        {/* Testimonial text */}
        <p className="mb-6 text-base leading-relaxed text-foreground/80 italic line-clamp-6">
          "{testimonial.testimonial_text}"
        </p>

        {/* Client info */}
        <div className="flex items-center gap-4">
          {testimonial.client_photo_path ? (
            <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-full border border-border/30">
              <Image
                src={testimonial.client_photo_path}
                alt={testimonial.client_name}
                fill
                className="object-cover"
              />
            </div>
          ) : (
            <div className="h-12 w-12 flex-shrink-0 rounded-full border border-border/30 bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
              <span className="text-sm font-semibold text-primary">
                {testimonial.client_name.charAt(0)}
              </span>
            </div>
          )}

          <div className="min-w-0">
            <div className="font-semibold text-foreground text-sm truncate">
              {testimonial.client_name}
            </div>
            {(testimonial.client_title || testimonial.client_company) && (
              <div className="text-xs text-muted-foreground truncate">
                {testimonial.client_title}
                {testimonial.client_title && testimonial.client_company && ' • '}
                {testimonial.client_company}
              </div>
            )}
          </div>
        </div>

        {/* Featured badge */}
        {testimonial.featured && (
          <div className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full bg-primary/20 px-3 py-1 border border-primary/30">
            <Star className="h-3.5 w-3.5 fill-primary text-primary" />
            <span className="text-xs font-semibold text-primary">Featured</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
