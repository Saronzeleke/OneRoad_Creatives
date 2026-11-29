'use client';

import { PageLayout } from '@/components/layout/page-layout';
import { Mail, Phone, MapPin, Clock, ArrowRight, AlertCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import Link from 'next/link';
import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const contactDetails = [
    {
      icon: Mail,
      title: 'Email',
      value: 'oneroadfilms1@gmail.com',
      href: 'mailto:oneroadfilms1@gmail.com',
      description: "Response within 24 hours.",
    },
    {
      icon: Phone,
      title: 'Phone',
      value: '+251 9 31 15 38 13',
      href: 'tel:+251931153813',
      description: 'Quick consultations for urgent inquiries.',
    },
    {
      icon: MapPin,
      title: 'Studio Location',
      value: 'Addis Ababa, Ethiopia',
      href: null,
      description: 'In-person consultations and studio visits.',
    },
    {
      icon: Clock,
      title: 'Business Hours',
      value: 'Available 24/7',
      href: null,
      description: "Whenever you need us.",
    },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } catch (error) {
      setSubmitStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'An error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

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
              Tell us about your project. We're here to help bring your creative vision to life.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-32 bg-muted">
        <div className="container mx-auto px-6">
          <div className="grid gap-8 lg:gap-16 lg:grid-cols-2">
            {/* Contact Form - Simplified */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-8">
                <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-3">Send us a Message</h2>
                <p className="text-muted-foreground">Just the essentials. We'll handle the rest.</p>
              </div>

              <Card className="border-border bg-card">
                <CardContent className="p-6 md:p-8">
                  {submitStatus === 'success' ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-8"
                    >
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-4">
                        <ArrowRight className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">Message Received</h3>
                      <p className="text-sm text-muted-foreground">We'll get back to you within 24 hours.</p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                      <div>
                        <Label htmlFor="name" className="font-semibold text-foreground mb-2 block">
                          Your Name <span className="text-primary">*</span>
                        </Label>
                        <Input
                          id="name"
                          name="name"
                          placeholder="Amanuel"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          disabled={isSubmitting}
                          className="border-border bg-input text-foreground"
                        />
                      </div>

                      <div>
                        <Label htmlFor="email" className="font-semibold text-foreground mb-2 block">
                          Email <span className="text-primary">*</span>
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="you@example.com"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          disabled={isSubmitting}
                          className="border-border bg-input text-foreground"
                        />
                      </div>

                      <div>
                        <Label htmlFor="message" className="font-semibold text-foreground mb-2 block">
                          Tell Us About Your Project <span className="text-primary">*</span>
                        </Label>
                        <Textarea
                          id="message"
                          name="message"
                          placeholder="What do you have in mind? Wedding, brand content, event coverage, something else?"
                          value={formData.message}
                          onChange={handleInputChange}
                          required
                          disabled={isSubmitting}
                          rows={5}
                          className="border-border bg-input text-foreground resize-none"
                        />
                      </div>

                      {submitStatus === 'error' && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg flex gap-3"
                        >
                          <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                          <p className="text-sm text-destructive">{errorMessage}</p>
                        </motion.div>
                      )}

                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-11 font-semibold uppercase tracking-wide"
                      >
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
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
            <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
              Whether you have a specific project in mind or want to explore possibilities, let's start a conversation.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-10 text-sm font-bold uppercase tracking-widest"
            >
              <Link href="/book">Start Your Project</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
