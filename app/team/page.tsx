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
    role: 'CEO, Founder & Lead Cinematographer',
    bio: 'Visionary filmmaker with 10+ years of industry experience. Nathan brings creative direction and technical excellence to every project.',
    photo_path: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    email: 'nathan@onerod.com',
    social_links: JSON.parse(
      JSON.stringify({
        linkedin: 'https://linkedin.com',
        twitter: 'https://twitter.com',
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
    role: 'Creative Director & Visual Storyteller',
    bio: 'Passionate about crafting compelling visual narratives. Yohannes leads our creative vision across all video and photo projects.',
    photo_path: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    email: 'yohannes@onerod.com',
    social_links: JSON.parse(
      JSON.stringify({
        linkedin: 'https://linkedin.com',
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
    bio: 'Detail-oriented production specialist ensuring every project meets our high standards. Lidna coordinates shoots and leads post-production.',
    photo_path: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    email: 'lidna@onerod.com',
    social_links: JSON.parse(
      JSON.stringify({
        linkedin: 'https://linkedin.com',
        twitter: 'https://twitter.com',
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
    bio: 'Expert in portrait and event photography. Eliana\'s technical skill and creative eye bring magic to every frame.',
    photo_path: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    email: 'eliana@onerod.com',
    social_links: JSON.parse(
      JSON.stringify({
        linkedin: 'https://linkedin.com',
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
      <section className="relative py-40 overflow-hidden bg-[#050505]">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10 text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="label-pill bg-white/5 border-white/10 text-white mb-6 inline-flex">
              Meet The Crew
            </span>

            <h1 className="mb-6 text-5xl font-bold tracking-tight text-white md:text-7xl text-balance leading-[1.1]">
              The <span className="text-gradient">TEAM</span>
            </h1>

            <p className="text-lg text-white/60 leading-relaxed max-w-2xl mx-auto">
              The people who bring your stories to life. A collective of talented creators united by passion for excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-32 relative bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            className="grid gap-8 md:gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {displayTeam.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group flex flex-col h-full"
              >
                {/* Photo Container */}
                <div className="relative aspect-square mb-6 rounded-lg overflow-hidden bg-muted border border-border group-hover:border-primary/30 transition-colors duration-300">
                  <Image
                    src={member.photo_path}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Social Links Overlay */}
                  {member.social_links && (
                    <div className="absolute bottom-0 left-0 right-0 p-4 flex gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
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
                              className="p-2 rounded-full bg-white/20 hover:bg-primary text-white backdrop-blur-sm transition-colors"
                              title={platform}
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
                  <h3 className="text-lg font-bold text-foreground mb-1">{member.name}</h3>
                  <p className="text-sm font-semibold text-primary mb-2">{member.role}</p>

                  {member.bio && (
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                      {member.bio}
                    </p>
                  )}

                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      className="inline-flex items-center gap-2 text-xs font-medium text-primary hover:text-primary/80 transition-colors"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Contact
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden bg-[#050505]">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-primary/10 pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
              Let's Create Together
            </h2>
            <p className="text-white/60 text-lg mb-8 leading-relaxed">
              Ready to turn your vision into reality? Connect with our team and let's collaborate on your next project.
            </p>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
              <Link href="/contact">Book a Consultation</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
