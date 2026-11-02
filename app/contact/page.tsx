'use client';

import { PageLayout } from '@/components/layout/page-layout';
import { ContactForm } from '@/components/contact/contact-form';
import { Mail, Phone, MapPin, Clock, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function ContactPage() {
  const contactDetails = [
    {
      icon: Mail,
      title: 'Email',
      value: 'amanuelendashaw75@gmail.com',
      href: 'mailto:amanuelendashaw75@gmail.com',
      description: 'Send us an email and we'll respond within 24 hours.',
    },
    {
      icon: Phone,
      title: 'Phone',
      value: '+251 93 115 3813',
      href: 'tel:+251931153813',
      description: 'Call us for urgent inquiries or quick consultations.',
    },
    {
      icon: MapPin,
      title: 'Studio Location',
      value: 'Addis Ababa, Ethiopia',
      href: null,
      description: 'Meet us at our studio for in-person consultations and walkthroughs.',
    },
    {
      icon: Clock,
      title: 'Business Hours',
      value: 'Available 24/7',
      href: null,
      description: 'We're here whenever you need us for your creative projects.',
    },
  ];

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-background pointer-events-none" />
        
        <div className="container mx-auto px-6 relative z-10 text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="label-pill mb-6 inline-flex">Get in Touch</span>
            <h1 className="mb-6 text-5xl font-bold tracking-tight text-foreground md:text-7xl text-balance leading-[1.1]">
              Let's Talk About <span className="text-gradient">Your Project</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Have a project in mind? Questions about our services? We're here to help bring your creative vision to life. Reach out through any channel that works best for you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-32 bg-muted">
        <div className="container mx-auto px-6">
          <div className="grid gap-8 lg:gap-16 lg:grid-cols-2">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-6">
                <h2 className="text-3xl font-bold text-foreground mb-2">Send us a Message</h2>
                <p className="text-muted-foreground">Fill out the form below and we'll get back to you shortly.</p>
              </div>
              <ContactForm />
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <h2 className="text-3xl font-bold text-foreground mb-8">Contact Information</h2>
              
              {contactDetails.map((detail, index) => {
                const Icon = detail.icon;
                return (
                  <motion.div
                    key={detail.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                  >
                    <Card className="border-border bg-card hover:border-primary/50 hover:shadow-lg transition-all duration-300 group cursor-pointer">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                            <Icon className="h-6 w-6 text-primary" strokeWidth={1.5} />
                          </div>
                          <div className="flex-1">
                            <h3 className="mb-1 font-semibold text-foreground text-lg">{detail.title}</h3>
                            {detail.href ? (
                              <a
                                href={detail.href}
                                className="text-primary font-medium hover:underline mb-2 inline-block transition-colors"
                              >
                                {detail.value}
                              </a>
                            ) : (
                              <p className="text-foreground font-medium mb-2">{detail.value}</p>
                            )}
                            <p className="text-sm text-muted-foreground">{detail.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}

              {/* Quick Links */}
              <div className="pt-8 border-t border-border/50">
                <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
                <div className="space-y-3">
                  <Button
                    asChild
                    variant="outline"
                    className="w-full justify-start border-border hover:border-primary/50"
                  >
                    <Link href="/book">
                      Book a Session
                      <ArrowRight className="ml-auto h-4 w-4" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="w-full justify-start border-border hover:border-primary/50"
                  >
                    <Link href="/portfolio">
                      View Portfolio
                      <ArrowRight className="ml-auto h-4 w-4" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="w-full justify-start border-border hover:border-primary/50"
                  >
                    <Link href="/services">
                      Our Services
                      <ArrowRight className="ml-auto h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 text-center max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Create Something Extraordinary?</h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Whether you have a specific project in mind or just want to explore possibilities, we're excited to hear from you. Let's start a conversation.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Link href="/book">Start Your Project</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
