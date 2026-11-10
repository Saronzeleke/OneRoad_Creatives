'use client';

import { PageLayout } from '@/components/layout/page-layout';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Play, Film, Zap } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import type { Variants } from 'framer-motion';

// Video portfolio organized by type
const SHOWREEL = {
  id: 'showreel',
  title: 'Professional Showreel',
  description: 'Our best creative work. 3 minutes of cinematic excellence.',
  videoPath: '/videos/videoshoot.mp4',
  posterPath: '/images/event.webp',
  duration: '3:00',
  featured: true,
};

const VIDEO_CATEGORIES = [
  {
    category: 'Weddings',
    description: 'Cinematic wedding films capturing love and celebration',
    icon: '💍',
    videos: [
      {
        id: '1',
        title: 'Wedding Celebration',
        description: 'Complete documentary-style coverage',
        videoPath: '/videos/wedd.mp4',
        posterPath: '/images/wedding.jpg',
        duration: '4:32',
      },
      {
        id: '2',
        title: 'Muslim Wedding Part 2',
        description: 'Cultural ceremony + reception highlights',
        videoPath: '/videos/muslim_weddin2.mp4',
        posterPath: '/images/musilm_wedding_cover.jpg',
        duration: '5:15',
      },
    ],
  },
  {
    category: 'Events & Celebrations',
    description: 'Dynamic coverage of graduations, corporate events, and celebrations',
    icon: '🎉',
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
        id: '5',
        title: 'Event Highlight Reel',
        description: 'Professional corporate event montage',
        videoPath: '/videos/back.mp4',
        posterPath: '/images/event.webp',
        duration: '3:20',
      },
    ],
  },
  {
    category: 'Cultural Events',
    description: 'Celebration of tradition and cultural heritage',
    icon: '🎭',
    videos: [
      {
        id: '4',
        title: 'Ashenda Traditional Event',
        description: 'Ethiopian cultural celebration documentation',
        videoPath: '/videos/ashenda.mp4',
        posterPath: '/images/ashenda.jpg',
        duration: '5:12',
      },
      {
        id: '6',
        title: 'Melse Ceremony',
        description: 'Traditional Ethiopian ceremony',
        videoPath: '/videos/Melse.mp4',
        posterPath: '/images/mels_cover.webp',
        duration: '6:20',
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
      {/* ── Hero ──────────────────────────────────────────── */}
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

      {/* ── Featured Showreel (Hero Video) ──────────────── */}
      <section className="py-16 md:py-24 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative aspect-video rounded-2xl overflow-hidden border border-border/40 shadow-2xl bg-black/40 backdrop-blur-sm group"
          >
            {/* Poster Image */}
            <Image
              src={SHOWREEL.posterPath}
              alt={SHOWREEL.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              priority
            />

            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Play Button */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              whileHover={{ scale: 1.08 }}
            >
              <button
                onClick={() => setSelectedVideo(SHOWREEL)}
                className="flex h-20 w-20 items-center justify-center rounded-full bg-primary shadow-lg hover:bg-primary/90 transition-all duration-300 hover:shadow-2xl hover:scale-110 group/btn"
              >
                <Play className="h-8 w-8 text-primary-foreground fill-primary-foreground ml-1" />
              </button>
            </motion.div>

            {/* Info Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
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

      {/* ── Video Categories Grid ──────────────────────── */}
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

          {/* Category Buttons */}
          <div className="flex flex-wrap gap-3 mb-12">
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={() => setSelectedCategory(null)}
              className={`px-6 py-3 rounded-full font-semibold uppercase text-sm tracking-wide transition-all duration-300 ${
                selectedCategory === null
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'bg-muted text-foreground/70 hover:bg-muted/70 border border-border/60'
              }`}
            >
              All Videos
            </motion.button>

            {VIDEO_CATEGORIES.map((cat, idx) => (
              <motion.button
                key={cat.category}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => setSelectedCategory(cat.category)}
                className={`px-6 py-3 rounded-full font-semibold uppercase text-sm tracking-wide transition-all duration-300 ${
                  selectedCategory === cat.category
                    ? 'bg-primary text-primary-foreground shadow-lg'
                    : 'bg-muted text-foreground/70 hover:bg-muted/70 border border-border/60'
                }`}
              >
                {cat.icon} {cat.category}
              </motion.button>
            ))}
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
                  <h3 className="text-2xl font-bold mb-6 text-foreground flex items-center gap-2">
                    <span className="text-3xl">{catGroup.icon}</span>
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

      {/* ── Why Our Videos ────────────────────────────── */}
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
                icon: '🎬',
                title: 'Cinematic Quality',
                description: 'Professional color grading, lighting, and composition on every project.',
              },
              {
                icon: '❤️',
                title: 'Authentic Storytelling',
                description: 'We capture real emotions and genuine moments that matter.',
              },
              {
                icon: '⚡',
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
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-foreground">{feature.title}</h3>
                <p className="text-foreground/70 dark:text-white/70">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────── */}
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
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 h-14 px-10 gap-2">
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

      {/* ── Video Modal ────────────────────────────── */}
      {selectedVideo && (
        <VideoModal video={selectedVideo} onClose={() => setSelectedVideo(null)} />
      )}
    </PageLayout>
  );
}

/* ──────────────────────────────────── Video Card Component ──────────────────────────────── */
function VideoCard({ video, index, onPlay }: { video: any; index: number; onPlay: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onClick={onPlay}
      className="group relative aspect-video rounded-lg overflow-hidden border border-border/30 hover:border-primary/50 bg-muted cursor-pointer shadow-md hover:shadow-xl transition-all duration-300"
    >
      {/* Poster */}
      <Image
        src={video.posterPath}
        alt={video.title}
        fill
        className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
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
      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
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

/* ──────────────────────────────────── Video Modal ──────────────────────────────── */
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
