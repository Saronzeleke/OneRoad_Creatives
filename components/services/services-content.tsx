'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ServicesContentProps {
  displayServices: any[];
  ServiceCard: any;
}

export function ServicesContent({ displayServices, ServiceCard }: ServicesContentProps) {
  return (
    <>
      {/* Hero Section - Premium "How We Work" */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 bg-gradient-to-b from-black via-background to-background overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <span className="label-pill inline-flex mb-6 w-fit">Premium Services</span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
              How We <span className="text-gradient">Create</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 leading-relaxed max-w-2xl mx-auto">
              We don't just capture moments—we craft experiences. Every project starts with deep understanding of your vision, followed by meticulous execution and delivered as premium, production-ready work.
            </p>
          </div>
        </div>
      </section>

      {/* Our Premium Process Section - Animated Steps */}
      <section className="py-20 md:py-32 bg-background relative">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-20 max-w-4xl">Our Premium Process</h2>
          
          <div className="space-y-8 max-w-4xl">
            {/* Process Step 1 */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="flex gap-8 items-start group"
            >
              <motion.div 
                className="flex-shrink-0"
                whileHover={{ scale: 1.15, rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-gradient-to-br from-primary/40 to-primary/20 border-2 border-primary/60 shadow-lg shadow-primary/20 group-hover:shadow-primary/40 transition-all">
                  <span className="text-2xl font-bold text-primary">1</span>
                </div>
              </motion.div>
              <motion.div 
                className="flex-1"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <h3 className="text-2xl font-bold text-foreground mb-3">Discovery & Strategy</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We start by understanding your story, vision, and goals. Through detailed consultation, we define the creative direction, timeline, and deliverables that align with your needs. No assumptions—just clarity.
                </p>
              </motion.div>
            </motion.div>

            {/* Connector line 1 */}
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="ml-8 h-8 w-0.5 bg-gradient-to-b from-primary/60 to-primary/20 origin-top"
            />

            {/* Process Step 2 */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex gap-8 items-start group"
            >
              <motion.div 
                className="flex-shrink-0"
                whileHover={{ scale: 1.15, rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-gradient-to-br from-primary/40 to-primary/20 border-2 border-primary/60 shadow-lg shadow-primary/20 group-hover:shadow-primary/40 transition-all">
                  <span className="text-2xl font-bold text-primary">2</span>
                </div>
              </motion.div>
              <motion.div 
                className="flex-1"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                <h3 className="text-2xl font-bold text-foreground mb-3">Expert Execution</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Our team brings professional equipment, years of experience, and meticulous attention to detail. Whether it's lighting, composition, or cinematography, every decision serves your vision.
                </p>
              </motion.div>
            </motion.div>

            {/* Connector line 2 */}
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="ml-8 h-8 w-0.5 bg-gradient-to-b from-primary/60 to-primary/20 origin-top"
            />

            {/* Process Step 3 */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex gap-8 items-start group"
            >
              <motion.div 
                className="flex-shrink-0"
                whileHover={{ scale: 1.15, rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-gradient-to-br from-primary/40 to-primary/20 border-2 border-primary/60 shadow-lg shadow-primary/20 group-hover:shadow-primary/40 transition-all">
                  <span className="text-2xl font-bold text-primary">3</span>
                </div>
              </motion.div>
              <motion.div 
                className="flex-1"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                <h3 className="text-2xl font-bold text-foreground mb-3">Refined Delivery</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Professional post-production, color grading, editing, and format optimization. We deliver work that's ready for every platform—prints, web, social, cinema. Production-ready excellence.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why OneRod Creatives - Premium Cards Section */}
      <section className="py-20 md:py-32 bg-muted/50 relative">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-16 max-w-4xl">Why OneRod Creatives</h2>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl">
            {/* Card 1 - Premium Quality */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="group relative rounded-2xl overflow-hidden"
            >
              <div className="relative p-8 rounded-2xl bg-gradient-to-br from-background/80 to-background/40 border-2 border-primary/30 hover:border-primary/60 backdrop-blur-sm transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 h-full">
                {/* Animated background gradient */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                />
                
                <div className="relative z-10">
                  {/* Icon */}
                  <motion.div
                    className="h-12 w-12 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center mb-6"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <span className="text-2xl">✨</span>
                  </motion.div>

                  <h3 className="text-2xl font-bold text-foreground mb-4">Premium Quality</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    We use professional-grade equipment and decades of combined expertise. Your project gets the same meticulous attention as premium studio work. Every detail matters.
                  </p>

                  {/* List items */}
                  <motion.ul 
                    className="space-y-3"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                  >
                    <li className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="text-primary font-bold mt-1">→</span>
                      <span>Cinema-grade equipment and techniques</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="text-primary font-bold mt-1">→</span>
                      <span>Professional color grading & mastery</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="text-primary font-bold mt-1">→</span>
                      <span>Studio-level production standards</span>
                    </li>
                  </motion.ul>
                </div>

                {/* Border animation on hover */}
                <motion.div
                  className="absolute inset-0 rounded-2xl border-2 border-primary/0 pointer-events-none"
                  whileHover={{ borderColor: 'rgba(var(--primary-rgb), 0.4)' }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            </motion.div>

            {/* Card 2 - Full Ownership */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="group relative rounded-2xl overflow-hidden"
            >
              <div className="relative p-8 rounded-2xl bg-gradient-to-br from-background/80 to-background/40 border-2 border-primary/30 hover:border-primary/60 backdrop-blur-sm transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 h-full">
                {/* Animated background gradient */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                />

                <div className="relative z-10">
                  {/* Icon */}
                  <motion.div
                    className="h-12 w-12 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center mb-6"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <span className="text-2xl">📁</span>
                  </motion.div>

                  <h3 className="text-2xl font-bold text-foreground mb-4">Full Ownership</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    All files, footage, and deliverables are yours to keep and use forever. We provide everything in optimized formats for every platform you need.
                  </p>

                  {/* List items */}
                  <motion.ul 
                    className="space-y-3"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                  >
                    <li className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="text-primary font-bold mt-1">→</span>
                      <span>Raw files & final deliverables included</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="text-primary font-bold mt-1">→</span>
                      <span>Multiple formats (4K, web, print, social)</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="text-primary font-bold mt-1">→</span>
                      <span>Perpetual usage rights—yours forever</span>
                    </li>
                  </motion.ul>
                </div>

                {/* Border animation on hover */}
                <motion.div
                  className="absolute inset-0 rounded-2xl border-2 border-primary/0 pointer-events-none"
                  whileHover={{ borderColor: 'rgba(var(--primary-rgb), 0.4)' }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            </motion.div>

            {/* Card 3 - Your Vision, Perfected */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="group relative rounded-2xl overflow-hidden"
            >
              <div className="relative p-8 rounded-2xl bg-gradient-to-br from-background/80 to-background/40 border-2 border-primary/30 hover:border-primary/60 backdrop-blur-sm transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 h-full">
                {/* Animated background gradient */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                />

                <div className="relative z-10">
                  {/* Icon */}
                  <motion.div
                    className="h-12 w-12 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center mb-6"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <span className="text-2xl">🎯</span>
                  </motion.div>

                  <h3 className="text-2xl font-bold text-foreground mb-4">Your Vision, Perfected</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    Unlimited revisions until you're completely satisfied. We refine, iterate, and perfect until your vision becomes reality—no hidden limits, no rush.
                  </p>

                  {/* List items */}
                  <motion.ul 
                    className="space-y-3"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                  >
                    <li className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="text-primary font-bold mt-1">→</span>
                      <span>Unlimited rounds of refinement</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="text-primary font-bold mt-1">→</span>
                      <span>Direct communication with team leads</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="text-primary font-bold mt-1">→</span>
                      <span>Your satisfaction guarantee</span>
                    </li>
                  </motion.ul>
                </div>

                {/* Border animation on hover */}
                <motion.div
                  className="absolute inset-0 rounded-2xl border-2 border-primary/0 pointer-events-none"
                  whileHover={{ borderColor: 'rgba(var(--primary-rgb), 0.4)' }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Grid - Enhanced */}
      <section className="py-20 md:py-32 bg-background relative" id="services-grid">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-16">Our Services</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {displayServices.map((service, index) => (
              <ServiceCard key={index} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Packages Teaser & CTA */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-muted/50 to-background relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Premium Packages Available</h2>
            <p className="text-lg text-muted-foreground mb-12 leading-relaxed">
              Explore our curated packages designed for different needs, budgets, and project scales. From intimate portraits to full-day events, each package is crafted for premium results.
            </p>
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-10 text-sm font-bold uppercase tracking-widest">
              <Link href="/book">
                View Packages & Book
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Custom Projects CTA */}
      <section className="py-16 md:py-24 bg-background border-t border-border/60">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-6"
        >
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Custom Projects</h3>
            <p className="text-muted-foreground mb-8">
              Need something unique? We specialize in custom solutions tailored to your specific vision and requirements.
            </p>
            <Button asChild variant="outline" size="lg" className="h-12 px-8 text-sm font-bold uppercase tracking-widest">
              <Link href="/contact">
                Let's Discuss Your Vision
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </section>
    </>
  );
}
