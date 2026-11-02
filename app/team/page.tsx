import { PageLayout } from '@/components/layout/page-layout';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, LinkIcon, Share2, Heart } from 'lucide-react';
import Image from 'next/image';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import type { Database } from '@/types/database';

type TeamMember = Database['public']['Tables']['team_members']['Row'];

async function getTeamMembers(): Promise<TeamMember[]> {
  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from('team_members')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true });

    if (error) {
      console.error('Error fetching team members:', error);
      return [];
    }

    return data || [];
  } catch (err) {
    console.error('Error:', err);
    return [];
  }
}

const placeholderTeamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Nathan Seyoum',
    role: 'Founder & Creative Director',
    bio: 'Visionary filmmaker with 12+ years in cinematic production. Nathan leads creative strategy and brings technical mastery to every project, specializing in visual storytelling.',
    photo_path: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    email: 'nathan@onerod.com',
    social_links: JSON.parse(
      JSON.stringify({
        linkedin: 'https://linkedin.com/in/nathan-seyoum',
        instagram: 'https://instagram.com',
      })
    ),
    sort_order: 0,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Yohannes Assefa',
    role: 'Lead Cinematographer',
    bio: 'Expert cinematographer with a distinctive eye for composition and lighting. Yohannes specializes in crafting cinematic narratives through video and brings emotion to every frame.',
    photo_path: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    email: 'yohannes@onerod.com',
    social_links: JSON.parse(
      JSON.stringify({
        instagram: 'https://instagram.com',
      })
    ),
    sort_order: 1,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'Lidna Kebede',
    role: 'Production Manager & Editor',
    bio: 'Meticulous production specialist ensuring precision at every stage. Lidna coordinates complex shoots, manages timelines, and leads post-production to deliver flawless final deliverables.',
    photo_path: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    email: 'lidna@onerod.com',
    social_links: JSON.parse(
      JSON.stringify({
        linkedin: 'https://linkedin.com/in/lidna-kebede',
      })
    ),
    sort_order: 2,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '4',
    name: 'Eliana Williams',
    role: 'Senior Photographer & Lighting Specialist',
    bio: 'Award-winning photographer with expertise in portrait and event photography. Eliana brings technical precision and creative vision, transforming light and shadow into captivating imagery.',
    photo_path: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    email: 'eliana@onerod.com',
    social_links: JSON.parse(
      JSON.stringify({
        instagram: 'https://instagram.com',
      })
    ),
    sort_order: 3,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

function getSocialIcon(platform: string) {
  switch (platform) {
    case 'linkedin':
      return LinkIcon;
    case 'twitter':
      return Share2;
    case 'instagram':
      return Heart;
    case 'email':
      return Mail;
    default:
      return Mail;
  }
}

export default async function TeamPage() {
  const teamMembers = await getTeamMembers();
  const displayTeam = teamMembers.length > 0 ? teamMembers : placeholderTeamMembers;

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10 text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="label-pill mb-6 inline-flex">Our Team</span>

            <h1 className="mb-6 text-5xl font-bold tracking-tight text-foreground md:text-7xl text-balance leading-[1.1]">
              The Creative <span className="text-gradient">Minds Behind</span> ONEROAD
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              A collective of award-winning photographers, cinematographers, and production specialists united by passion for visual excellence. We work as one team to bring your stories to life.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-32 relative bg-muted">
        <div className="container mx-auto px-6">
          <motion.div
            className="grid gap-10 md:gap-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {displayTeam.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group flex flex-col h-full"
              >
                {/* Photo Container */}
                <div className="relative aspect-square mb-6 rounded-xl overflow-hidden bg-muted border border-border group-hover:border-primary/50 transition-all duration-300 shadow-md group-hover:shadow-lg">
                  <Image
                    src={member.photo_path}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />

                  {/* Dark Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Social Links Overlay */}
                  {member.social_links && Object.values(member.social_links as Record<string, string>).some(url => url) && (
                    <div className="absolute bottom-0 left-0 right-0 p-4 flex gap-2 justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-3 group-hover:translate-y-0 bg-gradient-to-t from-black/80 to-transparent">
                      {Object.entries(member.social_links as Record<string, string>).map(
                        ([platform, url]) => {
                          if (!url) return null;
                          const Icon = getSocialIcon(platform);
                          return (
                            <a
                              key={platform}
                              href={url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2.5 rounded-lg bg-white/20 hover:bg-primary text-white backdrop-blur-sm transition-all duration-200 hover:scale-110"
                              title={platform.charAt(0).toUpperCase() + platform.slice(1)}
                              aria-label={`${member.name}'s ${platform}`}
                            >
                              <Icon className="h-4 w-4" />
                            </a>
                          );
                        }
                      )}
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 flex flex-col">
                  <h3 className="text-lg font-bold text-foreground mb-1 tracking-tight">{member.name}</h3>
                  <p className="text-sm font-semibold text-primary mb-3 tracking-wide uppercase">{member.role}</p>

                  {member.bio && (
                    <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">
                      {member.bio}
                    </p>
                  )}

                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
                    >
                      <Mail className="h-4 w-4" />
                      Get in Touch
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-background to-primary/5 pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground tracking-tight">
              Ready to Collaborate?
            </h2>
            <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
              Let's bring your creative vision to life. Connect with our team and discuss how we can make your project extraordinary.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 h-14 px-10">
                <Link href="/contact">Get in Touch</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-border hover:border-primary/50 h-14 px-10">
                <Link href="/portfolio">View Our Work</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
