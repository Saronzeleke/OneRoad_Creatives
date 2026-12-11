'use client';

import { PageLayout } from '@/components/layout/page-layout';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Play, Film, Heart, Palette, Target, ArrowRight, X } from 'lucide-react';
import Image from 'next/image';
import { useState, useRef, useEffect } from 'react';

// Check if user prefers reduced motion
const prefersReducedMotion = () => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

const FEATURED_FILMS = [
  {
    id: 'featured-1',
    title: 'Wedding Celebration',
    videoPath: '/videos/wedd.mp4',
    posterPath: '/images/Ortodox_wedding.webp',
    objectPosition: 'center 35%',
  },
  {
    id: 'featured-2',
    title: 'Muslim Wedding Celebration',
    videoPath: '/videos/musilm_wedding.mp4',
    posterPath: '/images/musilm_wedding_cover.jpg',
  },
];

const VIDEO_CATEGORIES = [
  {
    category: 'Featured',
    description: 'Our most celebrated work — cinematic storytelling that captures what matters most',
    icon: Film,
    videos: [
      {
        id: 'featured-1',
        title: 'Wedding Celebration',
        videoPath: '/videos/wedd.mp4',
        posterPath: '/images/Ortodox_wedding.webp',
        objectPosition: 'center 35%',
      },
      {
        id: 'featured-2',
        title: 'Muslim Wedding Celebration',
        videoPath: '/videos/musilm_wedding.mp4',
        posterPath: '/images/musilm_wedding_cover.jpg',
        objectPosition: 'center 40%',
      },
      {
        id: 'featured-3',
        title: 'Showreel',
        videoPath: '/videos/showreel.mp4',
        posterPath: '/images/showreel.png',
        objectPosition: 'center 22%',
      },
      {
        id: 'featured-4',
        title: 'ACSIS Haile Grand Recap',
        videoPath: '/videos/ACSIS _HAILE_GRAND_RECAP.mp4',
        posterPath: '/images/event2.webp',
        objectPosition: 'center 28%',
      },
    ],
  },
  {
    category: 'Weddings & Ceremonies',
    description: 'Cinematic wedding films capturing love, tradition, and celebration',
    icon: Heart,
    videos: [
      {
        id: '1',
        title: 'Ortodox Wedding',
        videoPath: '/videos/wedd.mp4',
        posterPath: '/images/Ortodox_wedding.webp',
        objectPosition: 'center 35%',
      },
      {
        id: '2',
        title: 'Wedding Reception',
        videoPath: '/videos/back.mp4',
        posterPath: '/images/weddingflower.webp',
        objectPosition: 'center 35%',
      },
      {
        id: '2a',
        title: 'Muslim Wedding',
        videoPath: '/videos/muslim_weddin2.mp4',
        posterPath: '/images/musilm_wedding_cover.jpg',
        objectPosition: 'center 40%',
        needsRotation: true,
      },
      {
        id: '3',
        title: 'Graduation Ceremony',
        videoPath: '/videos/graduation.mp4',
        posterPath: '/images/graduate.webp',
        objectPosition: 'center 35%',
      },
    ],
  },
  {
    category: 'Cultural Heritage',
    description: 'Ethiopian traditions and celebrations captured with authentic storytelling',
    icon: Palette,
    videos: [
      {
        id: '4',
        title: 'Ashenda Traditional Event',
        videoPath: '/videos/ashenda.mp4',
        posterPath: '/images/ashenda.jpg',
        objectPosition: 'center 18%',
      },
      {
        id: '6',
        title: 'Melse Ceremony',
        videoPath: '/videos/Melse.mp4',
        posterPath: '/images/mels_cover.webp',
        objectPosition: 'center 5%',
        needsRotation: true,
      },
      {
        id: '7',
        title: 'Shimglena Festival',
        videoPath: '/videos/shmglna.mp4',
        posterPath: '/images/shmglna.jpg',
        objectPosition: 'center 25%',
      },
      {
        id: '5b',
        title: 'Baptism Ceremony',
        videoPath: '/videos/baptzing.mp4',
        posterPath: '/images/baptz1.webp',
        objectPosition: 'center 35%',
      },
    ],
  },
  {
    category: 'Aerial Cinematography',
    description: 'Stunning drone perspectives capturing landscapes and events from above',
    icon: Target,
    videos: [
      {
        id: 'drone-1',
        title: 'Aerial Cinematography',
        videoPath: '/videos/drone-footage.MP4',
        posterPath: '/images/collaborators/dega water logo.jpg',
        objectPosition: 'center',
        needsRotation: true,
      },
    ],
  },
  {
    category: 'Commercial & Creative',
    description: 'Product showcases, social media content, and versatile creative work',
    icon: Target,
    videos: [
      {
        id: 'hema-1',
        title: 'Hema Burger Commercial',
        videoPath: '/images/PRODUCT PHOTOGRAPHY AND VIDEOGRAPHY REALSHOW/Hema burger-.mp4',
        posterPath: '/images/hema_burger.png',
      },
      {
        id: 'hema-2',
        title: 'Hema Sandwich Commercial',
        videoPath: '/images/PRODUCT PHOTOGRAPHY AND VIDEOGRAPHY REALSHOW/Hema sandwich .mp4',
        posterPath: '/images/PRODUCT PHOTOGRAPHY AND VIDEOGRAPHY REALSHOW/product7.jpg',
      },
      {
        id: 'social-1',
        title: 'Real Estate Showcase',
        videoPath: '/videos/SOCIAL MEDIAL VIDEOS/REALSTATE VIDEO.mp4',
        posterPath: '/videos/SOCIAL MEDIAL VIDEOS/realstate_cover.png',
        objectPosition: 'center 20%',
      },
      {
        id: 'social-2',
        title: 'Social Media Reel',
        videoPath: '/videos/SOCIAL MEDIAL VIDEOS/socialmedia.mp4',
        posterPath: '/images/socialmedia.png',
        objectPosition: 'center 25%',
      },
      {
        id: 'social-4',
        title: 'Creative Content',
        videoPath: '/videos/SOCIAL MEDIAL VIDEOS/6(hadas.mp4',
        posterPath: '/videos/SOCIAL MEDIAL VIDEOS/hadas_cover.png',
        objectPosition: 'center 25%',
      },
      {
        id: 'social-5',
        title: 'Digital Engagement',
        videoPath: '/videos/SOCIAL MEDIAL VIDEOS/1.mp4',
        posterPath: '/videos/SOCIAL MEDIAL VIDEOS/1_cover.png',
        objectPosition: 'center 25%',
      },
      {
        id: 'social-6',
        title: 'Creative Reel',
        videoPath: '/videos/SOCIAL MEDIAL VIDEOS/1tesh t.mp4',
        posterPath: '/videos/SOCIAL MEDIAL VIDEOS/1tesh_cover.png',
        objectPosition: 'center 25%',
      },
    ],
  },
];

