'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ServiceCardProps {
  service: any;
  index: number;
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  const image = service.image || '/images/wedding.jpg';
  const price = service.price;
  const duration = service.duration_minutes;
  const name = service.name;
  const description = service.description;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="card-luxury group overflow-hidden flex flex-col hover:shadow-lg transition-all duration-300"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden flex-shrink-0 bg-muted">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-7">
        <motion.h3
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 + 0.1 }}
          className="mb-3 text-xl font-bold text-foreground tracking-tight"
        >
          {name}
        </motion.h3>

        {description && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 + 0.15 }}
            className="text-sm text-muted-foreground leading-relaxed flex-1 mb-6"
          >
            {description}
          </motion.p>
        )}

        {/* Price & Duration Section */}
        <div className="pt-6 border-t border-border/60">
          <div className="flex items-baseline gap-3 mb-5">
            {price ? (
              <>
                <span className="text-3xl font-bold text-foreground">${price}</span>
                {duration && (
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{duration >= 60 ? `${Math.round(duration / 60)}h` : `${duration}min`}</span>
                  </div>
                )}
              </>
            ) : (
              <span className="text-sm font-medium text-muted-foreground">Contact for pricing</span>
            )}
          </div>

          <Button
            asChild
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 h-11 text-sm font-semibold"
          >
            <Link href={`/book?service=${name}`}>
              Book This Service
            </Link>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
