'use client';

import { motion } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

interface VideoShowcaseItem {
  id: string;
  title: string;
  description?: string;
  videoPath: string;
  posterPath?: string;
  duration?: string;
  category?: string;
}

interface VideoShowcaseProps {
  videos: VideoShowcaseItem[];
  layout?: 'grid' | 'carousel' | 'featured';
  autoPlay?: boolean;
  muted?: boolean;
}

export function VideoShowcase({
  videos,
  layout = 'grid',
  autoPlay = false,
  muted = true,
}: VideoShowcaseProps) {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [playing, setPlaying] = useState(autoPlay);
  const [isMuted, setIsMuted] = useState(muted);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Container animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  // Item animation variants
  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: 'easeOut' as const,
      },
    },
    hover: {
      scale: 1.02,
      transition: { duration: 0.3 },
    },
  };

  // Featured layout
  if (layout === 'featured' && videos.length > 0) {
    const featured = videos[0];
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="space-y-8"
      >
        {/* Main featured video */}
        <motion.div
          variants={itemVariants}
          className="relative rounded-xl overflow-hidden bg-black aspect-video group cursor-pointer"
          onClick={() => setActiveVideo(featured.id)}
        >
          {/* Video Player */}
          <video
            ref={videoRef}
            src={featured.videoPath}
            poster={featured.posterPath}
            className="w-full h-full object-cover"
            autoPlay={autoPlay}
            muted={isMuted}
            loop
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />

          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Play button */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            whileHover={{ scale: 1.1 }}
          >
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/30">
              <Play className="w-6 h-6 text-white fill-white ml-1" />
            </div>
          </motion.div>

          {/* Title & Duration */}
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
            <h3 className="text-xl font-bold mb-2">{featured.title}</h3>
            {featured.description && (
              <p className="text-sm text-white/80">{featured.description}</p>
            )}
            {featured.duration && (
              <p className="text-xs text-white/60 mt-2">{featured.duration}</p>
            )}
          </div>

          {/* Category badge */}
          {featured.category && (
            <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {featured.category}
            </div>
          )}
        </motion.div>

        {/* Video grid below featured */}
        {videos.length > 1 && (
          <motion.div
            variants={containerVariants}
            className="grid gap-4 md:gap-6 grid-cols-1 md:grid-cols-3"
          >
            {videos.slice(1).map((video) => (
              <VideoCard
                key={video.id}
                video={video}
                isActive={activeVideo === video.id}
                onPlay={() => setActiveVideo(video.id)}
                variants={itemVariants}
              />
            ))}
          </motion.div>
        )}
      </motion.div>
    );
  }

  // Grid layout
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      className={`grid gap-6 md:gap-8 ${
        layout === 'carousel'
          ? 'grid-cols-1'
          : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
      }`}
    >
      {videos.map((video) => (
        <VideoCard
          key={video.id}
          video={video}
          isActive={activeVideo === video.id}
          onPlay={() => setActiveVideo(video.id)}
          variants={itemVariants}
        />
      ))}
    </motion.div>
  );
}

// Individual video card component
function VideoCard({
  video,
  isActive,
  onPlay,
  variants,
}: {
  video: VideoShowcaseItem;
  isActive: boolean;
  onPlay: () => void;
  variants: any;
}) {
  const [isHovering, setIsHovering] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    if (isHovering && videoRef.current) {
      videoRef.current.play().catch(() => {});
      setPlaying(true);
    } else if (videoRef.current) {
      videoRef.current.pause();
      setPlaying(false);
    }
  }, [isHovering]);

  return (
    <motion.div
      variants={variants}
      whileHover="hover"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onClick={onPlay}
      className="group relative rounded-xl overflow-hidden bg-black aspect-video cursor-pointer"
    >
      {/* Video preview */}
      <video
        ref={videoRef}
        src={video.videoPath}
        poster={video.posterPath}
        className="w-full h-full object-cover"
        muted={isMuted}
        loop
      />

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Play button with animation */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        whileHover={{ scale: 1.15 }}
      >
        <motion.div
          className="flex items-center justify-center w-14 h-14 rounded-full bg-white/30 backdrop-blur-md border border-white/50 hover:bg-white/40"
          animate={{ scale: isHovering ? 1.1 : 1 }}
        >
          {playing ? (
            <Pause className="w-5 h-5 text-white fill-white" />
          ) : (
            <Play className="w-5 h-5 text-white fill-white ml-0.5" />
          )}
        </motion.div>
      </motion.div>

      {/* Info section */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 p-4 text-white"
        initial={{ opacity: 0, y: 10 }}
        whileHover={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        <h3 className="font-bold text-sm md:text-base mb-1 line-clamp-1">
          {video.title}
        </h3>
        {video.description && (
          <p className="text-xs text-white/70 line-clamp-1">
            {video.description}
          </p>
        )}
      </motion.div>

      {/* Category badge */}
      {video.category && (
        <motion.div
          className="absolute top-3 right-3 px-2 py-1 rounded-md bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-semibold"
          initial={{ opacity: 0, scale: 0.8 }}
          whileHover={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2 }}
        >
          {video.category}
        </motion.div>
      )}

      {/* Duration */}
      {video.duration && (
        <div className="absolute bottom-3 right-3 px-2 py-1 rounded-md bg-black/60 backdrop-blur-md text-white text-xs font-medium">
          {video.duration}
        </div>
      )}
    </motion.div>
  );
}
