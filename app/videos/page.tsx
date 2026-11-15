'use client';

import { PageLayout } from '@/components/layout/page-layout';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Play, Film, Zap, Target, Smartphone, Heart, Gift, Palette, Clapperboard, Zap as ZapIcon } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import React from 'react';
import type { Variants } from 'framer-motion';

// Video portfolio organized by type
const SHOWREEL = {
  id: 'showreel',
  title: 'Professional Showreel',
  description: 'Our best creative work.',
  videoPath: '/videos/showreel.mp4',
  posterPath: '/videos/SOCIAL MEDIAL VIDEOS/1tesh_cover.png',
  duration: '3:00',
  featured: true,
};

const VIDEO_CATEGORIES = [
  {
    category: 'Commercial & Product',
    description: 'High-impact product and commercial videography showcasing brands and products',
    icon: Target,
    videos: [
      {
        id: 'hema-1',
        title: 'Hema Burger Commercial',
        description: 'Hema Burger showcase - Cenimatic videography',
        videoPath: '/images/PRODUCT PHOTOGRAPHY AND VIDEOGRAPHY REALSHOW/Hema burger-.mp4',
        posterPath: '/images/chef.jpg',
        duration: '0:30',
      },
      {
        id: 'hema-2',
        title: 'Hema Sandwich Commercial',
        description: 'Product showcase - commercial food videography',
        videoPath: '/images/PRODUCT PHOTOGRAPHY AND VIDEOGRAPHY REALSHOW/Hema sandwich .mp4',
        posterPath: '/images/PRODUCT PHOTOGRAPHY AND VIDEOGRAPHY REALSHOW/product7.jpg',
        duration: '0:30',
      },
    ],
  },
  {
    category: 'Social Media & Reels',
    description: 'Professional short-form content designed for social platforms and digital engagement',
    icon: Smartphone,
    videos: [
      {
        id: 'social-1',
        title: 'Real Estate Showcase',
        description: 'Professional property photography bringing spaces to life',
        videoPath: '/videos/SOCIAL MEDIAL VIDEOS/REALSTATE VIDEO.mp4',
        posterPath: '/videos/SOCIAL MEDIAL VIDEOS/realstate_cover.png',
        duration: '1:15',
      },
      {
        id: 'social-2',
        title: 'Social Media Reel',
        description: 'Engaging short-form content for digital platforms',
        videoPath: '/videos/SOCIAL MEDIAL VIDEOS/socialmedia.mp4',
        posterPath: '/videos/SOCIAL MEDIAL VIDEOS/sociamedia_lcover.png',
        duration: '0:45',
      },
      {
        id: 'social-3',
        title: 'Professional Showcase',
        description: 'Cinematic highlights of our best work',
        videoPath: '/videos/SOCIAL MEDIAL VIDEOS/1tesh t.mp4',
        posterPath: '/videos/SOCIAL MEDIAL VIDEOS/1tesh_cover.png',
        duration: '2:30',
      },
      {
        id: 'social-4',
        title: 'Creative Content',
        description: 'Dynamic visual storytelling for brands',
        videoPath: '/videos/SOCIAL MEDIAL VIDEOS/6(hadas.mp4',
        posterPath: '/videos/SOCIAL MEDIAL VIDEOS/hadas_cover.png',
        duration: '1:50',
      },
      {
        id: 'social-5',
        title: 'Digital Engagement',
        description: 'High-impact content designed for social media',
        videoPath: '/videos/SOCIAL MEDIAL VIDEOS/1.mp4',
        posterPath: '/videos/SOCIAL MEDIAL VIDEOS/1_cover.png',
        duration: '1:05',
      },
    ],
  },
  {
    category: 'Weddings',
    description: 'Cinematic wedding films capturing love and celebration',
    icon: Heart,
    videos: [
      {
        id: '1',
        title: 'Wedding Celebration',
        description: 'Complete documentary-style coverage',
        videoPath: '/videos/wedd.mp4',
        posterPath: '/images/Ortodox_wedding.webp',
        duration: '4:32',
      },
      {
        id: '2',
        title: 'Muslim Wedding Celebration',
        description: 'Cultural ceremony + reception highlights',
        videoPath: '/videos/musilm_wedding.mp4',
        posterPath: '/images/musilm_wedding_cover.jpg',
        duration: '5:15',
      },
      {
        id: '2a',
        title: 'Muslim Wedding Part 2',
        description: 'Extended wedding coverage and details',
        videoPath: '/videos/muslim_weddin2.mp4',
        posterPath: '/images/serg.jpg',
        duration: '4:45',
      },
    ],
  },
  {
    category: 'Events & Celebrations',
    description: 'Dynamic coverage of graduations, corporate events, and celebrations',
    icon: Gift,
    videos: [
      {
        id: '3',
        title: 'Graduation Ceremony',
        description: 'Professional academic celebration coverage',
        videoPath: '/videos/graduation.mp4',
        posterPath: '/images/graduate.webp',
        duration: '3:45',
      },
      {
        id: '4',
        title: 'Ashenda Traditional Event',
        description: 'Ethiopian cultural celebration documentation',
        videoPath: '/videos/ashenda.mp4',
        posterPath: '/images/ashenda.jpg',
        duration: '5:12',
      },
      {
        id: '5',
        title: 'Baptism Ceremony',
        description: 'Sacred ceremony documentation',
        videoPath: '/videos/baptzing.mp4',
        posterPath: '/images/baptz1.webp',
        duration: '4:20',
      },
      {
        id: '6',
        title: 'Event Highlights',
        description: 'Professional corporate event montage',
        videoPath: '/videos/back.mp4',
        posterPath: '/images/wedding.jpg',
        duration: '3:20',
      },
    ],
  },
  {
    category: 'Cultural & Music',
    description: 'Celebration of tradition, heritage, and artistic expression',
    icon: Palette,
    videos: [
      {
        id: '7',
        title: 'Melse Ceremony',
        description: 'Traditional Ethiopian ceremony',
        videoPath: '/videos/Melse.mp4',
        posterPath: '/images/mels_cover.webp',
        duration: '6:20',
      },
      {
        id: '8',
        title: 'Shmglna Event',
        description: 'Cultural celebration documentation',
        videoPath: '/videos/shmglna.mp4',
        posterPath: '/images/shmglna.jpg',
        duration: '5:30',
      },
      {
        id: '9',
        title: 'ACSIS Haile Grand Recap',
        description: 'Major event highlights and moments',
        videoPath: '/videos/ACSIS HAILE GRAND RECAP.mp4',
        posterPath: '/images/event2.webp',
        duration: '7:15',
      },
    ],
  },
  {
    category: 'Professional Showreels',
    description: 'Our best creative work and portfolio highlights',
    icon: Film,
    videos: [
      {
        id: '10',
        title: 'Professional Showreel',
        description: 'Best work highlights and cinematic excellence',
        videoPath: '/videos/showreel.mp4',
        posterPath: '/images/vaccation.jpg',
        duration: '3:45',
      },
    ],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as any },
  }),
} as any;

