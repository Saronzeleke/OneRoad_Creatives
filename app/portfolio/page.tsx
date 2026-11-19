'use client';

import { PageLayout } from '@/components/layout/page-layout';
import { PortfolioGallery } from '@/components/portfolio/portfolio-gallery';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Play, X, ZoomIn, AlertCircle, Film, Star } from 'lucide-react';

const PORTFOLIO_PROJECTS = [
  // TIER 1: COMMERCIAL & PRODUCT
  { id: 'b1', title: 'Chef Portrait', category: 'Commercial', description: 'Professional culinary portrait capturing personality and expertise', media_type: 'image' as const, image_path: '/images/chef.jpg', alt_text: 'Professional chef portrait in commercial kitchen setting', is_published: true, sort_order: 0, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'b2', title: 'Premium Product Showcase', category: 'Commercial', description: 'Luxury product photography with studio-quality lighting and composition', media_type: 'image' as const, image_path: '/images/lidna.webp', alt_text: 'Premium product photography showcase with professional lighting', is_published: true, sort_order: 1, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  
  // TIER 2: WEDDINGS
  { id: 'w1', title: 'Wedding Celebration', category: 'Weddings', description: 'Cinematic wedding documentary capturing raw emotion and unforgettable moments', media_type: 'video' as const, media_path: '/videos/wedd.mp4', image_path: '/images/Ortodox_wedding.webp', video_poster_path: '/images/Ortodox_wedding.webp', alt_text: 'Orthodox wedding ceremony with decorated altar and bride and groom', is_published: true, sort_order: 50, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w3', title: 'Orthodox Ceremony', category: 'Weddings', description: 'Traditional Orthodox wedding with sacred rituals and cultural significance', media_type: 'image' as const, image_path: '/images/musilm_wedding.jpg', alt_text: 'Traditional Orthodox wedding celebration with cultural ceremonies', is_published: true, sort_order: 51, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w4', title: 'Islamic Wedding', category: 'Weddings', description: 'Beautiful Islamic wedding celebration honoring tradition and love', media_type: 'video' as const, media_path: '/videos/musilm_wedding.mp4', image_path: '/images/musilm_wedding_cover.jpg', video_poster_path: '/images/musilm_wedding_cover.jpg', alt_text: 'Muslim wedding celebration with bride and groom in traditional attire', is_published: true, sort_order: 52, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w5', title: 'Wedding Reception', category: 'Weddings', description: 'Elegant reception coverage capturing joy, dancing, and celebration', media_type: 'video' as const, media_path: '/videos/muslim_weddin2.mp4', image_path: '/images/weddingflower.webp', video_poster_path: '/images/weddingflower.webp', alt_text: 'Wedding reception with decorated flowers and elegant table settings', is_published: true, sort_order: 53, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w6', title: 'Engagement Portrait', category: 'Weddings', description: 'Intimate engagement session capturing authentic connection and chemistry', media_type: 'image' as const, image_path: '/images/engegment.jpg', alt_text: 'Romantic engagement photo session with couple outdoors', is_published: true, sort_order: 54, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w7', title: 'Engagement Moment', category: 'Weddings', description: 'Candid engagement photography with natural light and genuine emotion', media_type: 'image' as const, image_path: '/images/engament1.jpg', alt_text: 'Professional engagement portrait with natural lighting', is_published: true, sort_order: 55, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w8', title: 'Engagement Session', category: 'Weddings', description: 'Professional engagement shoot showcasing couple in their element', media_type: 'image' as const, image_path: '/images/engeg2.jpg', alt_text: 'Engagement photography capturing couple in intimate moment', is_published: true, sort_order: 56, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w9', title: 'Pre-Wedding Portrait', category: 'Weddings', description: 'Timeless engagement portraiture with emotional depth and artistry', media_type: 'image' as const, image_path: '/images/engement3.jpg', alt_text: 'Engagement session showing emotional connection between couple', is_published: true, sort_order: 57, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'w10', title: 'Orthodox Celebration', category: 'Weddings', description: 'Complete Orthodox wedding documentation with ceremonial tradition', media_type: 'image' as const, image_path: '/images/ortodox_wedding2.webp', alt_text: 'Traditional Orthodox wedding with candlelit ceremony', is_published: true, sort_order: 58, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  
  // TIER 3: GRADUATION
  { id: 'e1', title: 'Graduation Celebration', category: 'Graduation', description: 'Cinematic graduation documentation capturing academic triumph and joy', media_type: 'video' as const, media_path: '/videos/graduation.mp4', image_path: '/images/graduate.webp', video_poster_path: '/images/graduate.webp', alt_text: 'Happy graduate in cap and gown celebrating academic achievement', is_published: true, sort_order: 10, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  
  // TIER 4: EVENTS & CELEBRATIONS
  { id: 'e2', title: 'Awards Ceremony', category: 'Events', description: 'Professional awards event with prestigious moments and recognition', media_type: 'image' as const, image_path: '/images/GUMA AWARD 20171.jpg', alt_text: 'GUMA Awards ceremony with stage lighting and audience', is_published: true, sort_order: 11, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e3', title: 'Award Presentations', category: 'Events', description: 'Celebration of achievement with dignified event coverage', media_type: 'image' as const, image_path: '/images/GUMA AWARD 20172.jpg', alt_text: 'Award winners on stage accepting recognition at GUMA ceremony', is_published: true, sort_order: 12, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e4', title: 'Gala Moments', category: 'Events', description: 'Elegant gala coverage capturing refined atmosphere and celebration', media_type: 'image' as const, image_path: '/images/gumaaward3.jpg', alt_text: 'GUMA Awards attendees celebrating award presentations', is_published: true, sort_order: 13, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e5', title: 'Formal Event', category: 'Events', description: 'Professional formal event documentation with premium aesthetic', media_type: 'image' as const, image_path: '/images/gummaaward4.jpg', alt_text: 'Professional event coverage of GUMA Awards ceremony', is_published: true, sort_order: 14, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e6', title: 'Festive Celebration', category: 'Events', description: 'Vibrant event photography capturing energy and atmosphere', media_type: 'image' as const, image_path: '/images/event.webp', alt_text: 'Professional event photography with festive atmosphere', is_published: true, sort_order: 15, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e7', title: 'Birthday Gala', category: 'Events', description: 'Sophisticated celebration documentation with personal warmth', media_type: 'image' as const, image_path: '/images/birthday.jpg', alt_text: 'Birthday party celebration with decorations and happy attendees', is_published: true, sort_order: 16, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e8', title: 'Elegant Gathering', category: 'Events', description: 'Upscale event with refined composition and professional coverage', media_type: 'image' as const, image_path: '/images/eppiney.webp', alt_text: 'Professional event documentation with crowd and stage lighting', is_published: true, sort_order: 17, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e9', title: 'Premium Event', category: 'Events', description: 'Luxury event coverage with cinematic quality and storytelling', media_type: 'image' as const, image_path: '/images/eppney2.webp', alt_text: 'Extended coverage of event with attendees and entertainment', is_published: true, sort_order: 18, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'e10', title: 'Corporate Gala', category: 'Events', description: 'Major corporate event with cinematic production quality', media_type: 'video' as const, media_path: '/videos/ACSIS HAILE GRAND RECAP.mp4', image_path: '/images/event2.webp', video_poster_path: '/images/event2.webp', alt_text: 'ACSIS Haile Grand corporate event with large audience', is_published: true, sort_order: 19, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  
  // EVENT PHOTOS FROM /public/images/Events/
  { id: 'evt-dsc-1', title: 'Event Documentation', category: 'Events', description: 'Professional event capture with attention to detail and ambiance', media_type: 'image' as const, image_path: '/images/Events/DSC00119.jpg', alt_text: 'Professional event photography with attendees and decorations', is_published: true, sort_order: 20, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-dsc-2', title: 'Event Candid', category: 'Events', description: 'Authentic event moment with genuine emotion and atmosphere', media_type: 'image' as const, image_path: '/images/Events/DSC00332.jpg', alt_text: 'Candid moment from professional event coverage', is_published: true, sort_order: 21, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-dsc-3', title: 'Professional Coverage', category: 'Events', description: 'Expert event photography with stage lighting and crowd dynamics', media_type: 'image' as const, image_path: '/images/Events/DSC00892.jpg', alt_text: 'Professional event documentation with stage and audience', is_published: true, sort_order: 22, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-dsc-4', title: 'Venue Coverage', category: 'Events', description: 'Complete venue documentation showcasing setup and atmosphere', media_type: 'image' as const, image_path: '/images/Events/DSC00924.jpg', alt_text: 'Event detail shot with professional lighting setup', is_published: true, sort_order: 23, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-dsc-5', title: 'Formal Event', category: 'Events', description: 'Sophisticated event documentation with professional precision', media_type: 'image' as const, image_path: '/images/Events/DSC00928.jpg', alt_text: 'Professional event photography with attendees in formal attire', is_published: true, sort_order: 24, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-1', title: 'Venue Setup', category: 'Events', description: 'Beautiful venue decoration and ambiance documentation', media_type: 'image' as const, image_path: '/images/Events/event1.jpg', alt_text: 'Event hall decorated with lighting and stage setup', is_published: true, sort_order: 25, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-2', title: 'Entertainment Moment', category: 'Events', description: 'Capture of live entertainment and audience engagement', media_type: 'image' as const, image_path: '/images/Events/event2.jpg', alt_text: 'Event moment with crowd and entertainment on stage', is_published: true, sort_order: 26, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-3', title: 'Decorated Space', category: 'Events', description: 'Event venue with elegant decorations and professional lighting', media_type: 'image' as const, image_path: '/images/Events/event3.jpg', alt_text: 'Professional event coverage with attendees and decorations', is_published: true, sort_order: 27, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-4', title: 'Candid Celebration', category: 'Events', description: 'Unguarded moments of celebration and genuine connection', media_type: 'image' as const, image_path: '/images/Events/event4.jpg', alt_text: 'Candid event photography capturing authentic moments', is_published: true, sort_order: 28, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-5', title: 'Stage Lighting', category: 'Events', description: 'Professional stage coverage with dramatic lighting effects', media_type: 'image' as const, image_path: '/images/Events/event5.jpg', alt_text: 'Event photography showing stage lighting and audience', is_published: true, sort_order: 29, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-6', title: 'Performance Capture', category: 'Events', description: 'Live performance documentation with cinematic quality', media_type: 'image' as const, image_path: '/images/Events/event6.jpg', alt_text: 'Professional event shot with performers and audience', is_published: true, sort_order: 30, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-7', title: 'Ceremonial Moment', category: 'Events', description: 'Sacred or ceremonial moment documented with reverence', media_type: 'image' as const, image_path: '/images/Events/event7.jpg', alt_text: 'Event documentation capturing ceremonial moment', is_published: true, sort_order: 31, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-8', title: 'Elegant Details', category: 'Events', description: 'Fine details and decorative elements with artistic composition', media_type: 'image' as const, image_path: '/images/Events/event8.jpg', alt_text: 'Professional event photography with decorative elements', is_published: true, sort_order: 32, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-9', title: 'Crowd Dynamics', category: 'Events', description: 'Energy and atmosphere of the crowd in celebration', media_type: 'image' as const, image_path: '/images/Events/event9.jpg', alt_text: 'Event photography capturing crowd and entertainment', is_published: true, sort_order: 33, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-10', title: 'Joy and Celebration', category: 'Events', description: 'Authentic moments of happiness and community celebration', media_type: 'image' as const, image_path: '/images/Events/event10.jpg', alt_text: 'Candid event photography with attendees in celebration', is_published: true, sort_order: 34, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-11', title: 'Professional Stage', category: 'Events', description: 'Professional stage setup with premium lighting and composition', media_type: 'image' as const, image_path: '/images/Events/event11.jpg', alt_text: 'Professional event photography with stage and lighting setup', is_published: true, sort_order: 35, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-12', title: 'Venue Elegance', category: 'Events', description: 'Showcasing elegant venue design and thoughtful decorations', media_type: 'image' as const, image_path: '/images/Events/event12.jpg', alt_text: 'Event coverage showing detailed decorations and setting', is_published: true, sort_order: 36, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'evt-13', title: 'Event Atmosphere', category: 'Events', description: 'Capturing the overall mood, ambiance and vibe of the event', media_type: 'image' as const, image_path: '/images/Events/event13.jpg', alt_text: 'Event documentation with audience and stage elements', is_published: true, sort_order: 37, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  
  // TIER 5: CULTURAL
  { id: 'c1', title: 'Cultural Celebration', category: 'Cultural', description: 'Vibrant traditional celebration with cultural authenticity and spirit', media_type: 'video' as const, media_path: '/videos/ashenda.mp4', image_path: '/images/ashenda.jpg', video_poster_path: '/images/ashenda.jpg', alt_text: 'Ashenda traditional Ethiopian celebration with dancers in colorful attire', is_published: true, sort_order: 60, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'c2', title: 'Traditional Festival', category: 'Cultural', description: 'Complete cultural festival documentation with artistic flair', media_type: 'image' as const, image_path: '/images/ashenda2.jpg', alt_text: 'Extended Ashenda cultural celebration documentation', is_published: true, sort_order: 61, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'c3', title: 'Sacred Ceremony', category: 'Cultural', description: 'Reverent documentation of traditional sacred ritual and spirituality', media_type: 'video' as const, media_path: '/videos/Melse.mp4', image_path: '/images/mels_cover.webp', video_poster_path: '/images/mels_cover.webp', alt_text: 'Melse traditional Ethiopian ceremony with ceremonial preparations', is_published: true, sort_order: 62, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'c4', title: 'Traditional Heritage', category: 'Cultural', description: 'Preservation of cultural heritage through artistic photography', media_type: 'image' as const, image_path: '/images/melse1.webp', alt_text: 'Melse ceremony with participants in traditional Ethiopian clothing', is_published: true, sort_order: 63, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'c5', title: 'Heritage Documentation', category: 'Cultural', description: 'Complete cultural ceremony coverage with respectful artistry', media_type: 'image' as const, image_path: '/images/melse2.webp', alt_text: 'Extended documentation of Melse traditional ceremony', is_published: true, sort_order: 64, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'c6', title: 'Cultural Performance', category: 'Cultural', description: 'Dynamic capture of traditional performance and cultural expression', media_type: 'video' as const, media_path: '/videos/shmglna.mp4', image_path: '/images/shmglna.jpg', video_poster_path: '/images/shmglna.jpg', alt_text: 'Shmglna cultural celebration with traditional performers', is_published: true, sort_order: 65, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'c7', title: 'Festival Energy', category: 'Cultural', description: 'Spirited cultural festival with vibrant atmosphere and community', media_type: 'image' as const, image_path: '/images/shmglna (2).jpg', alt_text: 'Extended Shmglna cultural event with crowd celebration', is_published: true, sort_order: 66, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'c8', title: 'Spiritual Ritual', category: 'Cultural', description: 'Sacred baptism ceremony with spiritual depth and reverence', media_type: 'video' as const, media_path: '/videos/baptzing.mp4', image_path: '/images/baptz1.webp', video_poster_path: '/images/baptz1.webp', alt_text: 'Sacred baptism ceremony with religious ritual and gathering', is_published: true, sort_order: 67, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'c9', title: 'Ceremony Coverage', category: 'Cultural', description: 'Comprehensive spiritual ceremony documentation with artistry', media_type: 'image' as const, image_path: '/images/baptz2.webp', alt_text: 'Extended baptism ceremony documentation with participants', is_published: true, sort_order: 68, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  
  // TIER 6: MUSIC
  { id: 'm1', title: 'Music Production', category: 'Music', description: 'Professional music video production with cinematic vision', media_type: 'image' as const, image_path: '/images/musiclip1.jpg', alt_text: 'Music video production with professional lighting setup', is_published: true, sort_order: 70, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'm2', title: 'Behind The Scenes', category: 'Music', description: 'Behind-the-scenes music production with creative energy', media_type: 'image' as const, image_path: '/images/musiclip2.jpg', alt_text: 'Behind the scenes music production photography', is_published: true, sort_order: 71, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'm3', title: 'Live Concert', category: 'Music', description: 'Live concert performance capturing stage presence and energy', media_type: 'image' as const, image_path: '/images/Hana tekele concert.jpg', alt_text: 'Hana Tekele live concert performance with stage lighting', is_published: true, sort_order: 72, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'm4', title: 'Performance Moment', category: 'Music', description: 'Live performance with artist connection and audience engagement', media_type: 'image' as const, image_path: '/images/Hana tekele concert (1).jpg', alt_text: 'Hana Tekele live performance with audience engagement', is_published: true, sort_order: 73, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  
  // TIER 7: LIFESTYLE
  { id: 'l1', title: 'Lifestyle Moment', category: 'Lifestyle', description: 'Candid lifestyle photography capturing authentic everyday beauty', media_type: 'image' as const, image_path: '/images/casualphoto.jpg', alt_text: 'Casual lifestyle photography capturing everyday moments', is_published: true, sort_order: 74, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'l2', title: 'Natural Living', category: 'Lifestyle', description: 'Lifestyle documentation with natural light and genuine emotion', media_type: 'image' as const, image_path: '/images/casualphoto2.jpg', alt_text: 'Extended lifestyle photography with natural lighting', is_published: true, sort_order: 75, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'l3', title: 'Urban Lifestyle', category: 'Lifestyle', description: 'Contemporary urban lifestyle with modern aesthetic and vibrancy', media_type: 'image' as const, image_path: '/images/lifestyle1.jpg', alt_text: 'Urban lifestyle photography in modern setting', is_published: true, sort_order: 76, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'l4', title: 'Authentic Moments', category: 'Lifestyle', description: 'Real moments of connection and genuine human emotion', media_type: 'image' as const, image_path: '/images/lifestyle2.jpg', alt_text: 'Authentic lifestyle moments capturing genuine emotions', is_published: true, sort_order: 77, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'l5', title: 'Travel & Adventure', category: 'Lifestyle', description: 'Travel photography capturing beautiful destinations and wanderlust', media_type: 'image' as const, image_path: '/images/vaccation.jpg', alt_text: 'Travel vacation photography capturing beautiful destination moments', is_published: true, sort_order: 78, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  
  // TIER 8: PORTRAIT & PROFESSIONAL
  { id: 'p1', title: 'Professional Portrait', category: 'Portrait', description: 'Studio portrait with professional lighting and polished presentation', media_type: 'image' as const, image_path: '/images/photoshoot.webp', alt_text: 'Professional headshot portrait in studio lighting', is_published: true, sort_order: 80, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  // { id: 'p2', title: 'Executive Headshot', category: 'Portrait', description: 'Professional corporate portrait with confident presence and polish', media_type: 'image' as const, image_path: '/images/engeg2.jpg', alt_text: 'Professional portrait photography with studio setup', is_published: true, sort_order: 81, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  
  // TIER 9: PREMIUM FILMS
  { id: 's1', title: 'Professional Showreel', category: 'Films', description: 'Curated best work highlights showcasing creative excellence', media_type: 'video' as const, media_path: '/videos/SOCIAL MEDIAL VIDEOS/1tesh t.mp4', image_path: '', video_poster_path: '/videos/SOCIAL MEDIAL VIDEOS/1tesh_cover.png', alt_text: 'Professional videography showreel with best creative work', is_published: true, sort_order: 90, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 's2', title: 'Award-Winning Film', category: 'Films', description: 'Festival award-winning short film with artistic vision and craft', media_type: 'image' as const, image_path: '/images/short film award winning IEFTA FILM FESTIVAL.JPG', alt_text: 'Award-winning short film certificate from IEFTA Film Festival', is_published: true, sort_order: 91, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 's3', title: 'Premium Content', category: 'Films', description: 'High-quality video content with production excellence', media_type: 'video' as const, media_path: '/videos/back.mp4', image_path: '', video_poster_path: '/videos/SOCIAL MEDIAL VIDEOS/1_cover.png', alt_text: 'Professional video production content', is_published: true, sort_order: 92, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
];

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.05, delayChildren: 0.1 } } };
const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const descriptionVariants = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

export default function PortfolioPage() {
  const categories = Array.from(new Set(PORTFOLIO_PROJECTS.map(item => item.category))).sort();
  
  // Get featured projects (weddings and major videos)
  const featuredProject = PORTFOLIO_PROJECTS.find(p => p.id === 'w1'); // Wedding Celebration video

  return (
    <PageLayout>
      {/* Hero Section */}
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

      {/* Featured Project Hero */}
      {featuredProject && (
        <section className="py-20 relative overflow-hidden">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-8 text-center"
            >
              <span className="label-pill inline-flex mb-4">Featured Masterpiece</span>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-3">
                {featuredProject.title}
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                {featuredProject.description}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="group relative overflow-hidden rounded-2xl aspect-video bg-black shadow-2xl cursor-pointer"
            >
              {/* Featured video poster - Ensure it displays */}
              {featuredProject.video_poster_path && (
                <Image
                  src={featuredProject.video_poster_path}
                  alt={featuredProject.title}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105 absolute inset-0 w-full h-full"
                  priority
                  sizes="100vw"
                />
              )}

              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Premium play button - Distinctive + prominent */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center z-10"
                whileHover={{ scale: 1.15 }}
              >
                <motion.div
                  className="relative"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                >
                  {/* Outer glow ring */}
                  <div className="absolute inset-0 rounded-full bg-primary/30 blur-xl scale-125 group-hover:scale-150 transition-transform duration-300" />
                  
                  {/* Main button */}
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/95 border-2 border-white/30 backdrop-blur-sm shadow-2xl transition-all duration-300 group-hover:scale-125 group-hover:border-white/60">
                    <Play className="h-10 w-10 text-white fill-white ml-1.5" />
                  </div>
                </motion.div>
              </motion.div>

              {/* Premium film badge */}
              <div className="absolute top-8 right-8 z-20 px-5 py-3 bg-black/70 backdrop-blur-lg border border-primary/50 rounded-full">
                <span className="text-xs font-bold text-white uppercase tracking-widest">Premium Film</span>
              </div>

              {/* Bottom premium info */}
              <div className="absolute bottom-0 left-0 right-0 p-10 z-20 bg-gradient-to-t from-black/98 via-black/80 to-transparent">
                <h3 className="text-3xl font-bold text-white mb-3">{featuredProject.title}</h3>
                <p className="text-white/85 text-base mb-8 max-w-3xl leading-relaxed">
                  {featuredProject.description}
                </p>
                <motion.div whileHover={{ x: 4 }} className="inline-block">
                  <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase tracking-wider">
                    <Link href="#gallery">See All Work</Link>
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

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
