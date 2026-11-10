'use client';

import { PageLayout } from '@/components/layout/page-layout';
import { PortfolioGallery } from '@/components/portfolio/portfolio-gallery';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const PORTFOLIO_PROJECTS = [
  { id: 'w1', title: 'Wedding Celebration', category: 'Weddings', description: 'Cinematic wedding documentary capturing emotions and memories', media_type: 'video' as const, media_path: '/videos/wedd.mp4', image_path: '/images/Ortodox_wedding.webp', video_poster_path: '/images/Ortodox_wedding.webp', alt_text: 'Wedding', is_published: true, sort_order: 0, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w2', title: 'Wedding Ceremony', category: 'Weddings', description: 'Beautiful ceremony photography', media_type: 'image' as const, image_path: '/images/wedding.jpg', alt_text: 'Wedding', is_published: true, sort_order: 1, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w3', title: 'Orthodox Wedding', category: 'Weddings', description: 'Traditional Orthodox wedding ceremony', media_type: 'image' as const, image_path: '/images/Ortodox_wedding.webp', alt_text: 'Orthodox', is_published: true, sort_order: 2, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w4', title: 'Muslim Wedding', category: 'Weddings', description: 'Muslim wedding celebration', media_type: 'video' as const, media_path: '/videos/musilm_wedding.mp4', image_path: '/images/musilm_wedding.jpg', video_poster_path: '/images/musilm_wedding.jpg', alt_text: 'Muslim wedding', is_published: true, sort_order: 3, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w5', title: 'Muslim Wedding Photography', category: 'Weddings', description: 'Wedding portraits and moments', media_type: 'image' as const, image_path: '/images/musilm_wedding.jpg', alt_text: 'Wedding', is_published: true, sort_order: 4, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w6', title: 'Muslim Wedding Part 2', category: 'Weddings', description: 'Extended wedding coverage', media_type: 'video' as const, media_path: '/videos/muslim_weddin2.mp4', image_path: '/images/musilm_wedding_cover.jpg', video_poster_path: '/images/musilm_wedding_cover.jpg', alt_text: 'Wedding', is_published: true, sort_order: 5, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w7', title: 'Engagement Session 1', category: 'Weddings', description: 'Engagement photography session', media_type: 'image' as const, image_path: '/images/engegment.jpg', alt_text: 'Engagement', is_published: true, sort_order: 6, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w8', title: 'Engagement Session 2', category: 'Weddings', description: 'Engagement portraits', media_type: 'image' as const, image_path: '/images/engament1.jpg', alt_text: 'Engagement', is_published: true, sort_order: 7, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w9', title: 'Engagement Extended', category: 'Weddings', description: 'Complete engagement shoot', media_type: 'image' as const, image_path: '/images/engeg2.jpg', alt_text: 'Engagement', is_published: true, sort_order: 8, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w10', title: 'Wedding Details', category: 'Weddings', description: 'Bride holding flowers - wedding details', media_type: 'image' as const, image_path: '/images/weddingflower.webp', alt_text: 'Wedding details', is_published: true, sort_order: 9, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e1', title: 'Graduation Celebration', category: 'Events', description: 'Academic achievement celebrations', media_type: 'video' as const, media_path: '/videos/graduation.mp4', image_path: '/images/graduate.webp', video_poster_path: '/images/graduate.webp', alt_text: 'Graduation', is_published: true, sort_order: 20, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e2', title: 'Graduate Portrait', category: 'Events', description: 'Graduation portraits', media_type: 'image' as const, image_path: '/images/graduate.webp', alt_text: 'Graduate', is_published: true, sort_order: 21, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e3', title: 'Event Highlights', category: 'Events', description: 'Event photography', media_type: 'image' as const, image_path: '/images/event.webp', alt_text: 'Event', is_published: true, sort_order: 22, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e4', title: 'Birthday Celebration', category: 'Events', description: 'Birthday moments', media_type: 'image' as const, image_path: '/images/birthday.jpg', alt_text: 'Birthday', is_published: true, sort_order: 23, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e5', title: 'GUMA Awards Ceremony', category: 'Events', description: 'Professional awards ceremony', media_type: 'image' as const, image_path: '/images/GUMA AWARD 20171.jpg', alt_text: 'Awards', is_published: true, sort_order: 24, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e6', title: 'GUMA Awards Coverage', category: 'Events', description: 'Awards event highlights', media_type: 'image' as const, image_path: '/images/GUMA AWARD 20172.jpg', alt_text: 'Awards', is_published: true, sort_order: 25, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e7', title: 'GUMA Awards Moments', category: 'Events', description: 'Award ceremony moments', media_type: 'image' as const, image_path: '/images/gumaaward3.jpg', alt_text: 'Awards', is_published: true, sort_order: 26, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e8', title: 'GUMA Awards Extended', category: 'Events', description: 'Complete awards coverage', media_type: 'image' as const, image_path: '/images/gummaaward4.jpg', alt_text: 'Awards', is_published: true, sort_order: 27, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e9', title: 'Eppiney Event', category: 'Events', description: 'Professional event coverage', media_type: 'image' as const, image_path: '/images/eppiney.webp', alt_text: 'Event', is_published: true, sort_order: 28, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e10', title: 'Eppiney Extended', category: 'Events', description: 'Event documentation', media_type: 'image' as const, image_path: '/images/eppney2.webp', alt_text: 'Event', is_published: true, sort_order: 29, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'c1', title: 'Ashenda Celebration', category: 'Cultural', description: 'Traditional cultural celebration', media_type: 'video' as const, media_path: '/videos/ashenda.mp4', image_path: '/images/ashenda.jpg', video_poster_path: '/images/ashenda.jpg', alt_text: 'Cultural event', is_published: true, sort_order: 40, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'c2', title: 'Ashenda Tradition', category: 'Cultural', description: 'Cultural traditions', media_type: 'image' as const, image_path: '/images/ashenda.jpg', alt_text: 'Cultural', is_published: true, sort_order: 41, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'c3', title: 'Ashenda Extended', category: 'Cultural', description: 'Additional cultural coverage', media_type: 'image' as const, image_path: '/images/ashenda2.jpg', alt_text: 'Cultural', is_published: true, sort_order: 42, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'c4', title: 'Hana Tekele Concert', category: 'Cultural', description: 'Live concert photography', media_type: 'image' as const, image_path: '/images/Hana tekele concert.jpg', alt_text: 'Concert', is_published: true, sort_order: 43, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'c5', title: 'Hana Tekele Performance', category: 'Cultural', description: 'Live performance moments', media_type: 'image' as const, image_path: '/images/Hana tekele concert (1).jpg', alt_text: 'Concert', is_published: true, sort_order: 44, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'c6', title: 'Melse Ceremony', category: 'Cultural', description: 'Ethiopian ceremony', media_type: 'video' as const, media_path: '/videos/Melse.mp4', image_path: '/images/mels_cover.webp', video_poster_path: '/images/mels_cover.webp', alt_text: 'Ceremony', is_published: true, sort_order: 45, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'c7', title: 'Melse Photos 1', category: 'Cultural', description: 'Ceremony photography', media_type: 'image' as const, image_path: '/images/melse1.webp', alt_text: 'Ceremony', is_published: true, sort_order: 46, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'c8', title: 'Melse Photos 2', category: 'Cultural', description: 'Ceremony documentation', media_type: 'image' as const, image_path: '/images/melse2.webp', alt_text: 'Ceremony', is_published: true, sort_order: 47, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'm1', title: 'Music Video Production', category: 'Music', description: 'Music production content', media_type: 'image' as const, image_path: '/images/musiclip1.jpg', alt_text: 'Music', is_published: true, sort_order: 48, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'm2', title: 'Music Production', category: 'Music', description: 'Behind the scenes music', media_type: 'image' as const, image_path: '/images/musiclip2.jpg', alt_text: 'Music', is_published: true, sort_order: 49, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'l1', title: 'Casual Photography', category: 'Lifestyle', description: 'Lifestyle moments', media_type: 'image' as const, image_path: '/images/casualphoto.jpg', alt_text: 'Lifestyle', is_published: true, sort_order: 50, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'l2', title: 'Casual Extended', category: 'Lifestyle', description: 'Lifestyle documentation', media_type: 'image' as const, image_path: '/images/casualphoto2.jpg', alt_text: 'Lifestyle', is_published: true, sort_order: 51, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'l3', title: 'Travel Photography', category: 'Lifestyle', description: 'Travel moments', media_type: 'image' as const, image_path: '/images/vaccation.jpg', alt_text: 'Travel', is_published: true, sort_order: 52, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'b1', title: 'Chef Photography', category: 'Commercial', description: 'Commercial food photography', media_type: 'image' as const, image_path: '/images/chef.jpg', alt_text: 'Commercial', is_published: true, sort_order: 60, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'b2', title: 'Product Photography', category: 'Commercial', description: 'Product showcase', media_type: 'image' as const, image_path: '/images/lidna.webp', alt_text: 'Commercial', is_published: true, sort_order: 61, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 's1', title: 'Professional Showreel', category: 'Films', description: 'Best work highlights', media_type: 'video' as const, media_path: '/videos/videoshoot.mp4', image_path: '/images/event.webp', video_poster_path: '/images/event.webp', alt_text: 'Showreel', is_published: true, sort_order: 70, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 's2', title: 'Social Media Content', category: 'Films', description: 'Digital content creation', media_type: 'video' as const, media_path: '/videos/socialmedia.mp4', image_path: '/images/event.webp', video_poster_path: '/images/event.webp', alt_text: 'Content', is_published: true, sort_order: 71, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
];

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.05, delayChildren: 0.1 } } };
const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const descriptionVariants = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

