'use client';

import { motion } from 'framer-motion';

export function ServicesWhy() {
  const differentiators = [
    {
      number: 1,
      title: 'Cinema-Grade Equipment',
      description: "We don't compromise. 4K cameras, professional lighting rigs, color grading suites. The same tools major studios use.",
      tagline: 'Your work deserves premium tools',
    },
    {
      number: 2,
      title: 'You Own Everything',
      description: 'Raw files, final edits, every format. 4K, web, print, social. No licensing fees. No ongoing payments. Yours forever.',
      tagline: 'Real ownership. Real value.',
    },
    {
      number: 3,
      title: 'Unlimited Revisions',
      description: "Direct access to creative leads. Refine, iterate, perfect. No revision limits. No rush. We perfect the work.",
      tagline: 'Your vision. Our commitment.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1 + 0.3,
        duration: 0.5,
      },
    }),
  };

  return (
    <section className="py-16 md:py-24 bg-background relative w-full overflow-hidden">
      <div className="w-full px-6 md:px-8 lg:px-10">
        {/* Main statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mb-20"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-[1.3] mb-6">
            You get cinema-grade results. You keep everything forever. No compromises.
          </h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
        </motion.div>

        {/* Three premium differentiator cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-3 gap-6 mb-20"
        >
          {differentiators.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative h-full"
            >
              {/* Card container with premium styling */}
              <div className="relative p-8 md:p-9 rounded-2xl h-full overflow-hidden border border-border/40 bg-gradient-to-br from-muted/30 to-background hover:border-primary/60 transition-all duration-500 hover:shadow-lg hover:shadow-primary/20">
                {/* Animated gradient background on hover */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: 'radial-gradient(circle at 50% 0%, rgba(var(--primary-rgb), 0.15), transparent 70%)',
                  }}
                />

                {/* Numbered badge - animated entrance and hover */}
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.15 + 0.2,
                    duration: 0.6,
                    type: 'spring',
                    stiffness: 100,
                  }}
                  whileHover={{ scale: 1.12, rotate: 8 }}
                  className="absolute -top-5 -right-5 h-14 w-14 rounded-full bg-gradient-to-br from-primary to-primary/80 text-primary-foreground flex items-center justify-center font-bold text-2xl shadow-lg shadow-primary/40 group-hover:shadow-primary/60 transition-all duration-300 z-20"
                >
                  {item.number}
                </motion.div>

                {/* Card content - relative z index */}
                <div className="relative z-10 flex flex-col h-full">
                  {/* Title - animated entrance */}
                  <motion.h3
                    custom={0}
                    variants={textVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="text-xl md:text-2xl font-bold text-foreground mb-4 pr-8 leading-tight tracking-tight"
                  >
                    {item.title}
                  </motion.h3>

                  {/* Description - animated with stagger */}
                  <motion.p
                    custom={1}
                    variants={textVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="text-sm md:text-base text-muted-foreground leading-relaxed mb-6 flex-1 font-light"
                  >
                    {item.description}
                  </motion.p>

                  {/* Divider - animated expansion */}
                  <motion.div
                    className="h-px bg-gradient-to-r from-primary/40 via-primary/20 to-transparent mb-5"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: index * 0.15 + 0.5,
                      duration: 0.7,
                    }}
                  />

                  {/* Tagline - animated slide up */}
                  <motion.p
                    custom={2}
                    variants={textVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="text-xs md:text-sm text-primary font-bold uppercase tracking-widest"
                  >
                    {item.tagline}
                  </motion.p>
                </div>
              </div>

              {/* Animated glow border on hover */}
              <motion.div
                className="absolute inset-0 rounded-2xl border-2 border-primary/0 pointer-events-none"
                whileHover={{
                  borderColor: 'rgba(var(--primary-rgb), 0.4)',
                  boxShadow: '0 0 30px rgba(var(--primary-rgb), 0.2)',
                }}
                transition={{ duration: 0.4 }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Social proof testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-2xl p-8 md:p-10 rounded-2xl bg-gradient-to-br from-primary/15 to-primary/5 border border-primary/30 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
        >
          <div className="flex gap-1 mb-5">
            {[...Array(5)].map((_, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  delay: 0.6 + i * 0.08,
                  duration: 0.4,
                  type: 'spring',
                  stiffness: 150,
                }}
                className="text-lg md:text-xl text-primary"
              >
                ★
              </motion.span>
            ))}
          </div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="text-base md:text-lg font-semibold text-foreground mb-3 leading-relaxed"
          >
            "OneRod captured what we envisioned and exceeded our expectations. Professional, collaborative, and the final work is something we'll treasure forever."
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="text-sm text-muted-foreground font-medium"
          >
            — Premium Client (Wedding Production, $2,500 package)
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
