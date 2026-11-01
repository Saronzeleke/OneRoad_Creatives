/**
 * Image optimization utilities
 * Use these helpers to ensure images are properly optimized before adding to the project
 */

export interface ImageOptimizationOptions {
  maxWidth?: number;
  quality?: number;
  format?: 'webp' | 'jpeg' | 'png';
}

/**
 * Get recommended image dimensions for different use cases
 */
export const IMAGE_DIMENSIONS = {
  hero: {
    width: 1920,
    height: 1080,
    aspectRatio: '16:9',
  },
  portfolio: {
    width: 1200,
    height: 1200,
    aspectRatio: '1:1',
  },
  service: {
    width: 800,
    height: 600,
    aspectRatio: '4:3',
  },
  collaborator: {
    width: 400,
    height: 200,
    aspectRatio: '2:1',
  },
  thumbnail: {
    width: 400,
    height: 400,
    aspectRatio: '1:1',
  },
} as const;

/**
 * Generate Next.js Image sizes attribute
 */
export function generateImageSizes(breakpoints: string[]): string {
  return breakpoints.join(', ');
}

/**
 * Recommended image quality settings
 */
export const IMAGE_QUALITY = {
  hero: 85,
  portfolio: 80,
  service: 75,
  thumbnail: 70,
} as const;

/**
 * Alt text generator helper
 */
export function generateAltText(
  type: 'hero' | 'portfolio' | 'service' | 'collaborator',
  subject: string,
  context?: string
): string {
  const base = `${subject} ${type}`;
  return context ? `${base} - ${context}` : base;
}

/**
 * Validate image URL before using
 */
export function isValidImageUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

/**
 * Get image format from URL
 */
export function getImageFormat(url: string): string | null {
  const match = url.match(/\.([^.?]+)(?:\?|$)/);
  return match ? match[1].toLowerCase() : null;
}

/**
 * Check if image needs optimization (basic heuristics)
 */
export function needsOptimization(url: string): boolean {
  const format = getImageFormat(url);
  const nonOptimizedFormats = ['jpg', 'jpeg', 'png'];
  return nonOptimizedFormats.includes(format || '');
}
