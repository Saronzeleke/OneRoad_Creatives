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
      {/* Category Filter - Clean professional navigation */}
      {categories.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-20 flex flex-wrap gap-3 justify-center"
        >
          <CategoryButton
            category="all"
            selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
          />
          {categories.map((category, idx) => (
            <CategoryButton
              key={category}
              category={category}
              selected={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
              delayIndex={idx + 1}
            />
          ))}
        </motion.div>
      )}

      {/* Gallery Grid - Professional unified layout */}
      {/* All items (videos and images) same 1x width for consistent professional rhythm */}
      {/* Each maintains proper aspect ratio: videos 16:9, images 1:1 */}
      <motion.div 
        layout
        variants={containerVariants}
        initial={isInitialLoad ? 'hidden' : 'visible'}
        animate="visible"
        className="grid gap-6 w-full auto-rows-max"
        style={{
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        }}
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
              className="w-full"
              style={{
                gridColumn: 'span 1',
              }}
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

// Get poster path for video thumbnails (use video_poster_path first, fallback to image_path)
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

// Reliable video detection: check media_type column first (source of truth)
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
}: {
  category: string;
  selected: boolean;
  onClick: () => void;
  delayIndex?: number;
}) {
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
  const [mediaError, setMediaError] = useState(false);
  const [imageLoading, setImageLoading] = useState(index !== 0);
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = React.useRef<HTMLVideoElement>(null);

  // Hover autoplay effect for videos
  React.useEffect(() => {
    if (videoRef.current && isVideoItem) {
      if (isHovered) {
        // Play video on hover - muted for autoplay compatibility
        videoRef.current.play().catch(() => {
          // Silently handle autoplay restrictions
        });
      } else {
        // Reset on leave
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
    }
  }, [isHovered, isVideoItem]);

  if (!mediaPath) {
    return (
      <motion.div layout className="card-luxury group relative overflow-hidden">
        <div className="relative aspect-square flex items-center justify-center bg-muted border border-border/30">
          <div className="text-center p-6">
            <AlertCircle className="h-8 w-8 text-muted-foreground/50 mx-auto mb-2" />
            <p className="text-xs text-muted-foreground">Media unavailable</p>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.93 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="card-luxury group relative overflow-hidden cursor-pointer h-full w-full"
      onClick={onOpen}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Video aspect ratio 16:9, Image aspect ratio 1:1 */}
      <div className={`relative w-full overflow-hidden bg-secondary ${isVideoItem ? 'aspect-video' : 'aspect-square'}`}>
        
        {/* --- VIDEO RENDERING LOGIC --- */}
        {isVideoItem ? (
          <>
            {/* Poster image for instant loading */}
            {posterPath ? (
              <Image
                src={posterPath}
                alt={item.alt_text || item.title}
                fill
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 absolute inset-0"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 66vw"
                loading={index === 0 ? 'eager' : 'lazy'}
              />
            ) : (
              /* Clean thumbnail UI when no poster exists */
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-secondary to-muted">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-black/30 border border-white/20 backdrop-blur-sm">
                  <Play className="h-6 w-6 text-white fill-white ml-0.5" />
                </div>
              </div>
            )}

            {/* Autoplay video overlay on hover */}
            <video
              ref={videoRef}
              src={mediaPath}
              muted
              playsInline
              preload="none"
              className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            
            {/* Video overlay play button */}
            {posterPath && !mediaError && (
              <motion.div 
                className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
                whileHover={{ scale: 1.05 }}
              >
                <motion.div 
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-black/40 border border-white/30 backdrop-blur-sm transition-transform duration-300 group-hover:scale-125 shadow-lg"
                  whileHover={{ scale: 1.2 }}
                >
                  <Play className="h-5 w-5 text-white fill-white ml-0.5" />
                </motion.div>
              </motion.div>
            )}
          </>
        ) : (
          /*IMAGE RENDERING LOGIC*/
          <>
            {imageLoading && <ImageSkeleton />}
            <Image
              src={mediaPath}
              alt={item.alt_text || item.title}
              fill
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              loading={index === 0 ? 'eager' : 'lazy'}
              onLoad={() => setImageLoading(false)}
              onError={() => {
                setMediaError(true);
                setImageLoading(false);
              }}
            />
          </>
        )}

        {/* Gradient overlay - Always visible for text readability */}
        <div 
          className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent pointer-events-none"
        />

        {/* Video indicator badge - Always visible for videos */}
        {isVideoItem && (
          <motion.div 
            className="absolute top-4 left-4 z-20"
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="flex items-center gap-2 px-3 py-1.5 bg-primary/95 backdrop-blur-md border border-primary/40 rounded-lg shadow-lg">
              <Play className="h-3.5 w-3.5 text-white fill-white" />
              <span className="text-xs font-bold text-white">VIDEO</span>
            </div>
          </motion.div>
        )}

        {/* Zoom icon for photos */}
        {!isVideoItem && (
          <motion.div 
            className="absolute top-4 left-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            initial={{ opacity: 0, scale: 0.8 }}
            whileHover={{ opacity: 1, scale: 1 }}
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-black/60 backdrop-blur-md border border-white/20 shadow-lg">
              <ZoomIn className="h-3.5 w-3.5 text-white" />
            </div>
          </motion.div>
        )}

        {/* Title + category + description - Always visible, prominent */}
        <div 
          className="absolute bottom-0 left-0 right-0 p-5 z-20"
        >
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="flex-1">
              <h3 className="font-bold text-white text-base leading-tight mb-2">{item.title}</h3>
              {item.category && (
                <span className="text-xs text-primary/90 font-semibold uppercase tracking-widest">{item.category}</span>
              )}
            </div>
            {isVideoItem && (
              <div className="flex-shrink-0">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/90 backdrop-blur-sm">
                  <Play className="h-3.5 w-3.5 text-white fill-white ml-0.5" />
                </div>
              </div>
            )}
          </div>
          {item.description && (
            <p className="text-xs text-white/80 line-clamp-2">{item.description}</p>
          )}
        </div>
      </div>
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
        className="relative z-10 w-full max-w-5xl rounded-lg overflow-hidden bg-card border border-border/40 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="lightbox-title"
      >
        {/* Close Button */}
        <motion.button
          onClick={onClose}
          aria-label="Close media viewer"
          className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-lg bg-black/70 border border-white/15 text-white hover:bg-black/90 transition-all duration-200 backdrop-blur-md"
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
              className="h-full w-full object-contain"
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
          className="p-6 sm:p-8 border-t border-border/40 bg-card/50 backdrop-blur-sm"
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