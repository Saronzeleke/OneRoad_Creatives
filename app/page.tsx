import { PageLayout } from '@/components/layout/page-layout';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Camera, Sparkles, Award } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative flex min-h-[600px] lg:min-h-[700px] items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=1920&q=80"
            alt="Professional photography"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 text-5xl font-bold tracking-tight text-white md:text-7xl"
          >
            Capture Your <span className="text-gold">Moments</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8 text-xl text-gray-200 md:text-2xl"
          >
            Professional photography that tells your story
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex gap-4 justify-center"
          >
            <Button asChild size="lg" className="bg-gold hover:bg-gold-dark text-white">
              <Link href="/book">Book a Session</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
              <Link href="/portfolio">View Portfolio</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold">Why Choose Us</h2>
            <p className="text-muted-foreground">
              Exceptional quality and professional service
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                icon: Camera,
                title: 'Professional Equipment',
                description: 'State-of-the-art cameras and lighting for stunning results',
              },
              {
                icon: Sparkles,
                title: 'Creative Vision',
                description: 'Unique artistic perspective that sets your images apart',
              },
              {
                icon: Award,
                title: 'Award-Winning',
                description: 'Recognized excellence in photography and customer service',
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="rounded-lg border bg-card p-6 text-center"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-gold/10">
                  <feature.icon className="h-6 w-6 text-gold" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold">Our Services</h2>
            <p className="text-muted-foreground">
              Professional photography for every occasion
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                title: 'Portrait Photography',
                description: 'Professional headshots and personal portraits',
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
              },
              {
                title: 'Event Photography',
                description: 'Capture your special moments with style',
                image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&q=80',
              },
              {
                title: 'Commercial Photography',
                description: 'High-quality images for your business',
                image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&q=80',
              },
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-lg border bg-card"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="mb-2 text-xl font-semibold text-white">{service.title}</h3>
                  <p className="text-sm text-gray-200">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button asChild variant="gold" className="bg-gold hover:bg-gold-dark text-white">
              <Link href="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="relative py-20 bg-primary">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=1920&q=80"
            alt="Photography studio"
            fill
            className="object-cover opacity-20"
          />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="mb-4 text-3xl font-bold text-white">Ready to Book?</h2>
          <p className="mb-8 text-gray-300">
            Let's create something beautiful together
          </p>
          <Button asChild size="lg" className="bg-gold hover:bg-gold-dark text-white">
            <Link href="/book">Book Your Session</Link>
          </Button>
        </div>
      </section>
    </PageLayout>
  );
}
