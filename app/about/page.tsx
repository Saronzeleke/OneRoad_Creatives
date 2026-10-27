import { PageLayout } from '@/components/layout/page-layout';
import { Card, CardContent } from '@/components/ui/card';
import { Target, Eye, Award, Clock, Heart, Star, Camera } from 'lucide-react';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="mb-16 grid gap-8 lg:grid-cols-2 items-center">
          <div>
            <h1 className="mb-6 text-4xl font-bold lg:text-5xl">About OneRod Photography</h1>
            <p className="mb-4 text-lg text-muted-foreground">
              Welcome to OneRod Photography, where we specialize in capturing life's precious moments
              with creativity and professionalism. With years of experience in portrait, event, and
              commercial photography, we bring a unique artistic vision to every project.
            </p>
            <p className="text-lg text-muted-foreground">
              Our approach combines technical expertise with a passion for storytelling. Whether
              you're looking for stunning portraits, memorable event coverage, or impactful
              commercial imagery, we work closely with you to understand your vision and bring it to
              life.
            </p>
          </div>
          <div className="relative aspect-square lg:aspect-[4/3] rounded-lg overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1554048612-387768052bf7?w=800&q=80"
              alt="Photographer at work"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid gap-6 md:grid-cols-2 mb-16">
          <Card className="border-gold/50">
            <CardContent className="p-6">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-gold/10">
                <Target className="h-6 w-6 text-gold" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Our Mission</h3>
              <p className="text-muted-foreground">
                To provide exceptional photography services that exceed expectations and create
                lasting memories for our clients.
              </p>
            </CardContent>
          </Card>

          <Card className="border-gold/50">
            <CardContent className="p-6">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-gold/10">
                <Eye className="h-6 w-6 text-gold" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Our Vision</h3>
              <p className="text-muted-foreground">
                To be the leading photography studio known for creativity, professionalism, and
                customer satisfaction.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Stats */}
        <div className="grid gap-8 md:grid-cols-4 mb-16">
          {[
            { icon: 'camera', label: 'Projects Completed', value: '500+' },
            { icon: 'star', label: 'Happy Clients', value: '400+' },
            { icon: 'award', label: 'Awards Won', value: '15+' },
            { icon: 'clock', label: 'Years Experience', value: '10+' },
          ].map((stat) => {
            const IconComponent = stat.icon === 'camera' ? Camera : stat.icon === 'star' ? Star : stat.icon === 'award' ? Award : Clock;
            return (
              <Card key={stat.label} className="text-center">
                <CardContent className="p-6">
                  <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-gold/10">
                    <IconComponent className="h-5 w-5 text-gold" />
                  </div>
                  <div className="text-3xl font-bold text-gold">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Why Choose Us */}
        <h2 className="mb-8 text-3xl font-bold text-center">Why Choose Us</h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {[
            {
              icon: Award,
              title: 'Professional Experience',
              description: 'Years of experience across various photography genres',
            },
            {
              icon: Star,
              title: 'Creative Vision',
              description: 'Unique artistic perspective that sets your images apart',
            },
            {
              icon: Camera,
              title: 'Quality Equipment',
              description: 'State-of-the-art cameras and lighting equipment',
            },
            {
              icon: Heart,
              title: 'Personalized Service',
              description: 'Tailored approach to meet your specific needs',
            },
            {
              icon: Clock,
              title: 'Fast Turnaround',
              description: 'Efficient editing and delivery of final images',
            },
            {
              icon: Target,
              title: 'Competitive Pricing',
              description: 'Transparent pricing with no hidden fees',
            },
          ].map((item) => (
            <Card key={item.title} className="border-gold/30">
              <CardContent className="p-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-gold/10">
                  <item.icon className="h-6 w-6 text-gold" />
                </div>
                <h3 className="mb-2 font-semibold">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Studio Image */}
        <div className="relative aspect-[21/9] rounded-lg overflow-hidden mb-16">
          <Image
            src="https://images.unsplash.com/photo-1598308284073-83d0ac52b7dc?w=1920&q=80"
            alt="Photography studio"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <div className="text-center text-white">
              <h3 className="text-3xl font-bold mb-2">Visit Our Studio</h3>
              <p className="text-lg">123 Photography Lane, City, State 12345</p>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
