'use client';

import { PageLayout } from '@/components/layout/page-layout';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';

interface Collaborator {
  id: string;
  company_name: string;
  logo_path: string;
  website_url: string | null;
  description: string;
  collaboration_type: string;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

const placeholderCollaborators: Collaborator[] = [
  {
    id: '1',
    company_name: 'ACSIS',
    logo_path: '/images/collaborators/acsis logo.jpg',
    website_url: 'https://example.com',
    description: 'Technology & Systems Partner',
    collaboration_type: 'featured',
    is_active: true,
    sort_order: 0,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '2',
    company_name: 'Aman Properties',
    logo_path: '/images/collaborators/aman properties logo.png',
    website_url: 'https://example.com',
    description: 'Real Estate & Events Partner',
    collaboration_type: 'featured',
    is_active: true,
    sort_order: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '3',
    company_name: 'Bridal',
    logo_path: '/images/collaborators/bridal.svg',
    website_url: 'https://example.com',
    description: 'Wedding Industry Partner',
    collaboration_type: 'partner',
    is_active: true,
    sort_order: 2,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '4',
    company_name: 'CBE',
    logo_path: '/images/collaborators/cbe logo.jpg',
    website_url: 'https://example.com',
    description: 'Corporate Events Partner',
    collaboration_type: 'partner',
    is_active: true,
    sort_order: 3,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '5',
    company_name: 'Compass',
    logo_path: '/images/collaborators/compass.jpg',
    website_url: 'https://example.com',
    description: 'Navigation & Travel Partner',
    collaboration_type: 'partner',
    is_active: true,
    sort_order: 4,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '6',
    company_name: 'Corporate Vision',
    logo_path: '/images/collaborators/corporate-vision.svg',
    website_url: 'https://example.com',
    description: 'Corporate Consultancy',
    collaboration_type: 'partner',
    is_active: true,
    sort_order: 5,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '7',
    company_name: 'Dega Water',
    logo_path: '/images/collaborators/dega water logo.jpg',
    website_url: 'https://example.com',
    description: 'Premium Beverage Partner',
    collaboration_type: 'partner',
    is_active: true,
    sort_order: 6,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '8',
    company_name: 'Dema Hope Real Estate',
    logo_path: '/images/collaborators/dema hope realstate.jpg',
    website_url: 'https://example.com',
    description: 'Real Estate Development',
    collaboration_type: 'featured',
    is_active: true,
    sort_order: 7,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '9',
    company_name: 'Ethiopian Airlines',
    logo_path: '/images/collaborators/ethiopian air lines.jpg',
    website_url: 'https://example.com',
    description: 'National Carrier',
    collaboration_type: 'featured',
    is_active: true,
    sort_order: 8,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '10',
    company_name: 'EventPro',
    logo_path: '/images/collaborators/eventpro.svg',
    website_url: 'https://example.com',
    description: 'Event Management & Production',
    collaboration_type: 'featured',
    is_active: true,
    sort_order: 9,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '11',
    company_name: 'Fashion Week',
    logo_path: '/images/collaborators/fashion-week.svg',
    website_url: 'https://example.com',
    description: 'Fashion Industry Leader',
    collaboration_type: 'featured',
    is_active: true,
    sort_order: 10,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '12',
    company_name: 'Kerezhi Leather',
    logo_path: '/images/collaborators/kerezhi leather logo.png',
    website_url: 'https://example.com',
    description: 'Premium Leather Goods',
    collaboration_type: 'partner',
    is_active: true,
    sort_order: 11,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '13',
    company_name: 'Mon Real Estate',
    logo_path: '/images/collaborators/mon realstate.jpg',
    website_url: 'https://example.com',
    description: 'Property Development Partner',
    collaboration_type: 'partner',
    is_active: true,
    sort_order: 12,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '14',
    company_name: 'TechStart',
    logo_path: '/images/collaborators/techstart.svg',
    website_url: 'https://example.com',
    description: 'Technology Startup Hub',
    collaboration_type: 'partner',
    is_active: true,
    sort_order: 13,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '15',
    company_name: 'WOW Burger',
    logo_path: '/images/collaborators/wow burger logo.png',
    website_url: 'https://example.com',
    description: 'Food & Beverage Partner',
    collaboration_type: 'partner',
    is_active: true,
    sort_order: 14,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '16',
    company_name: 'Yango',
    logo_path: '/images/collaborators/yango logo.png',
    website_url: 'https://example.com',
    description: 'Mobility & Delivery Services',
    collaboration_type: 'partner',
    is_active: true,
    sort_order: 15,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export default function CollaboratorsPage() {
  const [displayCollaborators] = useState<Collaborator[]>(placeholderCollaborators);

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-background pointer-events-none" />
        
        <div className="container mx-auto px-6 relative z-10 text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="label-pill mb-6 inline-flex">
              <Star className="h-3.5 w-3.5 mr-2" />
              Industry Partnerships
            </span>
            
            <h1 className="mb-6 text-5xl font-bold tracking-tight text-foreground md:text-7xl text-balance leading-[1.1]">
              Trusted by <span className="text-gradient">Leading Brands</span>
            </h1>
            
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              We've had the privilege of collaborating with industry leaders and innovative brands across events, fashion, corporate, and wedding sectors. Each partnership strengthens our creative excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Collaborators Grid */}
      <section className="py-32 relative">
        <div className="container mx-auto px-6">
          <motion.div
            className="grid gap-12 md:gap-16 grid-cols-2 md:grid-cols-3 lg:grid-cols-5 items-center justify-items-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {displayCollaborators.map((collaborator, index) => (
              <motion.a
                key={collaborator.id}
                href={collaborator.website_url || '#'}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                className="group relative flex items-center justify-center h-24 w-24 md:h-28 md:w-28 lg:h-32 lg:w-32 rounded-lg hover:scale-110 transition-transform duration-300"
                title={collaborator.company_name}
              >
                {/* Logo Container */}
                <div className="relative h-full w-full flex items-center justify-center bg-white/5 hover:bg-white/10 rounded-lg border border-border hover:border-primary/30 transition-all duration-300 overflow-hidden backdrop-blur-sm">
                  <Image
                    src={collaborator.logo_path}
                    alt={collaborator.company_name}
                    width={120}
                    height={120}
                    className="object-contain h-16 w-16 md:h-20 md:w-20 lg:h-24 lg:w-24 opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </div>

                {/* Tooltip */}
                <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300 whitespace-nowrap">
                  <div className="px-3 py-1 bg-foreground text-background text-xs font-semibold rounded-md">
                    {collaborator.company_name}
                  </div>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 pointer-events-none" />
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground tracking-tight">
              Let's Partner Together
            </h2>
            <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
              Looking to collaborate? We're always excited to explore partnerships with innovative brands and organizations. Reach out and let's create something remarkable.
            </p>
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-10 text-sm font-bold uppercase tracking-widest">
              <Link href="/contact">Start a Partnership</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
