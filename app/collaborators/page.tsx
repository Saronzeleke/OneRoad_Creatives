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
      {/*HERO - SIDE BY SIDE LAYOUT */}
      <section className="relative py-20 lg:py-32 flex items-center justify-center overflow-hidden bg-background">
        {/* Dark Background Base */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-black/40 z-0" />

        {/* Premium Content Grid */}
        <div className="container mx-auto px-4 md:px-4 lg:px-6 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 lg:gap-10 items-center">
            {/* LEFT SIDE - PREMIUM IMAGE */}
            <motion.div
              initial={{ opacity: 0, x: -40, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative order-2 lg:order-1 w-full"
            >
              {/* Animated Rectangle Border - TOP & LEFT */}
              <svg
                className="absolute -top-4 -left-4 w-32 h-32 pointer-events-none"
                viewBox="0 0 128 128"
                xmlns="http://www.w3.org/2000/svg"
              >
                <motion.path
                  d="M 10 20 L 10 10 L 20 10"
                  stroke="url(#gradientGold)"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.2, delay: 0.3 }}
                />
                <motion.rect
                  x="8"
                  y="8"
                  width="40"
                  height="40"
                  stroke="url(#gradientGold)"
                  strokeWidth="1"
                  fill="none"
                  opacity={0.3}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 3, delay: 1.5, repeat: Infinity }}
                />
                <defs>
                  <linearGradient id="gradientGold" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="rgba(245, 166, 35, 0.8)" />
                    <stop offset="100%" stopColor="rgba(245, 166, 35, 0.3)" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Animated Rectangle Border - BOTTOM & RIGHT */}
              <svg
                className="absolute -bottom-4 -right-4 w-32 h-32 pointer-events-none"
                viewBox="0 0 128 128"
                xmlns="http://www.w3.org/2000/svg"
              >
                <motion.path
                  d="M 118 108 L 118 118 L 108 118"
                  stroke="url(#gradientGold2)"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.2, delay: 0.5 }}
                />
                <motion.rect
                  x="80"
                  y="80"
                  width="40"
                  height="40"
                  stroke="url(#gradientGold2)"
                  strokeWidth="1"
                  fill="none"
                  opacity={0.3}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 3, delay: 1.7, repeat: Infinity }}
                />
                <defs>
                  <linearGradient id="gradientGold2" x1="100%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="rgba(245, 166, 35, 0.8)" />
                    <stop offset="100%" stopColor="rgba(245, 166, 35, 0.3)" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Image Container with Premium Border */}
              <div className="relative rounded-xl md:rounded-2xl overflow-hidden border border-primary/30 shadow-lg md:shadow-2xl shadow-primary/20 group">
                {/* Premium Border Gradient Overlay */}
                <div className="absolute inset-0 rounded-xl md:rounded-2xl border border-gradient-to-br from-primary/60 via-primary/20 to-transparent pointer-events-none z-20" />

                {/* Image - Responsive sizing */}
                <div className="relative aspect-square md:aspect-auto md:w-full md:h-auto">
                  <Image
                    src="/images/teamphoto.jpg"
                    alt="OneRod Creatives team - Premium partnerships"
                    width={600}
                    height={700}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    priority
                    quality={100}
                  />
                </div>

                {/* Elegant Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(245,166,35,0.15),transparent_60%)] rounded-xl md:rounded-2xl" />
              </div>

              {/* Floating accent badge - responsive positioning */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-3 -left-3 md:-bottom-4 md:-left-4 z-30"
              >
                <div className="bg-primary/20 border border-primary/40 rounded-full px-4 md:px-6 py-2 md:py-3 backdrop-blur-lg">
                  <p className="text-xs font-semibold text-primary uppercase tracking-wider">
                    Premium Partnership
                  </p>
                </div>
              </motion.div>
            </motion.div>

            {/* RIGHT SIDE - TEXT CONTENT */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-center space-y-3 md:space-y-4 order-1 lg:order-2 pr-0 lg:pr-6"
            >
              {/* Headline - Premium Typography */}
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white leading-[1.1]"
              >
                We Build
                <br />
                <span className="text-primary">With the Best.</span>
              </motion.h1>

              {/* Subheading - Refined Typography */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="text-sm md:text-base text-white/70 leading-relaxed font-light max-w-md"
              >
                From Ethiopian Airlines to innovative local brands — we partner with visionaries who demand cinematic excellence.
              </motion.p>

              {/* CTAs - Premium Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-2 md:gap-3 pt-1 md:pt-2"
              >
                <Button
                  asChild
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 h-11 md:h-12 px-8 md:px-10 text-xs md:text-sm font-semibold tracking-wide rounded-lg shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/40 transition-all duration-300 w-fit"
                >
                  <Link href="#partners">Explore All Partners</Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border border-white/20 text-white bg-white/5 hover:bg-white/10 hover:border-white/40 h-11 md:h-12 px-8 md:px-10 text-xs md:text-sm font-semibold tracking-wide rounded-lg backdrop-blur-sm transition-all duration-300 w-fit"
                >
                  <Link href="/contact">Start Partnership</Link>
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* LOGO GRID*/}
      <section
        id="partners"
        className="py-24 md:py-36 bg-background relative"
      >
        <div className="container mx-auto px-6">
          {/* Section Header */}
          <div className="text-center mb-16 md:mb-20">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block text-xs uppercase tracking-[0.25em] text-primary font-semibold mb-4"
            >
              Selected Partners
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground"
            >
              Trusted by{' '}
              <span className="text-primary">Leading Brands</span>
            </motion.h2>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-7 md:gap-9 max-w-6xl mx-auto">
            {collaborators.map((collaborator, index) => (
              <motion.div
                key={collaborator.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  delay: index * 0.04,
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group"
              >
                <div className="relative aspect-square rounded-2xl border border-primary/40 bg-gradient-to-br from-primary/15 via-background to-primary/8 hover:border-primary/70 hover:shadow-2xl hover:shadow-primary/40 shadow-lg shadow-primary/20 transition-all duration-300 flex items-center justify-center overflow-hidden">
                  {/* Premium hover glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(245,166,35,0.2),transparent_70%)]" />

                  <div className="relative w-full h-full flex items-center justify-center p-7 md:p-9">
                    <Image
                      src={collaborator.logo_path}
                      alt={`${collaborator.company_name} logo`}
                      width={240}
                      height={160}
                      className="object-contain max-w-[80%] max-h-[75%] opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                      quality={100}
                    />
                  </div>
                </div>

                <p className="mt-3 text-xs md:text-sm font-medium text-muted-foreground text-center group-hover:text-primary transition-colors duration-300">
                  {collaborator.company_name}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION - TRUST & CREDIBILITY */}
      <section className="py-16 md:py-24 bg-background relative">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12 md:mb-16"
            >
              <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Why Brands Choose OneRod
              </h3>
              <p className="text-lg text-muted-foreground">
                Strategic partnerships built on excellence, innovation, and results.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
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
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="group"
                  >
                    <div className="relative p-7 md:p-8 rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/12 via-background to-primary/5 hover:border-primary/60 hover:shadow-lg hover:shadow-primary/25 transition-all duration-300">
                      {/* Hover glow */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-[radial-gradient(circle_at_top_right,rgba(245,166,35,0.15),transparent_60%)] rounded-2xl" />

                      <div className="relative z-10">
                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/15 border border-primary/40 group-hover:border-primary/60 group-hover:bg-primary/20 transition-all duration-300 mb-5">
                          <Icon className="w-6 h-6 text-primary" />
                        </div>
                        <h4 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                          {benefit.title}
                        </h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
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
      <section className="py-20 md:py-28 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative rounded-2xl border border-primary/20 bg-gradient-to-b from-primary/[0.07] to-transparent p-10 md:p-16 text-center overflow-hidden"
          >
            {/* Soft background glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full border border-primary/30 bg-primary/10 mb-8">
                <HandshakeIcon className="h-6 w-6 text-primary" />
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-5">
                Let&apos;s Create Together
              </h2>

              <p className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
                Have a vision? Let&apos;s turn it into something cinematic.
              </p>

              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-10 text-sm font-semibold tracking-wide rounded-md shadow-lg hover:shadow-primary/30 transition-all"
              >
                <Link href="/contact">Start a Partnership →</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
