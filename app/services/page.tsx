import type { Metadata } from 'next';
import { generateMetadata, seoConfig } from '@/lib/metadata/seo-metadata';
import { PageLayout } from '@/components/layout/page-layout';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import type { Database } from '@/types/database';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ServiceCard } from '@/components/services/service-card';
import { ServicesHero } from '@/components/services/services-hero';
import { ServiceProcess } from '@/components/services/service-process';
import { ServicesWhy } from '@/components/services/services-why';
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
    name: 'Wedding Photography & Videography',
    description: 'Day-long cinematic documentation. We capture the ceremony, the tears, the unguarded moments between formality—then deliver a film that plays like your love story.',
    price: null,
    duration_minutes: 480,
    image: '/images/wedding.jpg',
    featured: true,
  },
  {
    name: 'Corporate Events',
    description: 'Professional coverage for conferences, galas, and team milestones. Branded color grading, edited for impact. Images that reinforce who you are as an organization.',
    price: null,
    duration_minutes: 360,
    image: '/images/Events/event3.jpg',
    featured: false,
  },
  {
    name: 'Event Photography',
    description: 'Presence from first guest to final moments. We blend into your event and emerge with images that prove something remarkable happened here.',
    price: null,
    duration_minutes: 240,
    image: '/images/Events/DSC00892.jpg',
    featured: false,
  },
  {
    name: 'Graduation & Milestones',
    description: 'Academic achievement deserves cinematic treatment. We capture the significance—the work, the growth, the moment everything changes.',
    price: null,
    duration_minutes: 180,
    image: '/images/graduate.webp',
    featured: false,
  },
  {
    name: 'Professional Portraits',
    description: 'Controlled studio environment with bespoke lighting. We build the frame to reveal who you actually are—not what you think a portrait should be.',
    price: null,
    duration_minutes: 90,
    image: '/images/Events/event6.jpg',
    featured: false,
  },
  {
    name: 'Commercial & Brand Photography',
    description: 'Product work that sells. Strategic styling, meticulous lighting, and edited to your brand standards. Visuals designed to make your business unforgettable.',
    price: null,
    duration_minutes: 120,
    image: '/images/chef.jpg',
    featured: false,
  },
];

export default async function ServicesPage() {
  const services = await getServices();
  const displayServices = services.length > 0 ? services : defaultServices;

  return (
    <PageLayout>
      <ServicesHero />
      <ServiceProcess />
      <ServicesWhy />

      {/* Services Grid - Premium */}
      <section className="py-16 md:py-24 bg-background relative" id="services-grid">
        <div className="container mx-auto px-6">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Transparent Pricing. Premium Execution.</h2>
            <p className="text-base text-muted-foreground max-w-2xl mb-8">
              From intimate portraits to full-day productions. Each package is crafted for premium results.
            </p>
            <div className="inline-block px-4 py-3 rounded-lg border border-primary/30 bg-primary/5">
              <p className="text-sm font-semibold text-primary">
                Premium availability: 4–6 month lead time for bookings
              </p>
            </div>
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
