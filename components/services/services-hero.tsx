'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function ServicesHero() {
  const benefits = [
    {
      title: 'Premium Quality',
      desc: 'Exceptional visuals',
      icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    },
    {
      title: 'Creative Team',
      desc: 'Experienced professionals',
      icon: 'M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4',
    },
    {
      title: 'Timely Delivery',
      desc: 'On your schedule',
      icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    },
    {
      title: 'Trusted Partner',
      desc: 'For your special moments',
      icon: 'M14 10h4.764a2 2 0 011.789 2.894l-3.646 7.23a2 2 0 01-1.789 1.106H2a2 2 0 01-2-2V8a2 2 0 012-2h15.25a2 2 0 012 2v4',
    },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-background">
      {/* Background Image with Premium Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/Events/event6.jpg"
          alt="Premium production - OneRoad Creatives"
          fill
          className="object-cover object-center w-full h-full"
          priority
          quality={95}
        />
        {/* Premium overlays using theme background color */}
        <div className="absolute inset-0 cinematic-overlay" />
      </div>

      {/* Content - Optimized for first viewport visibility */}
      <div className="relative z-10 w-full px-6 sm:px-8 md:px-12 lg:px-16 py-12 md:py-16">
        <div className="container mx-auto max-w-6xl w-full">
          
          {/* Hero Content - Centered, Compact for viewport fit */}
          <div className="max-w-4xl mx-auto text-center mb-10 md:mb-14">
            
            {/* Eyebrow Label */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-4 md:mb-6"
            >
              <span className="label-eyebrow">
                Photography · Film · Creative Production
              </span>
            </motion.div>

            {/* Headline - Slightly smaller for viewport fit */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-semibold text-foreground mb-3 md:mb-4 leading-tight"
            >
              We Bring Every Story to <span className="text-primary">Life</span>.
            </motion.h1>

            {/* Description - Shorter for viewport fit */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-sm md:text-base text-foreground/80 mb-6 md:mb-8 max-w-2xl mx-auto leading-relaxed"
            >
              Elevated photography and cinema. We turn your vision into timeless visual experiences.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-3 items-center justify-center"
            >
              {/* Primary CTA */}
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 h-10 px-6 md:h-11 md:px-8 text-xs font-bold uppercase tracking-wider rounded-lg group"
              >
                <Link href="#services-grid" className="flex items-center gap-2">
                  Explore Services
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              
              {/* Secondary CTA */}
              <Button
                size="lg"
                variant="outline"
                className="border-foreground/40 text-foreground bg-foreground/10 hover:bg-foreground/20 hover:border-foreground/60 backdrop-blur-sm h-10 px-6 md:h-11 md:px-8 text-xs font-bold uppercase tracking-wider rounded-lg transition-all duration-300"
                onClick={() => {
                  const element = document.getElementById('services-grid');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Showreel
              </Button>
            </motion.div>
          </div>

          {/* Benefits Grid - PREMIUM ANIMATIONS, VISIBLE ON FIRST SIGHT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="border-t border-foreground/15 pt-8 md:pt-10"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
              {benefits.map((benefit, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.7 + idx * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="flex flex-col items-center md:items-start gap-3 md:gap-4 group cursor-default"
                >
                  {/* Icon - Premium Animations */}
                  <motion.div
                    className="flex items-center justify-center h-10 w-10 md:h-14 md:w-14 rounded-full bg-primary/20 border border-primary/50 relative overflow-hidden"
                    whileHover={{ scale: 1.1 }}
                    animate={{
                      y: [0, -3, 0],
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: idx * 0.2,
                    }}
                  >
                    {/* Icon Glow on Hover */}
                    <motion.div
                      className="absolute inset-0 bg-primary/10 rounded-full"
                      initial={{ scale: 1, opacity: 0 }}
                      whileHover={{ scale: 1.5, opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                    
                    <svg
                      className="h-5 w-5 md:h-7 md:w-7 text-primary relative z-10"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d={benefit.icon}
                      />
                    </svg>
                  </motion.div>
                  
                  {/* Text - Stagger Animation */}
                  <motion.div
                    className="text-center md:text-left"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 + idx * 0.1, duration: 0.5 }}
                  >
                    <motion.h4
                      className="text-sm md:text-base font-semibold text-white leading-tight"
                      whileHover={{ color: "rgb(245, 166, 35)" }}
                      transition={{ duration: 0.2 }}
                    >
                      {benefit.title}
                    </motion.h4>
                    <motion.p
                      className="text-xs md:text-sm text-foreground/70 mt-1.5 leading-relaxed"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.9 + idx * 0.1, duration: 0.5 }}
                    >
                      {benefit.desc}
                    </motion.p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
