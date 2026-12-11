'use client';

import { useState, useEffect } from 'react';
import React from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, ZoomIn, AlertCircle, Film } from 'lucide-react';
import type { Database } from '@/types/database';
import { ImageSkeleton } from './image-skeleton';

type DbPortfolioItem = Database['public']['Tables']['portfolio_items']['Row'];

export type PortfolioItem = DbPortfolioItem & {
  media_type?: 'image' | 'video' | null;
  media_path?: string | null;
  video_poster_path?: string | null;
};

interface PortfolioGalleryProps {
  items: PortfolioItem[];
  categories: string[];
}

const containerVariants: any = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
};

const cardVariants: any = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: { opacity: 0, y: -10, scale: 0.95 },
};

export function PortfolioGallery({ items, categories }: PortfolioGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  useEffect(() => {
    setIsInitialLoad(false);
  }, []);

  const filteredItems =
    selectedCategory === 'all'
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <>
      {/* Category Filter */}
      {categories.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-20"
        >
          {/* Mobile: 2-column grid layout */}
          <div className="hidden md:flex md:flex-wrap md:gap-3 md:justify-center">
            <CategoryButton
              category="all"
              selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              variant="inline"
            />
            {categories.map((category, idx) => (
              <CategoryButton
                key={category}
                category={category}
                selected={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
                delayIndex={idx + 1}
                variant="inline"
              />
            ))}
          </div>

          {/* Desktop: Grid layout for premium feel */}
          <div className="md:hidden grid grid-cols-2 gap-3 sm:gap-4">
            <CategoryButton
              category="all"
              selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              variant="grid"
            />
            {categories.map((category, idx) => (
              <CategoryButton
                key={category}
                category={category}
                selected={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
                delayIndex={idx + 1}
                variant="grid"
              />
            ))}
          </div>
        </motion.div>
      )}
      <motion.div
        layout
        variants={containerVariants}
        initial={isInitialLoad ? 'hidden' : 'visible'}
        animate="visible"
        className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="min-w-0"
            >
              <PortfolioCard
                item={item}
                index={index}
                onOpen={() => setLightboxItem(item)}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty State */}
      {filteredItems.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="py-20 text-center"
        >
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-secondary/50 mb-4">
            <Film className="h-8 w-8 text-muted-foreground" />
          </div>
          <p className="text-muted-foreground">No projects found in this category.</p>
        </motion.div>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <LightboxModal
            item={lightboxItem}
            onClose={() => setLightboxItem(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

/* Helper Functions */

function getMediaPath(item: PortfolioItem): string {
  return item.media_path || item.image_path || '';
}

// Get poster path for video thumbnails 
function getPosterPath(item: PortfolioItem): string | undefined {
  // Prefer explicit video_poster_path if set
  if (item.video_poster_path) {
    return item.video_poster_path;
  }
  // Fallback to image_path if it exists and is different from media_path
  if (item.image_path && item.image_path !== item.media_path) {
    return item.image_path;
  }
  return undefined;
}

// Reliable video detection
function isVideo(item: PortfolioItem): boolean {
  // Primary check: explicit media_type from database
  if (item.media_type === 'video') return true;
  
  // Secondary check: detect from file extension (fallback for legacy data)
  const path = getMediaPath(item).toLowerCase();
  return (
    path.endsWith('.mp4') ||
    path.endsWith('.webm') ||
    path.endsWith('.mov') ||
    path.endsWith('.m4v') ||
    path.includes('/videos/')
  );
}

/* Category Button */

function CategoryButton({
  category,
  selected,
  onClick,
  delayIndex = 0,
  variant = 'inline',
}: {
  category: string;
  selected: boolean;
  onClick: () => void;
  delayIndex?: number;
  variant?: 'inline' | 'grid';
}) {
  if (variant === 'grid') {
    return (
      <motion.button
        initial={{ opacity: 0, scale: 0.9, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.3, delay: delayIndex * 0.08 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        className={`relative w-full px-5 py-4 rounded-lg font-semibold uppercase tracking-wider text-xs transition-all duration-300 border ${
          selected
            ? 'bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/30'
            : 'bg-secondary/70 text-muted-foreground border-border/50 hover:border-primary/40 hover:text-foreground hover:bg-secondary/90'
        }`}
      >
        {category.charAt(0).toUpperCase() + category.slice(1)}
        {selected && (
          <motion.div
            layoutId="category-pill"
            className="absolute inset-0 rounded-lg -z-10"
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          />
        )}
      </motion.button>
    );
  }

  // Inline variant (desktop)
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: delayIndex * 0.05 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`relative px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wide transition-all duration-300 ${
        selected
          ? 'bg-primary text-primary-foreground shadow-lg'
          : 'bg-secondary text-muted-foreground border border-border/60 hover:border-primary/50 hover:text-foreground hover:bg-secondary/80'
      }`}
    >
      {category.charAt(0).toUpperCase() + category.slice(1)}
      {selected && (
        <motion.div
          layoutId="category-pill"
          className="absolute inset-0 rounded-full bg-primary -z-10"
          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
        />
      )}
    </motion.button>
  );
}

/*  Portfolio Card */

function PortfolioCard({
  item,
  index,
  onOpen,
}: {
  item: PortfolioItem;
  index: number;
  onOpen: () => void;
}) {
  const mediaPath = getMediaPath(item);
  const isVideoItem = isVideo(item);
  const posterPath = getPosterPath(item);

  const [isHovered, setIsHovered] = useState(false);
  const [posterError, setPosterError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  const videoRef = React.useRef<HTMLVideoElement>(null);

  // Desktop hover preview
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isVideoItem) return;

    if (isHovered) {
      video.play().catch(() => {
        // Keep the poster visible if autoplay is unavailable.
      });
    } else {
      video.pause();

      // Reset only when metadata is available.
      if (video.readyState >= 1) {
        video.currentTime = 0;
      }
    }

    return () => {
      video.pause();
    };
  }, [isHovered, isVideoItem]);

  if (!mediaPath) {
    return (
      <div className="relative aspect-square w-full rounded-xl bg-black flex items-center justify-center">
        <div className="text-center p-6">
          <AlertCircle className="h-8 w-8 text-muted-foreground/50 mx-auto mb-2" />
          <p className="text-xs text-muted-foreground">
            Media unavailable
          </p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      layout
      className="card-luxury group relative w-full overflow-hidden cursor-pointer rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 aspect-square bg-black"
      onClick={onOpen}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {isVideoItem ? (
        <>
          {/* Video poster */}
          {posterPath && !posterError ? (
            <Image
              src={posterPath}
              alt={item.alt_text || item.title}
              fill
              priority={index === 0}
              loading={index === 0 ? 'eager' : 'lazy'}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              onError={() => setPosterError(true)}
              className={`absolute inset-0 z-10 object-contain transition-opacity duration-500 ${
                isHovered ? 'opacity-0' : 'opacity-100'
              }`}
            />
          ) : (
            <div className="absolute inset-0 z-10 bg-gradient-to-br from-primary/20 via-secondary to-black/70" />
          )}

          {/* Video element */}
          <video
            ref={videoRef}
            src={mediaPath}
            muted
            playsInline
            loop
            preload="metadata"
            style={{
              transform: (mediaPath?.includes('drone-footage') || mediaPath?.includes('Melse') || mediaPath?.includes('muslim_weddin2')) ? 'rotate(-90deg) scale(1.6)' : 'none'
            }}
            className="absolute inset-0 z-0 w-full h-full object-contain bg-black"
          />

          {/* Bottom gradient */}
          <div className={`absolute inset-x-0 bottom-0 z-[20] h-2/5 pointer-events-none transition-opacity duration-500 ${
            isHovered ? 'opacity-0' : 'opacity-100'
          } bg-gradient-to-t from-black/90 via-black/40 to-transparent`} />

          {/* Video badge */}
          <div className="absolute left-4 top-4 z-[30]">
            <div className="flex items-center gap-2 rounded-lg border border-white/20 bg-primary/90 px-3 py-1.5 shadow-lg backdrop-blur-md">
              <Play className="h-3 w-3 fill-current text-primary-foreground" />
              <span className="text-xs font-semibold uppercase tracking-wide text-primary-foreground">
                Video
              </span>
            </div>
          </div>

          {/* Center play button */}
          <div className="absolute inset-0 z-[25] flex items-center justify-center pointer-events-none">
            <div className={`flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/30 bg-primary shadow-2xl transition-all duration-300 ${
              isHovered ? 'scale-110 opacity-100' : 'scale-100 opacity-100'
            }`}>
              <Play className="ml-1 h-7 w-7 fill-current text-primary-foreground" />
            </div>
          </div>

          {/* Video title */}
          <div className="absolute inset-x-0 bottom-0 z-[25] p-5 pointer-events-none">
            <h3 className="text-base font-bold leading-tight text-white">
              {item.title}
            </h3>
          </div>
        </>
      ) : (
        <>
          {imageLoading && <ImageSkeleton />}

          <Image
            src={mediaPath}
            alt={item.alt_text || item.title}
            fill
            priority={index === 0}
            loading={index === 0 ? 'eager' : 'lazy'}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            onLoad={() => setImageLoading(false)}
            onError={() => setImageLoading(false)}
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Image title */}
          <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/80 to-transparent p-5 pointer-events-none">
            <h3 className="text-base font-bold leading-tight text-white">
              {item.title}
            </h3>
          </div>
        </>
      )}
    </motion.div>
  );
}


/*  Lightbox */

function LightboxModal({
  item,
  onClose,
}: {
  item: PortfolioItem;
  onClose: () => void;
}) {
  const [mediaError, setMediaError] = useState(false);
  const mediaPath = getMediaPath(item);
  const isVideoItem = isVideo(item);
  const posterPath = getPosterPath(item);
  const modalRef = React.useRef<HTMLDivElement>(null);

  // Append #t=0.1 to the video URL to force the first frame to load instantly
  const videoSrc = isVideoItem ? `${mediaPath}#t=0.1` : mediaPath;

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
        className="relative z-10 w-full max-w-5xl rounded-lg overflow-hidden bg-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="lightbox-title"
      >
        {/* Close Button */}
        <motion.button
          onClick={onClose}
          aria-label="Close media viewer"
          className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/90 text-primary-foreground hover:bg-primary transition-all duration-200 backdrop-blur-md shadow-lg"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <X className="h-4.5 w-4.5" />
        </motion.button>

        {/* Media Container */}
        <div className="relative aspect-video w-full bg-black flex items-center justify-center overflow-hidden">
          {mediaError ? (
            <div className="text-center space-y-3">
              <AlertCircle className="h-12 w-12 text-muted-foreground/50 mx-auto" />
              <p className="text-sm text-muted-foreground">Unable to load media</p>
            </div>
          ) : isVideoItem ? (
            <video
              src={videoSrc}
              poster={posterPath}
              controls
              autoPlay
              playsInline
              onError={() => setMediaError(true)}
              aria-label={`Video player: ${item.title}`}
              style={{
                transform: (mediaPath?.includes('drone-footage') || mediaPath?.includes('Melse') || mediaPath?.includes('muslim_weddin2')) ? 'rotate(-90deg) scale(1.6)' : 'none'
              }}
              className="h-full w-full object-contain bg-black"
              controlsList="nodownload"
            />
          ) : (
            <Image
              src={mediaPath}
              alt={item.alt_text || item.title}
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, 90vw"
              priority
              onError={() => setMediaError(true)}
            />
          )}
        </div>

        {/* Info Section */}
        <motion.div 
          className="p-6 sm:p-8 bg-card/50 backdrop-blur-sm"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <h2 id="lightbox-title" className="font-semibold text-foreground text-lg">{item.title}</h2>
              {item.description && (
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              )}
              {item.category && (
                <motion.span 
                  className="label-pill mt-4 inline-flex"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  {item.category}
                </motion.span>
              )}
            </div>
            {isVideoItem && (
              <motion.div 
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 border border-primary/30"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
              >
                <Play className="h-4 w-4 text-primary fill-primary ml-0.5" />
              </motion.div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}