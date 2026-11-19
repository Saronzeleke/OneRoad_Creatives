'use client';

import { PageLayout } from '@/components/layout/page-layout';
import { Button } from '@/components/ui/button';
import { FeaturedReels, type VideoReel } from '@/components/video/featured-reels';
import { ProductShowcase } from '@/components/portfolio/product-showcase';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Camera, Sparkles, Users, ArrowRight, Play, Aperture, Video, Images } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { getFeaturedVideos } from '@/lib/video/video-manager';
import { getFeaturedTestimonials } from '@/lib/testimonials/testimonials-manager';
import type { Testimonial } from '@/lib/testimonials/testimonials-manager';

const fadeUp: any = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

// Featured reels data - showcase key videos
const featuredReels: VideoReel[] = [
  {
    id: 'reel-1',
    title: 'Wedding Highlights Reel',
    description: 'Cinematic capture of love and celebration',
    videoUrl: '/videos/wedd.mp4',
    posterUrl: '/images/musilm_wedding_cover.jpg',
    category: 'Wedding',
  },
  {
    id: 'reel-2',
    title: 'Event Showreel',
    description: 'Professional event coverage and moments',
    videoUrl: '/videos/ACSIS _HAILE_GRAND_RECAP.mp4',
    posterUrl: '/images/event2.webp',
    category: 'Event',
  },
  {
    id: 'reel-3',
    title: 'Graduation Celebration',
    description: 'Capturing academic achievement and joy',
    videoUrl: '/videos/graduation.mp4',
    posterUrl: '/images/graduate.webp',
    category: 'Graduation',
  },
   {
    id: 'reel-4',
    title: 'Showreel',
    description: 'Cinimatic videoshoot coverage and moments',
    videoUrl: '/videos/showreel.mp4',
    posterUrl: '/images/vaccation.jpg',
    category: 'videoshoot',
  },
];

