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
                We believe a single frame can hold a universe of emotion. We don't chase trends—we craft timeless visual narratives.
              </p>
              <p className="text-muted-foreground leading-relaxed font-light">
                From cinematic weddings to intimate portraits, we blend technical mastery with obsessive storytelling.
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
            {/* <div className="relative aspect-[4/5] lg:aspect-[4/3] rounded-xl overflow-hidden border border-border/60 shadow-luxury group">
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
            </div> */}
          </div>
        </div>
      </section>

      {/* ── Featured Showreel (Video Section) ───────────────────────────── 
      <section className="py-32 bg-black relative overflow-hidden">
        Noise texture for cinematic feel
        <div className="absolute inset-0 noise-texture opacity-50 pointer-events-none" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-12">
            <span className="label-pill mb-5 inline-flex bg-white/5 border-white/10 text-white">The Showreel</span>
            <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl text-balance">
              See the world through our lens.
            </h2>
          </div>
        </div>
      </section>
      */}

      {/* ── Mission & Vision ──────────────────────────────── */}
      <section className="py-32 bg-muted">
        <div className="container mx-auto px-6">
          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                icon: Target,
                title: 'Our Mission',
                description: 'To immortalize moments with precision. Photography and film that does not just document - it elevates.',
              },
              {
                icon: Eye,
                title: 'Our Vision',
                description: 'To be the studio for those who demand visual excellence. One frame, one vision, one legacy.',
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

      {/* ── Our Approach ─────────────────────────────────── */}
      <section className="py-32 bg-muted">
        <div className="container mx-auto px-6">
          <div className="mb-16 text-center">
            <span className="label-pill mb-5 inline-flex">How We Work</span>
            <h2 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl text-balance">
              The ONEROAD Process
            </h2>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="space-y-8">
              {[
                { step: '01', title: 'Listen & Understand', description: 'We start by understanding your vision, budget, timeline, and the story you want to tell. No assumptions. No shortcuts.' },
                { step: '02', title: 'Plan & Prepare', description: 'Strategic planning ensures every detail is covered — location, lighting, timing, and contingencies. We arrive ready to execute.' },
                { step: '03', title: 'Capture with Intention', description: 'On set, we work with precision and flexibility. We get the shots you need, then we push for moments that transcend expectations.' },
                { step: '04', title: 'Craft & Deliver', description: 'Professional post-production with meticulous editing, color grading, and final touches. Delivered on time, every time.' },
              ].map((item) => (
                <div key={item.step} className="flex gap-6 md:gap-8">
                  <div className="flex-shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 border border-primary/40">
                      <span className="text-sm font-bold text-primary">{item.step}</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-2 text-lg font-bold text-foreground">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Studio Location Banner ─────────────────────────────────── */}
      <section className="relative aspect-[21/9] md:aspect-[21/7] overflow-hidden">
        <Image
          src="/images/black_1.PNG"
          alt="ONEROAD Studio Background"
          fill
          sizes="100vw"
          className="object-cover opacity-80"
          quality={90}
        />
        <div className="absolute inset-0 bg-black/75" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-6">
          <div className="max-w-3xl">
            <p className="text-primary text-sm tracking-[0.2em] uppercase mb-4 font-bold">Based in</p>
            <h3 className="text-white text-4xl md:text-6xl font-bold tracking-tight mb-6">Addis Ababa, Ethiopia</h3>
            <p className="text-white/60 text-lg font-light">Let's create something extraordinary together.</p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}