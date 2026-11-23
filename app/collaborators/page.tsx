'use client';

import { PageLayout } from '@/components/layout/page-layout';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { HandshakeIcon } from 'lucide-react';

interface Collaborator {
  id: string;
  company_name: string;
  logo_path: string;
  sort_order: number;
}

/**
 * Default collaborators data - used when API is unavailable
 * All 11 real partners with verified image paths
 */
const DEFAULT_COLLABORATORS: Collaborator[] = [
  {
    id: '1',
    company_name: 'ACSIS',
    logo_path: '/images/collaborators/acsis logo.jpg',
    sort_order: 0,
  },
  {
    id: '2',
    company_name: 'Ethiopian Airlines',
    logo_path: '/images/collaborators/ethiopian air lines.jpg',
    sort_order: 1,
  },
  {
    id: '3',
    company_name: 'Aman Properties',
    logo_path: '/images/collaborators/aman properties logo.png',
    sort_order: 2,
  },
  {
    id: '4',
    company_name: 'CBE',
    logo_path: '/images/collaborators/cbe logo.jpg',
    sort_order: 3,
  },
  {
    id: '5',
    company_name: 'Dega Water',
    logo_path: '/images/collaborators/dega water logo.jpg',
    sort_order: 4,
  },
  {
    id: '6',
    company_name: 'Compass',
    logo_path: '/images/collaborators/compass.jpg',
    sort_order: 5,
  },
  {
    id: '7',
    company_name: 'Yango',
    logo_path: '/images/collaborators/yango logo.png',
    sort_order: 6,
  },
  {
    id: '8',
    company_name: 'WOW Burger',
    logo_path: '/images/collaborators/wow burger logo.png',
    sort_order: 7,
  },
  {
    id: '9',
    company_name: 'Kerezhi Leather',
    logo_path: '/images/collaborators/kerezhi leather logo.png',
    sort_order: 8,
  },
  {
    id: '10',
    company_name: 'Dema Hope Real Estate',
    logo_path: '/images/collaborators/dema hope realstate.jpg',
    sort_order: 9,
  },
  {
    id: '11',
    company_name: 'Mon Real Estate',
    logo_path: '/images/collaborators/mon realstate.jpg',
    sort_order: 10,
  },
];

export default function CollaboratorsPage() {
  const [displayCollaborators, setDisplayCollaborators] = useState<Collaborator[]>(DEFAULT_COLLABORATORS);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCollaborators = async () => {
      try {
        const response = await fetch('/api/collaborators');
        if (response.ok) {
          const data = await response.json();
          if (data.success && data.data?.length > 0) {
            setDisplayCollaborators(data.data);
          }
        }
      } catch (error) {
        console.error('Failed to fetch collaborators:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCollaborators();
  }, []);

  const collaborators = displayCollaborators.sort((a, b) => a.sort_order - b.sort_order);

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070&auto=format&fit=crop"
            alt="Professional business collaboration workspace background"
            fill
            className="object-cover object-center"
            priority
            quality={85}
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 100vw, 100vw"
          />
          {/* Overlay for text contrast - dark */}
          <div className="absolute inset-0 bg-black/60" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/70" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10 text-center max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-xs md:text-sm uppercase tracking-[2px] text-primary/80 font-medium mb-4 md:mb-6 inline-block">
              Our Collaborators
            </span>
            
            <h1 className="mb-4 md:mb-6 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
              Trusted by Amazing <span className="text-primary">Partners</span>
            </h1>
            
            <p className="text-base md:text-lg text-white/85 leading-relaxed max-w-2xl mx-auto">
              We're proud to collaborate with visionary brands who share our passion for creative excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Logo Grid */}
      <section className="py-16 md:py-24 relative">
        <div className="w-full px-4 md:px-6">
          <div className="max-w-7xl mx-auto">
            {/* Grid wrapper with proper centering for all screen sizes */}
            <div className="flex justify-center">
              <motion.div
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5 w-full max-w-6xl"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                {collaborators.map((collaborator, index) => (
                  <motion.div
                    key={collaborator.id}
                    initial={{ opacity: 0, scale: 0.9, y: 15 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{
                      delay: index * 0.05,
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ y: -6, transition: { duration: 0.25 } }}
                    className="group"
                  >
                    {/* Premium Card */}
                    <div className="relative aspect-square rounded-lg md:rounded-xl border border-primary/25 bg-gradient-to-br from-white/4 to-white/0 hover:from-white/8 hover:to-white/2 backdrop-blur-sm flex items-center justify-center overflow-hidden transition-all duration-300 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/15">
                      {/* Background gradient glow on hover */}
                      <motion.div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{
                          background: 'radial-gradient(circle at center, rgba(245, 166, 35, 0.12), transparent 70%)',
                        }}
                      />

                      {/* Logo */}
                      <div className="relative w-full h-full flex items-center justify-center p-3 md:p-4">
                        <Image
                          src={collaborator.logo_path}
                          alt={`${collaborator.company_name} partner logo - collaborator with OneRod Creatives`}
                          width={120}
                          height={90}
                          className="object-contain opacity-70 group-hover:opacity-100 transition-opacity duration-300 max-w-[75%] max-h-[75%]"
                          priority
                        />
                      </div>

                      {/* Border glow effect */}
                      <motion.div
                        className="absolute inset-0 rounded-lg md:rounded-xl border border-primary/0 pointer-events-none"
                        whileHover={{ borderColor: 'rgba(245, 166, 35, 0.35)' }}
                        transition={{ duration: 0.25 }}
                      />
                    </div>

                    {/* Company Name */}
                    <p className="mt-2 md:mt-3 text-xs md:text-sm font-semibold text-foreground text-center truncate group-hover:text-primary transition-colors">
                      {collaborator.company_name}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 relative px-4 md:px-6">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative overflow-hidden rounded-xl md:rounded-2xl border border-primary/35 bg-gradient-to-br from-primary/8 via-background to-background p-8 md:p-14"
          >
            {/* Background accent */}
            <div className="absolute inset-0 opacity-40 pointer-events-none">
              <div className="absolute top-0 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
            </div>

            <div className="relative z-10 text-center">
              {/* Icon */}
              <motion.div
                initial={{ scale: 0, rotate: -15 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1, duration: 0.5, type: 'spring', stiffness: 120 }}
                className="flex justify-center mb-6 md:mb-8"
              >
                <div className="p-3 md:p-4 rounded-full bg-primary/12 border border-primary/25">
                  <HandshakeIcon className="h-6 md:h-8 w-6 md:w-8 text-primary" />
                </div>
              </motion.div>

              {/* Content */}
              <h2 className="text-2xl md:text-4xl font-bold text-foreground mb-3 md:mb-4 tracking-tight">
                Let's Create Together
              </h2>
              
              <p className="text-sm md:text-base text-muted-foreground mb-8 md:mb-10 leading-relaxed">
                We're open to partnerships that bring ideas to life.
              </p>

              <Button 
                asChild 
                className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 md:h-14 px-8 md:px-10 text-xs md:text-sm font-bold uppercase tracking-widest shadow-lg hover:shadow-primary/40 transition-all duration-300"
              >
                <Link href="/contact">Partner With Us</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
