import { PageLayout } from '@/components/layout/page-layout';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import type { Database } from '@/types/database';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Camera, Users, Briefcase, Heart, Building, Calendar, ArrowRight, Clock } from 'lucide-react';
import Image from 'next/image';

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
    name: 'Portrait Photography',
    description: 'Professional headshots and personal portraits that capture your unique personality with cinematic precision.',
    price: 150,
    duration_minutes: 60,
    icon: Camera,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&q=85',
  },
  {
    name: 'Event Photography',
    description: 'Comprehensive coverage of your special events — from intimate gatherings to grand corporate occasions.',
    price: 500,
    duration_minutes: 240,
    icon: Calendar,
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=700&q=85',
  },
  {
    name: 'Commercial Photography',
    description: 'High-quality product and business photography that elevates your brand identity and drives results.',
    price: 300,
    duration_minutes: 120,
    icon: Briefcase,
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=700&q=85',
  },
  {
    name: 'Wedding Photography',
    description: 'Timeless wedding photography and video that preserve your most precious memories with artistry.',
    price: 2000,
    duration_minutes: 480,
    icon: Heart,
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=700&q=85',
  },
  {
    name: 'Corporate Headshots',
    description: 'Polished, authoritative headshots for teams and executives that make an immediate impression.',
    price: 200,
    duration_minutes: 45,
    icon: Users,
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=700&q=85',
  },
  {
    name: 'Real Estate Photography',
    description: 'Stunning architectural photography that showcases your property at its absolute finest.',
    price: 250,
    duration_minutes: 90,
    icon: Building,
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=700&q=85',
  },
];

export default async function ServicesPage() {
  const services = await getServices();
  const displayServices = services.length > 0 ? services : defaultServices;

  return (
    <PageLayout>
      {/* Page Header */}
      <section className="relative pt-24 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />
        <div className="container mx-auto px-6 text-center relative z-10">
          <span className="label-pill mb-6 inline-flex">Services</span>
          <h1 className="mb-5 text-5xl font-bold tracking-tight text-foreground md:text-6xl text-balance">
            Tailored for Every Vision
          </h1>
          <p className="text-muted-foreground max-w-md mx-auto text-lg leading-relaxed">
            A curated suite of photography and video services, each crafted with the same exacting standard.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="pb-32">
        <div className="container mx-auto px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {displayServices.map((service, index) => (
              <ServiceCard key={index} service={service} />
            ))}
          </div>

          <div className="mt-20 text-center">
            <p className="text-muted-foreground mb-6 text-sm">
              Don't see exactly what you need? Every session is customizable.
            </p>
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow-primary-sm transition-all duration-300 h-13 px-10">
              <Link href="/contact">
                Discuss Your Project
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

function ServiceCard({ service }: { service: typeof defaultServices[0] | Service }) {
  const defaultService = defaultServices.find((ds) => ds.name === (service as any).name);
  const Icon = defaultService?.icon || Camera;
  const image = defaultService?.image || 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=700&q=85';
  const price = (service as any).price;
  const duration = (service as any).duration_minutes;

  return (
    <div className="card-luxury group overflow-hidden flex flex-col">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden flex-shrink-0">
        <Image
          src={image}
          alt={(service as any).name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        {/* Icon badge */}
        <div className="absolute top-4 right-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black/50 backdrop-blur-sm border border-white/15">
            <Icon className="h-4.5 w-4.5 text-white" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6">
        <h3 className="mb-2 text-lg font-semibold text-card-foreground">{(service as any).name}</h3>
        {(service as any).description && (
          <p className="text-sm text-muted-foreground leading-relaxed flex-1">{(service as any).description}</p>
        )}

        {/* Price & Duration */}
        <div className="mt-5 pt-5 border-t border-border/60">
          <div className="flex items-center justify-between mb-4">
            {price ? (
              <div>
                <span className="text-2xl font-bold text-foreground">${price.toFixed(0)}</span>
                {duration && (
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                    <Clock className="h-3 w-3" />
                    {duration >= 60 ? `${duration / 60}h session` : `${duration}min session`}
                  </div>
                )}
              </div>
            ) : (
              <span className="text-sm text-muted-foreground">Contact for pricing</span>
            )}
          </div>
          <Button
            asChild
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-280 h-10 text-sm font-medium"
          >
            <Link href={`/book?service=${(service as any).id || (service as any).name}`}>
              Book This Service
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
