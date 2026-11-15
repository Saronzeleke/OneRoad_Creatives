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
        duration: 0.6,
        delay: index * 0.12,
        ease: 'easeOut' as const,
      },
    },
  };

  const starVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (i: number) => ({
      opacity: 1,
      scale: 1,
      transition: {
        delay: index * 0.12 + 0.15 + i * 0.05,
        duration: 0.4,
      },
    }),
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      className="group relative h-full"
    >
      {/* Card container with luxury styling */}
      <motion.div 
        className="card-luxury relative h-full overflow-hidden border border-border/40 p-8 bg-background/50"
        whileHover={{ 
          borderColor: 'rgba(245, 166, 35, 0.6)',
          y: -4,
        }}
        transition={{ duration: 0.3 }}
      >
        {/* Stars - Animated entrance */}
        {testimonial.rating && testimonial.rating > 0 && (
          <div className="mb-4 flex gap-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={starVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <Star
                  className={`h-4 w-4 transition-all ${
                    i < (testimonial.rating || 0)
                      ? 'fill-primary text-primary'
                      : 'text-muted-foreground/30'
                  }`}
                />
              </motion.div>
            ))}
          </div>
        )}

        {/* Testimonial text - Animated fade in */}
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.12 + 0.25, duration: 0.6 }}
          className="mb-6 text-base leading-relaxed text-foreground italic line-clamp-6"
        >
          "{testimonial.testimonial_text}"
        </motion.p>

        {/* Client info - Animated slide up */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.12 + 0.35, duration: 0.6 }}
          className="flex items-center gap-4"
        >
          {testimonial.client_photo_path ? (
            <motion.div 
              className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-full border border-primary/30 group-hover:border-primary/60 transition-colors"
              whileHover={{ scale: 1.1 }}
            >
              <Image
                src={testimonial.client_photo_path}
                alt={testimonial.client_name}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover"
              />
            </motion.div>
          ) : (
            <motion.div 
              className="h-12 w-12 flex-shrink-0 rounded-full border border-primary/30 bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center group-hover:border-primary/60 transition-colors"
              whileHover={{ scale: 1.1 }}
            >
              <span className="text-sm font-semibold text-primary">
                {testimonial.client_name.charAt(0)}
              </span>
            </motion.div>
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
        </motion.div>

        {/* Featured badge - Animated pop in */}
        {testimonial.featured && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.12 + 0.4, type: 'spring', stiffness: 200 }}
            className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full bg-primary/20 px-3 py-1 border border-primary/40 group-hover:border-primary/60 transition-colors"
          >
            <Star className="h-3.5 w-3.5 fill-primary text-primary" />
            <span className="text-xs font-semibold text-primary">Featured</span>
          </motion.div>
        )}

        {/* Hover glow effect */}
        <motion.div
          className="absolute inset-0 rounded-2xl border-2 border-primary/0 pointer-events-none"
          whileHover={{ borderColor: 'rgba(245, 166, 35, 0.3)' }}
          transition={{ duration: 0.4 }}
        />
      </motion.div>
    </motion.div>
  );
}
