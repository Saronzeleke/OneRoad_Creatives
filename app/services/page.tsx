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
    name: 'Wedding Photography & Videography',
    description: 'Timeless wedding photography and cinema-quality video capturing every emotion and detail of your special day from beginning to end.',
    price: 2500,
    duration_minutes: 480,
    icon: Heart,
    image: '/images/wedding.jpg',
  },
  {
    name: 'Portrait & Headshots',
    description: 'Professional portraits that capture personality with precision lighting and composition. Perfect for personal branding or professional profiles.',
    price: 250,
    duration_minutes: 90,
    icon: Camera,
    image: '/images/patr.jpg',
  },
  {
    name: 'Event Photography',
    description: 'Comprehensive event coverage capturing the atmosphere, key moments, and authentic emotions of your corporate events, celebrations, or galas.',
    price: 800,
    duration_minutes: 240,
    icon: Calendar,
    image: '/images/eliana.jpg',
  },
  {
    name: 'Corporate Events & Conferences',
    description: 'Professional photography for corporate functions, team events, and conferences that document your business occasions with polish and precision.',
    price: 1000,
    duration_minutes: 360,
    icon: Briefcase,
    image: '/images/dawit.jpg',
  },
  {
    name: 'Graduation & Milestone Events',
    description: 'Cinematic capture of academic achievements and life milestones with professional photography and video that celebrate accomplishment.',
    price: 600,
    duration_minutes: 180,
    icon: Users,
    image: '/images/gra.webp',
  },
  {
    name: 'Commercial & Brand Photography',
    description: 'High-impact product photography and brand campaigns designed to elevate your business image and drive professional results.',
    price: 500,
    duration_minutes: 120,
    icon: Building,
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
            Every service is meticulously crafted with cinematic precision, technical mastery, and unwavering attention to detail. Whether it's a wedding, corporate event, or brand campaign — we deliver excellence.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-32 bg-muted">
        <div className="container mx-auto px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {displayServices.map((service, index) => (
              <ServiceCard key={index} service={service} />
            ))}
          </div>

          {/* CTA */}
          <div className="mt-24 text-center">
            <h3 className="text-2xl font-bold text-foreground mb-3">Custom Projects Available</h3>
            <p className="text-muted-foreground mb-8 text-lg max-w-2xl mx-auto">
              Don't see exactly what you're looking for? We specialize in custom packages tailored to your specific needs and vision.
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

function ServiceCard({ service }: { service: typeof defaultServices[0] | Service }) {
  const defaultService = defaultServices.find((ds) => ds.name === (service as any).name);
  const Icon = defaultService?.icon || Camera;
  const image = (service as any).image || defaultService?.image || '/images/wedding.jpg';
  const price = (service as any).price;
  const duration = (service as any).duration_minutes;
  const name = (service as any).name;
  const description = (service as any).description;

  return (
    <div className="card-luxury group overflow-hidden flex flex-col hover:shadow-lg transition-all duration-300">
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden flex-shrink-0 bg-muted">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        
        {/* Icon Badge */}
        <div className="absolute top-4 right-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-black/50 backdrop-blur-md border border-white/20 group-hover:bg-primary group-hover:border-primary transition-all duration-300">
            <Icon className="h-6 w-6 text-white" strokeWidth={1.5} />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-7">
        <h3 className="mb-3 text-xl font-bold text-foreground tracking-tight">{name}</h3>
        
        {description && (
          <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-6">{description}</p>
        )}

        {/* Price & Duration Section */}
        <div className="pt-6 border-t border-border/60">
          <div className="flex items-baseline gap-3 mb-5">
            {price ? (
              <>
                <span className="text-3xl font-bold text-foreground">${price}</span>
                {duration && (
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{duration >= 60 ? `${Math.round(duration / 60)}h` : `${duration}min`}</span>
                  </div>
                )}
              </>
            ) : (
              <span className="text-sm font-medium text-muted-foreground">Contact for pricing</span>
            )}
          </div>

          <Button
            asChild
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 h-11 text-sm font-semibold"
          >
            <Link href={`/book?service=${name}`}>
              Book This Service
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
