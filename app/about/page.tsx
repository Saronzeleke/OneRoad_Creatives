'use client';

import { PageLayout } from '@/components/layout/page-layout';
import { Target, Eye, Award, Clock, Camera, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function AboutPage() {
  return (
    <PageLayout>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative pt-24 pb-20 overflow-hidden">
        {/* Subtle cinematic background glow */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid gap-16 lg:grid-cols-2 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="label-pill mb-6 inline-flex">The ONEROAD Story</span>
              <h1 className="mb-6 text-5xl font-bold tracking-tight text-foreground lg:text-7xl text-balance leading-[1.1]">
                We don't just take photos. <br className="hidden lg:block" />
                <span className="text-gradient">We direct memories.</span>
              </h1>
              <motion.p 
                className="mb-5 text-muted-foreground leading-relaxed text-lg font-light"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                We believe a single frame can hold a universe of emotion. We don't chase trends—we craft timeless visual narratives.
              </motion.p>
              <motion.p 
                className="text-muted-foreground leading-relaxed font-light"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                From cinematic weddings to intimate portraits, we blend technical mastery with obsessive storytelling.
              </motion.p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow-primary-sm transition-all duration-300 h-14 px-10 text-sm font-bold uppercase tracking-widest">
                  <Link href="/contact">
                    Book Your Session
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </motion.div>

            {/* Right side: Brand Values & Principles */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="space-y-5">
                {[
                  {
                    title: 'Technical Excellence',
                    subtitle: 'Mastery of light, composition, and craft',
                    icon: '◐',
                  },
                  {
                    title: 'Intentional Storytelling',
                    subtitle: 'Every frame serves your narrative',
                    icon: '◑',
                  },
                  {
                    title: 'Relentless Attention',
                    subtitle: 'No detail too small for our consideration',
                    icon: '◒',
                  },
                  {
                    title: 'Timeless Aesthetics',
                    subtitle: 'Images that endure beyond trends',
                    icon: '◓',
                  },
                ].map((principle, idx) => (
                  <motion.div
                    key={principle.title}
                    className="card-luxury p-6 border border-border/50 bg-background/50 hover:border-primary/50 hover:bg-background/80 transition-all duration-300 group"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + idx * 0.1 }}
                    whileHover={{ x: 8 }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 text-primary font-bold text-lg flex-shrink-0 group-hover:bg-primary/25 transition-colors">
                        {principle.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-foreground mb-1 text-sm tracking-tight">{principle.title}</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">{principle.subtitle}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Accent shape */}
              <motion.div
                className="absolute -top-20 -right-20 w-40 h-40 rounded-full border border-primary/10 opacity-60"
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Mission & Vision ──────────────────────────────── */}
      <section className="py-32 bg-muted">
        <div className="container mx-auto px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Target,
                title: 'Our Mission',
                description: 'To push creative boundaries and redefine visual storytelling, we aim to produce bold, original, and impactful content that captivates audiences and elevates brands. Our goal is to understand our clients\' visions and transform them into compelling visual experiences. We blend creativity, collaboration, and technical excellence to deliver productions that consistently exceed expectations.',
              },
              {
                icon: Eye,
                title: 'Our Vision',
                description: 'To establish ourselves as a leading creative production company known for original ideas, exceptional visual quality, and meaningful storytelling, we must focus on innovation and nurturing talent. Our commitment to excellence and creativity will set us apart in the industry.',
              },
              {
                icon: Award,
                title: 'About Us',
                description: 'OneRoad Creatives is a creative production company devoted to bringing impactful ideas to life through film, video, photography, and visual storytelling. We blend creativity, technical expertise, and professional production to craft content that resonates with brands, organizations, and audiences. From concept development to final delivery, we collaborate closely with clients to transform their ideas into captivating visual experiences.',
              },
            ].map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="card-luxury p-8 md:p-10 border border-border/50 bg-background/50 hover:border-primary/40 hover:bg-background/70 transition-all duration-300 group"
              >
                <motion.div 
                  className="icon-container mb-6"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  <item.icon className="h-6 w-6 text-primary group-hover:text-primary/80 transition-colors" />
                </motion.div>
                <h3 className="mb-3 text-2xl font-bold text-card-foreground tracking-tight">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed font-light">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ─────────────────────────────────────────── */}
      <section className="py-32 bg-background relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {[
              { icon: Camera, label: 'Moments Captured', value: '500+' },
              { icon: Award, label: 'Happy Clients', value: '400+' },
              { icon: Award, label: 'Awards Won', value: '15+' },
              { icon: Clock, label: 'Years of Craft', value: '10+' },
            ].map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -8 }}
                className="card-luxury p-8 text-center border border-border/40 bg-card/50 backdrop-blur-sm hover:border-primary/40 transition-all duration-300"
              >
                <motion.div 
                  className="icon-container mx-auto mb-5"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <stat.icon className="h-5 w-5" />
                </motion.div>
                <div className="stat-number mb-2 text-4xl text-gradient font-bold">{stat.value}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Our Approach ─────────────────────────────────── */}
      <section className="py-32 bg-muted">
        <div className="container mx-auto px-6">
          <div className="mb-16 text-center">
            <motion.span 
              className="label-pill mb-5 inline-flex"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              How We Work
            </motion.span>
            <motion.h2 
              className="text-4xl font-bold tracking-tight text-foreground md:text-5xl text-balance"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              The ONEROAD Process
            </motion.h2>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="space-y-8">
              {[
                { step: '01', title: 'Listen & Understand', description: 'We start by understanding your vision, budget, timeline, and the story you want to tell. No assumptions. No shortcuts.' },
                { step: '02', title: 'Plan & Prepare', description: 'Strategic planning ensures every detail is covered — location, lighting, timing, and contingencies. We arrive ready to execute.' },
                { step: '03', title: 'Capture with Intention', description: 'On set, we work with precision and flexibility. We get the shots you need, then we push for moments that transcend expectations.' },
                { step: '04', title: 'Craft & Deliver', description: 'Professional post-production with meticulous editing, color grading, and final touches. Delivered on time, every time.' },
              ].map((item, idx) => (
                <motion.div
                  key={item.step}
                  className="flex gap-6 md:gap-8"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <div className="flex-shrink-0">
                    <motion.div 
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 border border-primary/40"
                      whileHover={{ scale: 1.15, backgroundColor: 'rgba(var(--primary-rgb), 0.2)' }}
                      transition={{ duration: 0.3 }}
                    >
                      <span className="text-sm font-bold text-primary">{item.step}</span>
                    </motion.div>
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-2 text-lg font-bold text-foreground">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── The Team ──────────────────────────────────────── */}
      <section className="py-32 bg-background">
        <div className="container mx-auto px-6">
          {/* Founders Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <span className="label-pill mb-6 inline-flex">Leadership</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4 text-balance">
              Our <span className="text-gradient">Founders</span>
            </h2>
          </motion.div>

          <motion.div
            className="grid gap-12 md:grid-cols-2 max-w-4xl mx-auto mb-32"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {[
              {
                name: 'Amanuel Endashaw',
                role: 'Founder & General Manager',
                bio: 'Visionary leader and creative entrepreneur with a passion for cinematic storytelling and technical excellence. Amanuel drives the strategic direction and creative vision of OneRoad Creatives.',
              },
              {
                name: 'Bitsiet Abel',
                role: 'Co-founder & Client Manager',
                bio: 'Dedicated professional specializing in client relations and project coordination. Bitsiet ensures seamless collaboration with clients and manages operational excellence across all projects.',
              },
            ].map((founder, index) => (
              <motion.div
                key={founder.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className="group"
              >
                <div className="relative aspect-square mb-6 rounded-xl overflow-hidden bg-muted border border-border/50 group-hover:border-primary/50 transition-all duration-300 shadow-md group-hover:shadow-lg">
                  <Image
                    src="/images/teamphoto.jpg"
                    alt={founder.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-1 tracking-tight">{founder.name}</h3>
                <p className="text-sm font-semibold text-primary mb-4 tracking-wide uppercase">{founder.role}</p>
                <p className="text-muted-foreground leading-relaxed">
                  {founder.bio}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Unified Team Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="label-pill mb-6 inline-flex">Our Creative Team</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6 text-balance">
              The Collective Behind <span className="text-gradient">ONEROAD</span>
            </h2>
            <motion.p 
              className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              A unified group of award-winning photographers, cinematographers, and production specialists working as one team to bring your stories to life with technical mastery and creative excellence.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-4xl mx-auto"
          >
            <div className="relative aspect-video rounded-xl overflow-hidden bg-muted border border-border/50 shadow-lg group hover:border-primary/50 transition-all duration-300">
              <Image
                src="/images/teamphoto.jpg"
                alt="ONEROAD Creative Team"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 90vw"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Studio Location Banner ─────────────────────────────────── */}
      <motion.section 
        className="relative aspect-[21/9] md:aspect-[21/7] overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <Image
          src="/images/black_1.PNG"
          alt="ONEROAD Studio Background"
          fill
          sizes="100vw"
          className="object-cover opacity-80"
          quality={90}
        />
        <div className="absolute inset-0 bg-black/75" />
        <motion.div 
          className="absolute inset-0 flex items-center justify-center text-center px-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="max-w-3xl">
            <p className="text-primary text-sm tracking-[0.2em] uppercase mb-4 font-bold">Based in</p>
            <h3 className="text-foreground dark:text-white text-4xl md:text-6xl font-bold tracking-tight mb-6">Addis Ababa, Ethiopia</h3>
            <p className="text-foreground/60 dark:text-white/60 text-lg font-light">Let's create something extraordinary together.</p>
          </div>
        </motion.div>
      </motion.section>
    </PageLayout>
  );
}