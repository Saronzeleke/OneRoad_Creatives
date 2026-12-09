'use client';

import { PageLayout } from '@/components/layout/page-layout';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { HandshakeIcon, Users, Sparkles, Headphones } from 'lucide-react';

interface Collaborator {
  id: string;
  company_name: string;
  logo_path: string;
  sort_order: number;
}

const DEFAULT_COLLABORATORS: Collaborator[] = [
  {
    id: '5',
    company_name: 'Dega Water',
    logo_path: '/images/collaborators/dega water logo.jpg',
    sort_order: 0,
  },
  {
    id: '2',
    company_name: 'Ethiopian Airlines',
    logo_path: '/images/collaborators/ethiopian air lines.jpg',
    sort_order: 1,
  },
  {
    id: '3',
    company_name: 'Aman Properties',
    logo_path: '/images/collaborators/aman properties logo.png',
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
  const [displayCollaborators, setDisplayCollaborators] = useState<Collaborator[]>(DEFAULT_COLLABORATORS);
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

  const collaborators = displayCollaborators.sort((a, b) => a.sort_order - b.sort_order);

  return (
    <PageLayout>
      {/* Hero Section  */}
      <section className="relative py-28 md:py-48 overflow-hidden bg-background">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/Events/event6.jpg"
            alt="Premium creative partnership and production collaboration"
            fill
            className="object-cover object-center"
            priority
            quality={95}
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 100vw, 100vw"
          />
          {/* Sophisticated overlays - Less heavy, more elegant */}
          <div className="absolute inset-0 bg-black/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-black/40 to-transparent" />
          
          {/* Animated gradient accent overlay */}
          <motion.div
            className="absolute inset-0"
            animate={{
              background: [
                'radial-gradient(circle at 20% 50%, rgba(245, 166, 35, 0.08) 0%, transparent 50%)',
                'radial-gradient(circle at 80% 50%, rgba(245, 166, 35, 0.08) 0%, transparent 50%)',
                'radial-gradient(circle at 20% 50%, rgba(245, 166, 35, 0.08) 0%, transparent 50%)',
              ],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
        
        {/* Content */}
        <div className="container mx-auto px-6 relative z-10 text-center">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 md:mb-12"
          >
            <span className="inline-block text-xs sm:text-sm uppercase tracking-[5px] text-primary font-bold relative">
              <motion.span
                className="absolute -left-6 top-1/2 -translate-y-1/2 h-0.5 w-4 bg-gradient-to-r from-primary/0 to-primary"
                initial={{ width: 0 }}
                animate={{ width: 16 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              />
              Our Partners
              <motion.span
                className="absolute -right-6 top-1/2 -translate-y-1/2 h-0.5 w-4 bg-gradient-to-l from-primary/0 to-primary"
                initial={{ width: 0 }}
                animate={{ width: 16 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              />
            </span>
          </motion.div>

          {/* Main Headline  */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mb-6 md:mb-10"
          >
            <h1 className="text-6xl sm:text-7xl md:text-8xl font-bold tracking-tight text-foreground leading-[1.0] mb-4">
              Collaborating<br />
              <motion.span
                className="text-primary inline-block"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                with Visionary
              </motion.span>
              <br />
              <span className="relative inline-block">
                Brands
                <motion.div
                  className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary to-primary/0"
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                />
              </span>
            </h1>
          </motion.div>

          {/* Supporting Text */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-3xl mx-auto"
          >
            <p className="text-lg md:text-2xl text-foreground/90 leading-relaxed font-light">
              We partner with industry leaders to create <span className="text-primary font-semibold">award-winning content</span>. Together, we transform visions into <span className="text-primary font-semibold">cinematic realities</span>.
            </p>
          </motion.div>

          {/* CTA Button in Hero */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-10 md:mt-14 flex flex-col sm:flex-row gap-4 items-center justify-center"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                asChild
                className="bg-primary text-primary-foreground hover:bg-primary/90 h-13 px-9 text-xs md:text-sm font-bold uppercase tracking-widest rounded-lg group transition-all duration-300 shadow-lg hover:shadow-primary/40"
              >
                <Link href="#partners-logo-grid" className="flex items-center gap-2">
                  Explore Partnerships
                  <motion.span
                    className="inline-block"
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </motion.span>
                </Link>
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                asChild
                variant="outline"
                className="border-foreground/40 text-foreground bg-foreground/5 hover:bg-foreground/10 hover:border-foreground/60 h-13 px-9 text-xs md:text-sm font-bold uppercase tracking-widest rounded-lg transition-all duration-300"
              >
                <Link href="/contact">Get in Touch</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator - Subtle, elegant */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-xs uppercase tracking-widest text-foreground/40 font-semibold">Scroll</span>
            <motion.svg
              className="w-5 h-5 text-primary"
              fill="none"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </motion.svg>
          </motion.div>
        </motion.div>
      </section>

      {/* Logo Grid - Premium */}
      <section className="py-24 md:py-40 bg-background relative" id="partners-logo-grid">
        <div className="container mx-auto px-6">
          {/* Section Header */}
          <div className="text-center mb-16 md:mb-24">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-4"
            >
              <span className="inline-block text-xs sm:text-sm uppercase tracking-[4px] text-primary font-bold">Our Partners</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-6xl font-bold text-foreground mb-6"
            >
              Trusted by <span className="text-primary">Leading Brands</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed"
            >
              From innovative startups to established corporations, these exceptional partners collaborate with us to create award-winning creative experiences. Every partnership drives excellence.
            </motion.p>
          </div>

          {/* Logo Grid wrapper with centering */}
          <div className="flex justify-center">
            <motion.div
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8 md:gap-10 w-full max-w-6xl"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {collaborators.map((collaborator, index) => (
                <motion.div
                  key={collaborator.id}
                  initial={{ opacity: 0, scale: 0.85, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{
                    delay: index * 0.06,
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group"
                >
                  {/* Premium Card Container */}
                  <motion.div
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="h-full"
                  >
                    <div className="relative aspect-square rounded-2xl border border-primary/60 bg-gradient-to-br from-primary/25 via-background to-primary/10 backdrop-blur-xl flex items-center justify-center overflow-hidden transition-all duration-300 group-hover:border-primary/90 group-hover:shadow-2xl group-hover:shadow-primary/60 shadow-xl shadow-primary/30">
                      {/* Background animated glow on hover */}
                      <motion.div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                        style={{
                          background: 'radial-gradient(circle at center, rgba(245, 166, 35, 0.5), transparent 70%)',
                        }}
                      />

                      {/* Premium grid pattern overlay */}
                      <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{
                        backgroundImage: 'linear-gradient(0deg, rgba(245, 166, 35, 1) 1px, transparent 1px), linear-gradient(90deg, rgba(245, 166, 35, 1) 1px, transparent 1px)',
                        backgroundSize: '20px 20px'
                      }} />
                      
                      {/* Quality enhancement overlay */}
                      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-white rounded-2xl" />

                      {/* Logo Container */}
                      <div className="relative w-full h-full flex items-center justify-center p-6 md:p-7">
                        <Image
                          src={collaborator.logo_path}
                          alt={`${collaborator.company_name} - Partner with OneRod Creatives`}
                          width={240}
                          height={160}
                          className="object-contain opacity-95 group-hover:opacity-100 transition-opacity duration-300 max-w-[85%] max-h-[85%] drop-shadow-lg filter brightness-100 saturate-110"
                          priority={index < 6}
                          quality={100}
                          unoptimized={false}
                        />
                      </div>

                      {/* Border glow effect */}
                      <motion.div
                        className="absolute inset-0 rounded-xl border border-primary/0 pointer-events-none"
                        whileHover={{ borderColor: 'rgba(245, 166, 35, 0.6)' }}
                        transition={{ duration: 0.25 }}
                      />
                    </div>

                    {/* Company Name - Premium Typography */}
                    <motion.p
                      initial={{ opacity: 0, y: 5 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.06 + 0.15 }}
                      className="mt-3 md:mt-4 text-xs md:text-sm font-semibold text-foreground text-center truncate group-hover:text-primary transition-colors duration-300"
                    >
                      {collaborator.company_name}
                    </motion.p>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
      {/* CTA Section - Premium */}
      <section className="py-16 md:py-28 relative px-6">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative overflow-hidden rounded-2xl border border-primary/40 bg-gradient-to-br from-primary/10 via-background to-background p-10 md:p-16"
          >
            {/* Background accent */}
            <div className="absolute inset-0 opacity-50 pointer-events-none">
              <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
            </div>

            <div className="relative z-10 text-center">
              {/* Icon */}
              <motion.div
                initial={{ scale: 0, rotate: -20 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1, duration: 0.5, type: 'spring', stiffness: 120 }}
                className="flex justify-center mb-8 md:mb-10"
              >
                <div className="p-4 md:p-5 rounded-full bg-primary/15 border border-primary/40">
                  <HandshakeIcon className="h-7 md:h-9 w-7 md:w-9 text-primary" />
                </div>
              </motion.div>

              {/* Content */}
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15, duration: 0.6 }}
                className="text-3xl md:text-5xl font-bold text-foreground mb-4 md:mb-6"
              >
                Let's Create Together
              </motion.h2>
              
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-base md:text-lg text-muted-foreground mb-10 md:mb-12 leading-relaxed"
              >
                Have a project in mind? Let's discuss how we can bring your vision to life with cinematic excellence.
              </motion.p>

              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Button 
                  asChild 
                  className="bg-primary text-primary-foreground hover:bg-primary/90 h-13 px-10 text-xs md:text-sm font-bold uppercase tracking-widest shadow-lg hover:shadow-primary/40 transition-all duration-300 rounded-lg group"
                >
                  <Link href="/contact" className="flex items-center gap-2">
                    Start a Partnership
                    <motion.span
                      className="inline-block"
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.2 }}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </motion.span>
                  </Link>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
