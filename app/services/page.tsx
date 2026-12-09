import type { Metadata } from 'next';
import { generateMetadata, seoConfig } from '@/lib/metadata/seo-metadata';
import { PageLayout } from '@/components/layout/page-layout';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import type { Database } from '@/types/database';
import { ServiceCard } from '@/components/services/service-card';
import { ServicesHero } from '@/components/services/services-hero';
import { ServicesCTA } from '@/components/services/services-cta';

export const metadata: Metadata = generateMetadata(seoConfig.services);

type Service = Database['public']['Tables']['services']['Row'];

async function getServices(): Promise<Service[]> {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from('services')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });

  return data || [];
}

const defaultServices = [
  {
    name: 'Photography & Event Coverage',
    description: 'Professional photography for all occasions. From intimate gatherings to large-scale events, we capture the essence of your moments with cinematic precision and artistic vision.',
    price: null,
    duration_minutes: 240,
    image: '/images/Events/DSC00892.jpg',
    featured: true,
  },
  {
    name: 'Wedding Photography & Videography',
    description: 'Day-long cinematic documentation. We capture the ceremony, the tears, the unguarded moments—then deliver a film that plays like your love story. Full ownership, all files.',
    price: null,
    duration_minutes: 480,
    image: '/images/wedding.jpg',
    featured: false,
  },
  {
    name: 'Commercial & Corporate Video Production',
    description: 'Professional coverage for conferences, galas, and team milestones. Branded color grading, strategic editing. Visuals that reinforce who you are as an organization.',
    price: null,
    duration_minutes: 360,
    image: '/images/Events/event3.jpg',
    featured: false,
  },
  {
    name: 'Documentary & Film Production',
    description: 'Cinematic storytelling for documentaries, branded films, and long-form content. We research, craft narratives, and produce films with depth and authenticity.',
    price: null,
    duration_minutes: 300,
    image: '/images/Events/event1.jpg',
    featured: false,
  },
  {
    name: 'Creative Direction & Content Production',
    description: 'Strategy, concept development, and execution. We help you define your visual identity and create cohesive content across all platforms—photography, video, and motion graphics.',
    price: null,
    duration_minutes: 200,
    image: '/images/Events/DSC00928.jpg',
    featured: false,
  },
];

export default async function ServicesPage() {
  const services = await getServices();
  const displayServices = services.length > 0 ? services : defaultServices;

  return (
    <PageLayout>
      <ServicesHero />

      {/* Services Grid - Premium */}
      <section className="py-20 md:py-32 bg-background relative" id="services-grid">
        <div className="container mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
              Our <span className="text-primary">Services</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl font-light">
              Full-service photography and film production, crafted to perfection.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {displayServices.map((service, index) => (
              <ServiceCard key={index} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <ServicesCTA />
    </PageLayout>
  );
}
