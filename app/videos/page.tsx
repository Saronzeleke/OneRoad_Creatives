'use client';

import { PageLayout } from '@/components/layout/page-layout';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Play, Film, Heart, Palette, Target, ArrowRight, X } from 'lucide-react';
import Image from 'next/image';
import { useState, useRef, useEffect } from 'react';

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
    posterPath: '/images/musilm_wedding.jpg',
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
        posterPath: '/images/musilm_wedding.jpg',
      },
      {
        id: 'featured-3',
        title: 'Show Real',
        videoPath: '/videos/showreel.mp4',
        posterPath: '/images/vaccation.jpg'
      },
      {
        id: 'featured-4',
        title: 'ACSIS Haile Grand Recap',
        videoPath: '/videos/ACSIS _HAILE_GRAND_RECAP.mp4',
        posterPath: '/images/event4.webp',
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
        title: 'Wedding',
        videoPath: '/videos/back.mp4',
        posterPath: '/images/wedding.jpg',
      },
      {
        id: '2a',
        title: 'Muslim Wedding',
        videoPath: '/videos/muslim_weddin2.mp4',
        posterPath: '/images/serg.jpg',
      },
      {
        id: '3',
        title: 'Graduation Ceremony',
        videoPath: '/videos/graduation.mp4',
        posterPath: '/images/graduate.webp',
      },
      {
        id: '5',
        title: 'Baptism Ceremony',
        videoPath: '/videos/baptzing.mp4',
        posterPath: '/images/baptz1.webp',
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
        posterPath: '/images/melse2.webp',
        objectPosition: 'center 5%',
      },
      {
        id: '7',
        title: 'Shimglena',
        videoPath: '/videos/shmglna.mp4',
        posterPath: '/images/shmglna.jpg',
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
        posterPath: '/videos/SOCIAL MEDIAL VIDEOS/sociamedia_lcover.png',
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
      {/* HERO */}
      <section className="relative bg-background overflow-hidden">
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
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground mb-5 leading-[1.12]">
                  Stories in Motion. <br />
                  Creativity in <span className="text-primary">Every Frame</span>.
                </h1>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.35 }}
                  className="text-base md:text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg"
                >
                  From cinematic weddings to powerful brand stories, our video production brings your moments to life with emotion, elegance, and unmatched quality.
                </motion.p>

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
                  onMouseEnter={(e) => {
                    const video = e.currentTarget.querySelector('video') as HTMLVideoElement;
                    video?.play().catch(() => {});
                  }}
                  onMouseLeave={(e) => {
                    const video = e.currentTarget.querySelector('video') as HTMLVideoElement;
                    if (video) {
                      video.pause();
                      video.currentTime = 0;
                    }
                  }}
                >
                  <Image
                    src={FEATURED_FILMS[0].posterPath}
                    alt={FEATURED_FILMS[0].title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    style={{ objectPosition: FEATURED_FILMS[0].objectPosition || 'center' }}
                    priority
                  />

                  <video
                    src={FEATURED_FILMS[0].videoPath}
                    muted
                    playsInline
                    preload="none"
                    className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />

                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-full bg-primary/95 shadow-xl group-hover:scale-110 transition-transform duration-300">
                      <Play className="h-7 w-7 md:h-8 md:w-8 text-primary-foreground fill-primary-foreground ml-1" />
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="text-lg font-bold text-foreground mb-1">{FEATURED_FILMS[0].title}</h3>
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
            className="mb-12"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
              Complete <span className="text-primary">Videos</span>
            </h2>
          </motion.div>

          {/* Filters */}
          <div className="mb-14 flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                selectedCategory === null
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-muted-foreground hover:text-foreground'
              }`}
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
              >
                <cat.icon className="h-3.5 w-3.5" />
                {cat.category}
              </button>
            ))}
          </div>

          {/* Grid */}
          {!selectedCategory ? (
            <div className="space-y-16">
              {VIDEO_CATEGORIES.map((catGroup) => (
                <div key={catGroup.category}>
                  <h3 className="text-xl md:text-2xl font-bold mb-7 text-foreground flex items-center gap-3">
                    <catGroup.icon className="h-5 w-5 text-primary" />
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
                </div>
              ))}
            </div>
          ) : (
            <div>
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {filteredCategory?.category}
                </h3>
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="text-muted-foreground"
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
            </div>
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
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-3xl md:text-4xs lg:text-5xl font-bold text-foreground mb-8 tracking-tight"
            >
              Let us create <span className='text-gradient'>something cinematic together</span>
            </motion.h2>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="h-12 px-8 text-sm uppercase tracking-wider">
                <Link href="/book">Book Your Moments</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 px-8 text-sm uppercase tracking-wider"
              >
                <Link href="/contact">Get in Touch</Link>
              </Button>
            </div>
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
      transition={{ delay: index * 0.05 }}
      onClick={onPlay}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative aspect-video rounded-xl overflow-hidden bg-neutral-950 cursor-pointer shadow-md hover:shadow-xl transition-shadow duration-300"
    >
      {video.posterPath && (
        <Image
          src={video.posterPath}
          alt={video.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          style={{ objectPosition }}
        />
      )}

      <video
        ref={videoRef}
        src={video.videoPath}
        muted
        playsInline
        preload="none"
        className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-400"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent opacity-100 group-hover:opacity-90 transition-opacity duration-300" />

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
        >
          <X className="h-4 w-4" />
        </button>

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

        <div className="p-6 md:p-8 bg-card border-t border-border/40">
          <div className="flex items-start justify-between gap-6">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-foreground">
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