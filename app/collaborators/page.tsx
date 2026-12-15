'use client';

import { PageLayout } from '@/components/layout/page-layout';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { HandshakeIcon, Users, Sparkles, Zap } from 'lucide-react';

interface Collaborator {
  id: string;
  company_name: string;
  logo_path: string;
  sort_order: number;
}

const DEFAULT_COLLABORATORS: Collaborator[] = [
  {
    id: '5',
    company_name: 'Ethiopian Airlines',
    logo_path: '/images/collaborators/ethiopian air lines.jpg',
    sort_order: 0,
  },
  {
    id: '2',
    company_name: 'Aman Properties',
    logo_path: '/images/collaborators/aman properties logo.png',
    sort_order: 1,
  },
  {
    id: '3',
    company_name: 'Dega Water',
    logo_path: '/images/collaborators/dega water logo.jpg',
    sort_order: 2,
  },
  {
    id: '1',
    company_name: 'ACSIS',
    logo_path: '/images/collaborators/acsis logo.jpg',
    sort_order: 3,
  },
  {
    id: '8',
    company_name: 'WOW Burger',
    logo_path: '/images/collaborators/wow burger logo.png',
    sort_order: 4,
  },
  {
    id: '9',
    company_name: 'Kerezhi Leather',
    logo_path: '/images/collaborators/kerezhi leather logo.png',
    sort_order: 5,
  },
  {
    id: '4',
    company_name: 'CBE',
    logo_path: '/images/collaborators/cbe logo.jpg',
    sort_order: 6,
  },
  {
    id: '10',
    company_name: 'Dema Hope Real Estate',
    logo_path: '/images/collaborators/dema hope realstate.jpg',
    sort_order: 7,
  },
  {
    id: '6',
    company_name: 'Compass',
    logo_path: '/images/collaborators/compass.jpg',
    sort_order: 8,
  },
  {
    id: '11',
    company_name: 'Mon Real Estate',
    logo_path: '/images/collaborators/mon realstate.jpg',
    sort_order: 9,
  },
  {
    id: '7',
    company_name: 'Yango',
    logo_path: '/images/collaborators/yango logo.png',
    sort_order: 10,
  },
];

