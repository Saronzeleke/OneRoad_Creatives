import type { Metadata } from 'next';
import { generateMetadata, seoConfig } from '@/lib/metadata/seo-metadata';
import { PageLayout } from '@/components/layout/page-layout';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import type { Database } from '@/types/database';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { ServiceCard } from '@/components/services/service-card';
import { HeroServices } from '@/components/services/hero-services';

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
    price: 2500,
    duration_minutes: 480,
    image: '/images/wedding.jpg',
  },
  {
    name: 'Professional Portraits',
    description: 'Controlled studio environment with bespoke lighting. We build the frame to reveal who you actually are—not what you think a portrait should be.',
    price: 250,
    duration_minutes: 90,
    image: '/images/serg.jpg',
  },
  {
    name: 'Event Photography',
    description: 'Presence from first guest to final moments. We blend into your event and emerge with images that prove something remarkable happened here.',
    price: 800,
    duration_minutes: 240,
    image: '/images/event.webp',
  },
  {
    name: 'Corporate Events',
    description: 'Professional coverage for conferences, galas, and team milestones. Branded color grading, edited for impact. Images that reinforce who you are as an organization.',
    price: 1000,
    duration_minutes: 360,
    image: '/images/ashenda.jpg',
  },
  {
    name: 'Graduation & Milestones',
    description: 'Academic achievement deserves cinematic treatment. We capture the significance—the work, the growth, the moment everything changes.',
    price: 600,
    duration_minutes: 180,
    image: '/images/graduate.webp',
  },
  {
    name: 'Commercial & Brand Photography',
    description: 'Product work that sells. Strategic styling, meticulous lighting, and edited to your brand standards. Visuals designed to make your business unforgettable.',
    price: 500,
    duration_minutes: 120,
    image: '/images/chef.jpg',
  },
];

export default async function ServicesPage() {
  const services = await getServices();
  const displayServices = services.length > 0 ? services : defaultServices;

  return (
    <PageLayout>
      {/* Hero Section - Redesigned with Visual Interest */}
      <HeroServices />

      {/* Services List - Stylized */}
      <section className="py-32 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="mb-16 text-center">
              <span className="label-pill mb-6 inline-flex">Our Services</span>
              <h2 className="text-5xl md:text-6xl font-bold tracking-tight text-foreground mb-6 text-balance">
                What We <span className="text-gradient">Offer</span>
              </h2>
            </div>

            <div className="space-y-6 text-center">
              {[
                'CONTENT AND PRODUCTION',
                'COMMERCIAL AND CORPORATE FILM PRODUCTION',
                'COMMERCIAL AND CORPORATE VIDEO PRODUCTION',
                'PHOTOGRAPHY AND CREATIVE DIRECTION',
                'DOCUMENTARIES AND VIDEO PRODUCTION',
              ].map((service) => (
                <div
                  key={service}
                  className="py-4 border-b border-border/40 last:border-0"
                >
                  <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground hover:text-primary transition-colors duration-300">
                    {service}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-32 bg-muted" id="services-grid">
        <div className="container mx-auto px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {displayServices.map((service, index) => (
              <ServiceCard key={index} service={service} index={index} />
            ))}
          </div>

          {/* CTA */}
          <div className="mt-24 text-center">
            <h3 className="text-2xl font-bold text-foreground mb-3">Custom Projects Available</h3>
            <p className="text-muted-foreground mb-8 text-lg max-w-2xl mx-auto">
              Need something custom? We tailor packages to your vision.
            </p>
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-10 text-sm font-bold uppercase tracking-widest">
              <Link href="/contact">
                Discuss Your Project
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
