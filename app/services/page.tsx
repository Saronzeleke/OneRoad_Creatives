import { PageLayout } from '@/components/layout/page-layout';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import type { Database } from '@/types/database';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';
import Image from 'next/image';
import { ServiceCard } from '@/components/services/service-card';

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
    description: 'Full-day cinematic coverage capturing every emotion, tradition, and celebration. Professional editing with custom color grading.',
    price: 2500,
    duration_minutes: 480,
    image: '/images/wedding.jpg',
  },
  {
    name: 'Professional Portraits',
    description: 'Studio or on-location sessions with precision lighting. Perfect for personal branding, professional profiles, or creative expression.',
    price: 250,
    duration_minutes: 90,
    image: '/images/patr.jpg',
  },
  {
    name: 'Event Photography',
    description: 'Corporate functions, galas, conferences, and celebrations. We document atmosphere, key moments, and candid emotions with technical precision.',
    price: 800,
    duration_minutes: 240,
    image: '/images/eliana.jpg',
  },
  {
    name: 'Corporate Events',
    description: 'Professional coverage for conferences, team events, and business occasions. Delivered with branded color grading and custom editing.',
    price: 1000,
    duration_minutes: 360,
    image: '/images/dawit.jpg',
  },
  {
    name: 'Graduation & Milestones',
    description: 'Cinematic capture of academic achievements and life celebrations. Professional editing highlighting the emotion and significance of the moment.',
    price: 600,
    duration_minutes: 180,
    image: '/images/gra.webp',
  },
  {
    name: 'Commercial & Brand Photography',
    description: 'Product photography, brand campaigns, and marketing assets designed for impact. Styled, lit, and edited to elevate your brand.',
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
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background pointer-events-none" />
        <div className="container mx-auto px-6 text-center relative z-10 max-w-3xl mx-auto">
          <span className="label-pill mb-6 inline-flex">Our Services</span>
          <h1 className="mb-6 text-5xl font-bold tracking-tight text-foreground md:text-7xl text-balance leading-[1.1]">
            Professional <span className="text-gradient">Photography & Videography</span> Services
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Professional photography and videography. Wedding, event, portrait, commercial—each delivered with technical precision and creative excellence.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-32 bg-muted">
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
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-10">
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
