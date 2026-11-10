/**
 * SEO Metadata Generator
 * Central place for page metadata configuration
 */

import type { Metadata } from 'next';

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://onerodcreatives.com';
const brandName = 'OneRod Creatives';

export function generateMetadata(params: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
}): Metadata {
  const fullTitle = `${params.title} | ${brandName}`;
  const url = `${baseUrl}${params.path}`;
  const image = params.image || `${baseUrl}/og-image.jpg`;

  return {
    title: fullTitle,
    description: params.description,
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description: params.description,
      url,
      type: params.type || 'website',
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: params.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: params.description,
      images: [image],
    },
  };
}

// Pre-configured metadata for each page
export const seoConfig = {
  home: {
    title: 'Professional Photography & Videography',
    description:
      'OneRod Creatives delivers stunning photography and cinematic films for weddings, events, portraits, and commercial work in Ethiopia. Award-winning creative team.',
    path: '/',
  },
  book: {
    title: 'Book Your Session',
    description:
      'Transparent pricing for professional photography packages. From $500 Starter to $2500 Premium. Clear deliverables, no surprises. Book your shoot today.',
    path: '/book',
  },
  portfolio: {
    title: 'Portfolio',
    description:
      'Browse our portfolio of professional photography and videography work. Weddings, events, cultural celebrations, commercial projects, and more.',
    path: '/portfolio',
  },
  services: {
    title: 'Our Services',
    description:
      'Photography and videography services: weddings, portraits, events, corporate, graduation, and commercial work. Transparent pricing, professional quality.',
    path: '/services',
  },
  team: {
    title: 'Our Team',
    description:
      'Meet the award-winning photographers, cinematographers, and production specialists behind OneRod Creatives. Over 15 years of creative excellence.',
    path: '/team',
  },
  contact: {
    title: 'Contact Us',
    description:
      'Get in touch with OneRod Creatives for photography and videography inquiries. Discuss your project, ask questions, or book a consultation.',
    path: '/contact',
  },
  videos: {
    title: 'Video Showcase',
    description:
      'Watch our professionally produced video content. Cinematic wedding films, event coverage, music videos, and commercial productions.',
    path: '/videos',
  },
  about: {
    title: 'About OneRod Creatives',
    description:
      'Learn about OneRod Creatives, our mission, and our commitment to creating stunning visual stories through photography and film.',
    path: '/about',
  },
  collaborators: {
    title: 'Collaborators',
    description:
      'Meet our network of collaborators, partners, and complementary creative professionals who help bring visions to life.',
    path: '/collaborators',
  },
};
