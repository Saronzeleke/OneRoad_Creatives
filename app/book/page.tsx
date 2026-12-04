'use client';

import Image from 'next/image';
import { PageLayout } from '@/components/layout/page-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ArrowRight, CheckCircle, Mail, Headphones, Calendar, Play, Heart, Share2, Share } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookingFormSchema, validateBookingForm } from '@/lib/utils/validation';

interface FormErrors {
  [key: string]: string;
}

interface PricingData {
  service_name: string;
  base_price: number;
  display_label: string;
}

export default function BookPage() {
  const [selectedPackage, setSelectedPackage] = useState<'starter' | 'professional' | 'premium' | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submittedEmail, setSubmittedEmail] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [currentStep, setCurrentStep] = useState(1);
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [csrfToken, setCsrfToken] = useState('');
  const [pricing, setPricing] = useState<Record<string, number>>({});
  const [pricingLoading, setPricingLoading] = useState(true);
  const [pricingError, setPricingError] = useState('');
  const formSectionRef = useRef<HTMLDivElement>(null);
  const successSectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    eventDate: '',
    budget: '',
  });

  // Fetch CSRF token and pricing on component mount
  useEffect(() => {
    const fetchCsrfToken = async () => {
      try {
        const response = await fetch('/api/csrf-token');
        if (response.ok) {
          const data = await response.json();
          setCsrfToken(data.token);
        }
      } catch (error) {
        console.warn('Failed to fetch CSRF token:', error);
      }
    };

    const fetchPricing = async () => {
      setPricingLoading(true);
      setPricingError('');
      try {
        const response = await fetch('/api/pricing');
        if (!response.ok) {
          throw new Error('Failed to fetch pricing');
        }
        const data = await response.json();
        if (data.success && data.data) {
          const priceMap: Record<string, number> = {};
          data.data.forEach((item: PricingData) => {
            priceMap[item.service_name] = item.base_price;
          });
          setPricing(priceMap);
        }
      } catch (error) {
        console.error('Error fetching pricing:', error);
        setPricingError('Unable to load pricing. Please try again later.');
      } finally {
        setPricingLoading(false);
      }
    };

    fetchCsrfToken();
    fetchPricing();
  }, []);

  // Auto-scroll to success section when success page appears
  useEffect(() => {
    if (submitStatus === 'success' && successSectionRef.current) {
      setTimeout(() => {
        successSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 300);
    }
  }, [submitStatus]);

  const packages = [
    {
      id: 'starter',
      name: 'Essential',
      serviceName: 'Starter',
      tagline: 'Shoot & Deliver',
      // description: 'Perfect for intimate sessions and essential coverage with professional quality.',
      color: 'from-blue-500 to-blue-600',
      badge: 'Photography',
      deliverables: [
        'edited collection',
        'Color correction & retouching',
        'Full commercial rights',
        'On-location expertise',
      ],
      notIncluded: ['Video production', 'Multi-day coverage', 'Physical deliverables'],
    },
    {
      id: 'professional',
      name: 'Premium',
      serviceName: 'Professional',
      tagline: 'Capture & Craft',
      // description: 'Comprehensive coverage combining photography and video for complete storytelling.',
      color: 'from-purple-500 to-purple-600',
      badge: 'Photography & Video',
      deliverables: [
        'Extended photo coverage',
        'Cinematic video production',
        'Professional color grading',
        'Two revision rounds',
        'Multi-location access',
      ],
      notIncluded: ['Extended travel logistics'],
      featured: true,
    },
    {
      id: 'premium',
      name: 'Luxury',
      serviceName: 'Premium',
      tagline: 'Collaborate & Create',
      // description: 'Complete creative partnership with dedicated team for your most important projects.',
      color: 'from-amber-500 to-amber-600',
      badge: 'Full Production',
      deliverables: [
        'Comprehensive photo coverage',
        'Full-scale video production',
        'Behind-the-scenes documentation',
        'Unlimited revisions',
        'Priority scheduling',
        'Multi-location coordination',
        'Complete travel arrangement',
      ],
      notIncluded: [],
    },
  ];

  const renderPackageCard = (pkg: any, idx: number) => {
    const price = pricing[pkg.serviceName];
    const displayedItems = pkg.deliverables.slice(0, 4);
    const remainingCount = pkg.deliverables.length - displayedItems.length;

    return (
      <div className="relative h-full">
        {/* Featured Badge */}
        {pkg.featured && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="absolute -top-5 left-0 right-0 z-20 flex justify-center"
          >
            <span className="inline-flex items-center bg-primary text-primary-foreground text-[10px] sm:text-xs font-bold uppercase tracking-[0.18em] px-4 py-1.5 rounded-t-md">
              Most Popular
            </span>
          </motion.div>
        )}

        <Card
          className={`
            relative flex h-full min-h-[340px] flex-col overflow-hidden
            bg-card transition-all duration-300
            ${
              pkg.featured
                ? 'border-2 border-primary shadow-xl shadow-primary/10'
                : 'border border-border/60 hover:border-primary/50 hover:shadow-lg'
            }
          `}
        >
          <CardContent className="flex flex-1 flex-col p-5 md:p-6">
            {/* Package Title */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
              className="min-h-[42px]"
            >
              <h3 className="text-xl font-bold tracking-tight text-foreground">
                {pkg.name}
              </h3>
              <p className="mt-0.5 text-xs font-semibold tracking-wide text-primary">
                {pkg.tagline}
              </p>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 + 0.05, duration: 0.4 }}
              className="mt-2 min-h-[40px] text-xs leading-snug text-muted-foreground"
            >
              {pkg.description}
            </motion.p>

            {/* Service Badge */}
            <div className="mt-2 flex min-h-[26px] items-start">
              <span
                className={`
                  inline-flex items-center rounded-sm border px-2.5 py-0.5
                  text-[11px] font-semibold tracking-wide
                  ${
                    pkg.featured
                      ? 'border-primary/40 bg-primary/10 text-primary'
                      : 'border-border bg-muted/50 text-muted-foreground'
                  }
                `}
              >
                {pkg.badge}
              </span>
            </div>

            {/* Price */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 + 0.1, duration: 0.4 }}
              className="mt-2.5 flex min-h-[50px] flex-col justify-end border-b border-border/50 pb-2.5"
            >
              {price != null ? (
                <>
                  <span className="text-2xl font-bold tracking-tight text-foreground">
                    ${price.toLocaleString()}
                  </span>
                  <span className="mt-0.5 text-xs text-muted-foreground">
                    Starting investment
                  </span>
                </>
              ) : (
                <span className="text-sm font-medium text-muted-foreground">
                  Contact for pricing
                </span>
              )}
            </motion.div>

            {/* Deliverables */}
            <div className="mt-3 flex-1">
              <h4 className="mb-2 text-xs font-bold uppercase tracking-[0.12em] text-foreground">
                Included
              </h4>
              <ul className="space-y-1.5">
                {displayedItems.map((item: string, i: number) => (
                  <li
                    key={`${pkg.id}-${i}`}
                    className="flex items-start gap-2 text-xs leading-snug text-foreground/80"
                  >
                    <span className="mt-0.5 shrink-0 text-primary">
                      <CheckCircle className="h-3.5 w-3.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {remainingCount > 0 && (
                <p className="mt-2 text-xs font-medium text-primary/80">
                  + {remainingCount} more included
                </p>
              )}
            </div>

            {/* Selection Button */}
            <motion.div
              className="mt-5"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                type="button"
                onClick={() =>
                  handlePackageSelect(
                    pkg.id as 'starter' | 'professional' | 'premium'
                  )
                }
                className={`
                  h-10 w-full rounded-md font-bold uppercase tracking-wider
                  transition-all duration-300 text-sm
                  ${
                    pkg.featured
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-md shadow-primary/15'
                      : 'border border-primary/60 bg-transparent text-primary hover:bg-primary hover:text-primary-foreground'
                  }
                `}
              >
                Select Package
                <ArrowRight className="ml-2 h-3.5 w-3.5" />
              </Button>
            </motion.div>
          </CardContent>
        </Card>
      </div>
    );
  };

  const validateStep = (step: number): boolean => {
    const errors: FormErrors = {};

    // Step 1: Contact Information - STRICT validation
    if (step === 1) {
      const validation = validateBookingForm({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message || 'placeholder',
        package: selectedPackage || 'starter',
        eventDate: formData.eventDate || new Date().toISOString().split('T')[0],
      });

      if (!validation.success) {
        if (validation.errors?.name) errors.name = validation.errors.name;
        if (validation.errors?.email) errors.email = validation.errors.email;
        if (validation.errors?.phone) errors.phone = validation.errors.phone;
      }
    }

    // Step 2: Event Date
    if (step === 2) {
      if (!formData.eventDate) {
        errors.eventDate = 'Event date is required';
      } else {
        // Parse the date string (YYYY-MM-DD format from date input)
        const [year, month, day] = formData.eventDate.split('-').map(Number);
        const selectedDate = new Date(year, month - 1, day);
        
        // Get today's date at midnight
        const today = new Date();
        const todayDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        
        // Compare: selected date must be >= today
        if (selectedDate < todayDate) {
          errors.eventDate = 'Event date must be today or in the future';
        }

        const validation = validateBookingForm({
          name: formData.name || 'test',
          email: formData.email || 'test@test.com',
          phone: formData.phone || '+1234567890',
          message: formData.message || 'test',
          package: selectedPackage || 'starter',
          eventDate: formData.eventDate,
        });

        if (!validation.success && validation.errors?.eventDate) {
          errors.eventDate = validation.errors.eventDate;
        }
      }
    }

    // Step 3: Project Description 
    if (step === 3) {
      if (!formData.message.trim()) {
        errors.message = 'Project description is required';
      } else if (formData.message.length < 20) {
        errors.message = 'Please describe your project in at least 20 characters';
      } else if (formData.message.length > 1000) {
        errors.message = 'Project description must not exceed 1000 characters';
      }
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const handleNextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePackageSelect = (packageId: 'starter' | 'professional' | 'premium') => {
    setSelectedPackage(packageId);
    setCurrentStep(1);
    setFormErrors({});
    
    // Schedule smooth scroll to form after state updates
    setTimeout(() => {
      if (formSectionRef.current) {
        formSectionRef.current.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    }, 100);
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    
    // Ensure user is on final step (Step 3)
    if (currentStep !== 3) {
      setErrorMessage('Please complete all steps');
      return;
    }
    
    // Validate all three steps before submission
    if (!validateStep(1) || !validateStep(2) || !validateStep(3)) {
      return;
    }

    if (!selectedPackage) {
      setErrorMessage('Please select a package');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    const selectedPackageData = packages.find((p) => p.id === selectedPackage);
    const submitData = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      message: formData.message,
      package: selectedPackage,
      packageName: selectedPackageData?.name,
      packagePrice: pricing[selectedPackageData?.serviceName || ''],
      eventDate: formData.eventDate,
      budget: formData.budget,
    };

    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      
      if (csrfToken) {
        headers['x-csrf-token'] = csrfToken;
      }

      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers,
        body: JSON.stringify(submitData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to submit booking inquiry');
      }

      setSubmitStatus('success');
      setSubmittedEmail(formData.email);
      setFormData({ name: '', email: '', phone: '', message: '', eventDate: '', budget: '' });
      setSelectedPackage(null);
      setCurrentStep(1);
      setFormErrors({});
    } catch (error) {
      setSubmitStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'An error occurred');
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submitStatus === 'success') {
    return (
      <PageLayout>
        {/* Background overlay */}
        <div className="fixed inset-0 -z-10 bg-black pointer-events-none" />
        
        <div className="container mx-auto px-6 py-8 md:py-12" ref={successSectionRef}>
          {/* Side-by-side layout: 40% card, 60% image */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-3 sm:gap-4 items-stretch w-full lg:max-w-7xl lg:mx-auto">
            {/* LEFT SIDE: 2 of 5 cols = 40% */}
            <div className="lg:col-span-2">
            <motion.div
              className="rounded-2xl bg-gradient-to-br from-white/[0.08] via-white/[0.03] to-white/[0.01] backdrop-blur-xl p-6 sm:p-7 md:p-8 lg:p-10 shadow-2xl"
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.8, type: 'spring', stiffness: 50 }}
              whileHover={{ 
                boxShadow: '0 20px 60px rgba(245, 166, 35, 0.2)',
              }}
            >
              <div className="w-full">
              {/* Animated Gold Checkmark Circle */}
              <motion.div
                className="mb-8 flex justify-center"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.6, type: 'spring', stiffness: 80 }}
              >
                <div className="relative">
                  {/* Concentric circles - premium glow effect */}
                  <motion.div
                    className="absolute inset-0 rounded-full border border-primary/40"
                    style={{ width: '160px', height: '160px', top: '-20px', left: '-20px' }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  />
                  <motion.div
                    className="absolute inset-0 rounded-full border border-primary/20"
                    style={{ width: '200px', height: '200px', top: '-40px', left: '-40px' }}
                    animate={{ rotate: -360 }}
                    transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                  />
                  
                  {/* Main checkmark circle */}
                  <div className="relative inline-flex h-20 w-20 sm:h-24 sm:w-24 md:h-28 md:w-28 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-primary/5 backdrop-blur-sm">
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 0.4, duration: 0.7, type: 'spring', stiffness: 120 }}
                    >
                      <CheckCircle className="h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 text-primary" strokeWidth={1.5} />
                    </motion.div>
                  </div>
                </div>
              </motion.div>

              {/* Headline*/}
              <motion.div
                className="mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-3">
                  Your Booking is{' '}
                  <span className="text-primary">Confirmed!</span>
                </h1>
              </motion.div>

              {/* Confirmation Email */}
              <motion.div
                className="mb-6 rounded-lg bg-gradient-to-r from-primary/5 to-primary/[0.02] backdrop-blur-md p-4 ring-1 ring-primary/20"
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.6, duration: 0.5, type: 'spring', stiffness: 70 }}
                whileHover={{
                  boxShadow: '0 12px 32px rgba(245, 166, 35, 0.15)',
                }}
              >
                <p className="text-xs text-white/70 mb-1">
                  <span className="font-semibold text-primary">Confirmation sent to: </span>
                </p>
                <motion.p 
                  className="text-xs font-mono text-primary font-medium"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                >
                  {submittedEmail}
                </motion.p>
                <p className="text-xs text-white/50 mt-2">
                  Check your spam folder if you don't receive it
                </p>
              </motion.div>

              {/* Timeline Section - No borders */}
              <motion.div
                className="mb-8 rounded-xl bg-gradient-to-br from-white/[0.06] to-white/[0.02] backdrop-blur-md p-5 ring-1 ring-primary/15"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
              >

                {/* 3-Step Timeline with Cards */}
                <div className="space-y-3 border-t border-white/10 pt-5">
                  <div className="text-xs uppercase tracking-[0.15em] font-semibold text-primary mb-4">
                    What Happens Next
                  </div>
                  
                  <div className="space-y-3">
                    {/* Step 1: Card */}
                    <motion.div
                      className="rounded-lg bg-gradient-to-r from-white/[0.08] to-white/[0.01] backdrop-blur-md p-4 ring-1 ring-primary/15 hover:ring-primary/30 transition-all"
                      initial={{ opacity: 0, x: -30, scale: 0.95 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      transition={{ delay: 0.8, duration: 0.5, type: 'spring', stiffness: 70 }}
                      whileHover={{
                        y: -3,
                        boxShadow: '0 12px 32px rgba(245, 166, 35, 0.12)',
                      }}
                    >
                      <div className="flex gap-3 items-start">
                        <motion.div 
                          className="flex-shrink-0 h-9 w-9 rounded-full bg-primary/15 flex items-center justify-center"
                          whileHover={{ scale: 1.1, rotate: 5 }}
                        >
                          <Mail className="h-4 w-4 text-primary" />
                        </motion.div>
                        <div className="flex-1 min-w-0">
                          <motion.p 
                            className="font-semibold text-white text-xs mb-0.5"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.95, duration: 0.4 }}
                          >
                            We've received your request
                          </motion.p>
                          <motion.p 
                            className="text-xs text-white/60"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1.1, duration: 0.4 }}
                          >
                            Logged in our system
                          </motion.p>
                        </div>
                      </div>
                    </motion.div>

                    {/* Step 2 Card */}
                    <motion.div
                      className="rounded-lg bg-gradient-to-r from-white/[0.08] to-white/[0.01] backdrop-blur-md p-4 ring-1 ring-primary/15 hover:ring-primary/30 transition-all"
                      initial={{ opacity: 0, x: -30, scale: 0.95 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      transition={{ delay: 0.95, duration: 0.5, type: 'spring', stiffness: 70 }}
                      whileHover={{
                        y: -3,
                        boxShadow: '0 12px 32px rgba(245, 166, 35, 0.12)',
                      }}
                    >
                      <div className="flex gap-3 items-start">
                        <motion.div 
                          className="flex-shrink-0 h-9 w-9 rounded-full bg-primary/15 flex items-center justify-center"
                          whileHover={{ scale: 1.1, rotate: -5 }}
                        >
                          <Headphones className="h-4 w-4 text-primary" />
                        </motion.div>
                        <div className="flex-1 min-w-0">
                          <motion.p 
                            className="font-semibold text-white text-xs mb-0.5"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1.2, duration: 0.4 }}
                          >
                            Our team will review it
                          </motion.p>
                          <motion.p 
                            className="text-xs text-white/60"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1.35, duration: 0.4 }}
                          >
                            Analyzing details
                          </motion.p>
                        </div>
                      </div>
                    </motion.div>

                    {/* Step 3 Card */}
                    <motion.div
                      className="rounded-lg bg-gradient-to-r from-white/[0.08] to-white/[0.01] backdrop-blur-md p-4 ring-1 ring-primary/15 hover:ring-primary/30 transition-all"
                      initial={{ opacity: 0, x: -30, scale: 0.95 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      transition={{ delay: 1.1, duration: 0.5, type: 'spring', stiffness: 70 }}
                      whileHover={{
                        y: -3,
                        boxShadow: '0 12px 32px rgba(245, 166, 35, 0.12)',
                      }}
                    >
                      <div className="flex gap-3 items-start">
                        <motion.div 
                          className="flex-shrink-0 h-9 w-9 rounded-full bg-primary/15 flex items-center justify-center"
                          whileHover={{ scale: 1.1, rotate: 5 }}
                        >
                          <Calendar className="h-4 w-4 text-primary" />
                        </motion.div>
                        <div className="flex-1 min-w-0">
                          <motion.p 
                            className="font-semibold text-white text-xs mb-0.5"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1.45, duration: 0.4 }}
                          >
                            We'll get back to you soon
                          </motion.p>
                          <motion.p 
                            className="text-xs text-white/60"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1.6, duration: 0.4 }}
                          >
                            Within 24 hours
                          </motion.p>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                className="flex flex-col sm:flex-row gap-3 justify-start mb-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.25, duration: 0.6 }}
              >
                <Button
                  asChild
                  className="h-11 rounded-lg bg-primary px-10 text-xs font-semibold uppercase tracking-wider text-primary-foreground hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl"
                >
                  <motion.a
                    href="/portfolio"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Explore Our Portfolio
                  </motion.a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-11 rounded-lg bg-transparent px-10 text-xs font-semibold uppercase tracking-wider text-white hover:bg-primary/5 hover:text-primary transition-all ring-1 ring-primary/40 hover:ring-primary/60"
                >
                  <motion.a
                    href="/"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Return Home
                  </motion.a>
                </Button>
              </motion.div>

              {/* Footer Section  */}
              <motion.div
                className="border-t border-white/10 pt-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.75, duration: 0.6 }}
              >
               
              </motion.div>
              </div>
            </motion.div>
            </div>

            {/* hero RIGHT SIDE: 3 of 5 cols = 60% */}
            <div className="lg:col-span-3">
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ delay: 0.25, duration: 0.9, type: 'spring', stiffness: 40 }}
              whileHover={{
                y: -8,
                boxShadow: '0 30px 60px rgba(245, 166, 35, 0.2)',
                scale: 1.02
              }}
            >
              {/* Image with premium frame effect and strong dark overlay */}
              <div className="relative overflow-hidden rounded-2xl shadow-2xl h-72 sm:h-80 md:h-96 lg:h-full lg:min-h-[500px] ring-1 ring-primary/30">
                <motion.img
                  src="/images/camera.png"
                  alt="Premium camera equipment"
                  className="w-full h-full object-cover"
                  initial={{ scale: 1.15, filter: 'blur(15px)' }}
                  animate={{ scale: 1, filter: 'blur(0px)' }}
                  transition={{ delay: 0.35, duration: 1.2 }}
                  whileHover={{ scale: 1.05 }}
                />
                {/* Strong dark overlay */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/40 to-black/20 pointer-events-none"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                />
              </div>
            </motion.div>
            </div>
          </div>
        </div>
      </PageLayout>
    );
  }

  const selectedPackageData = packages.find((p) => p.id === selectedPackage);

  // Show loading skeleton if pricing not yet loaded
  if (pricingLoading && !selectedPackage) {
    return (
      <PageLayout>
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-card border border-border rounded-lg p-6 h-80 animate-pulse space-y-4">
                  <div className="h-6 bg-muted rounded w-24" />
                  <div className="h-4 bg-muted rounded w-32" />
                  <div className="h-10 bg-muted rounded w-20" />
                  <div className="space-y-2">
                    {[1, 2, 3].map((j) => (
                      <div key={j} className="h-3 bg-muted rounded w-full" />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      {/* Premium Editorial Booking Hero */}
      <section className="relative isolate overflow-hidden bg-[#101010] text-white">
        <div className="mx-auto grid min-h-[680px] max-w-[1440px] grid-cols-1 lg:min-h-[720px] lg:grid-cols-[1fr_0.9fr]">
          {/* Left: Editorial Content */}
          <div className="relative z-10 flex flex-col justify-center px-6 py-20 sm:px-12 lg:px-16 xl:px-24">
            {/* Label with animation - Clean, no lines */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-8 inline-block"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
                Begin Your Story
              </span>
            </motion.div>

            {/* Main Headline with line-by-line animation */}
            <div className="max-w-2xl font-serif text-5xl font-medium leading-[1.12] tracking-tight sm:text-6xl xl:text-7xl">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Every Moment
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.35 }}
              >
                Deserves to Be
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                <span className="italic text-primary">
                  Remembered.
                </span>
              </motion.div>
            </div>

            {/* Description with fade-in animation */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.65 }}
              className="mt-8 max-w-lg text-base leading-8 text-white/65 sm:text-lg"
            >
            </motion.p>

            {/* CTA Buttons with staggered animation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  asChild
                  className="h-12 rounded-lg bg-primary px-8 text-sm font-semibold uppercase tracking-wider text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  <a href="#packages">
                    Explore Packages
                    <ArrowRight className="ml-3 h-4 w-4" />
                  </a>
                </Button>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  asChild
                  variant="outline"
                  className="h-12 rounded-lg border-white/40 bg-transparent px-8 text-sm font-semibold uppercase tracking-wider text-white hover:border-primary hover:bg-primary/5 hover:text-primary transition-colors"
                >
                  <a href="/portfolio">
                    View Our Work
                  </a>
                </Button>
              </motion.div>
            </motion.div>

            {/* Service badges with animation */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.95 }}
              className="mt-16 flex items-center gap-4 border-t border-white/10 pt-6"
            >
              <span className="text-xs uppercase tracking-[0.2em] text-white/40">
                Photography
              </span>
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 1.05 }}
                className="h-1 w-1 rounded-full bg-primary"
              />
              <span className="text-xs uppercase tracking-[0.2em] text-white/40">
                Cinematic Films
              </span>
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 1.1 }}
                className="h-1 w-1 rounded-full bg-primary"
              />
              <span className="text-xs uppercase tracking-[0.2em] text-white/40">
                Creative Production
              </span>
            </motion.div>
          </div>

          {/* Right: Featured Photography with enhanced animation */}
          <motion.div
            initial={{ opacity: 0, scale: 1.08, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
            className="relative min-h-[420px] lg:min-h-full"
          >
            <Image
              src="/images/wedding.jpg"
              
              alt="Wedding photography by OneRod Creatives"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover object-center"
            />

            {/* Image Overlay Animation */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10 lg:bg-gradient-to-r lg:from-[#101010]/20 lg:via-transparent lg:to-transparent"
            />

            {/* Gold Accent with animation */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 1.2, type: 'spring', stiffness: 100 }}
              className="absolute bottom-8 right-8 hidden h-24 w-24 border-b border-r border-primary/70 lg:block"
            />
          </motion.div>
        </div>
      </section>

      {/* Pricing Packages */}
      {!selectedPackage ? (
        <section id="packages" className="py-20 bg-muted">
          <div className="container mx-auto px-6">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-14 max-w-2xl mx-auto"
            >
              <h1 className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-3">
               <span className="text-gradient label-pill mb-6 inline-flex">Our Packages</span> 
              </h1>
              <h3 className="text-4xl md:text-5xl font-black text-foreground mb-4">
                Choose Your <span className="text-gradient">loved  Package</span>
              </h3>
    
            </motion.div>

            {/* Package card's Layout */}
            <div className="mx-auto max-w-6xl px-0 md:px-2">
              <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-3 md:gap-6">
                {/* Essential */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ delay: 0.05, duration: 0.5 }}
                  className="h-full"
                >
                  {renderPackageCard(packages[0], 0)}
                </motion.div>

                {/* Premium - Featured Center */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ delay: 0.15, duration: 0.5 }}
                  className="h-full md:-translate-y-6"
                >
                  {renderPackageCard(packages[1], 1)}
                </motion.div>

                {/* Luxury */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ delay: 0.25, duration: 0.5 }}
                  className="h-full"
                >
                  {renderPackageCard(packages[2], 2)}
                </motion.div>
              </div>
            </div>

            {/* Custom Inquiry */}
            <div className="mt-16 text-center">
              <Card className="border-dashed border-2 border-border bg-transparent max-w-2xl mx-auto">
                <CardContent className="p-8">
                  <h3 className="text-lg font-bold text-foreground mb-2">Something Unique in Mind?</h3>
                  <p className="text-sm text-muted-foreground mb-6">
                    We specialize in custom productions tailored to your vision.
                  </p>
                  <Button
                    onClick={() => handlePackageSelect('professional')}
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary/5 font-medium"
                  >
                    Get a Custom Quote
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      ) : (
        <motion.section
          ref={formSectionRef}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="py-16 relative bg-black"
        >
          {/* Premium background layer */}
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-primary/5 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/3 via-transparent to-transparent pointer-events-none" />
          
          <div className="container mx-auto px-6 relative z-10">
            <div className="mx-auto max-w-3xl">
              {/* Step Indicator */}
              <div className="flex justify-between items-center mb-12 px-2">
                {[1, 2, 3].map((step) => (
                  <div key={step} className="flex items-center flex-1">
                    <motion.div
                      animate={{
                        scale: currentStep >= step ? 1 : 0.9,
                      }}
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all flex-shrink-0 ${
                        currentStep >= step
                          ? 'bg-primary text-primary-foreground shadow-lg'
                          : 'bg-white/10 text-white/50'
                      }`}
                      role="img"
                      aria-label={`Step ${step} ${currentStep >= step ? 'completed' : ''}`}
                      aria-current={currentStep === step ? 'step' : undefined}
                    >
                      {step}
                    </motion.div>
                    {step < 3 && (
                      <motion.div
                        animate={{
                          backgroundColor: currentStep > step ? 'var(--primary)' : 'rgba(255,255,255,0.1)',
                        }}
                        className={`h-1 flex-1 mx-1 md:mx-2 transition-all`}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                ))}
              </div>

              {/* Package Selection Summary */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8 p-4 bg-gradient-to-r from-primary/5 to-primary/10 border border-primary/20 rounded-lg"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-1">Selected Package</p>
                    <p className="text-lg font-bold text-foreground">
                      {selectedPackageData?.name}
                      {pricing[selectedPackageData?.serviceName || ''] && (
                        <> <span className="text-primary">${pricing[selectedPackageData?.serviceName || '']?.toLocaleString()}</span></>
                      )}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSelectedPackage(null);
                      setCurrentStep(1);
                      setFormErrors({});
                      const packagesSection = document.getElementById('packages');
                      if (packagesSection) {
                        packagesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }
                    }}
                    className="text-xs font-semibold hover:bg-primary/10"
                  >
                    Change Package
                  </Button>
                </div>
              </motion.div>

              <Card className="border-primary/30 bg-gradient-to-br from-white/[0.08] via-white/[0.04] to-black/20 backdrop-blur-lg shadow-2xl">
                <CardContent className="p-6 md:p-10">
                  <form onSubmit={handleSubmit} className="space-y-8" noValidate>
                    {/* Step 1: Your Information */}
                    <AnimatePresence mode="wait">
                      {currentStep >= 1 && (
                        <motion.div
                          key="step1"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3 }}
                          className="space-y-6"
                          role="region"
                          aria-label="Your information"
                        >
                          <div>
                            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-3">
                              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
                                1
                              </span>
                              Your Details
                            </h3>
                          </div>

                          <div className="grid gap-4 md:grid-cols-2">
                            <div className="space-y-2">
                              <Label htmlFor="name" className="font-semibold text-white text-sm">
                                Full Name <span className="text-primary">*</span>
                              </Label>
                              <Input
                                id="name"
                                name="name"
                                required
                                aria-required="true"
                                aria-describedby={formErrors.name ? 'name-error' : undefined}
                                placeholder="Your name"
                                value={formData.name}
                                onChange={handleInputChange}
                                disabled={isSubmitting}
                                className={`border-border bg-input text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary/30 ${
                                  formErrors.name ? 'border-destructive focus:ring-destructive/30 focus:border-destructive' : ''
                                }`}
                              />
                              {formErrors.name && (
                                <p id="name-error" className="text-xs text-destructive font-medium">
                                  {formErrors.name}
                                </p>
                              )}
                            </div>

                            <div className="space-y-2">
                              <Label htmlFor="email" className="font-semibold text-white text-sm">
                                Email Address <span className="text-primary">*</span>
                              </Label>
                              <Input
                                id="email"
                                name="email"
                                type="email"
                                required
                                aria-required="true"
                                aria-describedby={formErrors.email ? 'email-error' : undefined}
                                placeholder="your@email.com"
                                value={formData.email}
                                onChange={handleInputChange}
                                disabled={isSubmitting}
                                className={`border-border bg-input text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary/30 ${
                                  formErrors.email ? 'border-destructive focus:ring-destructive/30 focus:border-destructive' : ''
                                }`}
                              />
                              {formErrors.email && (
                                <p id="email-error" className="text-xs text-destructive font-medium">
                                  {formErrors.email}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="phone" className="font-semibold text-foreground text-sm">
                              Phone <span className="text-primary">*</span>
                            </Label>
                            <Input
                              id="phone"
                              name="phone"
                              type="tel"
                              required
                              aria-required="true"
                              aria-describedby={formErrors.phone ? 'phone-error' : undefined}
                              placeholder="+251 9XX XXX XXXX"
                              value={formData.phone}
                              onChange={handleInputChange}
                              disabled={isSubmitting}
                              className={`border-border bg-input text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary/30 ${
                                formErrors.phone ? 'border-destructive focus:ring-destructive/30 focus:border-destructive' : ''
                              }`}
                            />
                            {formErrors.phone && (
                              <p id="phone-error" className="text-xs text-destructive font-medium">
                                {formErrors.phone}
                              </p>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Step 2: Event Details */}
                    <AnimatePresence mode="wait">
                      {currentStep >= 2 && (
                        <motion.div
                          key="step2"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3 }}
                          className="space-y-6 pt-6 border-t border-primary/20"
                          role="region"
                          aria-label="Event details"
                        >
                          <div>
                            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-3">
                              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
                                2
                              </span>
                              Your Vision
                            </h3>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="eventDate" className="font-semibold text-white text-sm">
                              Preferred Date <span className="text-primary">*</span>
                            </Label>
                            <Input
                              id="eventDate"
                              name="eventDate"
                              type="date"
                              required
                              aria-required="true"
                              aria-describedby={formErrors.eventDate ? 'eventDate-error' : undefined}
                              min={new Date().toISOString().split('T')[0]}
                              value={formData.eventDate}
                              onChange={handleInputChange}
                              disabled={isSubmitting}
                              className={`border-primary/30 bg-white/5 text-white focus:border-primary focus:ring-1 focus:ring-primary/30 ${
                                formErrors.eventDate ? 'border-destructive focus:ring-destructive/30 focus:border-destructive' : ''
                              }`}
                            />
                            {formErrors.eventDate && (
                              <p id="eventDate-error" className="text-xs text-destructive font-medium">
                                {formErrors.eventDate}
                              </p>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Step 3: Project Details */}
                    <AnimatePresence mode="wait">
                      {currentStep >= 3 && (
                        <motion.div
                          key="step3"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3 }}
                          className="space-y-6 pt-6 border-t border-primary/20"
                          role="region"
                          aria-label="Project details"
                        >
                          <div>
                            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-3">
                              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
                                3
                              </span>
                              Your Story
                            </h3>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="message" className="font-semibold text-white text-sm">
                              Tell us about your project <span className="text-primary">*</span>
                            </Label>
                            <Textarea
                              id="message"
                              name="message"
                              required
                              aria-required="true"
                              aria-describedby={formErrors.message ? 'message-error' : 'message-help'}
                              placeholder="Share your vision, locations, style preferences, and any special details..."
                              rows={5}
                              value={formData.message}
                              onChange={handleInputChange}
                              disabled={isSubmitting}
                              className={`border-[#C6A15B]/30 bg-white/5 text-white placeholder:text-white/50 resize-none focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B]/30 ${
                                formErrors.message ? 'border-destructive focus:ring-destructive/30 focus:border-destructive' : ''
                              }`}
                            />
                            {formErrors.message && (
                              <p id="message-error" className="text-xs text-destructive font-medium">
                                {formErrors.message}
                              </p>
                            )}
                            {!formErrors.message && (
                              <p id="message-help" className="text-xs text-white/60">
                                The more detail, the better we plan your shoot.
                              </p>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Step 4: Budget & Confirmation */}
                    <AnimatePresence mode="wait">
                    </AnimatePresence>

                    {/* Error Message */}
                    {submitStatus === 'error' && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="rounded-md bg-destructive/10 border border-destructive/30 p-4 text-sm text-destructive font-medium"
                        role="alert"
                        aria-live="polite"
                      >
                        {errorMessage}
                      </motion.div>
                    )}

                    {/* Navigation Buttons */}
                    <motion.div className="pt-6 border-t border-primary/20 flex gap-3 flex-col sm:flex-row">
                      {currentStep > 1 && (
                        <Button
                          type="button"
                          onClick={() => setCurrentStep(currentStep - 1)}
                          variant="outline"
                          className="sm:flex-1 h-11 font-semibold border-primary/40 text-white hover:bg-white/5 hover:border-primary"
                        >
                          ← Previous
                        </Button>
                      )}

                      {currentStep < 3 ? (
                        <Button
                          type="button"
                          onClick={handleNextStep}
                          className="sm:flex-1 bg-primary hover:bg-primary/90 text-primary-foreground h-11 font-semibold transition-all"
                        >
                          Next <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      ) : (
                        <Button
                          type="submit"
                          className="sm:flex-1 h-12 rounded-lg bg-primary px-8 text-sm font-semibold uppercase tracking-wider text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-50"
                          disabled={isSubmitting}
                          aria-busy={isSubmitting}
                        >
                          {isSubmitting ? (
                            <span className="flex items-center gap-2">
                              <div className="h-4 w-4 rounded-full border-2 border-transparent border-t-current animate-spin" />
                              Submitting...
                            </span>
                          ) : (
                            <span className="flex items-center gap-2">
                              Submit Booking Request
                              <ArrowRight className="h-4 w-4" />
                            </span>
                          )}
                        </Button>
                      )}
                    </motion.div>

                    <p className="text-xs text-center text-muted-foreground">
                      We respect your privacy. Your information will only be used to process your booking request.
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.section>
      )}
    </PageLayout>
  );
}
