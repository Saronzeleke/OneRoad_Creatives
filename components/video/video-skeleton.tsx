'use client';

import { motion } from 'framer-motion';

/**
 * Skeleton loader for video reels during loading
 */
export function VideoSkeleton() {
  return (
    <div className="relative overflow-hidden rounded-lg">
      <div className="relative aspect-video bg-muted overflow-hidden">
        {/* Animated shimmer effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
          animate={{ x: ['−100%', '100%'] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        
        {/* Centered play icon placeholder */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-16 w-16 rounded-full bg-white/5 border border-white/10" />
        </div>
      </div>
    </div>
  );
}
