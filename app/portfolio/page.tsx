'use client';

import { PageLayout } from '@/components/layout/page-layout';
import { PortfolioGallery } from '@/components/portfolio/portfolio-gallery';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Play, X, ZoomIn, AlertCircle, Film, Star, ArrowRight } from 'lucide-react';

const PORTFOLIO_PROJECTS = [
  // TIER 1: COMMERCIAL & PRODUCT
  { id: 'b1', title: 'Chef Portrait', category: 'Commercial', media_type: 'image' as const, image_path: '/images/chef.jpg', alt_text: 'Professional chef portrait in commercial kitchen setting', is_published: true, sort_order: 0, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'b2', title: 'Product Showcase', category: 'Commercial', media_type: 'image' as const, image_path: '/images/lidna.webp', alt_text: 'Premium product photography showcase with professional lighting', is_published: true, sort_order: 1, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
    { id: 'b3', title: 'Yango Brand Ambasader', category: 'Commercial', media_type: 'image' as const, image_path: '/images/yango.jpg', alt_text: 'Brand Ambasaders photography showcase with professional lighting', is_published: true, sort_order: 1, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },

  // TIER 2: WEDDINGS
  { id: 'w1', title: 'Wedding ', category: 'Weddings', media_type: 'video' as const, media_path: '/videos/wedd.mp4', image_path: '/images/Ortodox_wedding.webp', video_poster_path: '/images/Ortodox_wedding.webp', alt_text: 'Orthodox wedding ceremony with decorated altar and bride and groom', is_published: true, sort_order: 50, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w3', title: 'Islamic Wedding', category: 'Weddings', media_type: 'image' as const, image_path: '/images/musilm_wedding.jpg', alt_text: 'Traditional musilm wedding celebration with cultural ceremonies', is_published: true, sort_order: 51, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w4', title: 'Islamic Wedding', category: 'Weddings', media_type: 'video' as const, media_path: '/videos/musilm_wedding.mp4', image_path: '/images/musilm_wedding.jpg', video_poster_path: '/images/musilm_wedding.jpg', alt_text: 'Muslim wedding celebration with bride and groom in traditional attire', is_published: true, sort_order: 52, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w5', title: 'Wedding ', category: 'Weddings', media_type: 'video' as const, media_path: '/videos/muslim_weddin2.mp4', image_path: '/images/musilm_wedding_cover.jpg', video_poster_path: '/images/musilm_wedding_cover.jpg', alt_text: 'Wedding reception', is_published: true, sort_order: 53, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w6', title: 'Engagement Portrait', category: 'Weddings', media_type: 'image' as const, image_path: '/images/engegment.jpg', alt_text: 'Romantic engagement photo session with couple outdoors', is_published: true, sort_order: 54, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w7', title: 'Engagement Moment', category: 'Weddings', media_type: 'image' as const, image_path: '/images/engament1.jpg', alt_text: 'Professional engagement portrait with natural lighting', is_published: true, sort_order: 55, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w8', title: 'Engagement Session', category: 'Weddings', media_type: 'image' as const, image_path: '/images/engeg2.jpg', alt_text: 'Engagement photography capturing couple in intimate moment', is_published: true, sort_order: 56, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w9', title: 'Pre-Wedding Portrait', category: 'Weddings', media_type: 'image' as const, image_path: '/images/engement3.jpg', alt_text: 'Engagement session showing emotional connection between couple', is_published: true, sort_order: 57, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w10', title: 'Orthodox wedding', category: 'Weddings', media_type: 'image' as const, image_path: '/images/ortodox_wedding2.webp', alt_text: 'Traditional Orthodox wedding with candlelit ceremony', is_published: true, sort_order: 58, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w11', title: 'Bridal Cinema', category: 'Weddings', media_type: 'video' as const, media_path: '/videos/back.mp4', image_path: '', video_poster_path: '/videos/SOCIAL MEDIAL VIDEOS/wedding.png', alt_text: 'video production content', is_published: true, sort_order: 92, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },

  // TIER 3: GRADUATION
  { id: 'e1', title: 'Graduation Celebration', category: 'Graduation', media_type: 'video' as const, media_path: '/videos/graduation.mp4', image_path: '/images/graduate.webp', video_poster_path: '/images/graduate.webp', alt_text: 'Happy graduate in cap and gown celebrating academic achievement', is_published: true, sort_order: 10, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  
  // TIER 4: EVENTS & CELEBRATIONS
  { id: 'e2', title: 'Guma Award Events', category: 'Events', media_type: 'image' as const, image_path: '/images/GUMA AWARD 20171.jpg', alt_text: 'GUMA Awards ceremony with stage lighting and audience', is_published: true, sort_order: 11, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e3', title: 'Guma Award Events', category: 'Events', media_type: 'image' as const, image_path: '/images/GUMA AWARD 20172.jpg', alt_text: 'Award winners on stage accepting recognition at GUMA ceremony', is_published: true, sort_order: 12, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e4', title: 'Guma Award Events', category: 'Events', media_type: 'image' as const, image_path: '/images/gumaaward3.jpg', alt_text: 'GUMA Awards attendees celebrating award presentations', is_published: true, sort_order: 13, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e5', title: 'Guma Award Events', category: 'Events', media_type: 'image' as const, image_path: '/images/gummaaward4.jpg', alt_text: 'Professional event coverage of GUMA Awards ceremony', is_published: true, sort_order: 14, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e6', title: 'Festive Celebration', category: 'Events', media_type: 'image' as const, image_path: '/images/event.webp', alt_text: 'Professional event photography with festive atmosphere', is_published: true, sort_order: 15, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e7', title: 'Birthday Celebrations', category: 'Events', media_type: 'image' as const, image_path: '/images/birthday.jpg', alt_text: 'Birthday party celebration with decorations and happy attendees', is_published: true, sort_order: 16, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e8', title: 'Culture Day', category: 'Events', media_type: 'image' as const, image_path: '/images/eppiney.webp', alt_text: 'Professional event documentation with crowd and stage lighting', is_published: true, sort_order: 17, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e9', title: 'Culture Day', category: 'Events', media_type: 'image' as const, image_path: '/images/eppney2.webp', alt_text: 'Extended coverage of event with attendees and entertainment', is_published: true, sort_order: 18, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e10', title: 'ACSIS HAILE GRAND RECAP', category: 'Events', media_type: 'video' as const, media_path: '/videos/ACSIS _HAILE_GRAND_RECAP.mp4', image_path: '/images/event2.webp', video_poster_path: '/images/event2.webp', alt_text: 'ACSIS Haile Grand corporate event with large audience', is_published: true, sort_order: 19, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  
  // EVENTS And party PHOTOS 
  { id: 'evt-dsc-1', title: 'Event Moment', category: 'Events', media_type: 'image' as const, image_path: '/images/Events/DSC00119.jpg', alt_text: 'Professional event photography with attendees and decorations', is_published: true, sort_order: 20, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-dsc-2', title: 'Event Moment', category: 'Events', media_type: 'image' as const, image_path: '/images/Events/DSC00332.jpg', alt_text: 'Candid moment from professional event coverage', is_published: true, sort_order: 21, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-dsc-3', title: 'Event Moment', category: 'Events', media_type: 'image' as const, image_path: '/images/Events/DSC00892.jpg', alt_text: 'Professional event documentation with stage and audience', is_published: true, sort_order: 22, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-dsc-4', title: 'Event Moment', category: 'Events', media_type: 'image' as const, image_path: '/images/Events/DSC00924.jpg', alt_text: 'Event detail shot with professional lighting setup', is_published: true, sort_order: 23, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-dsc-5', title: 'Event Moment', category: 'Events', media_type: 'image' as const, image_path: '/images/Events/DSC00928.jpg', alt_text: 'Professional event photography with attendees in formal attire', is_published: true, sort_order: 24, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-1', title: 'Event Moment', category: 'Events', media_type: 'image' as const, image_path: '/images/Events/event1.jpg', alt_text: 'Event hall decorated with lighting and stage setup', is_published: true, sort_order: 25, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-2', title: 'Event Moment', category: 'Events', media_type: 'image' as const, image_path: '/images/Events/event2.jpg', alt_text: 'Event moment with crowd and entertainment on stage', is_published: true, sort_order: 26, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-3', title: 'Event Moment', category: 'Events', media_type: 'image' as const, image_path: '/images/Events/event3.jpg', alt_text: 'Professional event coverage with attendees and decorations', is_published: true, sort_order: 27, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-4', title: 'Event Moment', category: 'Events', media_type: 'image' as const, image_path: '/images/Events/event4.jpg', alt_text: 'Candid event photography capturing authentic moments', is_published: true, sort_order: 28, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-5', title: 'Event Moment', category: 'Events', media_type: 'image' as const, image_path: '/images/Events/event5.jpg', alt_text: 'Event photography showing stage lighting and audience', is_published: true, sort_order: 29, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-6', title: 'Event Moment', category: 'Events', media_type: 'image' as const, image_path: '/images/Events/event6.jpg', alt_text: 'Professional event shot with performers and audience', is_published: true, sort_order: 30, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-7', title: 'Event Moment', category: 'Events', media_type: 'image' as const, image_path: '/images/Events/event7.jpg', alt_text: 'Event documentation capturing ceremonial moment', is_published: true, sort_order: 31, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-8', title: 'Event Moment', category: 'Events', media_type: 'image' as const, image_path: '/images/Events/event8.jpg', alt_text: 'Professional event photography with decorative elements', is_published: true, sort_order: 32, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-9', title: 'Event Moment', category: 'Events', media_type: 'image' as const, image_path: '/images/Events/event9.jpg', alt_text: 'Event photography capturing crowd and entertainment', is_published: true, sort_order: 33, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-10', title: 'Event Moment', category: 'Events', media_type: 'image' as const, image_path: '/images/Events/event10.jpg', alt_text: 'Candid event photography with attendees in celebration', is_published: true, sort_order: 34, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-11', title: 'Event Moment', category: 'Events', media_type: 'image' as const, image_path: '/images/Events/event11.jpg', alt_text: 'Professional event photography with stage and lighting setup', is_published: true, sort_order: 35, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-12', title: 'Event Moment', category: 'Events', media_type: 'image' as const, image_path: '/images/Events/event12.jpg', alt_text: 'Event coverage showing detailed decorations and setting', is_published: true, sort_order: 36, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-13', title: 'Event Moment', category: 'Events', media_type: 'image' as const, image_path: '/images/Events/event13.jpg', alt_text: 'Event documentation with audience and stage elements', is_published: true, sort_order: 37, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  
  // TIER 5: CULTURAL Heritages
  { id: 'c1', title: 'Ashenda Celebration', category: 'Cultural', media_type: 'video' as const, media_path: '/videos/ashenda.mp4', image_path: '/images/ashenda.jpg', video_poster_path: '/images/ashenda.jpg', alt_text: 'Ashenda traditional Ethiopian celebration with dancers in colorful attire', is_published: true, sort_order: 60, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'c2', title: 'Ashenda Celebration', category: 'Cultural', media_type: 'image' as const, image_path: '/images/ashenda2.jpg', alt_text: 'Extended Ashenda cultural celebration documentation', is_published: true, sort_order: 61, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'c3', title: 'Melse Ceremony', category: 'Cultural', media_type: 'video' as const, media_path: '/videos/Melse.mp4', image_path: '/images/mels_cover.webp', video_poster_path: '/images/mels_cover.webp', alt_text: 'Melse traditional Ethiopian ceremony with ceremonial preparations', is_published: true, sort_order: 62, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'c4', title: 'Melse', category: 'Cultural', media_type: 'image' as const, image_path: '/images/melse1.webp', alt_text: 'Melse ceremony with participants in traditional Ethiopian clothing', is_published: true, sort_order: 63, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'c5', title: 'Melse', category: 'Cultural', media_type: 'image' as const, image_path: '/images/melse2.webp', alt_text: 'Extended documentation of Melse traditional ceremony', is_published: true, sort_order: 64, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'p1', title: 'Cultural Heritage', category: 'Cultural', media_type: 'image' as const, image_path: '/images/photoshoot.webp', alt_text: 'Cultural hertage photoshot', is_published: true, sort_order: 80, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'c6', title: 'Shimglena Performance', category: 'Cultural', media_type: 'video' as const, media_path: '/videos/shmglna.mp4', image_path: '/images/shmglna.jpg', video_poster_path: '/images/shmglna.jpg', alt_text: 'Shimglena cultural celebration with traditional performers', is_published: true, sort_order: 65, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'c7', title: 'Shimglena Performance', category: 'Cultural', media_type: 'image' as const, image_path: '/images/shmglna (2).jpg', alt_text: 'Extended Shimglena cultural event with crowd celebration', is_published: true, sort_order: 66, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'c8', title: 'Holy Baptism', category: 'Cultural', media_type: 'video' as const, media_path: '/videos/baptzing.mp4', image_path: '/images/baptz1.webp', video_poster_path: '/images/baptz1.webp', alt_text: ' baptism ceremony with religious ritual and gathering', is_published: true, sort_order: 67, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'c9', title: 'Holy Baptism', category: 'Cultural', media_type: 'image' as const, image_path: '/images/baptz2.webp', alt_text: 'Extended baptism ceremony documentation with participants', is_published: true, sort_order: 68, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  
  // TIER 6: MUSIC
  { id: 'm1', title: 'Music Visuals', category: 'Music', media_type: 'image' as const, image_path: '/images/musiclip1.jpg', alt_text: 'Music video production with professional lighting setup', is_published: true, sort_order: 70, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'm2', title: 'Music Visuals', category: 'Music', media_type: 'image' as const, image_path: '/images/musiclip2.jpg', alt_text: 'Behind the scenes music production photography', is_published: true, sort_order: 71, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'm3', title: 'Live & Visuals', category: 'Music', media_type: 'image' as const, image_path: '/images/Hana tekele concert.jpg', alt_text: 'Hana Tekele live concert performance with stage lighting', is_published: true, sort_order: 72, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'm4', title: 'Live & Visuals', category: 'Music', media_type: 'image' as const, image_path: '/images/Hana tekele concert (1).jpg', alt_text: 'Hana Tekele live performance with audience engagement', is_published: true, sort_order: 73, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  
  // TIER 7: LIFESTYLE
  { id: 'l1', title: 'Lifestyle Moment', category: 'Lifestyle', media_type: 'image' as const, image_path: '/images/casualphoto.jpg', alt_text: 'Casual lifestyle photography capturing everyday moments', is_published: true, sort_order: 74, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'l2', title: 'Lifestyle Moment', category: 'Lifestyle', media_type: 'image' as const, image_path: '/images/casualphoto2.jpg', alt_text: 'Extended lifestyle photography with natural lighting', is_published: true, sort_order: 75, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'l3', title: 'Lifestyle Moment', category: 'Lifestyle', media_type: 'image' as const, image_path: '/images/lifestyle1.jpg', alt_text: 'Urban lifestyle photography in modern setting', is_published: true, sort_order: 76, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'l4', title: 'Lifestyle Moment', category: 'Lifestyle', media_type: 'image' as const, image_path: '/images/lifestyle2.jpg', alt_text: 'Authentic lifestyle moments capturing genuine emotions', is_published: true, sort_order: 77, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'l5', title: 'Travel & Adventure', category: 'Lifestyle', media_type: 'image' as const, image_path: '/images/vaccation.jpg', alt_text: 'Travel vacation photography capturing beautiful destination moments', is_published: true, sort_order: 78, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  
  // TIER 8: PORTRAIT & PROFESSIONAL
  { id: 'pat1', title: 'Portrait', category: 'Portrait', media_type: 'image' as const, image_path: '/images/Portrait1.jpg', alt_text: 'Professional portrait photography with studio lighting', is_published: true, sort_order: 81, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'pat2', title: 'Portrait', category: 'Portrait', media_type: 'image' as const, image_path: '/images/Portrait2.jpg', alt_text: 'Portrait with professional lighting and composition', is_published: true, sort_order: 82, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'pat3', title: 'Portrait', category: 'Portrait', media_type: 'image' as const, image_path: '/images/Portrait3.jpg', alt_text: 'Professional portrait photography capturing personality', is_published: true, sort_order: 83, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'pat4', title: 'Portrait', category: 'Portrait', media_type: 'image' as const, image_path: '/images/Portrait4.jpg', alt_text: 'Portrait shot with authentic emotion and expression', is_published: true, sort_order: 84, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  
  // TIER 9: PREMIUM FILMS
  { id: 's1', title: 'Social Reels ', category: 'Films', media_type: 'video' as const, media_path: '/videos/SOCIAL MEDIAL VIDEOS/1tesh t.mp4', image_path: '', video_poster_path: '/videos/SOCIAL MEDIAL VIDEOS/1tesh_cover.png', alt_text: 'Professional videography showreel with best creative work', is_published: true, sort_order: 90, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 's2', title: 'Award-Winning Film', category: 'Films', media_type: 'image' as const, image_path: '/images/short film award winning IEFTA FILM FESTIVAL.JPG', alt_text: 'Award-winning short film certificate from IEFTA Film Festival', is_published: true, sort_order: 91, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 's3', title: 'Drone Footage', category: 'Films', media_type: 'video' as const, media_path: '/videos/drone-footage.mp4', image_path: '', video_poster_path: '/images/collaborators/dega water logo.jpg', alt_text: 'Drone Footage', is_published: true, sort_order: 92, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
];

export default function PortfolioPage() {
  const categories = Array.from(new Set(PORTFOLIO_PROJECTS.map(item => item.category))).sort();
    return (
    <PageLayout>
      {/* MOBILE HERO - Full Screen Image Background with Text Overlay */}
      <section className="md:hidden relative w-full h-screen overflow-hidden bg-background">
        {/* Background Image */}
        <Image
          src="/images/casualphoto.jpg"
          alt="OneRod Creatives Portfolio Showcase"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        
        {/* Dark Gradient Overlay - for text readability using theme colors */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/60 to-background/20" />

        {/* Content Overlay - positioned at bottom */}
        <div className="absolute inset-0 flex flex-col justify-end px-6 pb-20 z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="h1-hero text-white leading-tight"
              style={{ color: 'rgb(245, 241, 232)' }}
            >
              Turning Moments Into <span className="text-primary italic">Timeless</span> Stories
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="body-text text-white/85 leading-relaxed max-w-sm"
            >
              Every story deserves to be told beautifully. We capture life's most meaningful moments with creativity, passion, and an eye for every detail.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col gap-3 pt-4"
            >
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-8 text-xs font-bold uppercase tracking-wider w-full"
              >
                <Link href="#gallery" className="inline-flex items-center justify-center gap-2">
                  <span>Explore Our Work</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/40 text-white hover:bg-white/10 h-12 px-8 text-xs font-bold uppercase tracking-wider w-full"
              >
                <Link href="/videos" className="inline-flex items-center justify-center gap-2">
                  <Play className="h-4 w-4" />
                  <span>Watch Showreel</span>
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* TABLET & DESKTOP HERO - Two Column Layout */}
      <section className="hidden md:block relative bg-background overflow-hidden">
        {/* Background gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/30 z-0" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center py-14 md:py-20 lg:py-28 min-h-auto md:min-h-[580px] lg:min-h-screen">
            {/* Left: Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5"
            >

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.15 }}
                className="h1-hero leading-[1.05]"
              >
                Turning Moments Into <span className="text-primary italic">Timeless</span> Stories
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="body-text text-muted-foreground max-w-lg"
              >
                Every story deserves to be told beautifully. We capture life's most meaningful moments with creativity, passion, and an eye for every detail.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.25 }}
                className="flex flex-col sm:flex-row gap-4 pt-0"
              >
                <Button
                  asChild
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-8 text-sm font-bold uppercase tracking-widest transition-all duration-300"
                >
                  <Link href="#gallery" className="inline-flex items-center gap-2">
                    <span>Explore Our Work</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="h-14 px-8 text-sm font-bold uppercase tracking-widest border-primary/30 text-foreground hover:bg-primary/10 transition-all duration-300"
                >
                  <Link href="/videos" className="inline-flex items-center gap-2">
                    <Play className="h-4 w-4" />
                    <span>Watch Showreel</span>
                  </Link>
                </Button>
              </motion.div>

    
            </motion.div>

            {/* Right: Visual Showcase */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-[500px] md:h-[600px] rounded-2xl overflow-hidden"
            >
              {/* Featured image showcase */}
              <Image
                src="/images/casualphoto.jpg"
                alt="OneRod Creatives Portfolio Showcase"
                fill
                className="object-cover rounded-2xl"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              
              {/* Overlay gradient for text readability - using theme background */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent rounded-2xl" />

  
            </motion.div>
          </div>
        </div>

      </section>

      {/* Gallery Section */}
      <section className="py-16 relative" id="gallery">
        <div className="container mx-auto px-6">
          <PortfolioGallery items={PORTFOLIO_PROJECTS as any} categories={categories} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 relative">
        <div className="container mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="max-w-2xl mx-auto">
            <h2 className="h2-serif mb-4">Ready to Bring Your Vision to Life?</h2>
            <p className="body-text text-muted-foreground mb-6">Let's create something amazing together.</p>
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-10 text-sm font-bold uppercase tracking-widest">
              <Link href="/book">Schedule Now</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
