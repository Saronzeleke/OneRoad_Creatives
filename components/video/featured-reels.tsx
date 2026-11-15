'use client';

import { useState } from 'react';
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, Volume2, VolumeX, AlertCircle } from 'lucide-react';
import Image from 'next/image';
import { VideoSkeleton } from './video-skeleton';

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
  const [loadingIds, setLoadingIds] = useState<Set<string>>(new Set(reels.map(r => r.id)));
  const [errorIds, setErrorIds] = useState<Set<string>>(new Set());

  if (reels.length === 0) {
    return null;
  }

  const handleVideoLoad = (id: string) => {
    setLoadingIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  const handleVideoError = (id: string) => {
    setErrorIds((prev) => new Set(prev).add(id));
    setLoadingIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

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
            isLoading={loadingIds.has(reel.id)}
            isError={errorIds.has(reel.id)}
            onHover={() => setHoveredId(reel.id)}
            onLeave={() => setHoveredId(null)}
            onPlay={() => setSelectedReel(reel)}
            onLoad={() => handleVideoLoad(reel.id)}
            onError={() => handleVideoError(reel.id)}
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
  isLoading: boolean;
  isError: boolean;
  onHover: () => void;
  onLeave: () => void;
  onPlay: () => void;
  onLoad: () => void;
  onError: () => void;
}

function ReelCard({
  reel,
  index,
  isHovered,
  isLoading,
  isError,
  onHover,
  onLeave,
  onPlay,
  onLoad,
  onError,
}: ReelCardProps) {
  const videoRef = React.useRef<HTMLVideoElement>(null);

  React.useEffect(() => {
    if (videoRef.current) {
      if (isHovered) {
        videoRef.current.play().catch(() => {
          // Autoplay might fail due to browser policies - that's ok
        });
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
      transition={{ delay: index * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-lg cursor-pointer"
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onClick={onPlay}
    >
      {/* Error State */}
      {isError && (
        <div className="relative aspect-video bg-muted flex items-center justify-center">
          <div className="text-center">
            <AlertCircle className="h-8 w-8 text-muted-foreground/50 mx-auto mb-2" />
            <p className="text-xs text-muted-foreground">Video unavailable</p>
          </div>
        </div>
      )}

      {/* Video Container - Always Show Poster */}
      {!isError && (
        <div className="relative aspect-video bg-black overflow-hidden">
          {/* Poster Image - Only render if provided, else gradient fallback */}
          {reel.posterUrl ? (
            <Image
              src={reel.posterUrl}
              alt={reel.title}
              fill
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 absolute inset-0"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority={index === 0}
              onLoad={onLoad}
              onError={onError}
            />
          ) : (
            /* Professional gradient fallback when no poster */
            <div className="absolute inset-0 bg-gradient-to-br from-primary/50 via-primary/30 to-black/80 group-hover:from-primary/60 group-hover:via-primary/40 transition-all duration-700" />
          )}

          {/* Hidden video for hover autoplay */}
          <video
            ref={videoRef}
            src={reel.videoUrl}
            muted
            playsInline
            preload="none"
            className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />

          {/* Overlay */}
          <motion.div 
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
          />

          {/* Play Button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div 
              className="flex h-14 w-14 items-center justify-center rounded-full bg-black/40 border border-white/20 backdrop-blur-sm transition-all duration-300 group-hover:scale-125 shadow-lg"
              whileHover={{ scale: 1.2 }}
              role="button"
              tabIndex={0}
              aria-label={`Play video: ${reel.title}`}
            >
              <Play className="h-5 w-5 text-white fill-white ml-0.5" />
            </motion.div>
          </div>

          {/* Category Badge */}
          <div className="absolute top-4 right-4 z-10">
            <span className="px-3 py-1 bg-black/60 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold uppercase tracking-widest rounded-sm">
              {reel.category}
            </span>
          </div>

          {/* Title + Description on Hover */}
          <motion.div 
            className="absolute bottom-0 left-0 right-0 p-4 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-350 z-10"
            initial={{ opacity: 0, y: 12 }}
            whileHover={{ opacity: 1, y: 0 }}
          >
            <h3 className="font-semibold text-white text-sm leading-tight">{reel.title}</h3>
            <p className="text-xs text-white/70 mt-1 line-clamp-2">{reel.description}</p>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}

/* Modal */

interface ReelModalProps {
  reel: VideoReel;
  isMuted: boolean;
  onMuteToggle: () => void;
  onClose: () => void;
}

function ReelModal({ reel, isMuted, onMuteToggle, onClose }: ReelModalProps) {
  const modalRef = React.useRef<HTMLDivElement>(null);

  // Handle Escape key to close modal
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  // Focus trap: keep focus within modal
  React.useEffect(() => {
    const handleTabKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !modalRef.current) return;

      const focusableElements = modalRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      const firstElement = focusableElements[0] as HTMLElement;
      const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement?.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement?.focus();
        }
      }
    };

    document.addEventListener('keydown', handleTabKey);
    return () => document.removeEventListener('keydown', handleTabKey);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <motion.div 
        className="absolute inset-0 bg-black/95 backdrop-blur-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      />

      <motion.div
        ref={modalRef}
        initial={{ scale: 0.92, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 10 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-5xl rounded-lg overflow-hidden bg-card border border-border/40 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="reel-modal-title"
      >
        {/* Close Button */}
        <motion.button
          onClick={onClose}
          aria-label="Close video modal"
          className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-lg bg-black/70 border border-white/15 text-white hover:bg-black/90 transition-all duration-200 backdrop-blur-md"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <X className="h-4.5 w-4.5" />
        </motion.button>

        {/* Video Container */}
        <div className="relative aspect-video w-full bg-black flex items-center justify-center overflow-hidden">
          <video
            src={reel.videoUrl}
            poster={reel.posterUrl}
            controls
            autoPlay
            muted={isMuted}
            playsInline
            aria-label={`Video player: ${reel.title}`}
            className="h-full w-full object-contain"
          />
        </div>

        {/* Controls */}
        <div className="absolute bottom-4 right-4 z-20">
          <motion.button
            onClick={onMuteToggle}
            aria-label={isMuted ? "Unmute video" : "Mute video"}
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-black/70 border border-white/15 text-white hover:bg-black/90 transition-all backdrop-blur-md"
            whileHover={{ scale: 1.1 }}
          >
            {isMuted ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </motion.button>
        </div>

        {/* Info Section */}
        <motion.div 
          className="p-6 sm:p-8 border-t border-border/40 bg-card/50 backdrop-blur-sm"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <h2 id="reel-modal-title" className="font-semibold text-foreground text-lg">{reel.title}</h2>
          {reel.description && (
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              {reel.description}
            </p>
          )}
          <motion.span 
            className="label-pill mt-4 inline-flex"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {reel.category}
          </motion.span>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
