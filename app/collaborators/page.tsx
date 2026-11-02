import { PageLayout } from '@/components/layout/page-layout';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ExternalLink, Star } from 'lucide-react';
import Image from 'next/image';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import type { Database } from '@/types/database';

type Collaborator = Database['public']['Tables']['collaborators']['Row'];

async function getCollaborators(): Promise<Collaborator[]> {
  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from('collaborators')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true });

    if (error) {
      console.error('Error fetching collaborators:', error);
      return [];
    }

    return data || [];
  } catch (err) {
    console.error('Error:', err);
    return [];
  }
}

const placeholderCollaborators: Collaborator[] = [
  {
    id: '1',
    company_name: 'Addis Hotel & Conferences',
    logo_path: '/images/collaborators/hotel.svg',
    website_url: 'https://example.com',
    description: 'Premium event photography partner',
    collaboration_type: 'partner',
    is_active: true,
    sort_order: 0,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '2',
    company_name: 'Ethiopian Fashion Council',
    logo_path: '/images/collaborators/fashion.svg',
    website_url: 'https://example.com',
    description: 'Fashion show photography',
    collaboration_type: 'featured',
    is_active: true,
    sort_order: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '3',
    company_name: 'Corporate Events Ethiopia',
    logo_path: '/images/collaborators/corporate.svg',
    website_url: 'https://example.com',
    description: 'Corporate event coverage',
    collaboration_type: 'partner',
    is_active: true,
    sort_order: 2,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '4',
    company_name: 'Wedding Planners Association',
    logo_path: '/images/collaborators/weddings.svg',
    website_url: 'https://example.com',
    description: 'Wedding industry partner',
    collaboration_type: 'partner',
    is_active: true,
    sort_order: 3,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '5',
    company_name: 'Premium Brands Network',
    logo_path: '/images/collaborators/brands.svg',
    website_url: 'https://example.com',
    description: 'Commercial photography clients',
    collaboration_type: 'featured',
    is_active: true,
    sort_order: 4,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export default async function CollaboratorsPage() {
  const collaborators = await getCollaborators();
  const displayCollaborators = collaborators.length > 0 ? collaborators : placeholderCollaborators;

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
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 h-14 px-10">
              <Link href="/contact">Start a Partnership</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
