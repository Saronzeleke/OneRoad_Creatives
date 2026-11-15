'use client';

import { PageLayout } from '@/components/layout/page-layout';
import { PortfolioGallery } from '@/components/portfolio/portfolio-gallery';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const PORTFOLIO_PROJECTS = [
  // TIER 1: COMMERCIAL & PRODUCT
  { id: 'b1', title: 'Chef Photography', category: 'Commercial', description: 'Commercial food photography', media_type: 'image' as const, image_path: '/images/chef.jpg', alt_text: 'Professional chef portrait in commercial kitchen setting', is_published: true, sort_order: 0, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'b2', title: 'Product Photography', category: 'Commercial', description: 'Product showcase', media_type: 'image' as const, image_path: '/images/lidna.webp', alt_text: 'Premium product photography showcase with professional lighting', is_published: true, sort_order: 1, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  
  // TIER 2: WEDDINGS
  { id: 'w1', title: 'Wedding Celebration', category: 'Weddings', description: 'Cinematic wedding documentary capturing emotions and memories', media_type: 'video' as const, media_path: '/videos/wedd.mp4', image_path: '/images/Ortodox_wedding.webp', video_poster_path: '/images/Ortodox_wedding.webp', alt_text: 'Orthodox wedding ceremony with decorated altar and bride and groom', is_published: true, sort_order: 50, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w3', title: 'Orthodox Wedding', category: 'Weddings', description: 'Traditional Orthodox wedding ceremony', media_type: 'image' as const, image_path: '/images/musilm_wedding.jpg', alt_text: 'Traditional Orthodox wedding celebration with cultural ceremonies', is_published: true, sort_order: 51, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w4', title: 'Muslim Wedding', category: 'Weddings', description: 'Muslim wedding celebration', media_type: 'video' as const, media_path: '/videos/musilm_wedding.mp4', image_path: '/images/musilm_wedding_cover.jpg', video_poster_path: '/images/musilm_wedding_cover.jpg', alt_text: 'Muslim wedding celebration with bride and groom in traditional attire', is_published: true, sort_order: 52, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w5', title: 'Muslim Wedding Part 2', category: 'Weddings', description: 'Extended wedding coverage', media_type: 'video' as const, media_path: '/videos/muslim_weddin2.mp4', image_path: '/images/weddingflower.webp', video_poster_path: '/images/weddingflower.webp', alt_text: 'Wedding reception with decorated flowers and elegant table settings', is_published: true, sort_order: 53, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w6', title: 'Engagement Session 1', category: 'Weddings', description: 'Engagement photography session', media_type: 'image' as const, image_path: '/images/engegment.jpg', alt_text: 'Romantic engagement photo session with couple outdoors', is_published: true, sort_order: 54, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w7', title: 'Engagement Session 2', category: 'Weddings', description: 'Engagement portraits', media_type: 'image' as const, image_path: '/images/engament1.jpg', alt_text: 'Professional engagement portrait with natural lighting', is_published: true, sort_order: 55, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w8', title: 'Engagement Extended', category: 'Weddings', description: 'Complete engagement shoot', media_type: 'image' as const, image_path: '/images/engeg2.jpg', alt_text: 'Engagement photography capturing couple in intimate moment', is_published: true, sort_order: 56, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w9', title: 'Engagement Session 3', category: 'Weddings', description: 'Beautiful engagement moments', media_type: 'image' as const, image_path: '/images/engement3.jpg', alt_text: 'Engagement session showing emotional connection between couple', is_published: true, sort_order: 57, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w10', title: 'Orthodox Wedding Extended', category: 'Weddings', description: 'Additional Orthodox wedding coverage', media_type: 'image' as const, image_path: '/images/ortodox_wedding2.webp', alt_text: 'Traditional Orthodox wedding with candlelit ceremony', is_published: true, sort_order: 58, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  
  // TIER 3: GRADUATION
  { id: 'e1', title: 'Graduation Celebration', category: 'Graduation', description: 'Academic achievement celebrations', media_type: 'video' as const, media_path: '/videos/graduation.mp4', image_path: '/images/graduate.webp', video_poster_path: '/images/graduate.webp', alt_text: 'Happy graduate in cap and gown celebrating academic achievement', is_published: true, sort_order: 10, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  
  // TIER 4: EVENTS & CELEBRATIONS
  { id: 'e2', title: 'GUMA Awards Ceremony', category: 'Events', description: 'Professional awards ceremony', media_type: 'image' as const, image_path: '/images/GUMA AWARD 20171.jpg', alt_text: 'GUMA Awards ceremony with stage lighting and audience', is_published: true, sort_order: 11, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e3', title: 'GUMA Awards Coverage', category: 'Events', description: 'Awards event highlights', media_type: 'image' as const, image_path: '/images/GUMA AWARD 20172.jpg', alt_text: 'Award winners on stage accepting recognition at GUMA ceremony', is_published: true, sort_order: 12, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e4', title: 'GUMA Awards Moments', category: 'Events', description: 'Award ceremony moments', media_type: 'image' as const, image_path: '/images/gumaaward3.jpg', alt_text: 'GUMA Awards attendees celebrating award presentations', is_published: true, sort_order: 13, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e5', title: 'GUMA Awards Extended', category: 'Events', description: 'Complete awards coverage', media_type: 'image' as const, image_path: '/images/gummaaward4.jpg', alt_text: 'Professional event coverage of GUMA Awards ceremony', is_published: true, sort_order: 14, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e6', title: 'Event Highlights', category: 'Events', description: 'Event photography', media_type: 'image' as const, image_path: '/images/event.webp', alt_text: 'Professional event photography with festive atmosphere', is_published: true, sort_order: 15, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e7', title: 'Birthday Celebration', category: 'Events', description: 'Joyful birthday party moments and celebrations', media_type: 'image' as const, image_path: '/images/birthday.jpg', alt_text: 'Birthday party celebration with decorations and happy attendees', is_published: true, sort_order: 16, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e8', title: 'Eppiney Event', category: 'Events', description: 'Professional event coverage', media_type: 'image' as const, image_path: '/images/eppiney.webp', alt_text: 'Professional event documentation with crowd and stage lighting', is_published: true, sort_order: 17, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e9', title: 'Eppiney Extended', category: 'Events', description: 'Event documentation', media_type: 'image' as const, image_path: '/images/eppney2.webp', alt_text: 'Extended coverage of event with attendees and entertainment', is_published: true, sort_order: 18, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e10', title: 'ACSIS Haile Grand Event', category: 'Events', description: 'Major corporate event highlights and recap', media_type: 'video' as const, media_path: '/videos/ACSIS HAILE GRAND RECAP.mp4', image_path: '/images/event2.webp', video_poster_path: '/images/event2.webp', alt_text: 'ACSIS Haile Grand corporate event with large audience', is_published: true, sort_order: 19, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  
  // EVENT PHOTOS FROM /public/images/Events/
  { id: 'evt-dsc-1', title: 'DSC Event 1', category: 'Events', description: 'Professional event coverage', media_type: 'image' as const, image_path: '/images/Events/DSC00119.jpg', alt_text: 'Professional event photography with attendees and decorations', is_published: true, sort_order: 20, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-dsc-2', title: 'DSC Event 2', category: 'Events', description: 'Event moment capture', media_type: 'image' as const, image_path: '/images/Events/DSC00332.jpg', alt_text: 'Candid moment from professional event coverage', is_published: true, sort_order: 21, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-dsc-3', title: 'DSC Event 3', category: 'Events', description: 'Professional event shot', media_type: 'image' as const, image_path: '/images/Events/DSC00892.jpg', alt_text: 'Professional event documentation with stage and audience', is_published: true, sort_order: 22, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-dsc-4', title: 'DSC Event 4', category: 'Events', description: 'Event coverage detail', media_type: 'image' as const, image_path: '/images/Events/DSC00924.jpg', alt_text: 'Event detail shot with professional lighting setup', is_published: true, sort_order: 23, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-dsc-5', title: 'DSC Event 5', category: 'Events', description: 'Professional event documentation', media_type: 'image' as const, image_path: '/images/Events/DSC00928.jpg', alt_text: 'Professional event photography with attendees in formal attire', is_published: true, sort_order: 24, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-1', title: 'Event Photo 1', category: 'Events', description: 'Event documentation', media_type: 'image' as const, image_path: '/images/Events/event1.jpg', alt_text: 'Event hall decorated with lighting and stage setup', is_published: true, sort_order: 25, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-2', title: 'Event Photo 2', category: 'Events', description: 'Event moment', media_type: 'image' as const, image_path: '/images/Events/event2.jpg', alt_text: 'Event moment with crowd and entertainment on stage', is_published: true, sort_order: 26, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-3', title: 'Event Photo 3', category: 'Events', description: 'Professional coverage', media_type: 'image' as const, image_path: '/images/Events/event3.jpg', alt_text: 'Professional event coverage with attendees and decorations', is_published: true, sort_order: 27, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-4', title: 'Event Photo 4', category: 'Events', description: 'Event moment capture', media_type: 'image' as const, image_path: '/images/Events/event4.jpg', alt_text: 'Candid event photography capturing authentic moments', is_published: true, sort_order: 28, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-5', title: 'Event Photo 5', category: 'Events', description: 'Event documentation', media_type: 'image' as const, image_path: '/images/Events/event5.jpg', alt_text: 'Event photography showing stage lighting and audience', is_published: true, sort_order: 29, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-6', title: 'Event Photo 6', category: 'Events', description: 'Professional event shot', media_type: 'image' as const, image_path: '/images/Events/event6.jpg', alt_text: 'Professional event shot with performers and audience', is_published: true, sort_order: 30, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-7', title: 'Event Photo 7', category: 'Events', description: 'Event moment', media_type: 'image' as const, image_path: '/images/Events/event7.jpg', alt_text: 'Event documentation capturing ceremonial moment', is_published: true, sort_order: 31, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-8', title: 'Event Photo 8', category: 'Events', description: 'Professional coverage', media_type: 'image' as const, image_path: '/images/Events/event8.jpg', alt_text: 'Professional event photography with decorative elements', is_published: true, sort_order: 32, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-9', title: 'Event Photo 9', category: 'Events', description: 'Event documentation', media_type: 'image' as const, image_path: '/images/Events/event9.jpg', alt_text: 'Event photography capturing crowd and entertainment', is_published: true, sort_order: 33, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-10', title: 'Event Photo 10', category: 'Events', description: 'Event moment capture', media_type: 'image' as const, image_path: '/images/Events/event10.jpg', alt_text: 'Candid event photography with attendees in celebration', is_published: true, sort_order: 34, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-11', title: 'Event Photo 11', category: 'Events', description: 'Professional event shot', media_type: 'image' as const, image_path: '/images/Events/event11.jpg', alt_text: 'Professional event photography with stage and lighting setup', is_published: true, sort_order: 35, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-12', title: 'Event Photo 12', category: 'Events', description: 'Event coverage detail', media_type: 'image' as const, image_path: '/images/Events/event12.jpg', alt_text: 'Event coverage showing detailed decorations and setting', is_published: true, sort_order: 36, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-13', title: 'Event Photo 13', category: 'Events', description: 'Event documentation', media_type: 'image' as const, image_path: '/images/Events/event13.jpg', alt_text: 'Event documentation with audience and stage elements', is_published: true, sort_order: 37, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  
  // TIER 5: CULTURAL
  { id: 'c1', title: 'Ashenda Celebration', category: 'Cultural', description: 'Traditional cultural celebration', media_type: 'video' as const, media_path: '/videos/ashenda.mp4', image_path: '/images/ashenda.jpg', video_poster_path: '/images/ashenda.jpg', alt_text: 'Ashenda traditional Ethiopian celebration with dancers in colorful attire', is_published: true, sort_order: 60, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'c2', title: 'Ashenda Extended', category: 'Cultural', description: 'Additional cultural coverage', media_type: 'image' as const, image_path: '/images/ashenda2.jpg', alt_text: 'Extended Ashenda cultural celebration documentation', is_published: true, sort_order: 61, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'c3', title: 'Melse Ceremony', category: 'Cultural', description: 'Ethiopian ceremony', media_type: 'video' as const, media_path: '/videos/Melse.mp4', image_path: '/images/mels_cover.webp', video_poster_path: '/images/mels_cover.webp', alt_text: 'Melse traditional Ethiopian ceremony with ceremonial preparations', is_published: true, sort_order: 62, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'c4', title: 'Melse Ceremony Part 1', category: 'Cultural', description: 'Traditional ceremony documentation', media_type: 'image' as const, image_path: '/images/melse1.webp', alt_text: 'Melse ceremony with participants in traditional Ethiopian clothing', is_published: true, sort_order: 63, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'c5', title: 'Melse Ceremony Part 2', category: 'Cultural', description: 'Extended ceremony coverage', media_type: 'image' as const, image_path: '/images/melse2.webp', alt_text: 'Extended documentation of Melse traditional ceremony', is_published: true, sort_order: 64, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'c6', title: 'Shmglna Cultural Event', category: 'Cultural', description: 'Traditional cultural celebration documentation', media_type: 'video' as const, media_path: '/videos/shmglna.mp4', image_path: '/images/shmglna.jpg', video_poster_path: '/images/shmglna.jpg', alt_text: 'Shmglna cultural celebration with traditional performers', is_published: true, sort_order: 65, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'c7', title: 'Shmglna Extended Coverage', category: 'Cultural', description: 'Additional cultural event moments', media_type: 'image' as const, image_path: '/images/shmglna (2).jpg', alt_text: 'Extended Shmglna cultural event with crowd celebration', is_published: true, sort_order: 66, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'c8', title: 'Baptism Ceremony', category: 'Cultural', description: 'Sacred baptism ceremony documentation', media_type: 'video' as const, media_path: '/videos/baptzing.mp4', image_path: '/images/baptz1.webp', video_poster_path: '/images/baptz1.webp', alt_text: 'Sacred baptism ceremony with religious ritual and gathering', is_published: true, sort_order: 67, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'c9', title: 'Baptism Coverage Extended', category: 'Cultural', description: 'Extended baptism ceremony moments', media_type: 'image' as const, image_path: '/images/baptz2.webp', alt_text: 'Extended baptism ceremony documentation with participants', is_published: true, sort_order: 68, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  
  // TIER 6: MUSIC
  { id: 'm1', title: 'Music Video Production', category: 'Music', description: 'Music production content', media_type: 'image' as const, image_path: '/images/musiclip1.jpg', alt_text: 'Music video production with professional lighting setup', is_published: true, sort_order: 70, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'm2', title: 'Music Production', category: 'Music', description: 'Behind the scenes music', media_type: 'image' as const, image_path: '/images/musiclip2.jpg', alt_text: 'Behind the scenes music production photography', is_published: true, sort_order: 71, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'm3', title: 'Hana Tekele Concert', category: 'Music', description: 'Live concert performance', media_type: 'image' as const, image_path: '/images/Hana tekele concert.jpg', alt_text: 'Hana Tekele live concert performance with stage lighting', is_published: true, sort_order: 72, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'm4', title: 'Hana Tekele Performance', category: 'Music', description: 'Live performance moments', media_type: 'image' as const, image_path: '/images/Hana tekele concert (1).jpg', alt_text: 'Hana Tekele live performance with audience engagement', is_published: true, sort_order: 73, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  
  // TIER 7: LIFESTYLE
  { id: 'l1', title: 'Casual Photography', category: 'Lifestyle', description: 'Lifestyle moments', media_type: 'image' as const, image_path: '/images/casualphoto.jpg', alt_text: 'Casual lifestyle photography capturing everyday moments', is_published: true, sort_order: 74, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'l2', title: 'Casual Extended', category: 'Lifestyle', description: 'Lifestyle documentation', media_type: 'image' as const, image_path: '/images/casualphoto2.jpg', alt_text: 'Extended lifestyle photography with natural lighting', is_published: true, sort_order: 75, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'l3', title: 'Urban Lifestyle', category: 'Lifestyle', description: 'Contemporary lifestyle photography', media_type: 'image' as const, image_path: '/images/lifestyle1.jpg', alt_text: 'Urban lifestyle photography in modern setting', is_published: true, sort_order: 76, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'l4', title: 'Lifestyle Moments', category: 'Lifestyle', description: 'Authentic everyday moments', media_type: 'image' as const, image_path: '/images/lifestyle2.jpg', alt_text: 'Authentic lifestyle moments capturing genuine emotions', is_published: true, sort_order: 77, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'l5', title: 'Vacation Memories', category: 'Lifestyle', description: 'Travel photography capturing unforgettable moments', media_type: 'image' as const, image_path: '/images/vaccation.jpg', alt_text: 'Travel vacation photography capturing beautiful destination moments', is_published: true, sort_order: 78, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  
  // TIER 8: PORTRAIT & PROFESSIONAL
  { id: 'p1', title: 'Professional Photoshoot', category: 'Portrait', description: 'Professional portrait and headshot session', media_type: 'image' as const, image_path: '/images/photoshoot.webp', alt_text: 'Professional headshot portrait in studio lighting', is_published: true, sort_order: 80, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'p2', title: 'Portrait Session', category: 'Portrait', description: 'Professional headshot', media_type: 'image' as const, image_path: '/images/engeg2.jpg', alt_text: 'Professional portrait photography with studio setup', is_published: true, sort_order: 81, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  
  // TIER 9: PREMIUM FILMS
  { id: 's1', title: 'Professional Showreel', category: 'Films', description: 'Best work highlights', media_type: 'video' as const, media_path: '/videos/SOCIAL MEDIAL VIDEOS/1tesh t.mp4', image_path: '', video_poster_path: '/videos/SOCIAL MEDIAL VIDEOS/1tesh_cover.png', alt_text: 'Professional videography showreel with best creative work', is_published: true, sort_order: 90, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 's2', title: 'Short Film Award Winner', category: 'Films', description: 'Award-winning short film from IEFTA Film Festival', media_type: 'image' as const, image_path: '/images/short film award winning IEFTA FILM FESTIVAL.JPG', alt_text: 'Award-winning short film certificate from IEFTA Film Festival', is_published: true, sort_order: 91, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 's3', title: 'Additional Video Content', category: 'Films', description: 'Professional video production work', media_type: 'video' as const, media_path: '/videos/back.mp4', image_path: '', video_poster_path: '/videos/SOCIAL MEDIAL VIDEOS/1_cover.png', alt_text: 'Professional video production content', is_published: true, sort_order: 92, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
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
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-10 text-sm font-bold uppercase tracking-widest">
              <Link href="/book">Schedule Consultation</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
