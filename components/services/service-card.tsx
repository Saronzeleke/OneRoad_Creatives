'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Clock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';

interface ServiceCardProps {
  service: any;
  index: number;
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  const image = service.image || '/images/wedding.jpg';
  const duration = service.duration_minutes;
  const [price, setPrice] = useState<number | null>(service.price || null);
  const [loading, setLoading] = useState(true);

  // Fetch price from database if not provided
  useEffect(() => {
    if (service.price) {
      setLoading(false);
      return;
    }

    const fetchPrice = async () => {
      try {
        const response = await fetch('/api/pricing');
        if (response.ok) {
          const { data } = await response.json();
          const pricingMap = data.reduce((map: any, item: any) => {
            map[item.service_name] = item.base_price;
            return map;
          }, {});
          setPrice(pricingMap[service.name] || null);
        }
      } catch (error) {
        console.error('Failed to fetch pricing:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPrice();
  }, [service.name, service.price]);
  const name = service.name;
  const description = service.description;

  // Split description into lines for staggered animation
  const descriptionLines: string[] = description ? description.split('—').map((line: string) => line.trim()) : [];

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        delay: index * 0.15,
      },
    },
  };

  const descriptionVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i: any) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: index * 0.15 + 0.25 + i * 0.12,
        duration: 0.6,
      },
    }),
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className="group relative overflow-hidden rounded-2xl h-full"
    >
      {/* Card Container */}
      <div className="card-luxury overflow-hidden h-full flex flex-col bg-background/50 border border-border/40 hover:border-primary/60 transition-colors duration-300">
        
        {/* Image with overlay */}
        <motion.div
          className="relative aspect-[4/3] overflow-hidden bg-muted flex-shrink-0"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src={image}
            alt={name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            loading={index === 0 ? 'eager' : 'lazy'}
            className="object-cover w-full h-full"
          />
          
          {/* Dark gradient overlay */}
          <motion.div 
            className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/20"
            initial={{ opacity: 0.7 }}
            whileHover={{ opacity: 0.6 }}
            transition={{ duration: 0.4 }}
          />

          {/* Duration badge - Animated slide in from left */}
          {duration && (
            <motion.div
              className="absolute bottom-4 left-4 z-10"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 + 0.2, duration: 0.6, ease: 'easeOut' }}
              whileHover={{ x: 4 }}
            >
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 backdrop-blur-lg border border-primary/40 hover:border-primary/80 transition-colors">
                <Clock className="h-4 w-4 text-primary" />
                <span className="text-xs font-bold text-primary uppercase tracking-wide">{duration >= 60 ? `${Math.round(duration / 60)}h` : `${duration}min`}</span>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Content Section */}
        <div className="flex flex-col flex-1 p-7">
          {/* Service Name - Animated slide down */}
          <motion.h3
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 + 0.1, duration: 0.5 }}
            className="mb-4 text-2xl font-bold text-foreground tracking-tight leading-snug"
          >
            {name}
          </motion.h3>

          {/* Description - Animated lines sliding in */}
          {description && (
            <motion.div className="mb-6 flex-1 space-y-3">
              {descriptionLines.map((line: string, i: number) => (
                <motion.p
                  key={i}
                  custom={i}
                  variants={descriptionVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className={`leading-relaxed ${
                    i === 0 
                      ? 'text-sm font-medium text-foreground bg-gradient-to-r from-primary/40 to-transparent px-3 py-2 rounded-lg border-l-2 border-primary/60' 
                      : 'text-sm text-muted-foreground/90'
                  }`}
                >
                  {i === 0 && <span className="text-primary font-bold">→ </span>}
                  {line}
                </motion.p>
              ))}
            </motion.div>
          )}

          {/* Divider - Animated expand */}
          <motion.div
            className="h-px bg-gradient-to-r from-transparent via-border/80 to-transparent mb-5"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 + 0.35, duration: 0.7 }}
          />

          {/* Price & CTA - Animated slide up */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 + 0.45, duration: 0.6 }}
          >
            <div className="flex items-end justify-between gap-3 mb-5">
              {price ? (
                <div className="flex flex-col">
                  <motion.span 
                    className="text-xs text-muted-foreground/70 uppercase tracking-widest font-semibold"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 + 0.5 }}
                  >
                    Starting at
                  </motion.span>
                  <motion.span 
                    className="text-3xl font-bold text-gradient"
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 + 0.55, type: 'spring', stiffness: 100 }}
                  >
                    ${price}
                  </motion.span>
                </div>
              ) : loading ? (
                <div className="flex flex-col gap-2 flex-1">
                  <div className="h-4 bg-gradient-to-r from-muted via-primary/10 to-muted rounded animate-pulse w-24" />
                  <div className="h-8 bg-gradient-to-r from-muted via-primary/10 to-muted rounded animate-pulse w-32" />
                </div>
              ) : (
                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground/70 uppercase tracking-widest font-semibold mb-1">
                    Custom Projects
                  </span>
                  <span className="text-sm font-medium text-primary">Let's Create Together</span>
                </div>
              )}
            </div>

            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2 }}
            >
              <Button
                asChild
                className="w-full bg-gradient-to-r from-primary to-primary/80 text-primary-foreground hover:shadow-glow-primary transition-all duration-300 h-12 text-sm font-bold uppercase tracking-widest group/btn"
              >
                <Link href={`/book?service=${encodeURIComponent(name)}`} className="flex items-center justify-between px-4">
                  <span>Book Now</span>
                  <motion.span
                    className="inline-block ml-2"
                    whileHover={{ x: 6, rotate: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ArrowRight className="h-4 w-4" />
                  </motion.span>
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Animated glow border on hover */}
      <motion.div
        className="absolute inset-0 rounded-2xl border-2 border-primary/0 pointer-events-none shadow-none"
        whileHover={{ 
          borderColor: 'rgba(245, 166, 35, 0.4)',
          boxShadow: '0 0 40px rgba(245, 166, 35, 0.25), inset 0 0 20px rgba(245, 166, 35, 0.08)'
        }}
        transition={{ duration: 0.4 }}
      />
    </motion.div>
  );
}
