'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Edit, Trash2, Plus, Star } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import type { Database } from '@/types/database';

type DbTestimonial = Database['public']['Tables']['testimonials']['Row'];

interface TestimonialsListProps {
  testimonials: DbTestimonial[];
  onAdd?: () => void;
  onEdit?: (testimonial: DbTestimonial) => void;
  onDelete?: (id: string) => void;
}

export function TestimonialsList({
  testimonials,
  onAdd,
  onEdit,
  onDelete,
}: TestimonialsListProps) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this testimonial?')) return;
    setLoading(true);
    try {
      onDelete?.(id);
    } finally {
      setLoading(false);
    }
  };

  if (testimonials.length === 0) {
    return (
      <div className="rounded-lg border border-border/30 bg-muted/30 p-12 text-center">
        <AlertCircle className="h-8 w-8 text-muted-foreground/50 mx-auto mb-3" />
        <p className="text-muted-foreground mb-4">No testimonials added yet.</p>
        {onAdd && (
          <Button onClick={onAdd} size="sm" className="gap-2">
            <Plus className="h-4 w-4" />
            Add Testimonial
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold">Testimonials ({testimonials.length})</h3>
        {onAdd && (
          <Button onClick={onAdd} size="sm" className="gap-2" variant="outline">
            <Plus className="h-4 w-4" />
            Add
          </Button>
        )}
      </div>

      <div className="space-y-4">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: index * 0.05 }}
            className="rounded-lg border border-border/30 bg-muted/30 p-4 hover:border-primary/50 transition-colors"
          >
            <div className="flex items-start gap-4">
              {/* Client photo */}
              {testimonial.client_photo_path ? (
                <div className="relative h-10 w-10 rounded-full overflow-hidden flex-shrink-0 border border-border/30">
                  <Image
                    src={testimonial.client_photo_path}
                    alt={testimonial.client_name}
                    fill
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="h-10 w-10 rounded-full border border-border/30 bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-semibold text-primary">
                    {testimonial.client_name.charAt(0)}
                  </span>
                </div>
              )}

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-semibold text-foreground">
                    {testimonial.client_name}
                  </p>
                  {testimonial.featured && (
                    <Star className="h-3.5 w-3.5 fill-yellow-500 text-yellow-500" />
                  )}
                </div>

                {(testimonial.client_title || testimonial.client_company) && (
                  <p className="text-xs text-muted-foreground mb-2">
                    {testimonial.client_title}
                    {testimonial.client_title && testimonial.client_company && ' • '}
                    {testimonial.client_company}
                  </p>
                )}

                <p className="text-sm text-foreground/80 line-clamp-2 mb-3">
                  "{testimonial.testimonial_text}"
                </p>

                <div className="flex items-center gap-2">
                  {testimonial.rating && testimonial.rating > 0 && (
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3 w-3 ${
                            i < (testimonial.rating || 0)
                              ? 'fill-yellow-500 text-yellow-500'
                              : 'text-muted-foreground/30'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                  {!testimonial.is_active && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-muted text-muted-foreground border border-border/30">
                      Inactive
                    </span>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 flex-shrink-0">
                {onEdit && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onEdit(testimonial)}
                    className="h-8 w-8 p-0"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                )}
                {onDelete && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDelete(testimonial.id)}
                    disabled={loading}
                    className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