export default function VideosPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<any>(null);

  const filteredCategory = selectedCategory
    ? VIDEO_CATEGORIES.find(c => c.category === selectedCategory)
    : null;

  return (
    <PageLayout>
      {/*  Hero */}
      <section className="relative py-24 overflow-hidden bg-gradient-to-b from-muted/50 to-background">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible">
            <span className="label-pill mb-6 inline-flex">
              <Film className="h-3.5 w-3.5 mr-2" />
              Video Portfolio
            </span>

            <h1 className="mb-6 text-5xl font-bold tracking-tight text-foreground md:text-7xl text-balance leading-[1.1]">
              <span className="text-gradient">Emotion in Motion</span>
            </h1>

            <p className="text-lg text-foreground/70 dark:text-white/70 leading-relaxed max-w-2xl mx-auto">
              Professional videography that captures authentic moments, celebration, and the stories that matter. Every frame tells something true.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Showreel (Hero Video) */}
      <section className="py-16 md:py-24 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative aspect-video rounded-2xl overflow-hidden border border-border/40 shadow-2xl bg-black/40 backdrop-blur-sm group"
            onMouseEnter={() => {
              const videoEl = document.getElementById('showreel-video') as HTMLVideoElement;
              if (videoEl) videoEl.play().catch(() => {});
            }}
            onMouseLeave={() => {
              const videoEl = document.getElementById('showreel-video') as HTMLVideoElement;
              if (videoEl) {
                videoEl.pause();
                videoEl.currentTime = 0;
              }
            }}
          >
            {/* Poster Image - Only render if provided, else gradient fallback */}
            {SHOWREEL.posterPath ? (
              <Image
                src={SHOWREEL.posterPath}
                alt={SHOWREEL.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 90vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out absolute inset-0"
                priority
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-primary/50 via-primary/30 to-black/80 group-hover:from-primary/60 group-hover:via-primary/40 transition-all duration-700" />
            )}

            {/* Autoplay Video on Hover */}
            <video
              id="showreel-video"
              src={SHOWREEL.videoPath}
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />

            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Play Button */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center z-10"
              whileHover={{ scale: 1.08 }}
            >
              <button
                onClick={() => setSelectedVideo(SHOWREEL)}
                aria-label={`Play video: ${SHOWREEL.title}`}
                className="flex h-20 w-20 items-center justify-center rounded-full bg-primary shadow-lg hover:bg-primary/90 transition-all duration-300 hover:shadow-2xl hover:scale-110 group/btn"
              >
                <Play className="h-8 w-8 text-primary-foreground fill-primary-foreground ml-1" />
              </button>
            </motion.div>

            {/* Info Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent translate-y-8 group-hover:translate-y-0 transition-transform duration-500 z-10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-primary text-sm font-bold uppercase tracking-widest mb-2">Featured Showreel</p>
                  <h3 className="text-2xl font-bold text-white">{SHOWREEL.title}</h3>
                  <p className="text-white/70 mt-2 leading-relaxed">{SHOWREEL.description}</p>
                </div>
                <span className="text-white/60 text-sm font-medium whitespace-nowrap">{SHOWREEL.duration}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Video Categories Grid */}
      <section className="py-20 md:py-32 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Professional <span className="text-gradient">Video Work</span>
            </h2>
            <p className="text-foreground/60 dark:text-white/60 text-lg max-w-2xl">
              Organized by project type. Click a category to explore the collection.
            </p>
          </motion.div>

          {/* Category Buttons - Horizontal Filter Bar */}
          <div className="mb-16 overflow-x-auto scrollbar-hide">
            <div className="flex gap-3 pb-4 min-w-min">
              {/* All Videos - Featured button */}
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={() => setSelectedCategory(null)}
                className={`px-6 py-3 rounded-full font-bold uppercase text-xs tracking-widest whitespace-nowrap transition-all duration-300 flex-shrink-0 ${
                  selectedCategory === null
                    ? 'bg-primary text-primary-foreground shadow-lg'
                    : 'bg-background border border-border/60 text-foreground/70 hover:border-primary/50 hover:text-foreground'
                }`}
              >
                All
              </motion.button>

              {/* Category buttons */}
              {VIDEO_CATEGORIES.map((cat, idx) => (
                <motion.button
                  key={cat.category}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: (idx + 1) * 0.03 }}
                  onClick={() => setSelectedCategory(cat.category)}
                  className={`px-6 py-3 rounded-full font-bold uppercase text-xs tracking-widest whitespace-nowrap transition-all duration-300 flex-shrink-0 flex items-center gap-2 ${
                    selectedCategory === cat.category
                      ? 'bg-primary text-primary-foreground shadow-lg'
                      : 'bg-background border border-border/60 text-foreground/70 hover:border-primary/50 hover:text-foreground'
                  }`}
                >
                  <cat.icon className="h-3.5 w-3.5" />
                  {cat.category}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Video Grid - All Videos or Filtered */}
          {!selectedCategory ? (
            // All videos grid
            <div className="space-y-12">
              {VIDEO_CATEGORIES.map((catGroup, catIdx) => (
                <motion.div
                  key={catGroup.category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: catIdx * 0.1 }}
                >
                  <h3 className="text-2xl font-bold mb-6 text-foreground flex items-center gap-3">
                    <catGroup.icon className="h-6 w-6 text-primary" />
                    {catGroup.category}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {catGroup.videos.map((video, vidIdx) => (
                      <VideoCard
                        key={video.id}
                        video={video}
                        index={vidIdx}
                        onPlay={() => setSelectedVideo(video)}
                      />
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            // Single category view
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {filteredCategory?.category}
                </h3>
                <p className="text-foreground/60 dark:text-white/60">
                  {filteredCategory?.description}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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

      {/*  Why Our Videos */}
      <section className="py-20 md:py-32 bg-muted/50 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-4xl font-bold mb-4 text-foreground">What Sets Our Films Apart</h2>
            <p className="text-foreground/60 dark:text-white/60 text-lg">
              Professional storytelling meets technical excellence
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                icon: Clapperboard,
                title: 'Cinematic Quality',
                description: 'Professional color grading, lighting, and composition on every project.',
              },
              {
                icon: Heart,
                title: 'Authentic Storytelling',
                description: 'We capture real emotions and genuine moments that matter.',
              },
              {
                icon: ZapIcon,
                title: 'Fast Delivery',
                description: 'Quick turnaround without sacrificing quality or creative vision.',
              },
            ].map((feature, idx) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 rounded-xl border border-border/30 bg-background hover:border-primary/50 transition-all duration-300"
              >
                <feature.icon className="h-8 w-8 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2 text-foreground">{feature.title}</h3>
                <p className="text-foreground/70 dark:text-white/70">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground tracking-tight">
              Ready to Capture Your Story?
            </h2>
            <p className="text-foreground/70 dark:text-white/70 text-lg mb-10 leading-relaxed">
              Let's create something unforgettable. Professional videography for weddings, events, and your most important moments.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-10 text-sm font-bold uppercase tracking-widest">
              <Link href="/book">
                <Zap className="h-5 w-5" />
                Book Now
              </Link>
            </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-border hover:border-primary/50 h-14 px-10"
              >
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Video Modal  */}
      {selectedVideo && (
        <VideoModal video={selectedVideo} onClose={() => setSelectedVideo(null)} />
      )}
    </PageLayout>
  );
}

/* Video Card Component */
function VideoCard({ video, index, onPlay }: { video: any; index: number; onPlay: () => void }) {
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const [isHovered, setIsHovered] = React.useState(false);

  React.useEffect(() => {
    if (videoRef.current) {
      if (isHovered) {
        // Play video on hover - muted for autoplay
        videoRef.current.play().catch(() => {
          // Silently handle autoplay restrictions
        });
      } else {
        // Reset on leave
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
    }
  }, [isHovered]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onClick={onPlay}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative aspect-video rounded-lg overflow-hidden border border-border/30 hover:border-primary/50 bg-muted cursor-pointer shadow-md hover:shadow-xl transition-all duration-300"
    >
      {/* Poster - Only render if provided */}
      {video.posterPath ? (
        <Image
          src={video.posterPath}
          alt={video.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover absolute inset-0 group-hover:scale-110 transition-transform duration-700 ease-out"
        />
      ) : (
        /* Professional gradient fallback when no poster */
        <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-primary/20 to-black/80 group-hover:from-primary/50 group-hover:via-primary/30 transition-all duration-700" />
      )}

      {/* Autoplay Video - Overlays poster on hover */}
      <video
        ref={videoRef}
        src={video.videoPath}
        muted
        playsInline
        preload="none"
        className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Play Button */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/90 shadow-lg group-hover:scale-125 transition-transform duration-300">
          <Play className="h-6 w-6 text-primary-foreground fill-primary-foreground ml-0.5" />
        </div>
      </div>

      {/* Info */}
      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 z-10">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h4 className="font-semibold text-white text-sm leading-tight">{video.title}</h4>
            <p className="text-xs text-white/70 mt-1 line-clamp-1">{video.description}</p>
          </div>
          <span className="text-xs text-white/60 font-medium whitespace-nowrap">{video.duration}</span>
        </div>
      </div>
    </motion.div>
  );
}

/* Video Modal */
function VideoModal({ video, onClose }: { video: any; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl rounded-lg overflow-hidden shadow-2xl"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close video"
          className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-lg bg-black/70 text-white hover:bg-black/90 transition-all"
        >
          ✕
        </button>

        {/* Video Player */}
        <div className="relative aspect-video bg-black">
          <video
            src={video.videoPath}
            poster={video.posterPath}
            controls
            autoPlay
            playsInline
            className="h-full w-full object-contain"
          />
        </div>

        {/* Info */}
        <div className="p-6 bg-muted border-t border-border/30">
          <h3 className="font-semibold text-lg text-foreground">{video.title}</h3>
          <p className="text-muted-foreground mt-2">{video.description}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
