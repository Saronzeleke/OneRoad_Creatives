/**
 * Accessibility-first image alt text generation
 * Maps image paths to descriptive, meaningful alt text
 * Improves SEO and WCAG compliance
 */

const ALT_TEXT_MAP: Record<string, string> = {
  // Service images
  '/images/chef.jpg': 'Professional chef portrait in modern kitchen setting',
  '/images/ashenda.jpg': 'Ashenda traditional Ethiopian celebration with dancers in colorful attire',
  '/images/gumaaward3.jpg': 'GUMA Awards ceremony stage with professional lighting',
  '/images/wedding.jpg': 'Elegant wedding ceremony with decorated altar',
  '/images/musilm_wedding.jpg': 'Traditional Islamic wedding celebration with cultural decorations',
  '/images/graduate.webp': 'Happy graduate in cap and gown celebrating academic achievement',

  // Event images
  '/images/Events/DSC00119.jpg': 'Professional event photography with stage and audience',
  '/images/Events/DSC00332.jpg': 'Event moment captured during celebration',
  '/images/Events/DSC00892.jpg': 'Professional event coverage with attendees',
  '/images/Events/event1.jpg': 'Event hall decorated with professional lighting',
  '/images/Events/event5.jpg': 'Event photography showing stage and audience engagement',
  '/images/Events/event10.jpg': 'Candid event photography with attendees in celebration',

  // Portfolio images
  '/images/casualphoto.jpg': 'Lifestyle photography capturing candid moment',
  '/images/portrait1.jpg': 'Professional studio portrait with controlled lighting',
  '/images/portrait2.jpg': 'Professional portrait photography with artistic composition',

  // Cultural images
  '/images/ashenda2.jpg': 'Extended Ashenda cultural celebration documentation',
  '/images/mels_cover.webp': 'Melse traditional Ethiopian ceremony with ceremonial preparations',
  '/images/baptz1.webp': 'Holy baptism ceremony with religious participants',

  // Brand/product images
  '/images/lidna.webp': 'Premium product photography with professional lighting setup',
  '/images/yango.jpg': 'Brand ambassador photography with professional styling',
  '/images/oneroad-logo.PNG': 'OneRoad Creatives logo and branding',
};

/**
 * Get semantic, accessible alt text for image
 * Falls back to descriptive placeholder if image not in map
 */
export function getImageAltText(imagePath: string): string {
  if (ALT_TEXT_MAP[imagePath]) {
    return ALT_TEXT_MAP[imagePath];
  }

  // Smart fallback based on image path patterns
  if (imagePath.includes('event') || imagePath.includes('Events'))
    return 'Professional event photography';
  if (imagePath.includes('wedding')) return 'Professional wedding photography';
  if (imagePath.includes('portrait')) return 'Professional portrait photography';
  if (imagePath.includes('cultural') || imagePath.includes('celebration'))
    return 'Cultural celebration photography';
  if (imagePath.includes('commercial') || imagePath.includes('product'))
    return 'Professional product photography';

  // Final fallback
  return 'OneRod Creatives professional photography';
}

/**
 * Validate all portfolio images have alt text
 * Use in development to catch missing descriptions
 */
export function validateImageAltCoverage(imagePaths: string[]): {
  covered: string[];
  missing: string[];
} {
  const covered: string[] = [];
  const missing: string[] = [];

  for (const path of imagePaths) {
    if (ALT_TEXT_MAP[path]) {
      covered.push(path);
    } else {
      missing.push(path);
    }
  }

  return { covered, missing };
}
