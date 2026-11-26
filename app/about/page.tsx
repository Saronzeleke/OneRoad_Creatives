'use client';

import { PageLayout } from '@/components/layout/page-layout';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function AboutPage() {
  return (
    <PageLayout>
      {/*HERO*/}
      <section className="relative min-h-[80vh] lg:min-h-screen overflow-hidden pt-20 md:pt-28 pb-16 md:pb-20 flex items-center justify-center bg-background">
        <div className="relative z-10 w-full px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
              className="space-y-6 md:space-y-7"
            >
              <motion.h1 
                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-foreground leading-[1.0] tracking-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              >
                <motion.span 
                  className="block"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  Cinematic
                </motion.span>
                <motion.span 
                  className="block bg-gradient-to-r from-primary via-primary to-primary/80 bg-clip-text text-transparent"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  visual stories
                </motion.span>
                <motion.span 
                  className="block text-foreground"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  for brands.
                </motion.span>
              </motion.h1>

              <motion.p
                className="text-base md:text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto font-light mt-8"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
              >
                We capture what matters. Whether it's your wedding, your brand's story, or your biggest moment—we shoot it with the same care a filmmaker brings to cinema. No shortcuts, no filters that fake authenticity, just real frames that last.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="pt-6 flex flex-wrap gap-16 sm:gap-20 md:gap-28 justify-center"
              >
                <motion.div
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-2">50+</p>
                  <p className="text-xs sm:text-sm uppercase tracking-wider text-muted-foreground font-semibold">Projects</p>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-2">40+</p>
                  <p className="text-xs sm:text-sm uppercase tracking-wider text-muted-foreground font-semibold">Clients</p>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-2">6+</p>
                  <p className="text-xs sm:text-sm uppercase tracking-wider text-muted-foreground font-semibold">Years</p>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="pt-8 flex flex-wrap gap-4 justify-center"
              >
                <Button asChild className="bg-primary text-black hover:bg-primary/90 h-13 md:h-14 px-10 md:px-12 text-xs sm:text-sm font-black uppercase tracking-widest shadow-lg shadow-primary/40 hover:shadow-primary/60 transition-all duration-300 hover:scale-105">
                  <Link href="/contact">
                    Get In Touch
                    <ArrowRight className="ml-3 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

{/* MISSION & VISION */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 md:mb-16 text-center"
          >
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-black text-foreground tracking-tight">
              Our <span className="text-gradient">Purpose</span>
            </h3>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {[
              {
                title: 'Our Mission',
                icon: <div className="w-6 h-6 border-2 border-primary rounded-full" />,
                body: 'Make work that stops people. Every video should grip. Every photo should live in memory. We refuse boring—whether we\'re shooting a 15-second ad, a wedding day, or a brand film, it gets the same uncompromising level of craft.',
                sub: 'We show up with expertise in lighting, color, pacing, and storytelling. We know how lenses lie and truth looks. We\'ve learned from every shoot, failed on some, perfected on others. That\'s what you get when you hire us.',
              },
              {
                title: 'Our Vision',
                icon: <div className="w-1.5 h-7 bg-primary rounded-full" />,
                body: 'OneRoad Creatives becomes the studio Addis Ababa trusts. Where you don\'t have to explain your vision twice. Where we say yes only when we can deliver excellence, and no when we can\'t.',
                sub: 'We\'re building something that lasts—not by chasing trends, but by making work our founders believe in. Work we\'d show to other filmmakers and feel proud. That\'s the bar.',
              },
              
            ].map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.12, duration: 0.6 }}
                className="relative group"
              >
                <div className="absolute -inset-1 bg-gradient-to-br from-primary/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-lg" />
                <div className="relative p-8 md:p-10 rounded-2xl bg-background border border-border/50 hover:border-primary/50 transition-all duration-500 h-full group-hover:scale-105 transform-gpu">
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent" />
                  
                  <div className="w-12 h-12 rounded-xl bg-primary/15 border border-primary/40 flex items-center justify-center mb-5">
                    {item.icon}
                  </div>
                  
                  <h3 className="text-2xl md:text-3xl font-black text-foreground mb-4">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4 text-lg md:text-lg">
                    {item.body}
                  </p>
                  <p className="text-muted-foreground leading-relaxed text-sm md:text-base font-light">
                    {item.sub}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FOUNDERS */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16 md:mb-20"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-foreground tracking-tight mb-6">
              Our Creative <span className="text-gradient">Founders</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto mb-20">
            {[
              {
                name: 'Amanuel Endashaw',
                role: 'Founder & General Manager',
                philosophy: 'We say yes to what we can nail. We say no to what we can\'t.',
                photo_path: '/images/aman.jpg',
              },
              {
                name: 'Bitsiet Abel',
                role: 'Co-founder & Client Manager',
                philosophy: 'Your story isn\'t a commodity. It\'s a partnership.',
                photo_path: '/images/b-1.jpg',
              },
            ].map((founder, idx) => (
              <motion.div
                key={founder.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.6 }}
                className="group"
              >
                <div className="relative rounded-2xl overflow-hidden border border-border/50 hover:border-primary/40 transition-all duration-500 shadow-xl hover:shadow-2xl hover:shadow-primary/15">
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />

                  <div className="grid md:grid-cols-[1.5fr_1fr] h-full">
                    <div className="relative aspect-[3/4] md:aspect-[4/5] overflow-hidden bg-muted">
                      <Image
                        src={founder.photo_path}
                        alt={founder.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 60vw"
                        priority
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>

                    <div className="p-6 md:p-8 flex flex-col justify-center bg-background">
                      <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                        {founder.name}
                      </h3>
                      <p className="text-xs md:text-sm uppercase tracking-widest font-semibold text-primary mb-5">
                        {founder.role}
                      </p>
                      <p className="text-muted-foreground italic text-sm font-light leading-relaxed">
                        "{founder.philosophy}"
                      </p>
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Team photo */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-6xl mx-auto mb-12"
          >
            <div className="mb-8">
              <motion.h3 
                className="text-3xl md:text-4xl font-semibold text-foreground mb-4"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                The Team Behind Your <span className="bg-gradient-to-r from-primary via-primary to-primary/80 bg-clip-text text-transparent">Project.</span>
              </motion.h3>
              <motion.p 
                className="text-lg md:text-xl text-muted-foreground leading-relaxed"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                Photographers, cinematographers, production artists. We know light, streets, energy. Documentary meets cinema.
              </motion.p>
            </div>
            <div className="relative group rounded-2xl overflow-hidden border border-primary/30 shadow-2xl hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500 hover:border-primary/50">
              <div className="relative aspect-video overflow-hidden bg-muted">
                <Image
                  src="/images/teamphoto.jpg"
                  alt="ONEROAD Creative Team"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 90vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* THE ONEROAD PROCESS*/}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16 md:mb-20 max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-foreground tracking-tight mb-6">The ONEROAD Process</h2>
            <p className="text-lg md:text-xl text-muted-foreground">Our approach to turning your vision into reality. Step by step. Frame by frame.</p>
          </motion.div>

          {/* Vertical process list – centered */}
          <div className="max-w-2xl mx-auto space-y-0">
            {[
              {
                step: '01',
                title: 'Listen & Understand',
                description: 'We ask. You answer. No assumptions, no guessing.'
              },
              {
                step: '02',
                title: 'Plan & Prepare',
                description: 'Scout. Test. Prepare. Contingencies built in.'
              },
              {
                step: '03',
                title: 'Capture',
                description: 'Get the shot. Push for the magic.'
              },
              {
                step: '04',
                title: 'Craft & Deliver',
                description: 'Color. Sound. Pacing. Files ready. No delays.'
              },
            ].map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: idx * 0.12, duration: 0.6 }}
                className="relative group"
              >
                <motion.div 
                  className="flex gap-6 md:gap-8 py-8 md:py-10 border-b border-border/40 hover:border-primary/40 transition-colors duration-300 last:border-b-0 group-hover:translate-x-2"
                  whileHover={{ x: 8 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex-shrink-0 relative pt-1">
                    <motion.div 
                      className="w-14 h-14 md:w-16 md:h-16 rounded-full border-2 border-primary/60 flex items-center justify-center group-hover:border-primary group-hover:bg-primary/10 transition-all duration-300"
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.12 + 0.3, duration: 0.5, type: "spring", stiffness: 200 }}
                    >
                      <motion.span 
                        className="text-lg md:text-xl font-black text-primary"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.12 + 0.4, duration: 0.4 }}
                      >
                        {item.step}
                      </motion.span>
                      {/* Top accent line */}
                      <motion.div 
                        className="absolute -top-3 left-1/2 -translate-x-1/2 w-0.5 h-3 bg-gradient-to-b from-transparent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        initial={{ scaleY: 0 }}
                        whileHover={{ scaleY: 1 }}
                        transition={{ duration: 0.2 }}
                      />
                      {/* Bottom accent line */}
                      <motion.div 
                        className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-0.5 h-3 bg-gradient-to-t from-transparent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        initial={{ scaleY: 0 }}
                        whileHover={{ scaleY: 1 }}
                        transition={{ duration: 0.2 }}
                      />
                    </motion.div>
                  </div>

                  <div className="flex-1 pt-1 md:pt-2">
                    <motion.h3 
                      className="text-2xl md:text-3xl font-black text-foreground mb-3"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.12 + 0.2, duration: 0.5 }}
                    >
                      {item.title}
                    </motion.h3>
                    <motion.p 
                      className="text-muted-foreground leading-relaxed text-base md:text-lg"
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.12 + 0.35, duration: 0.5 }}
                    >
                      {item.description}
                    </motion.p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION BANNER */}
      <motion.section 
        className="relative aspect-[2/1] md:aspect-[3/1] overflow-hidden mt-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <Image
          src="/images/black_1.PNG"
          alt="ONEROAD Studio"
          fill
          sizes="100vw"
          className="object-cover opacity-70"
          quality={90}
        />
        <div className="absolute inset-0 bg-black/60" />
        <motion.div 
          className="absolute inset-0 flex items-center justify-center text-center px-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div>
            <p className="text-primary text-sm tracking-[0.15em] uppercase font-bold mb-4">Based in</p>
            <h3 className="text-white text-5xl sm:text-6xl md:text-7xl font-black tracking-tight mb-6">Addis Ababa</h3>
            <p className="text-white/70 text-base md:text-lg">Ethiopia</p>
          </div>
        </motion.div>
      </motion.section>

      {/* FINAL CTA */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-foreground mb-6 md:mb-8">Ready to create something great?</h2>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 md:mb-12 leading-relaxed">Let's talk about your next project.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-primary text-black hover:bg-primary/90 h-14 sm:h-16 px-10 sm:px-14 text-xs sm:text-sm font-black uppercase tracking-widest shadow-lg shadow-primary/50 hover:shadow-primary/70 transition-all duration-300">
                <Link href="/contact">
                  Start Your Project
                  <ArrowRight className="ml-3 h-4 sm:h-5 w-4 sm:w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-14 sm:h-16 px-10 sm:px-14 text-xs sm:text-sm font-bold uppercase tracking-widest border-primary text-foreground hover:bg-primary/10 hover:border-primary transition-all duration-300">
                <Link href="/portfolio">
                  View Our Work
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
