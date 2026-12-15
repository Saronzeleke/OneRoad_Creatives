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
      <section className="relative overflow-hidden">
        {/* Mobile Layout: Text Fully Overlaid on Photo */}
          <div className="md:hidden relative flex min-h-[calc(100svh-64px)] flex-col justify-end overflow-hidden">          {/* Full-width Background Image with Overlays */}
          <div className="absolute inset-0 z-0">
            {/* <Image
              src="/images/teamphoto.jpg"
              alt="OneRoad Creatives - Every story deserves to be remembered"
              fill
              className="object-contain"
              priority
              quality={100}
            /> */}
            {/* Blurred background fills the entire hero */}
<Image
  src="/images/teamphoto.jpg"
  alt=""
  fill
  priority
  quality={90}
  sizes="100vw"
  className="object-cover scale-110 blur-xl opacity-40"
/>

{/* Original photograph remains uncropped */}
<Image
  src="/images/teamphoto.jpg"
  alt="OneRoad Creatives team"
  fill
  priority
  quality={100}
  sizes="100vw"
  className="object-contain"
/>
            {/* Dark Cinematic Overlays - Theme Aware */}
            <div className="absolute inset-0" style={{ backgroundColor: `rgb(var(--background-rgb) / 0.5)` }} />
            <div className="absolute inset-0" style={{ background: `linear-gradient(to top, rgb(var(--background-rgb)), rgb(var(--background-rgb) / 0.3), transparent)` }} />
            <div className="absolute inset-0" style={{ background: `linear-gradient(to right, rgb(var(--background-rgb) / 0.2), transparent, rgb(var(--background-rgb) / 0.2))` }} />
          </div>

          {/* Mobile Content - Positioned at Bottom of Image */}
