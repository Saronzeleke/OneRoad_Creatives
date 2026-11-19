'use client';

import { PageLayout } from '@/components/layout/page-layout';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Play, Film, Heart, Palette, Target, ArrowRight, X } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import React from 'react';

// Video portfolio organized by type
const FEATURED_FILMS = [
  {
    id: 'featured-1',
    title: 'Wedding Celebration',
    description: 'Complete documentary-style coverage capturing raw emotion, genuine moments, and the complete narrative of your wedding day',
    videoPath: '/videos/wedd.mp4',
    posterPath: '/images/Ortodox_wedding.webp',
    duration: '4:32',
    year: '2024',
    type: 'Wedding Film',
  },
  {
    id: 'featured-2',
    title: 'Muslim Wedding Celebration',
    description: 'Cultural ceremony plus reception highlights showcasing our signature cinematic style with authentic storytelling',
    videoPath: '/videos/musilm_wedding.mp4',
    posterPath: '/images/musilm_wedding.jpg',
    duration: '5:15',
    year: '2024',
    type: 'Wedding Film',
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
        description: 'Complete documentary-style coverage capturing raw emotion, genuine moments, and the complete narrative of your wedding day',
        videoPath: '/videos/wedd.mp4',
        posterPath: '/images/Ortodox_wedding.webp',
        duration: '4:32',
        year: '2024',
        type: 'Wedding Film',
      },
      {
        id: 'featured-2',
        title: 'Muslim Wedding Celebration',
        description: 'Cultural ceremony plus reception highlights showcasing our signature cinematic style with authentic storytelling',
        videoPath: '/videos/musilm_wedding.mp4',
        posterPath: '/images/musilm_wedding.jpg',
        duration: '5:15',
        year: '2024',
        type: 'Wedding Film',
      },
      {
        id: 'featured-3',
        title: 'Professional Showreel',
        description: 'Curated highlights showcasing the breadth and excellence of our videography across all project types',
        videoPath: '/videos/showreel.mp4',
        posterPath: '/images/event4.webp',
        duration: '3:45',
        year: '2024',
        type: 'Showreel',
      },
      {
        id: 'featured-4',
        title: 'ACSIS Haile Grand Recap',
        description: 'Major event highlights showcasing production excellence and cinematic coverage',
        videoPath: '/videos/ACSIS _HAILE_GRAND_RECAP.mp4',
        posterPath: '/images/event4.webp',
        duration: '7:15',
        year: '2024',
        type: 'Event Film',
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
        title: 'Wedding Celebration',
        description: 'Complete documentary-style coverage with emotional depth',
        videoPath: '/videos/wedd.mp4',
        posterPath: '/images/Ortodox_wedding.webp',
        duration: '4:32',
        year: '2024',
        type: 'Wedding Film',
      },
      {
        id: '2',
        title: 'Event Highlights',
        description: 'Professional corporate event montage',
        videoPath: '/videos/back.mp4',
        posterPath: '/images/wedding.jpg',
        duration: '3:20',
        year: '2024',
        type: 'Corporate Event',
      },
      {
        id: '2a',
        title: 'Muslim Wedding Part 2',
        description: 'Extended wedding coverage capturing every precious moment',
        videoPath: '/videos/muslim_weddin2.mp4',
        posterPath: '/images/serg.jpg',
        duration: '4:45',
        year: '2024',
        type: 'Wedding Film',
      },
      {
        id: '3',
        title: 'Graduation Ceremony',
        description: 'Professional academic milestone documenting achievement and celebration',
        videoPath: '/videos/graduation.mp4',
        posterPath: '/images/graduate.webp',
        duration: '3:45',
        year: '2024',
        type: 'Ceremony',
      },
      {
        id: '5',
        title: 'Baptism Ceremony',
        description: 'Sacred ceremony documentation with reverence and artistry',
        videoPath: '/videos/baptzing.mp4',
        posterPath: '/images/baptz1.webp',
        duration: '4:20',
        year: '2024',
        type: 'Ceremony',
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
        description: 'Ethiopian cultural celebration with vibrant colors and authentic energy',
        videoPath: '/videos/ashenda.mp4',
        posterPath: '/images/ashenda.jpg',
        duration: '5:12',
        year: '2024',
        type: 'Cultural',
      },
      {
        id: '6',
        title: 'Melse Ceremony',
        description: 'Traditional Ethiopian ceremony capturing intimate spiritual moments',
        videoPath: '/videos/Melse.mp4',
        posterPath: '/images/melse2.webp',
        duration: '6:20',
        year: '2024',
        type: 'Cultural',
      },
      {
        id: '7',
        title: 'Shmglna Event',
        description: 'Cultural celebration documentation showcasing tradition and energy',
        videoPath: '/videos/shmglna.mp4',
        posterPath: '/images/shmglna.jpg',
        duration: '5:30',
        year: '2024',
        type: 'Cultural',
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
        description: 'Cinematic product showcase with professional food videography',
        videoPath: '/images/PRODUCT PHOTOGRAPHY AND VIDEOGRAPHY REALSHOW/Hema burger-.mp4',
        posterPath: '/images/hema_burger.png',
        duration: '0:30',
        year: '2024',
        type: 'Commercial',
      },
      {
        id: 'hema-2',
        title: 'Hema Sandwich Commercial',
        description: 'Product highlight reel with sleek professional presentation',
        videoPath: '/images/PRODUCT PHOTOGRAPHY AND VIDEOGRAPHY REALSHOW/Hema sandwich .mp4',
        posterPath: '/images/PRODUCT PHOTOGRAPHY AND VIDEOGRAPHY REALSHOW/product7.jpg',
        duration: '0:30',
        year: '2024',
        type: 'Commercial',
      },
      {
        id: 'social-1',
        title: 'Real Estate Showcase',
        description: 'Professional property videography bringing spaces to life',
        videoPath: '/videos/SOCIAL MEDIAL VIDEOS/REALSTATE VIDEO.mp4',
        posterPath: '/videos/SOCIAL MEDIAL VIDEOS/realstate_cover.png',
        duration: '1:15',
        year: '2024',
        type: 'Real Estate',
      },
      {
        id: 'social-2',
        title: 'Social Media Reel',
        description: 'Engaging short-form content optimized for digital platforms',
        videoPath: '/videos/SOCIAL MEDIAL VIDEOS/socialmedia.mp4',
        posterPath: '/videos/SOCIAL MEDIAL VIDEOS/sociamedia_lcover.png',
        duration: '0:45',
        year: '2024',
        type: 'Social Media',
      },
      {
        id: 'social-4',
        title: 'Creative Content',
        description: 'Dynamic visual storytelling designed for brand engagement',
        videoPath: '/videos/SOCIAL MEDIAL VIDEOS/6(hadas.mp4',
        posterPath: '/videos/SOCIAL MEDIAL VIDEOS/hadas_cover.png',
        duration: '1:50',
        year: '2024',
        type: 'Creative',
      },
      {
        id: 'social-5',
        title: 'Digital Engagement',
        description: 'High-impact content designed for social media performance',
        videoPath: '/videos/SOCIAL MEDIAL VIDEOS/1.mp4',
        posterPath: '/videos/SOCIAL MEDIAL VIDEOS/1_cover.png',
        duration: '1:05',
        year: '2024',
        type: 'Social Media',
      },
      {
        id: 'social-6',
        title: 'Creative Reel',
        description: 'Engaging short-form visual content optimized for social media',
        videoPath: '/videos/SOCIAL MEDIAL VIDEOS/1tesh t.mp4',
        posterPath: '/videos/SOCIAL MEDIAL VIDEOS/1_cover.png',
        duration: '1:20',
        year: '2024',
        type: 'Social Media',
      },
    ],
  },
];