export default function PortfolioPage() {
  const categories = Array.from(new Set(PORTFOLIO_PROJECTS.map(item => item.category))).sort();

  return (
    <PageLayout>
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-background pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10 text-center max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <motion.span className="label-pill mb-4 inline-flex" variants={itemVariants} initial="hidden" animate="visible">
              <Star className="h-3.5 w-3.5 mr-2" />
              Our Portfolio
            </motion.span>
            <motion.h1 className="mb-4 text-5xl font-bold tracking-tight text-foreground md:text-6xl text-balance leading-[1.2]" variants={descriptionVariants} initial="hidden" animate="visible">
              Stories Worth <span className="text-gradient">Seeing.</span>
            </motion.h1>
            <motion.p className="text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto" variants={descriptionVariants} initial="hidden" animate="visible" transition={{ delay: 0.1 }}>
              Professional photography and videography across weddings, events, cultural celebrations, music, and commercial work.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* NO FILTER HERE - Let PortfolioGallery handle all filtering */}
      <section className="py-8 relative">
        <div className="container mx-auto px-6">
          <PortfolioGallery items={PORTFOLIO_PROJECTS as any} categories={categories} />
        </div>
      </section>

      <section className="py-12 relative">
        <div className="container mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="max-w-2xl mx-auto">
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground">Ready to Bring Your Vision to Life?</h2>
            <p className="text-muted-foreground mb-6">Let's create something amazing together.</p>
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="/book">Schedule Consultation</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
