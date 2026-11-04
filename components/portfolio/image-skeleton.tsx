'use client';

import { motion } from 'framer-motion';

/**
 * Skeleton loader for portfolio images during loading
 * Matches the container size but shows a pulsing placeholder
 */
export function ImageSkeleton() {
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-muted via-muted/50 to-muted animate-pulse">
      {/* Shimmer effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
        animate={{ x: ['-100%', '100%'] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </div>
  );
}
