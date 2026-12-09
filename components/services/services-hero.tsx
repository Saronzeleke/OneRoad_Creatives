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
    <section className="relative w-full overflow-hidden bg-background flex flex-col h-screen">
      {/* Background Image with Premium Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/Events/event6.jpg"
          alt="Premium production - OneRod Creatives"
          fill
          className="object-cover object-center w-full h-full"
          priority
          quality={95}
        />
        {/* Premium overlays using theme background color */}
        <div className="absolute inset-0 cinematic-overlay" />
      </div>

      {/* Content - Fits in viewport */}
      <div className="relative z-10 w-full px-6 sm:px-8 md:px-12 lg:px-16 flex flex-col h-full justify-between py-12 md:py-16">
        <div className="container mx-auto max-w-6xl w-full flex flex-col h-full justify-between">
          
          {/* Top Section: Eyebrow + Headline + Description */}
          <div className="max-w-4xl mx-auto text-center pt-8 md:pt-12">
            
            {/* Eyebrow Label - TOP */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-6 md:mb-8"
            >
              <span className="inline-block text-xs sm:text-sm uppercase tracking-[4px] text-primary font-bold">
                Photography · Film · Creative Production
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-5 md:mb-6 leading-[1.1] text-center"
            >
              We Bring Every Story to <span className="text-primary font-serif italic">Life</span>.
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-base md:text-lg text-foreground/85 leading-relaxed mb-8 md:mb-10 max-w-2xl font-light mx-auto"
            >
              Elevated photography and cinema. We turn your vision into timeless visual experiences.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-4 items-center justify-center"
            >
              {/* Primary CTA */}
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 h-11 px-8 text-xs font-bold uppercase tracking-wider rounded-lg group"
              >
                <Link href="#services-grid" className="flex items-center gap-2">
                  Explore Our Services
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              
              {/* Secondary CTA */}
              <Button
                size="lg"
                variant="outline"
                className="border-foreground/40 text-foreground bg-foreground/10 hover:bg-foreground/20 hover:border-foreground/60 backdrop-blur-sm h-11 px-8 text-xs font-bold uppercase tracking-wider rounded-lg transition-all duration-300"
                onClick={() => {
                  const element = document.getElementById('services-grid');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Watch Showreel
              </Button>
            </motion.div>
          </div>

          {/* Bottom Benefits Strip - Premium */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="w-full pt-10 md:pt-12 border-t border-foreground/15 pb-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {benefits.map((benefit, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.6 + idx * 0.08 }}
                  className="flex items-start gap-3 group hover:opacity-80 transition-opacity duration-300"
                >
                  {/* Icon with Premium Animations */}
                  <div className="flex-shrink-0 relative">
                    {/* Animated Background Circles */}
                    <motion.div
                      className="absolute inset-0 rounded-full bg-primary/10 border border-primary/30"
                      animate={{
                        scale: [1, 1.4, 1],
                        opacity: [0.5, 0.2, 0.5],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                    
                    {/* Inner rotating circle */}
                    <motion.div
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/20 to-transparent"
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      style={{ opacity: 0.3 }}
                    />

                    {/* Main Icon Container */}
                    <motion.div
                      className="relative flex items-center justify-center h-10 w-10 rounded-full bg-primary/20 border border-primary/50"
                      whileHover={{ scale: 1.15, rotate: 5 }}
                      animate={{
                        y: [0, -2, 0],
                      }}
                      transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: idx * 0.2,
                      }}
                    >
                      <svg
                        className="h-5 w-5 text-primary"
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
                  </div>
                  
                  {/* Text with Gradient Effect on Hover */}
                  <div className="relative overflow-hidden">
                    <motion.h4
                      className="text-foreground font-semibold mb-0.5 text-xs md:text-sm"
                      whileHover={{ x: 2 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {benefit.title}
                    </motion.h4>
                    <motion.div
                      className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-primary to-primary/0"
                      initial={{ width: 0 }}
                      whileHover={{ width: "100%" }}
                      transition={{ duration: 0.3 }}
                    />
                    <p className="text-foreground/70 text-xs">{benefit.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
