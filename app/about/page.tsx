import { PageLayout } from '@/components/layout/page-layout';
import { Target, Eye, Award, Clock, Heart, Star, Camera, ArrowRight, Play } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <PageLayout>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative pt-24 pb-20 overflow-hidden">
        {/* Subtle cinematic background glow */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid gap-16 lg:grid-cols-2 items-center">
            <div>
              <span className="label-pill mb-6 inline-flex">The ONEROAD Story</span>
              <h1 className="mb-6 text-5xl font-bold tracking-tight text-foreground lg:text-7xl text-balance leading-[1.1]">
                We don't just take photos. <br className="hidden lg:block" />
                <span className="text-gradient">We direct memories.</span>
              </h1>
              <p className="mb-5 text-muted-foreground leading-relaxed text-lg font-light">
                Welcome to ONEROAD CREATIVES. We are a cinematic studio built on the belief that a single frame can hold a universe of emotion. We don't chase trends; we craft timeless visual narratives.
              </p>
              <p className="text-muted-foreground leading-relaxed font-light">
                From high-end editorial campaigns to intimate, once-in-a-lifetime events, our approach is simple: blend technical mastery with an obsessive eye for storytelling. Every shadow, every highlight, every moment — intentionally captured.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow-primary-sm transition-all duration-300 h-12 px-8 font-semibold tracking-wide">
                  <Link href="/contact">
                    Book Your Session
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
            
            {/* Hero Image - Replace with a moody, cinematic portrait or your best work */}
            <div className="relative aspect-[4/5] lg:aspect-[4/3] rounded-xl overflow-hidden border border-border/60 shadow-luxury group">
              <Image
                src="/images/black_1.PNG"
                alt="ONEROAD Creatives Studio"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <p className="text-white/90 text-sm font-medium tracking-widest uppercase">Addis Ababa, Ethiopia</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured Showreel (Video Section) ───────────────────────────── */}
      <section className="py-32 bg-black relative overflow-hidden">
        {/* Noise texture for cinematic feel */}
        <div className="absolute inset-0 noise-texture opacity-50 pointer-events-none" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-12">
            <span className="label-pill mb-5 inline-flex bg-white/5 border-white/10 text-white">The Showreel</span>
            <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl text-balance">
              See the world through our lens.
            </h2>
          </div>

          {/* Video Player Container */}
          <div className="relative aspect-video max-w-5xl mx-auto rounded-xl overflow-hidden border border-white/10 shadow-2xl group cursor-pointer">
            {/* Poster Image - Replace with a beautiful still from your video */}
            <Image
              src="/images/event.webp"
              alt="ONEROAD Showreel"
              fill
              sizes="(max-width: 1024px) 100vw, 80vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
            />
            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-black/50 border border-white/30 backdrop-blur-md transition-transform duration-300 group-hover:scale-110 play-glow">
                <Play className="h-8 w-8 text-white fill-white ml-1" />
              </div>
            </div>
            {/* Video Description Overlay (Optional, but adds context) */}
            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/90 to-transparent">
              <p className="text-white/80 text-sm md:text-base max-w-2xl leading-relaxed">
                A curated glimpse into the moments we've captured — from the quiet intimacy of a portrait to the grand scale of a wedding. This is our craft.
              </p>
            </div>
          </div>
          
          {/* Play Video Hint */}
          <p className="text-center text-white/40 text-xs mt-4 uppercase tracking-widest">
            * Click to watch the full 2024 showreel
          </p>
        </div>
      </section>

      {/* ── Mission & Vision ──────────────────────────────── */}
      <section className="py-32 bg-muted">
        <div className="container mx-auto px-6">
          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                icon: Target,
                title: 'Our Mission',
                description: 'To elevate the ordinary into the extraordinary. We provide photography and cinematic video that doesn\'t just document a moment, but immortalizes the feeling behind it.',
              },
              {
                icon: Eye,
                title: 'Our Vision',
                description: 'To be the definitive creative studio for those who demand more than a picture. We aim to build a visual legacy for every client, crafted with precision and a distinctive artistic identity.',
              },
            ].map((item) => (
              <div key={item.title} className="card-luxury p-8 md:p-10 border border-border/50 bg-background/50">
                <div className="icon-container mb-6">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-3 text-2xl font-bold text-card-foreground tracking-tight">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-lg font-light">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ─────────────────────────────────────────── */}
      <section className="py-32 bg-background relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {[
              { icon: Camera, label: 'Moments Captured', value: '500+' },
              { icon: Star, label: 'Happy Clients', value: '400+' },
              { icon: Award, label: 'Awards Won', value: '15+' },
              { icon: Clock, label: 'Years of Craft', value: '10+' },
            ].map((stat) => (
              <div key={stat.label} className="card-luxury p-8 text-center border-border/40 bg-card/50 backdrop-blur-sm">
                <div className="icon-container mx-auto mb-5">
                  <stat.icon className="h-5 w-5" />
                </div>
                <div className="stat-number mb-2 text-4xl text-gradient">{stat.value}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ─────────────────────────────────── */}
      <section className="py-32 bg-muted">
        <div className="container mx-auto px-6">
          <div className="mb-16 text-center">
            <span className="label-pill mb-5 inline-flex">The ONEROAD Standard</span>
            <h2 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl text-balance">
              Why the world's best <br className="hidden md:block"/> trust our lens.
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Award, title: 'Cinematic Mastery', description: 'We bring a film director\'s eye to every shoot. Composition, lighting, and pacing are meticulously crafted.' },
              { icon: Star, title: 'Distinctive Vision', description: 'We don\'t do cookie-cutter. Every image is tailored to reflect your unique essence and brand identity.' },
              { icon: Camera, title: 'Premium Gear', description: 'Cinema-grade cameras, precision lenses, and lighting setups that guarantee uncompromising quality.' },
              { icon: Heart, title: 'Deeply Personal', description: 'We don\'t just show up. We connect, we listen, and we invest in your story before the shutter ever clicks.' },
              { icon: Clock, title: 'Reliable Delivery', description: 'Exceptional post-production with a turnaround time you can set your watch to. No missed deadlines.' },
              { icon: Target, title: 'Honest Pricing', description: 'High-end results without the hidden fees. Transparent pricing structures that respect your investment.' },
            ].map((item) => (
              <div key={item.title} className="card-luxury p-8 group hover:-translate-y-1 transition-all duration-300">
                <div className="icon-container mb-6 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="mb-3 font-semibold text-lg text-card-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed font-light">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Studio Banner ─────────────────────────────────── */}
      <section className="relative aspect-[21/9] md:aspect-[21/7] overflow-hidden">
        <Image
          src="/images/black_1.PNG" // Make sure this exists in your public/images folder
          alt="ONEROAD Studio Background"
          fill
          sizes="100vw"
          className="object-cover opacity-80"
          quality={90}
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-6">
          <div className="max-w-3xl">
            <p className="text-primary text-sm tracking-[0.2em] uppercase mb-4 font-semibold">Based in</p>
            <h3 className="text-white text-4xl md:text-6xl font-bold tracking-tight mb-6">Addis Ababa, Ethiopia</h3>
            <p className="text-white/60 text-lg font-light">Ready to create something cinematic? Let's talk.</p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}