export default function CollaboratorsPage() {
  const [displayCollaborators, setDisplayCollaborators] =
    useState<Collaborator[]>(DEFAULT_COLLABORATORS);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCollaborators = async () => {
      try {
        const response = await fetch('/api/collaborators', {
          headers: {
            'Cache-Control': 'public, max-age=3600',
          },
        });
        if (response.ok) {
          const data = await response.json();
          if (data.success && data.data?.length > 0) {
            setDisplayCollaborators(data.data);
          }
        }
      } catch (error) {
        console.error('Failed to fetch collaborators:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCollaborators();
  }, []);

  const collaborators = displayCollaborators.sort(
    (a, b) => a.sort_order - b.sort_order
  );

  return (
    <PageLayout>
      {/* LOGO GRID */}
      <section
        id="partners"
        className="py-20 md:py-24 bg-background relative"
      >
        <div className="container mx-auto px-6">
          {/* Section Header */}
          <div className="text-center mb-12 md:mb-14">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="label-eyebrow"
            >
              Selected Partners
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="h2-serif mt-5"
            >
              Trusted by{' '}
              <span className="text-primary">Leading Brands</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="mt-4 body-text text-muted-foreground max-w-xl mx-auto"
            >
              Past partners who helped bring stories to life.
            </motion.p>
          </div>

          {/* Quieter logo grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-7 max-w-6xl mx-auto" role="region" aria-label="Partner company logos">
            {isLoading ? (
              // Loading skeleton grid
              Array.from({ length: 8 }).map((_, index) => (
                <div key={`skeleton-${index}`} className="relative aspect-[4/3] rounded-xl border border-border/50 bg-gradient-to-br from-card/70 to-card/40 flex items-center justify-center overflow-hidden shadow-sm">
                  <div className="absolute inset-0 bg-gradient-to-br from-muted via-muted/50 to-muted animate-pulse">
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent"
                      animate={{ x: ['-100%', '100%'] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </div>
                </div>
              ))
            ) : (
              collaborators.map((collaborator, index) => (
              <motion.div
                key={collaborator.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                whileHover={{ scale: 1.03, y: -6, rotate: 2 }}
                animate={{
                  rotate: [0, 1, -1, 0],
                  scale: [1, 1.01, 1],
                }}
                transition={{
                  default: {
                    delay: index * 0.04,
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                  },
                  rotate: { delay: 2, duration: 6, repeat: Infinity, ease: 'easeInOut' },
                  scale: { delay: 2, duration: 6, repeat: Infinity, ease: 'easeInOut' },
                }}
                className="group"
              >
                <div className="relative aspect-[4/3] rounded-xl border border-border/50 bg-gradient-to-br from-card/70 to-card/40 hover:border-primary/70 hover:bg-gradient-to-br hover:from-card/90 hover:to-card/50 transition-all duration-500 flex items-center justify-center overflow-hidden shadow-sm hover:shadow-lg hover:shadow-primary/30 group/card">
                  {/* Hover glow effect*/}
                  <div className="absolute inset-0 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 pointer-events-none" style={{ background: 'radial-gradient(circle at center, var(--primary)22, transparent 70%)' }} />
                  
                  <div className="relative w-full h-full flex items-center justify-center p-6 md:p-8">
                    <Image
                      src={collaborator.logo_path}
                      alt={`${collaborator.company_name} logo`}
                      width={220}
                      height={140}
                      loading="lazy"
                      className="object-contain max-w-[85%] max-h-[70%] opacity-85 group-hover:opacity-100 transition-opacity duration-500"
                      quality={90}
                    />
                  </div>
                </div>

                <motion.p 
                  initial={{ opacity: 0.7, y: 2 }}
                  whileInView={{ opacity: 0.7, y: 2 }}
                  whileHover={{ opacity: 1, y: -2, color: 'var(--primary)' }}
                  transition={{ type: 'spring', stiffness: 120, damping: 10 }}
                  className="mt-2.5 text-sm md:text-base font-medium text-muted-foreground text-center group-hover:text-primary transition-colors duration-500"
                >
                  {collaborator.company_name}
                </motion.p>
              </motion.div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION*/}
      <section className="py-16 md:py-20 bg-background relative">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-10 md:mb-12"
            >
              <h2 className="h2-serif mb-3">
                Why Brands Choose <span className="text-primary">OneRoad Creatives</span>
              </h2>
              <p className="body-text text-muted-foreground max-w-2xl mx-auto">
                Strategic partnerships built on excellence, innovation, and results.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8" role="region" aria-label="Partnership benefits">
              {[
                {
                  icon: Sparkles,
                  title: 'Cinematic Excellence',
                  desc: 'Award-winning production quality that elevates every brand story.',
                },
                {
                  icon: Users,
                  title: 'Strategic Partnership',
                  desc: 'Collaborative approach that aligns with your vision and goals.',
                },
                {
                  icon: Zap,
                  title: 'Proven Impact',
                  desc: 'Measurable results that drive engagement and brand growth.',
                },
              ].map((benefit, idx) => {
                const Icon = benefit.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.12, duration: 0.5 }}
                    className="group h-full"
                  >
                    <div className="relative p-7 md:p-8 rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/12 via-background to-primary/5 hover:border-primary/60 hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 h-full">
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.22),transparent_70%)] rounded-2xl" />

                      <div className="relative z-10">
                        <motion.div 
                          className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/15 border border-primary/40 group-hover:border-primary/60 group-hover:bg-primary/25 transition-all duration-300 mb-5"
                          whileHover={{ scale: 1.1, rotate: 5 }}
                        >
                          <Icon className="w-6 h-6 text-primary" />
                        </motion.div>
                        <h4 className="h4-sans text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                          {benefit.title}
                        </h4>
                        <p className="text-sm text-muted-foreground leading-relaxed group-hover:text-foreground/90 transition-all duration-500">
                          {benefit.desc}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative rounded-2xl border border-primary/20 bg-gradient-to-b from-primary/[0.07] to-transparent p-8 md:p-12 text-center overflow-hidden"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="relative z-10">
              <motion.div 
                className="inline-flex items-center justify-center w-14 h-14 rounded-full border border-primary/30 bg-primary/10 mb-8"
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1, duration: 0.6, type: 'spring', stiffness: 80 }}
                whileHover={{ scale: 1.1, rotate: 10 }}
              >
                <HandshakeIcon className="h-6 w-6 text-primary" />
              </motion.div>

              <h2 className="h1-hero mb-4 md:mb-5">
                Let&apos;s Create <span className="text-primary">Together</span>
              </h2>

              <p className="body-text text-muted-foreground max-w-xl mx-auto mb-10">
                Have a vision? Let&apos;s turn it into something cinematic.
              </p>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                <Button
                  asChild
                  className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground hover:from-primary/95 hover:to-primary/85 h-12 sm:h-13 px-10 text-xs font-semibold uppercase tracking-wider rounded-lg shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/40 transition-all duration-300"
                >
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Link href="/contact">Start a Partnership</Link>
                  </motion.div>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}