<div className="relative z-10 mx-auto flex w-full max-w-2xl flex-1 flex-col justify-end px-5 pb-16 pt-8 text-center">            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl mx-auto space-y-3"
            >
              {/* Eyebrow */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <span className="label-eyebrow inline-block text-primary drop-shadow-md">
                  About OneRoad Creatives
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="h1-hero text-3xl leading-[1.12] tracking-tight drop-shadow-lg"
                style={{ color: `rgb(var(--foreground-rgb))` }}
              >
                Every story deserves to be remembered.
              </motion.h1>

              {/* Subheading */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="text-xs md:text-sm max-w-2xl mx-auto leading-relaxed"
                style={{ color: `rgb(var(--foreground-rgb) / 0.85)` }}
              >
                We are OneRoad Creatives, a photography and video production studio capturing meaningful moments and transforming them into timeless visual stories.
              </motion.p>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="pt-3"
              >
                <Button
                  asChild
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-8 text-xs font-semibold tracking-wide rounded-lg shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/40 transition-all duration-300"
                >
                  <Link href="#purpose">Discover Our Story</Link>
                </Button>
              </motion.div>
            </motion.div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              className="flex flex-col items-center gap-2"
            >
              <span className="text-xs uppercase tracking-[0.2em]" style={{ color: `rgb(var(--foreground-rgb) / 0.4)` }}>Scroll</span>
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                style={{ color: `rgb(var(--primary))` }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </motion.div>
          </motion.div>
        </div>

        {/* Desktop Layout: Editorial Split (Image LEFT 55%, Content RIGHT 45%) */}
<div className="hidden md:flex relative min-h-[min(760px,calc(100svh-80px))] min-h-[560px] items-center overflow-hidden px-8 lg:px-12 xl:px-16">          
          {/* Left Column: Team Photography (55%) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative w-[54%] flex-shrink-0"          >
           <div className="relative h-[min(72vh,640px)] w-full overflow-hidden bg-neutral-900">
  <Image
    src="/images/teamphoto.jpg"
    alt="OneRoad Creatives team"
    fill
    priority
    quality={100}
    sizes="(max-width: 1280px) 54vw, 700px"
    className="object-contain"
  />
</div>
          </motion.div>

          {/* Right Column: Editorial Content (45%) */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
className="relative w-[46%] flex flex-col items-start justify-center pl-12 lg:pl-16 xl:pl-20 pr-4"            style={{ backgroundColor: `rgb(var(--background-rgb))` }}
          >
            <div className="max-w-md space-y-8">
              
              {/* Eyebrow */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <span 
                  className="label-eyebrow uppercase tracking-widest text-xs font-semibold"
                  style={{ color: `rgb(var(--primary))` }}
                >
                  About OneRoad Creatives
                </span>
              </motion.div>

              {/* Main Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="h2-serif leading-tight"
                style={{ color: `rgb(var(--foreground-rgb))` }}
              >
                Every story deserves to be remembered.
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.5 }}
                className="body-text leading-relaxed"
                style={{ color: `rgb(var(--foreground-rgb) / 0.8)` }}
              >
                We are OneRoad Creatives, a photography and video production studio capturing meaningful moments and transforming them into timeless visual stories.
              </motion.p>

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <Button
                  asChild
                  className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-10 text-sm font-semibold tracking-wider uppercase rounded-sm shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all duration-300"
                >
                  <Link href="#purpose">Discover Our Story</Link>
                </Button>
              </motion.div>
            </div>
          </motion.div>

          {/* Scroll Indicator - positioned in bottom right */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="absolute bottom-8 right-12 z-10"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              className="flex flex-col items-center gap-2"
            >
              <span className="text-xs uppercase tracking-[0.2em]" style={{ color: `rgb(var(--foreground-rgb) / 0.4)` }}>Scroll</span>
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                style={{ color: `rgb(var(--primary))` }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </motion.div>
          </motion.div>
        </div>
      </section>

{/* MISSION & VISION */}
      <section className="py-20 md:py-28" style={{ backgroundColor: `rgb(var(--card-rgb, var(--background-rgb)) / 0.3)` }}>
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 md:mb-20 text-center"
          >
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="label-eyebrow"
            >
              Our Foundation
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="h2-serif mt-6"
            >
              Vision & Mission
            </motion.h2>
          </motion.div>

          {/* Two-Column Editorial Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-20 max-w-5xl mx-auto">
            {/* MISSION */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0, duration: 0.6 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="relative group px-4 md:px-6 py-6 md:py-8 rounded-lg"
              style={{ backgroundColor: `rgb(var(--background-rgb) / 0.4)`, border: `1px solid rgb(var(--border))` }}
            >
              {/* Top Separator - Hidden on Mobile */}
              <motion.div 
                className="hidden md:block absolute -top-6 left-4 md:left-6 w-12 h-0.5 bg-gradient-to-r from-primary to-transparent"
                whileHover={{ width: '100%', transition: { duration: 0.4 } }}
              />
              
              <h3 className="h4-sans mb-4 md:mb-6 group-hover:text-primary transition-colors duration-300">
                Mission
              </h3>
              <p className="body-text text-muted-foreground text-sm md:text-base">
                To capture meaningful moments and tell compelling stories through thoughtful photography and cinematic video production.
              </p>

              {/* Bottom Separator - Hidden on Mobile */}
              <motion.div 
                className="hidden md:block absolute -bottom-6 left-4 md:left-6 w-12 h-0.5 bg-gradient-to-r from-primary to-transparent"
                whileHover={{ width: '100%', transition: { duration: 0.4 } }}
              />
            </motion.div>

            {/* VISION */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="relative group px-4 md:px-6 py-6 md:py-8 rounded-lg"
              style={{ backgroundColor: `rgb(var(--background-rgb) / 0.4)`, border: `1px solid rgb(var(--border))` }}
            >
              {/* Top Separator - Hidden on Mobile */}
              <motion.div 
                className="hidden md:block absolute -top-6 left-4 md:left-6 w-12 h-0.5 bg-gradient-to-r from-primary to-transparent"
                whileHover={{ width: '100%', transition: { duration: 0.4 } }}
              />
              
              <h3 className="h4-sans mb-4 md:mb-6 group-hover:text-primary transition-colors duration-300">
                Vision
              </h3>
              <p className="body-text text-muted-foreground text-sm md:text-base">
                To become a trusted creative production studio known for exceptional storytelling, lasting relationships, and work that inspires.
              </p>

              {/* Bottom Separator - Hidden on Mobile */}
              <motion.div 
                className="hidden md:block absolute -bottom-6 left-4 md:left-6 w-12 h-0.5 bg-gradient-to-r from-primary to-transparent"
                whileHover={{ width: '100%', transition: { duration: 0.4 } }}
              />
            </motion.div>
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
            <h2 className="h2-serif">
              Our Creative <span className="text-gradient">Founders</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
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
                      <h3 className="h4-sans mb-3">
                        {founder.name}
                      </h3>
                      <p className="label-eyebrow mb-5">
                        {founder.role}
                      </p>
                      <p className="body-text text-muted-foreground italic">
                        "{founder.philosophy}"
                      </p>
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* THE ONEROAD PROCESS*/}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16 md:mb-20 text-center"
          >
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="label-eyebrow"
            >
              How We Work
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="h2-serif mt-6"
            >
              The OneRoad Process
            </motion.h2>
          </motion.div>

          {/* Four-Stage Editorial Process */}
          <div className="max-w-6xl mx-auto">
            {/* Desktop: Horizontal Layout */}
            <div className="hidden md:block relative">
              {/* Connecting Line */}
              <div className="absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-primary/40 via-primary/60 to-primary/40" />

              {/* Four Columns */}
              <div className="grid grid-cols-4 gap-8">
                {[
                  {
                    number: '01',
                    title: 'Discover',
                    description: 'We understand your vision, goals, and expectations.',
                  },
                  {
                    number: '02',
                    title: 'Plan',
                    description: 'We prepare the creative direction and production details.',
                  },
                  {
                    number: '03',
                    title: 'Create',
                    description: 'We capture the moments and stories with care.',
                  },
                  {
                    number: '04',
                    title: 'Deliver',
                    description: 'We refine the final photographs and videos for delivery.',
                  },
                ].map((stage, idx) => (
                  <motion.div
                    key={stage.number}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1, duration: 0.6 }}
                    className="pt-20 text-center relative"
                  >
                    {/* Large Gold Number */}
                    <div className="number-large mb-6">
                      {stage.number}
                    </div>

                    {/* Title */}
                    <h3 className="h4-sans mb-3">
                      {stage.title}
                    </h3>

                    {/* Description */}
                    <p className="body-small text-muted-foreground">
                      {stage.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Mobile: Vertical Timeline */}
            <div className="md:hidden space-y-10">
              {[
                {
                  number: '01',
                  title: 'Discover',
                  description: 'We understand your vision, goals, and expectations.',
                },
                {
                  number: '02',
                  title: 'Plan',
                  description: 'We prepare the creative direction and production details.',
                },
                {
                  number: '03',
                  title: 'Create',
                  description: 'We capture the moments and stories with care.',
                },
                {
                  number: '04',
                  title: 'Deliver',
                  description: 'We refine the final photographs and videos for delivery.',
                },
              ].map((stage, idx) => (
                <motion.div
                  key={stage.number}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08, duration: 0.5 }}
                  className="flex gap-6"
                >
                  {/* Number */}
                  <div className="flex-shrink-0 text-4xl font-bold text-primary font-serif">
                    {stage.number}
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="h4-sans mb-2">
                      {stage.title}
                    </h3>
                    <p className="body-small text-muted-foreground">
                      {stage.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ROOTED IN ETHIOPIA SECTION */}
      <motion.section 
        className="relative min-h-[80vh] md:min-h-[90vh] flex items-center justify-center overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/ashenda.jpg"
            alt="Rooted in Ethiopia - OneRoad Creatives"
            fill
            sizes="100vw"
            className="object-cover object-top"
            quality={100}
          />
          {/* Cinematic Dark Overlays - Theme Aware */}
          <div className="absolute inset-0" style={{ backgroundColor: `rgb(var(--background-rgb) / 0.5)` }} />
          <div className="absolute inset-0" style={{ background: `linear-gradient(to top, rgb(var(--background-rgb)), rgb(var(--background-rgb) / 0.4), rgb(var(--background-rgb) / 0.2))` }} />
          <div className="absolute inset-0" style={{ background: `linear-gradient(to right, rgb(var(--background-rgb) / 0.3), transparent, rgb(var(--background-rgb) / 0.3))` }} />
        </div>

        {/* Content */}
        <motion.div 
          className="relative z-10 container mx-auto px-6 text-center max-w-3xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Eyebrow */}
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="label-eyebrow"
          >
            Our Home
          </motion.span>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="h1-hero mb-6 mt-6"
            style={{ color: `rgb(var(--foreground-rgb))` }}
          >
            Rooted in Ethiopia.<br />Creating stories without limits.
          </motion.h2>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="body-text max-w-2xl mx-auto mb-8"
            style={{ color: `rgb(var(--foreground-rgb) / 0.8)` }}
          >
            Based in Addis Ababa, we bring creative ideas to life through photography and video production that tells your unique story.
          </motion.p>

          {/* Location Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="inline-block"
          >
            <div className="border border-primary/40 rounded-full px-6 py-3">
              <span className="label-eyebrow">📍 Addis Ababa, Ethiopia</span>
            </div>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* FINAL CTA */}
      <section className="py-24 md:py-32" style={{ background: `linear-gradient(to bottom, rgb(var(--background-rgb)), rgb(var(--background-rgb)))` }}>
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            {/* Headline */}
            <h2 className="h1-hero mb-6 md:mb-8" style={{ color: `rgb(var(--foreground-rgb))` }}>
              Let's create something <span className="text-primary">worth remembering.</span>
            </h2>

            {/* Supporting Text */}
            <p className="body-text mb-10 md:mb-12" style={{ color: `rgb(var(--foreground-rgb) / 0.7)` }}>
              Have a story to tell or a moment to capture? We'd love to hear about it.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-primary hover:bg-primary/90 h-14 sm:h-16 px-10 sm:px-14 text-xs sm:text-sm font-bold uppercase tracking-widest shadow-lg shadow-primary/50 hover:shadow-primary/70 transition-all duration-300 rounded-lg" style={{ color: `rgb(var(--primary-foreground))` }}>
                <Link href="/contact">
                  Start a Project
                  <ArrowRight className="ml-3 h-4 sm:h-5 w-4 sm:w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-14 sm:h-16 px-10 sm:px-14 text-xs sm:text-sm font-bold uppercase tracking-widest border-primary/40 hover:bg-primary/5 hover:border-primary transition-all duration-300 rounded-lg" style={{ color: `rgb(var(--foreground-rgb))` }}>
                <Link href="/portfolio">
                  Explore Our Work
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
