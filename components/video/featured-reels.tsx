'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, Volume2, VolumeX } from 'lucide-react';
import Image from 'next/image';

export interface VideoReel {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  posterUrl: string;
  category: string;
}

interface FeaturedReelsProps {
  reels: VideoReel[];
}

export function FeaturedReels({ reels }: FeaturedReelsProps) {
  const [selectedReel, setSelectedReel] = useState<VideoReel | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  if (reels.length === 0) {
    return null;
  }

  return (
    <>
      {/* Reels Grid */}
      <motion.div 
        className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {reels.map((reel, index) => (
          <ReelCard
            key={reel.id}
            reel={reel}
            index={index}
            isHovered={hoveredId === reel.id}
            onHover={() => setHoveredId(reel.id)}
            onLeave={() => setHoveredId(null)}
            onPlay={() => setSelectedReel(reel)}
          />
        ))}
      </motion.div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedReel && (
          <ReelModal
            reel={selectedReel}
            isMuted={isMuted}
            onMuteToggle={() => setIsMuted(!isMuted)}
            onClose={() => {
              setSelectedReel(null);
              setIsMuted(true);
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
}

/* Reel Card */

interface ReelCardProps {
  reel: VideoReel;
  index: number;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
  onPlay: () => void;
}

function ReelCard({
  reel,
  index,
  isHovered,
  onHover,
  onLeave,
  onPlay,
}: ReelCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-lg cursor-pointer"
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onClick={onPlay}
    >
      {/* Video Container */}
      <div className="relative aspect-video bg-black overflow-hidden">
        {/* Poster Image */}
        <Image
          src={reel.posterUrl}
          alt={reel.title}
          fill
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={index === 0}
        />

        {/* Video Preview - Shows on Hover (Optional) */}
        {isHovered && (
          <motion.video
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            src={reel.videoUrl}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
            onError={() => {
              // Fallback: keep showing poster if video fails
            }}
          />
        )}

        {/* Dark Overlay - Fade on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />

        {/* Category Badge */}
        <div className="absolute top-3 left-3 z-10">
          <span className="px-2 py-1 bg-black/50 backdrop-blur-sm border border-white/20 text-white text-[10px] font-bold uppercase tracking-widest rounded-sm">
            {reel.category}
          </span>
        </div>

        {/* Play Button */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.div
            animate={isHovered ? { scale: 1.15 } : { scale: 1 }}
            transition={{ duration: 0.3 }}
            className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 shadow-lg"
          >
            <Play className="h-6 w-6 text-[#050505] fill-[#050505] ml-1" />
          </motion.div>
        </div>

        {/* Duration or Content Hint */}
        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="px-2 py-1 bg-black/70 backdrop-blur-sm text-white text-[10px] font-semibold rounded">
            Watch Now
          </span>
        </div>
      </div>

      {/* Title - Always Visible */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black to-transparent">
        <h3 className="text-sm font-semibold text-white line-clamp-2">{reel.title}</h3>
      </div>
    </motion.div>
  );
}

/* Reel Modal (Lightbox) */

interface ReelModalProps {
  reel: VideoReel;
  isMuted: boolean;
  onMuteToggle: () => void;
  onClose: () => void;
}

function ReelModal({ reel, isMuted, onMuteToggle, onClose }: ReelModalProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-4xl rounded-lg overflow-hidden bg-black border border-white/10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Video Container */}
        <div className="relative aspect-video w-full bg-black flex items-center justify-center">
          <video
            src={reel.videoUrl}
            poster={reel.posterUrl}
            autoPlay
            controls
            playsInline
            muted={isMuted}
            className="h-full w-full object-contain"
            onError={() => {
              console.error('Video failed to load:', reel.videoUrl);
            }}
          />
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 border border-white/20 text-white hover:bg-black/80 transition-colors backdrop-blur-sm"
          aria-label="Close video"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Mute Toggle Button */}
        <button
          onClick={onMuteToggle}
          className="absolute top-4 left-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 border border-white/20 text-white hover:bg-black/80 transition-colors backdrop-blur-sm"
          aria-label={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? (
            <VolumeX className="h-5 w-5" />
          ) : (
            <Volume2 className="h-5 w-5" />
          )}
        </button>

        {/* Info Section */}
        <div className="p-6 border-t border-white/10 bg-black">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-semibold text-white text-lg">{reel.title}</h3>
              <p className="text-white/60 text-sm mt-1">{reel.description}</p>
              <span className="inline-block mt-3 px-2 py-1 bg-primary/15 border border-primary/25 text-primary text-[10px] font-bold uppercase tracking-widest rounded">
                {reel.category}
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