export default function VideosPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<any>(null);

  const filteredCategory = selectedCategory
    ? VIDEO_CATEGORIES.find(c => c.category === selectedCategory)
    : null;

  return (
    <PageLayout>
      {/* Two-Column Hero Section */}
      <section className="relative bg-black overflow-hidden">
        {/* Dark overlay background */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/40" />

        {/* Hero content - balanced two column layout */}
        <div className="relative z-10">
          <div className="container mx-auto px-6 py-12 md:py-20 lg:py-28 min-h-[auto] md:min-h-[600px] lg:min-h-screen flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center w-full">
            
            {/* LEFT COLUMN - Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col justify-center"
            >
              {/* Badge */}
              <span className="label-pill inline-flex mb-4 w-fit">
                <Film className="h-3.5 w-3.5 mr-2" />
                Videos & Showreel
              </span>

              {/* Headline - Responsive sizing */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-4 md:mb-5 leading-[1.15]">
                Stories in Motion. <br />
                Creativity in <span className="text-gradient">Every Frame</span>.
              </h1>

              {/* Description - Responsive sizing */}
              <p className="text-sm sm:text-base md:text-lg text-white/80 leading-relaxed mb-6 md:mb-8 max-w-lg">
                From cinematic weddings to powerful brand stories, our video production brings your moments to life with emotion, elegance, and unmatched quality.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Button 
                  size="lg" 
                  className="bg-primary text-primary-foreground hover:bg-primary/90 h-11 sm:h-12 px-6 sm:px-7 text-xs font-bold uppercase tracking-wider"
                  onClick={() => setSelectedVideo(FEATURED_FILMS[0])}
                >
                  <Play className="h-4 w-4 mr-2" />
                  Watch Showreel
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white/30 text-white hover:bg-white/10 h-11 sm:h-12 px-6 sm:px-7 text-xs font-bold uppercase tracking-wider"
                  onClick={() => {
                    const element = document.getElementById('gallery');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                >
                  View All Films
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </motion.div>

            {/* RIGHT COLUMN - Featured Video */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex items-center justify-center w-full"
            >
              <div 
                onClick={() => setSelectedVideo(FEATURED_FILMS[0])}
                className="group relative w-full aspect-video rounded-lg md:rounded-xl overflow-hidden border-2 border-primary/40 hover:border-primary/70 cursor-pointer shadow-2xl transition-all duration-500 hover:shadow-primary/30 hover:shadow-2xl"
                onMouseEnter={(e) => {
                  const video = e.currentTarget.querySelector('video') as HTMLVideoElement;
                  if (video) video.play().catch(() => {});
                }}
                onMouseLeave={(e) => {
                  const video = e.currentTarget.querySelector('video') as HTMLVideoElement;
                  if (video) {
                    video.pause();
                    video.currentTime = 0;
                  }
                }}
              >
                {/* Video poster */}
                {FEATURED_FILMS[0].posterPath && (
                  <Image
                    src={FEATURED_FILMS[0].posterPath}
                    alt={FEATURED_FILMS[0].title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 50vw"
                    className="object-cover absolute inset-0 group-hover:scale-110 transition-transform duration-700 z-10"
                    priority
                  />
                )}

                {/* Hover video playback */}
                <video
                  src={FEATURED_FILMS[0].videoPath}
                  muted
                  playsInline
                  preload="none"
                  className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20"
                />

                {/* Dark overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent opacity-85 group-hover:opacity-75 transition-opacity duration-300 z-30" />

                {/* Play button - responsive sizing */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center z-40"
                  whileHover={{ scale: 1.15 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                >
                  <div className="flex h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 items-center justify-center rounded-full bg-primary/95 border-2 border-white/40 shadow-2xl group-hover:bg-primary transition-all duration-300">
                    <Play className="h-7 sm:h-8 md:h-10 w-7 sm:w-8 md:w-10 text-white fill-white ml-1" />
                  </div>
                </motion.div>

                {/* Video metadata - responsive sizing */}
                <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 md:p-5 z-50 bg-gradient-to-t from-black/98 via-black/80 to-transparent">
                  <h3 className="text-base sm:text-lg md:text-lg font-bold text-white mb-1 md:mb-2">{FEATURED_FILMS[0].title}</h3>
                  <div className="flex items-center gap-1 sm:gap-2">
                    <span className="text-xs sm:text-xs md:text-xs font-semibold text-white/70 uppercase tracking-wider">{FEATURED_FILMS[0].duration}</span>
                    <span className="text-xs text-white/60">•</span>
                    <span className="text-xs sm:text-xs md:text-xs font-semibold text-white/70 uppercase tracking-wider">{FEATURED_FILMS[0].type}</span>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
        </div>
      </section>

      {/* All Videos Section */}
      <section className="py-20 md:py-32 relative" id="gallery">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Complete <span className="text-gradient">Portfolio</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Browse our complete collection organized by project type
            </p>
          </motion.div>

          {/* Category Filter - Elegant professional buttons */}
          <div className="mb-16 flex flex-wrap gap-3">
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedCategory(null)}
              className={`px-6 py-3 rounded-full font-bold uppercase text-xs tracking-widest transition-all duration-300 ${
                selectedCategory === null
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'bg-secondary text-muted-foreground border border-border/60 hover:border-primary/50 hover:text-foreground'
              }`}
            >
              All
            </motion.button>

            {VIDEO_CATEGORIES.map((cat, idx) => (
              <motion.button
                key={cat.category}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: (idx + 1) * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedCategory(cat.category)}
                className={`px-6 py-3 rounded-full font-bold uppercase text-xs tracking-widest transition-all duration-300 flex items-center gap-2 ${
                  selectedCategory === cat.category
                    ? 'bg-primary text-primary-foreground shadow-lg'
                    : 'bg-secondary text-muted-foreground border border-border/60 hover:border-primary/50 hover:text-foreground'
                }`}
              >
                <cat.icon className="h-3.5 w-3.5" />
                {cat.category}
              </motion.button>
            ))}
          </div>

          {/* Video Grid */}
          {!selectedCategory ? (
            // All videos organized by category
            <div className="space-y-16">
              {VIDEO_CATEGORIES.map((catGroup, catIdx) => (
                <motion.div
                  key={catGroup.category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: catIdx * 0.1 }}
                >
                  <h3 className="text-2xl font-bold mb-8 text-foreground flex items-center gap-3">
                    <catGroup.icon className="h-6 w-6 text-primary" />
                    {catGroup.category}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-foreground mb-2">{filteredCategory?.category}</h3>
                <p className="text-muted-foreground">{filteredCategory?.description}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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

      {/* Premium CTA Section */}
      <section className="py-20 md:py-32 bg-muted/50 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 tracking-tight">
              Have a story that deserves this treatment?
            </h2>
            <p className="text-lg text-muted-foreground mb-12 leading-relaxed">
              Let's create something cinematic together. Professional videography for weddings, events, ceremonies, and moments that matter.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-10 text-sm font-bold uppercase tracking-widest">
                <Link href="/book">Book Your Film</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-border/60 hover:border-primary/50 h-14 px-10 text-sm font-bold uppercase tracking-widest"
              >
                <Link href="/contact">Get in Touch</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Video Modal */}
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
        videoRef.current.play().catch(() => {});
      } else {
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
      transition={{ delay: index * 0.08 }}
      onClick={onPlay}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative aspect-video rounded-xl overflow-hidden border border-border/30 hover:border-primary/50 bg-muted cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300"
    >
      {/* Poster */}
      {video.posterPath && (
        <Image
          src={video.posterPath}
          alt={video.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover absolute inset-0 group-hover:scale-110 transition-transform duration-700"
        />
      )}

      {/* Autoplay video on hover */}
      <video
        ref={videoRef}
        src={video.videoPath}
        muted
        playsInline
        preload="none"
        className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 group-hover:opacity-80 transition-opacity duration-300" />

      {/* Play button - Always visible */}
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/95 shadow-lg group-hover:scale-125 transition-transform duration-300">
          <Play className="h-6 w-6 text-white fill-white ml-0.5" />
        </div>
      </div>

      {/* Video badge - Always visible top-left */}
      <div className="absolute top-4 left-4 z-20">
        <span className="px-3 py-1 bg-primary/90 backdrop-blur-sm border border-primary/40 text-white text-xs font-bold uppercase tracking-widest rounded-full">VIDEO</span>
      </div>

      {/* Info - Always visible bottom */}
      <div className="absolute bottom-0 left-0 right-0 p-5 z-20 bg-gradient-to-t from-black/95 via-black/70 to-transparent">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <h4 className="font-bold text-white text-sm leading-tight truncate">{video.title}</h4>
            {video.type && (
              <p className="text-xs text-primary/90 font-semibold uppercase tracking-widest mt-1">{video.type}</p>
            )}
          </div>
          <span className="text-xs text-white/70 font-medium whitespace-nowrap">{video.duration}</span>
        </div>
        <p className="text-xs text-white/75 line-clamp-2">{video.description}</p>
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl rounded-2xl overflow-hidden shadow-2xl border border-border/40"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close video"
          className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-lg bg-black/70 border border-white/15 text-white hover:bg-black/90 transition-all"
        >
          <X className="h-4.5 w-4.5" />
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

        {/* Info Section */}
        <div className="p-8 bg-card border-t border-border/40">
          <div className="flex items-start justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                {video.year && <span className="text-xs font-bold text-primary uppercase tracking-widest">{video.year}</span>}
                {video.type && (
                  <>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{video.type}</span>
                  </>
                )}
              </div>
              <h3 className="font-bold text-2xl text-foreground mb-3">{video.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{video.description}</p>
            </div>
            {video.duration && (
              <span className="text-sm text-muted-foreground font-medium whitespace-nowrap">{video.duration}</span>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
