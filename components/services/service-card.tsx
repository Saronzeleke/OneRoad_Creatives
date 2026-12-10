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
  const baseDelay = index * 0.1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay: baseDelay }}
      className="group relative overflow-hidden rounded-2xl h-full"
    >
      {/* Card Container - Premium border */}
      <div className="relative h-full flex flex-col bg-background border border-primary/20 hover:border-primary/50 rounded-2xl overflow-hidden transition-all duration-500 shadow-lg hover:shadow-2xl hover:shadow-primary/20">
        
        {/* Image Section */}
        <motion.div
          className="relative aspect-[4/3] overflow-hidden bg-muted flex-shrink-0"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src={image}
            alt={name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            loading={index === 0 ? 'eager' : 'lazy'}
            className="object-cover w-full h-full"
          />
          
          {/* Gradient overlay */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
            initial={{ opacity: 0.6 }}
            whileHover={{ opacity: 0.5 }}
            transition={{ duration: 0.3 }}
          />

          {/* Duration badge - Animated slide in */}
          {duration && (
            <motion.div
              className="absolute bottom-4 left-4 z-10"
              initial={{ opacity: 0, x: -30, scale: 0.9 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: baseDelay + 0.3, duration: 0.5, type: 'spring', stiffness: 100 }}
              whileHover={{ scale: 1.1, x: 4 }}
            >
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/40 hover:border-primary/80 transition-colors">
                <Clock className="h-4 w-4 text-primary" />
                <span className="text-xs font-semibold text-primary uppercase tracking-wide">
                  {duration >= 60 ? `${Math.round(duration / 60)}h` : `${duration}min`}
                </span>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Content Section */}
        <div className="flex flex-col flex-1 p-6 md:p-8">
          
          {/* Service Name - Slide down fade-in */}
          <motion.h3
            initial={{ opacity: 0, y: -15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: baseDelay + 0.15, duration: 0.6 }}
            whileHover={{ color: 'rgb(245, 166, 35)' }}
            className="h4-sans mb-3 leading-tight transition-colors duration-300 cursor-default"
          >
            {name}
          </motion.h3>

          {/* Description - Stagger fade-in */}
          {description && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: baseDelay + 0.25, duration: 0.6 }}
              className="body-small text-muted-foreground mb-6 flex-1 leading-relaxed"
            >
              {description}
            </motion.p>
          )}

          {/* Divider - Scale-in animation */}
          <motion.div
            className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent mb-6"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: baseDelay + 0.35, duration: 0.7, type: 'spring', stiffness: 80 }}
          />

          {/* Price & CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: baseDelay + 0.45, duration: 0.5 }}
            className="space-y-4"
          >
            {/* Price display - Scale and fade */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: baseDelay + 0.45, duration: 0.6, type: 'spring', stiffness: 100 }}
            >
              {price ? (
                <div className="flex flex-col">
                  <motion.span
                    className="label-eyebrow mb-1"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: baseDelay + 0.5 }}
                  >
                    Starting at
                  </motion.span>
                  <motion.span
                    className="text-3xl font-bold text-primary"
                    whileHover={{ scale: 1.05, color: 'rgb(255, 182, 32)' }}
                  >
                    ${price}
                  </motion.span>
                </div>
              ) : loading ? (
                <div className="h-12 bg-gradient-to-r from-muted via-primary/10 to-muted rounded animate-pulse" />
              ) : (
                <div className="flex flex-col">
                  <span className="label-eyebrow mb-1">Custom pricing</span>
                  <span className="text-sm font-medium text-primary">Let's discuss your project</span>
                </div>
              )}
            </motion.div>

            {/* CTA Button - Premium animations */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: baseDelay + 0.55, duration: 0.6 }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                asChild
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-11 text-xs font-bold uppercase tracking-widest rounded-lg transition-all duration-300 group/btn shadow-lg hover:shadow-xl hover:shadow-primary/30"
              >
                <Link href={`/book?service=${encodeURIComponent(name)}`} className="flex items-center justify-center gap-2 relative">
                  <span>Book Now</span>
                  <motion.span
                    className="inline-block"
                    initial={{ x: 0 }}
                    whileHover={{ x: 4 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 10 }}
                  >
                    <ArrowRight className="h-4 w-4" />
                  </motion.span>
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Hover glow effect - Premium shimmer */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        initial={{ boxShadow: '0 0 0px rgba(245, 166, 35, 0)' }}
        whileHover={{ boxShadow: '0 0 40px rgba(245, 166, 35, 0.25), inset 0 0 15px rgba(245, 166, 35, 0.1)' }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}
