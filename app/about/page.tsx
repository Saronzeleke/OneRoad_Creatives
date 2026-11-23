'use client';

import { PageLayout } from '@/components/layout/page-layout';
import { Target, Eye, Award, Clock, Camera, ArrowRight, Zap, Compass, Focus, Crown, Briefcase, Film, Wand2, Package } from 'lucide-react';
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
              <span className="label-pill mb-6 inline-flex">The ONEROAD Creatives Story</span>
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
                {/* We believe a single frame can hold a universe of emotion. We don't chase trends—we craft timeless visual narratives. */}
              </motion.p>
              <motion.p 
                className="text-muted-foreground leading-relaxed font-light"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                {/* From cinematic weddings to intimate portraits, we blend technical mastery with obsessive storytelling. */}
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
                    icon: Zap,
                  },
                  {
                    title: 'Intentional Storytelling',
                    subtitle: 'Every frame serves your narrative',
                    icon: Compass,
                  },
                  {
                    title: 'Relentless Attention',
                    subtitle: 'No detail too small for our consideration',
                    icon: Focus,
                  },
                  {
                    title: 'Timeless Aesthetics',
                    subtitle: 'Images that endure beyond trends',
                    icon: Crown,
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
                      <principle.icon className="h-6 w-6 text-primary flex-shrink-0 group-hover:text-primary/80 transition-colors mt-0.5" />
                      <div className="flex-1">
                        <h4 className="font-bold text-foreground mb-1 text-sm tracking-tight">{principle.title}</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">{principle.subtitle}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>


            </motion.div>
          </div>
        </div>
      </section>

      {/*Mission & Vision */}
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

      {/* Stats - Cinematic Section */}
      <section className="py-32 bg-background relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="mb-20 text-center">
            <motion.h2 
              className="text-4xl md:text-5xl font-bold tracking-tight text-foreground text-balance"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              By The Numbers
            </motion.h2>
          </div>

          {/* Asymmetric Cinematic Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {/* Large stat - Moments */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0 }}
              className="lg:col-span-2 lg:row-span-2"
            >
              <div className="h-full flex flex-col items-center justify-center p-12 md:p-16 rounded-2xl border border-primary/25 bg-gradient-to-br from-primary/8 to-primary/0 backdrop-blur-sm hover:border-primary/50 transition-all duration-300">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2, type: 'spring', stiffness: 100 }}
                >
                  <Camera className="h-12 w-12 text-primary mb-6" />
                </motion.div>
                <motion.div 
                  className="text-7xl md:text-8xl font-black text-gradient mb-4 leading-none"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  50+
                </motion.div>
                <div className="text-center">
                  <p className="text-lg md:text-xl font-bold text-foreground mb-3">Moments Captured</p>
                  <p className="text-sm text-muted-foreground">10+ Weddings • 15+ Events • 25+ Commercial</p>
                </div>
              </div>
            </motion.div>

            {/* Happy Clients */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="h-full flex flex-col items-center justify-center p-10 rounded-xl border border-border/40 bg-card/50 backdrop-blur-sm hover:border-primary/40 transition-all duration-300">
                <Award className="h-8 w-8 text-primary mb-4" />
                <motion.div 
                  className="text-5xl font-black text-gradient mb-2"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  40+
                </motion.div>
                <p className="text-sm font-bold text-foreground text-center">Happy Clients</p>
              </div>
            </motion.div>

            {/* Awards Won */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="h-full flex flex-col items-center justify-center p-10 rounded-xl border border-border/40 bg-card/50 backdrop-blur-sm hover:border-primary/40 transition-all duration-300">
                <Award className="h-8 w-8 text-primary mb-4" />
                <motion.div 
                  className="text-5xl font-black text-gradient mb-2"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  3+
                </motion.div>
                <p className="text-sm font-bold text-foreground text-center">Awards Won</p>
              </div>
            </motion.div>

            {/* Years of Craft */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="h-full flex flex-col items-center justify-center p-10 rounded-xl border border-border/40 bg-card/50 backdrop-blur-sm hover:border-primary/40 transition-all duration-300">
                <Clock className="h-8 w-8 text-primary mb-4" />
                <motion.div 
                  className="text-5xl font-black text-gradient mb-2"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  6+
                </motion.div>
                <p className="text-sm font-bold text-foreground text-center">Years of Craft</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Approach - Film Production Pipeline */}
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
              The Film Production <span className="text-gradient">Pipeline</span>
            </motion.h2>
          </div>

          {/* Pipeline Grid */}
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-4">
              {[
                { 
                  step: 'Pre-Production', 
                  icon: Briefcase,
                  description: 'Listen, understand your vision, plan every detail — location scouting, lighting design, shot list preparation.',
                  color: 'from-blue-500/20 to-blue-600/10'
                },
                { 
                  step: 'On Set', 
                  icon: Film,
                  description: 'Execute with precision and flexibility. Capture planned shots, then push for moments that transcend expectations.',
                  color: 'from-purple-500/20 to-purple-600/10'
                },
                { 
                  step: 'Post-Production', 
                  icon: Wand2,
                  description: 'Color grading, sound design, pacing, effects. Transform raw footage into a polished masterpiece.',
                  color: 'from-amber-500/20 to-amber-600/10'
                },
                { 
                  step: 'Delivery', 
                  icon: Package,
                  description: 'Final exports, multiple formats, archival quality. Delivered on time, every time, ready for impact.',
                  color: 'from-emerald-500/20 to-emerald-600/10'
                },
              ].map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="group relative"
                >
                  <div className={`h-full rounded-xl border border-border/50 bg-gradient-to-br ${item.color} backdrop-blur-sm p-8 hover:border-primary/50 transition-all duration-300`}>
                    {/* Step Number as Film Frame Counter */}
                    <motion.div 
                      className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded border border-primary/40 bg-primary/10 font-mono text-sm font-bold text-primary"
                      whileHover={{ scale: 1.1, backgroundColor: 'rgba(var(--primary-rgb), 0.2)' }}
                      transition={{ duration: 0.3 }}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </motion.div>

                    {/* Icon */}
                    <motion.div 
                      className="mb-4"
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      transition={{ duration: 0.3 }}
                    >
                      <item.icon className="h-8 w-8 text-primary" />
                    </motion.div>

                    {/* Title */}
                    <h3 className="mb-3 text-lg font-bold text-foreground tracking-tight">{item.step}</h3>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>

                    {/* Connector Arrow (hidden on last item) */}
                    {idx < 3 && (
                      <motion.div 
                        className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 + 0.3 }}
                      >
                        <ArrowRight className="h-5 w-5 text-primary/40" />
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The Team - Founders with Personality */}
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
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Two visionaries dedicated to transforming creative production into an art form.
            </p>
          </motion.div>

          <motion.div
            className="grid gap-12 md:grid-cols-2 max-w-5xl mx-auto mb-32"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {[
              {
                name: 'Amanuel Endashaw',
                role: 'Founder & Creative Director',
                philosophy: 'Every frame tells a story. We don\'t capture moments—we craft narratives.',
                bio: 'Visionary director and creative entrepreneur with a passion for cinematic storytelling and technical excellence.',
                photo_path: '/images/aman.jpg',
              },
              {
                name: 'Bitsiet Abel',
                role: 'Co-founder & Operations Lead',
                philosophy: 'Excellence in execution. Flawless collaboration from concept to delivery.',
                bio: 'Dedicated professional specializing in client relations and operational precision across all projects.',
                photo_path: '/images/b-1.jpg',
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
                {/* Photo */}
                <div className="relative aspect-square mb-8 rounded-2xl overflow-hidden bg-muted border border-border/50 group-hover:border-primary/50 transition-all duration-300 shadow-lg group-hover:shadow-xl">
                  <Image
                    src={founder.photo_path}
                    alt={founder.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Content */}
                <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-2 tracking-tight">{founder.name}</h3>
                <p className="text-sm font-semibold text-primary mb-4 tracking-wide uppercase">{founder.role}</p>
                
                {/* One-line Philosophy */}
                <motion.p 
                  className="text-lg font-light text-foreground italic mb-4 leading-relaxed border-l-2 border-primary/50 pl-4"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 + 0.2 }}
                >
                  "{founder.philosophy}"
                </motion.p>

                {/* Bio - Shorter */}
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {founder.bio}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Creative Team Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="label-pill mb-6 inline-flex">Our Creative Team</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6 text-balance">
              The Collective Behind <span className="text-gradient">ONEROAD Creatives</span>
            </h2>
            <motion.p 
              className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Behind every great frame is a team moving as one. Our award-winning photographers, cinematographers, and production artists pair technical precision with heart to bring your story to life.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-4xl mx-auto"
          >
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-muted border border-border/50 shadow-lg group hover:border-primary/50 transition-all duration-300">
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

      {/*Studio Location Banner*/}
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
            <p className="text-foreground/60 dark:text-white/60 text-lg font-light">Let’s frame your story.</p>
          </div>
        </motion.div>
      </motion.section>
    </PageLayout>
  );
}