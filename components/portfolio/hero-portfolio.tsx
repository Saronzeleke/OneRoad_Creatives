'use client';

import { motion } from 'framer-motion';
import { Film, Images, Play, ArrowRight } from 'lucide-react';

export function HeroPortfolio() {
  const mediums = [
    { icon: Film, label: 'Cinematography', desc: 'Cinematic storytelling' },
    { icon: Images, label: 'Photography', desc: 'Precision & artistry' },
    { icon: Play, label: 'Video Production', desc: 'Professional films' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
  };

  const floatingVariants = {
    animate: {
      y: [-8, 8, -8],
      transition: { duration: 4, repeat: Infinity },
    },
  };

  return (
    <section className="relative pt-40 pb-32 overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-20 right-1/3 w-80 h-80 bg-primary/8 rounded-full blur-3xl"
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 7, repeat: Infinity }}
        />
        <motion.div
          className="absolute -bottom-20 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
          animate={{ scale: [1.1, 0.9, 1.1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 9, repeat: Infinity, delay: 1 }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto"
        >
          {/* Label */}
          <motion.div variants={itemVariants} className="flex justify-center mb-8">
            <span className="label-pill bg-primary/10 border border-primary/40 text-primary">Portfolio</span>
          </motion.div>

          {/* Heading - Animated line by line */}
          <motion.div variants={itemVariants} className="text-center mb-8">
            <motion.span
              className="block text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-balance leading-[1.1] text-foreground"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Our Work
            </motion.span>
            <motion.span
              className="block text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance leading-[1.1] mt-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              in <span className="text-gradient font-serif italic">Focus</span>
            </motion.span>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-center text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-12 font-light"
          >
            Professional photography and cinematography. Each project a testament to technical mastery, creative vision, and unwavering commitment to excellence.
          </motion.p>

          {/* Medium Pills */}
          <motion.div
            variants={containerVariants}
            className="flex flex-col sm:flex-row justify-center gap-4 mb-16"
          >
            {mediums.map((medium, idx) => (
              <motion.div
                key={medium.label}
                variants={itemVariants}
                whileHover={{ y: -6, scale: 1.05 }}
                className="flex items-center gap-3 px-6 py-4 rounded-full bg-background/60 border border-border/60 hover:border-primary/60 backdrop-blur-sm group cursor-default"
              >
                <motion.div
                  animate={{ y: [-8, 8, -8] }}
                  transition={{ duration: 4, repeat: Infinity, delay: idx * 0.2 }}
                  className="flex-shrink-0"
                >
                  <medium.icon className="h-5 w-5 text-primary group-hover:text-primary/80 transition-colors" />
                </motion.div>
                <div>
                  <div className="text-sm font-bold text-foreground">{medium.label}</div>
                  <div className="text-xs text-muted-foreground/70">{medium.desc}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div variants={itemVariants} className="flex justify-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <a
                href="#portfolio-gallery"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-primary to-primary/80 text-primary-foreground font-bold uppercase tracking-widest text-sm shadow-glow-primary hover:shadow-glow-primary-lg transition-all duration-300 group"
              >
                View Gallery
                <motion.span
                  className="inline-block"
                  animate={{ x: [0, 6, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <ArrowRight className="h-4 w-4" />
                </motion.span>
              </a>
            </motion.div>
          </motion.div>

          {/* Decorative line */}
          <motion.div
            className="mt-16 flex justify-center"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            <div className="h-px w-24 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