export default function VideosPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<any>(null);

  const filteredCategory = selectedCategory
    ? VIDEO_CATEGORIES.find((c) => c.category === selectedCategory)
    : null;

  return (
    <PageLayout>
      {/* MOBILE HERO - Cinematic Full-Screen Video Background */}
      <section className="md:hidden relative w-full h-screen overflow-hidden bg-black">
        {/* Background Video - with reduced-motion support */}
        <video
          src={FEATURED_FILMS[0].videoPath}
          poster={FEATURED_FILMS[0].posterPath}
          muted
          autoPlay={!prefersReducedMotion()}
          loop
          playsInline
          preload="metadata"
          aria-label="Featured wedding celebration video background"
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        {/* Dark Gradient Overlay - for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />

        {/* Content Overlay - positioned at bottom */}
        <div className="absolute inset-0 flex flex-col justify-end px-6 pb-20 z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion() ? 0 : 0.8 }}
            className="space-y-6"
          >
            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion() ? 0 : 0.8, delay: prefersReducedMotion() ? 0 : 0.1 }}
              className="h1-hero text-white leading-tight"
              style={{ color: 'rgb(245, 241, 232)' }}
            >
              Stories in Motion.<br />
              Creativity in <span className="text-primary">Every Frame</span>.
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion() ? 0 : 0.8, delay: prefersReducedMotion() ? 0 : 0.2 }}
              className="body-text text-white/85 leading-relaxed max-w-sm"
            >
              Intimate celebrations and flagship brand films, crafted with cinema-grade precision and quiet elegance.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion() ? 0 : 0.8, delay: prefersReducedMotion() ? 0 : 0.3 }}
              className="flex flex-col gap-3 pt-4"
            >
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-8 text-xs font-bold uppercase tracking-wider w-full"
                onClick={() => setSelectedVideo(FEATURED_FILMS[0])}
                aria-label="Watch showreel video"
              >
                <Play className="h-4 w-4 mr-2" />
                Watch Showreel
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/40 text-white hover:bg-white/10 h-12 px-8 text-xs font-bold uppercase tracking-wider w-full"
                onClick={() => {
                  document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
                }}
                aria-label="Explore films gallery"
              >
                Explore Films
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* TABLET HERO - Optimized Two Column Layout (768px - 1023px) */}
      <section className="hidden md:block lg:hidden relative bg-background overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/55 to-background/30" />

        <div className="relative z-10">
          <div className="container mx-auto px-6 py-16 md:py-20 min-h-[500px] md:min-h-[500px] flex items-center">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center w-full">
              
              {/* Left Content */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: prefersReducedMotion() ? 0 : 0.7, delay: prefersReducedMotion() ? 0 : 0.15 }}
                className="flex flex-col justify-center"
              >
                <h1 className="h2-serif mb-5">
                  Stories in Motion. <br />
                  Creativity in <span className="text-primary">Every Frame</span>.
                </h1>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: prefersReducedMotion() ? 0 : 0.7, delay: prefersReducedMotion() ? 0 : 0.35 }}
                  className="body-text text-muted-foreground mb-8"
                >
                  Intimate celebrations and flagship brand films, crafted with cinema-grade precision and quiet elegance.
                </motion.p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    size="lg"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-7 text-xs font-bold uppercase tracking-wider"
                    onClick={() => setSelectedVideo(FEATURED_FILMS[0])}
                    aria-label="Watch showreel video"
                  >
                    <Play className="h-4 w-4 mr-2" />
                    Watch Showreel
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-border/60 text-foreground hover:bg-muted h-12 px-7 text-xs font-bold uppercase tracking-wider"
                    onClick={() => {
                      document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    aria-label="View all films gallery"
                  >
                    View All Films
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </motion.div>

              {/* Right Featured Video */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: prefersReducedMotion() ? 0 : 0.7, delay: prefersReducedMotion() ? 0 : 0.3 }}
                className="w-full"
              >
                <div
                  onClick={() => setSelectedVideo(FEATURED_FILMS[0])}
                  className="group relative w-full aspect-video rounded-lg overflow-hidden cursor-pointer shadow-lg"
                  aria-label="Featured video preview"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      setSelectedVideo(FEATURED_FILMS[0]);
                    }
                  }}
                >
                  {/* Video with metadata preload */}
                  <video
                    src={FEATURED_FILMS[0].videoPath}
                    muted
                    playsInline
                    preload="metadata"
                    autoPlay={!prefersReducedMotion()}
                    loop
                    poster={FEATURED_FILMS[0].posterPath}
                    className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
                    aria-hidden="true"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />

                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/95 shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <Play className="h-6 w-6 text-primary-foreground fill-primary-foreground ml-1" />
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="h4-sans mb-1">{FEATURED_FILMS[0].title}</h3>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* DESKTOP HERO - Two Column Layout (1024px+) */}
      <section className="hidden lg:block relative bg-background overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/55 to-background/30" />

        <div className="relative z-10">
          <div className="container mx-auto px-6 py-14 md:py-20 lg:py-28 min-h-[auto] md:min-h-[580px] lg:min-h-screen flex items-center">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center w-full">
              
              {/* Left Content */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="flex flex-col justify-center"
              >
                <h1 className="h1-hero mb-5">
                  Stories in Motion. <br />
                  Creativity in <span className="text-primary">Every Frame</span>.
                </h1>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.35 }}
                  className="body-text text-muted-foreground mb-8 max-w-lg"
                >
                  Intimate celebrations and flagship brand films, crafted with cinema-grade precision and quiet elegance.                </motion.p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    size="lg"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-7 text-xs font-bold uppercase tracking-wider"
                    onClick={() => setSelectedVideo(FEATURED_FILMS[0])}
                  >
                    <Play className="h-4 w-4 mr-2" />
                    Watch Showreel
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-border/60 text-foreground hover:bg-muted h-12 px-7 text-xs font-bold uppercase tracking-wider"
                    onClick={() => {
                      document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    View All Films
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </motion.div>

              {/* Right Featured Video */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="w-full"
              >
                <div
                  onClick={() => setSelectedVideo(FEATURED_FILMS[0])}
                  className="group relative w-full aspect-video rounded-xl overflow-hidden cursor-pointer shadow-2xl"
                  aria-label="Featured video preview"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      setSelectedVideo(FEATURED_FILMS[0]);
                    }
                  }}
                >
                  {/* Video plays automatically */}
                  <video
                    src={FEATURED_FILMS[0].videoPath}
                    muted
                    playsInline
                    preload="metadata"
                    autoPlay
                    loop
                    poster={FEATURED_FILMS[0].posterPath}
                    className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
                    aria-hidden="true"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />

                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-full bg-primary/95 shadow-xl group-hover:scale-110 transition-transform duration-300">
                      <Play className="h-7 w-7 md:h-8 md:w-8 text-primary-foreground fill-primary-foreground ml-1" />
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="h4-sans mb-1">{FEATURED_FILMS[0].title}</h3>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-20 md:py-28 bg-background" id="gallery">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: prefersReducedMotion() ? 0 : 0.6 }}
            className="mb-12"
          >
            <h2 className="h2-serif">
              Complete <span className="text-primary">Videos</span>
            </h2>
          </motion.div>

          {/* Filters */}
          {/* Desktop: Inline flex layout */}
          <div className="hidden md:flex md:flex-wrap md:mb-14 md:gap-2">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                selectedCategory === null
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-muted-foreground hover:text-foreground'
              }`}
              aria-label="Show all video categories"
            >
              All
            </button>

            {VIDEO_CATEGORIES.map((cat) => (
              <button
                key={cat.category}
                onClick={() => setSelectedCategory(cat.category)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-2 ${
                  selectedCategory === cat.category
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-muted-foreground hover:text-foreground'
                }`}
                aria-label={`Filter videos by ${cat.category}`}
                aria-pressed={selectedCategory === cat.category}
              >
                <cat.icon className="h-3.5 w-3.5" aria-hidden="true" />
                {cat.category}
              </button>
            ))}
          </div>

          {/* Mobile: 2-column grid layout (premium) */}
          <div className="md:hidden mb-14 grid grid-cols-2 gap-3 sm:gap-4">
            <motion.button
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedCategory(null)}
              className={`w-full px-5 py-4 rounded-lg font-semibold uppercase tracking-wider text-xs transition-all duration-300 border ${
                selectedCategory === null
                  ? 'bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/30'
                  : 'bg-secondary/70 text-muted-foreground border-border/50 hover:border-primary/40 hover:text-foreground hover:bg-secondary/90'
              }`}
              aria-label="Show all video categories"
              aria-pressed={selectedCategory === null}
            >
              All
            </motion.button>

            {VIDEO_CATEGORIES.map((cat, idx) => (
              <motion.button
                key={cat.category}
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.3, delay: (idx + 1) * 0.08 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedCategory(cat.category)}
                className={`w-full px-5 py-4 rounded-lg font-semibold uppercase tracking-wider text-xs transition-all duration-300 border flex items-center justify-center gap-2 ${
                  selectedCategory === cat.category
                    ? 'bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/30'
                    : 'bg-secondary/70 text-muted-foreground border-border/50 hover:border-primary/40 hover:text-foreground hover:bg-secondary/90'
                }`}
                aria-label={`Filter videos by ${cat.category}`}
                aria-pressed={selectedCategory === cat.category}
              >
                <cat.icon className="h-4 w-4" aria-hidden="true" />
                <span>{cat.category}</span>
              </motion.button>
            ))}
          </div>

          {/* Grid */}
          {!selectedCategory ? (
            <div className="space-y-16">
              {VIDEO_CATEGORIES.map((catGroup, catIdx) => (
                <motion.div
                  key={catGroup.category}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: prefersReducedMotion() ? 0 : 0.6,
                    delay: prefersReducedMotion() ? 0 : catIdx * 0.1,
                  }}
                >
                  <h3 className="h3-serif mb-7 flex items-center gap-3">
                    <catGroup.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                    {catGroup.category}
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                    {catGroup.videos.map((video, idx) => (
                      <VideoCard
                        key={video.id}
                        video={video}
                        index={idx}
                        onPlay={() => setSelectedVideo(video)}
                      />
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: prefersReducedMotion() ? 0 : 0.6 }}
            >
              <div className="mb-8">
                <h3 className="h3-serif mb-2">
                  {filteredCategory?.category}
                </h3>
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: prefersReducedMotion() ? 0 : 0.6, delay: prefersReducedMotion() ? 0 : 0.1 }}
                  className="body-small"
                >
                  {filteredCategory?.description}
                </motion.p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                {filteredCategory?.videos.map((video, idx) => (
                  <VideoCard
                    key={video.id}
                    video={video}
                    index={idx}
                    onPlay={() => setSelectedVideo(video)}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA  */}
      <section className="py-10 md:py-16 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: prefersReducedMotion() ? 0 : 0.7, delay: prefersReducedMotion() ? 0 : 0.1 }}
              className="h2-serif mb-8"
            >
              Let us create <span className='text-gradient'>something cinematic together</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: prefersReducedMotion() ? 0 : 0.7, delay: prefersReducedMotion() ? 0 : 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button asChild size="lg" className="h-12 px-8 text-sm uppercase tracking-wider" aria-label="Book your moments">
                <Link href="/book">Book Your Moments</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 px-8 text-sm uppercase tracking-wider"
                aria-label="Get in touch with our team"
              >
                <Link href="/contact">Get in Touch</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {selectedVideo && (
        <VideoModal video={selectedVideo} onClose={() => setSelectedVideo(null)} />
      )}
    </PageLayout>
  );
}

/*  VIDEO CARD */

function VideoCard({
  video,
  index,
  onPlay,
}: {
  video: any;
  index: number;
  onPlay: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!videoRef.current) return;

    if (isHovered) {
      videoRef.current.play().catch(() => {});
    } else {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, [isHovered]);

  const objectPosition = video.objectPosition || 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        delay: prefersReducedMotion() ? 0 : index * 0.05,
        duration: prefersReducedMotion() ? 0 : 0.6,
      }}
      onClick={onPlay}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onPlay();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Play video: ${video.title}`}
      className="group relative aspect-video rounded-xl overflow-hidden bg-neutral-950 cursor-pointer shadow-md hover:shadow-xl transition-shadow duration-300"
    >
      {video.posterPath && (
        <Image
          src={video.posterPath}
          alt={video.title}
          fill
          loading="lazy"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={`transition-all duration-500 ${
            isHovered ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
          }`}
          style={{ objectFit: 'cover', objectPosition: video.objectPosition || 'center' }}
        />
      )}

      <video
        ref={videoRef}
        src={video.videoPath}
        muted
        playsInline
        preload="none"
        className={`absolute inset-0 w-full h-full bg-black transition-all duration-500 ${
          isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
        style={{ 
          objectFit: 'contain',
          transform: video.needsRotation ? 'rotate(-90deg) scale(1.6)' : 'none'
        }}
      />

      <div className={`absolute inset-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent transition-opacity duration-500 ${
        isHovered ? 'opacity-30' : 'opacity-100'
      }`} />

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/90 shadow-lg transition-transform duration-300 group-hover:scale-110">
          <Play className="h-5 w-5 text-primary-foreground fill-primary-foreground ml-0.5" />
        </div>
      </div>

      <div className="absolute top-3 left-3">
        <span className="px-2.5 py-1 rounded-md bg-primary/90 backdrop-blur-sm text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">
          VIDEO
        </span>
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background/98 via-background/85 to-transparent p-4">
        <div className="flex items-end justify-between gap-3">
          <h4 className="font-semibold text-foreground text-sm leading-snug line-clamp-2">
            {video.title}
          </h4>
          <span className="text-[11px] text-muted-foreground font-medium shrink-0">
            {video.duration}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

/* VIDEO MODAL */
function VideoModal({ video, onClose }: { video: any; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Video player: ${video.title}`}
    >
      <motion.div
        initial={{ scale: 0.97, opacity: 0, y: 10 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl rounded-2xl overflow-hidden bg-black shadow-2xl"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-lg bg-black/70 text-foreground hover:bg-black transition-colors"
          aria-label="Close video player"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="relative aspect-video bg-black">
          <video
            src={video.videoPath}
            poster={video.posterPath}
            controls
            autoPlay
            playsInline
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              transform: video.needsRotation ? 'rotate(-90deg) scale(1.6)' : 'none'
            }}
          />
        </div>

        <div className="p-6 md:p-8 bg-card border-t border-border/40">
          <div className="flex items-start justify-between gap-6">
            <div>
              <h3 className="h2-serif">
                {video.title}
              </h3>
            </div>
            {video.duration && (
              <span className="text-sm text-muted-foreground font-medium shrink-0">
                {video.duration}
              </span>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}