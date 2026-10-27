import { PageLayout } from '@/components/layout/page-layout';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import type { Database } from '@/types/database';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Camera, Users, Briefcase, Heart, Building, Calendar } from 'lucide-react';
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
    description: 'Professional headshots and personal portraits that capture your unique personality',
    price: 150,
    duration_minutes: 60,
    icon: Camera,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
  },
  {
    name: 'Event Photography',
    description: 'Comprehensive coverage of your special events, from weddings to corporate gatherings',
    price: 500,
    duration_minutes: 240,
    icon: Calendar,
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&q=80',
  },
  {
    name: 'Commercial Photography',
    description: 'High-quality product and business photography for your brand',
    price: 300,
    duration_minutes: 120,
    icon: Briefcase,
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&q=80',
  },
  {
    name: 'Wedding Photography',
    description: 'Beautiful wedding photography to preserve your most precious memories',
    price: 2000,
    duration_minutes: 480,
    icon: Heart,
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80',
  },
  {
    name: 'Corporate Headshots',
    description: 'Professional headshots for teams and executives',
    price: 200,
    duration_minutes: 45,
    icon: Users,
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80',
  },
  {
    name: 'Real Estate Photography',
    description: 'Stunning property photography for real estate listings',
    price: 250,
    duration_minutes: 90,
    icon: Building,
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80',
  },
];

export default async function ServicesPage() {
  const services = await getServices();

  const displayServices = services.length > 0 ? services : defaultServices;

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold">Our Services</h1>
          <p className="text-muted-foreground">
            Professional photography services tailored to your needs
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {displayServices.map((service, index) => (
            <ServiceCard key={service.id || index} service={service} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button asChild size="lg" className="bg-gold hover:bg-gold-dark text-white">
            <Link href="/book">Book a Session</Link>
          </Button>
        </div>
      </div>
    </PageLayout>
  );
}

function ServiceCard({ service }: { service: Service | any }) {
  const defaultService = defaultServices.find((ds) => ds.name === service.name);
  const Icon = defaultService?.icon || Camera;
  const image = defaultService?.image || 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=600&q=80';

  return (
    <Card className="overflow-hidden group">
      <div className="relative aspect-[4/3]">
        <Image
          src={image}
          alt={service.name}
          fill
          className="object-cover transition-transform group-hover:scale-105"
        />
        <div className="absolute top-4 right-4">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur">
            <Icon className="h-5 w-5 text-gold" />
          </div>
        </div>
      </div>
      <CardHeader>
        <CardTitle>{service.name}</CardTitle>
        {service.description && (
          <CardDescription>{service.description}</CardDescription>
        )}
      </CardHeader>
      <CardContent>
        {service.price && (
          <p className="text-2xl font-bold mb-4 text-gold">
            ${service.price.toFixed(2)}
            {service.duration_minutes && (
              <span className="text-sm font-normal text-muted-foreground">
                {' '}
                / {service.duration_minutes} min
              </span>
            )}
          </p>
        )}
        {!service.price && (
          <p className="text-muted-foreground mb-4">Contact for pricing</p>
        )}
        <Button asChild className="w-full bg-gold hover:bg-gold-dark text-white">
          <Link href={`/book?service=${service.id}`}>Book This Service</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