export default function Home() {
  const [dynamicReels, setDynamicReels] = useState<VideoReel[]>(featuredReels);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadContent = async () => {
      const videosResult = await getFeaturedVideos(3);
      if (videosResult.success && videosResult.data && videosResult.data.length > 0) {
        const reels = (videosResult.data as any[]).map((item: any) => ({
          id: item.id,
          title: item.title,
          description: item.description || '',
          videoUrl: item.media_path || '',
          posterUrl: (item.video_poster_path || item.image_path) || undefined,
          category: item.category || 'Event',
        }));
        setDynamicReels(reels);
      }

      const testimonialsResult = await getFeaturedTestimonials(3);
      if (testimonialsResult.success && testimonialsResult.data) {
        setTestimonials(testimonialsResult.data);
      }

      setIsLoading(false);
    };

    loadContent();
  }, []);

  return (
    <PageLayout>
      {/*Hero */}
      <section className="relative flex min-h-[100vh] items-center justify-center overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070&auto=format&fit=crop"
            className="absolute inset-0 h-full w-full object-cover scale-105"
          >
            <source src="/videos/back.mp4" type="video/mp4" />
          </video>

          {/* Deep, moody overlays - intentional dark for cinematic feel */}
          <div className="absolute inset-0 bg-black/75" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center pt-20">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8 flex justify-center"
          >
            <span className="label-pill bg-white/10 border-white/20 text-white backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse mr-2" />
              Photography & Film Studio
            </span>
          </motion.div>

          <motion.h1
            custom={0.3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mb-8 text-6xl font-serif tracking-tight text-white md:text-8xl lg:text-[100px] leading-[1.15] text-balance"
          >
            Every frame tells a story. <br />
            <span className="text-primary italic pr-2">Make yours unforgettable.</span>
          </motion.h1>

          <motion.p
            custom={0.5}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mb-12 mx-auto max-w-xl text-lg text-white/75 md:text-xl font-light leading-relaxed"
          >
            Capturing unforgettable photos and films for people, events, and brands that stand out.          </motion.p>

          <motion.div
            custom={0.7}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 h-14 px-10 text-sm font-bold tracking-widest uppercase w-full sm:w-auto"
            >
              <Link href="/book">Book a Session</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/25 text-white bg-transparent hover:bg-white/10 hover:border-white/40 backdrop-blur-sm h-14 px-10 text-sm font-bold tracking-widest uppercase transition-all duration-300 w-full sm:w-auto"
            >
              <Link href="/portfolio">View Portfolio</Link>
            </Button>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">Scroll</span>
          <div className="h-12 w-px bg-gradient-to-b from-white/40 to-transparent" />
        </motion.div>
      </section>

      {/*Trust Strip - Social Proof Immediately After Hero */}
      <section className="relative py-8 bg-background border-b border-border/30">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-8 sm:gap-16 text-center"
          >
            <div>
              <div className="text-3xl font-bold text-primary mb-1">40+</div>
              <div className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">Happy Clients</div>
            </div>
            <div className="hidden sm:block w-px h-12 bg-border/50"></div>
            <div>
              <div className="text-3xl font-bold text-primary mb-1">50+</div>
              <div className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">Films & Photos</div>
            </div>
            <div className="hidden sm:block w-px h-12 bg-border/50"></div>
            <div>
              <div className="text-3xl font-bold text-primary mb-1">6+</div>
              <div className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">Years Crafting</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/*The Standard (Why Choose Us) */}
      <section className="py-32 bg-muted relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-20 text-center"
          >
            <span className="label-pill mb-5 inline-flex">The ONEROAD Creatives Standard</span>
            <h2 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              Precision. Intention. Artistry.
            </h2>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Aperture,
                title: 'Cinematic Mastery',
                description: 'Technical excellence meets creative vision. Precision lighting, intentional composition.',
              },
              {
                icon: Sparkles,
                title: 'Uncompromising Detail',
                description: 'From consultation through final delivery, every element receives meticulous attention.',
              },
              {
                icon: Users,
                title: 'Your Story Matters',
                description: 'We listen first. Your vision and values guide every creative decision.',
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="p-8 border border-border rounded-xl bg-card hover:bg-card/90 hover:border-primary/60 hover:shadow-lg transition-all duration-300 group cursor-pointer relative overflow-hidden"
              >
                {/* Subtle glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-primary/0 transition-all duration-300 pointer-events-none" />
                
                <div className="mb-6 relative z-10">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <feature.icon className="h-8 w-8 text-primary" strokeWidth={1.5} aria-hidden="true" />
                  </motion.div>
                </div>
                <h3 className="mb-3 text-xl font-bold text-foreground tracking-tight relative z-10">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed font-light relative z-10">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-32 relative overflow-hidden bg-background">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-background pointer-events-none" />
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6"
          >
            <div>
              <span className="label-pill mb-5 inline-flex">Our Expertise</span>
              <h2 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">
                Curated Services
              </h2>
              <p className="text-muted-foreground mt-3 max-w-xl leading-relaxed">
                Every occasion, every vision—captured your way.
              </p>
            </div>
            <Link
              href="/services"
              className="group flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary hover:text-primary/80 transition-colors shrink-0"
            >
              View All Services
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                id: 'service-1',
                title: 'Commercial',
                description: 'High-impact product and brand photography designed to elevate your business.',
                image: '/images/chef.jpg',
                tag: 'Commercial',
              },
              {
                id: 'service-2',
                title: 'Corporate',
                description: 'Professional photography for corporate events, conferences, and team experiences.',
                image: '/images/ashenda.jpg',
                tag: 'Corporate',
              },
              {
                id: 'service-3',
                title: 'Events',
                description: 'Comprehensive event coverage from intimate gatherings to grand celebrations.',
                image: '/images/gumaaward3.jpg',
                tag: 'Event',
              },
              {
                id: 'service-4',
                title: 'Wedding',
                description: 'Timeless wedding photography capturing love, emotion, and every precious moment.',
                image: '/images/wedding.jpg',
                tag: 'Wedding',
              },
              {
              id: 'service-5',
              title: 'Islamic Wedding',
              description: 'Capturing the beauty of love, faith, and tradition through timeless moments that make every wedding unforgettable.',
              image: '/images/musilm_wedding.jpg',
              tag: 'Islamic Wedding',
              },
              {
                id: 'service-6',
                title: 'Graduation',
                description: 'Cinematic capture of academic milestones and celebratory moments.',
                image: '/images/graduate.webp',
                tag: 'Graduation',
              },
            ].map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="group relative overflow-hidden rounded-2xl cursor-pointer aspect-[3/4] shadow-lg hover:shadow-2xl transition-shadow duration-300"
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  priority={index < 2}
                  className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                />
                
                {/* Enhanced gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent opacity-90 group-hover:opacity-85 transition-opacity duration-500" />
                
                {/* Service Tag */}
                <div className="absolute top-6 left-6 z-20">
                  <motion.span 
                    className="px-4 py-1.5 bg-primary/90 backdrop-blur-md border border-primary/40 text-white text-xs font-bold uppercase tracking-widest rounded-full"
                    whileHover={{ scale: 1.05 }}
                  >
                    {service.tag}
                  </motion.span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-8 z-10 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                  <motion.h3 
                    className="mb-3 text-2xl font-bold text-white tracking-tight leading-tight"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                  >
                    {service.title}
                  </motion.h3>
                  <motion.p 
                    className="text-sm text-white/85 leading-relaxed font-light mb-4"
                  >
                    {service.description}
                  </motion.p>
                  <motion.div 
                    className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest"
                    whileHover={{ x: 4 }}
                  >
                    Learn More <ArrowRight className="h-3.5 w-3.5" />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/*Product & Commercial Showcase*/}
      <ProductShowcase />

      {/*  Featured Event Gallery  */}
      <section className="py-32 relative overflow-hidden bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6"
          >
            <div>
              <span className="label-pill mb-5 inline-flex">Event Coverage</span>
              <h2 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">
                Moments That Matter
              </h2>
            </div>
            <Link
              href="/portfolio?category=Events"
              className="group flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors"
            >
              View All Events
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              { image: '/images/Events/DSC00119.jpg', title: 'Unforgettable Coverage' },
              { image: '/images/Events/DSC00332.jpg', title: 'Amazing Moments' },
              { image: '/images/Events/DSC00892.jpg', title: 'Authentic Capture' },
              { image: '/images/Events/event1.jpg', title: 'Dynamic Energy' },
              { image: '/images/Events/event5.jpg', title: 'Detail & Emotion' },
              { image: '/images/Events/event10.jpg', title: 'Celebration party' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.6 }}
                className="group relative overflow-hidden rounded-lg aspect-square cursor-pointer"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent pointer-events-none" />
                <div className="absolute inset-0 flex items-end p-6 z-10">
                  <p className="text-white font-semibold text-sm">
                    {item.title}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/*Client Testimonials (Service Card Style)*/}
      {testimonials.length > 0 && (
        <section className="relative py-20 md:py-32 px-6 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-background pointer-events-none" />

          <div className="container mx-auto max-w-6xl relative z-10">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-16 text-center"
            >
              <span className="label-pill mb-5 inline-flex">Client Work</span>
              <h2 className="mb-6 text-4xl md:text-5xl font-bold tracking-tight text-foreground">
                Trusted by Professionals
              </h2>
              <p className="max-w-2xl mx-auto text-lg text-muted-foreground leading-relaxed">
                Real results from real clients. Weddings, events, brands, and moments that matter.
              </p>
            </motion.div>

            {/* Testimonials Grid - Full Height Image Cards */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.slice(0, 3).map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative overflow-hidden rounded-2xl cursor-pointer aspect-[3/4] shadow-lg hover:shadow-2xl transition-shadow duration-300"
                >
                  {/* Client Photo Background */}
                  {testimonial.client_photo_path ? (
                    <Image
                      src={testimonial.client_photo_path}
                      alt={testimonial.client_name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      priority={index < 2}
                      className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-primary/10" />
                  )}
                  
                  {/* Enhanced Dark Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent opacity-90 group-hover:opacity-85 transition-opacity duration-500" />

                  {/* Content - Bottom Overlay - Always Visible */}
                  <div className="absolute bottom-0 left-0 right-0 p-8 z-10 bg-gradient-to-t from-black/98 via-black/85 to-transparent flex flex-col justify-end h-full">
                    {/* Testimonial Quote - THE HERO */}
                    <p 
                      className="text-base text-white/95 leading-relaxed font-light mb-6 italic"
                    >
                      "{testimonial.testimonial_text}"
                    </p>

                    {/* Client Info - Name + Professional Context */}
                    <h3 
                      className="mb-1 text-lg font-bold text-white tracking-tight"
                    >
                      {testimonial.client_name}
                    </h3>

                    {/* Title & Company - Professional Credibility */}
                    {(testimonial.client_title || testimonial.client_company) && (
                      <p 
                        className="text-xs text-white/70 font-semibold mb-4"
                      >
                        {testimonial.client_title}
                        {testimonial.client_title && testimonial.client_company && ' • '}
                        {testimonial.client_company}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/*  Featured Reels (Video Showcase)*/}
      <section className="py-32 relative overflow-hidden bg-muted">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center"
          >
            <span className="label-pill mb-5 inline-flex">Featured Work</span>
            <h2 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl mb-4">
              See Our Work in Motion
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed font-light">
              Cinematic photos and films that capture every precious moment.
            </p>
          </motion.div>

          <FeaturedReels reels={isLoading ? featuredReels : dynamicReels} />
        </div>
      </section>
      {/* Video Feature (Showreel) */}
      <section className="py-32 bg-background relative overflow-hidden">
        <div className="absolute inset-0 noise-texture opacity-30 pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid gap-16 lg:grid-cols-2 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="label-pill mb-6 inline-flex">Motion</span>
              <h2 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl mb-6 text-balance leading-[1.1]">
                Emotion in <br /> <span className="text-gradient font-serif italic">Motion.</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-10 max-w-md font-light text-lg">
                From the first shot to the final edit, we create films that capture atmosphere, emotion, and detail.
              </p>
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-8 text-sm font-bold uppercase tracking-widest">
                <Link href="/portfolio">Explore Our Films</Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border group cursor-pointer"
            >
              <Image
                src="/images/oneroad-logo.PNG"
                alt="Video production showcase"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
                className="object-cover transition-transform duration-1000 group-hover:scale-105 opacity-70 group-hover:opacity-90"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="play-glow flex h-20 w-20 items-center justify-center rounded-full bg-black/50 backdrop-blur-md border border-white/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/20 group-hover:border-primary">
                  <Play className="h-8 w-8 text-white fill-white ml-1 group-hover:text-primary transition-colors" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/black_1.PNG"
            alt="Photography studio background"
            fill
            sizes="100vw"
            loading="eager"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/85" />
        </div>

        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="mb-6 text-5xl font-bold tracking-tighter text-white md:text-7xl text-balance">
              Let's Make Something <br /> <span className="text-gradient font-serif italic">Worth Remembering.</span>
            </h2>
            <p className="mb-12 text-white/75 max-w-md mx-auto text-lg font-light">
              Tell us what you have in mind. We'll help turn your idea into unforgettable photos or film.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-10 text-sm font-bold uppercase tracking-widest"
              >
                <Link href="/book">Let's Plan Your Shoot</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-white/25 text-white bg-transparent hover:bg-white/10 hover:border-white/40 h-14 px-10 text-sm font-bold uppercase tracking-widest"
              >
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}