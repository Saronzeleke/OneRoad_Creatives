'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export function ServicesHero() {
  return (
    <section className="relative w-full overflow-hidden bg-black">
      {/* Responsive height: mobile 70vh, tablet 60vh, desktop 55vh */}
      <div className="relative aspect-video sm:aspect-auto sm:h-[65vh] md:h-[60vh] lg:h-[55vh] w-full">
        <Image
          src="/images/GUMA AWARD 20171.jpg"
          alt="Professional event production - OneRod Creatives services"
          fill
          className="object-cover object-center w-full h-full"
          priority
          quality={95}
        />
        {/* Premium dark overlay */}
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/40" />
      </div>

      {/* Text overlay - positioned absolutely for precise control */}
      <div className="absolute inset-0 flex items-center justify-start">
        <div className="w-full px-6 sm:px-8 md:px-10 py-12 sm:py-16 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <span className="inline-flex mb-2 sm:mb-3 text-[10px] sm:text-xs uppercase tracking-[2px] text-white/80 font-medium">
              Professional Services
            </span>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-2 sm:mb-3 leading-[1.2]"
            >
              Work that tells the real story.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-xs sm:text-sm md:text-base lg:text-lg text-white/80 leading-relaxed max-w-xl"
            >
              We capture moments that matter. Cinematic detail. Professional results. You own everything we create.
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
