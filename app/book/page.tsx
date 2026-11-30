'use client';

import { PageLayout } from '@/components/layout/page-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ArrowRight, CheckCircle } from 'lucide-react';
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
  const [errorMessage, setErrorMessage] = useState('');
  const [currentStep, setCurrentStep] = useState(1);
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [csrfToken, setCsrfToken] = useState('');
  const [pricing, setPricing] = useState<Record<string, number>>({});
  const [pricingLoading, setPricingLoading] = useState(true);
  const [pricingError, setPricingError] = useState('');
  const formSectionRef = useRef<HTMLDivElement>(null);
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

  const packages = [
    {
      id: 'starter',
      name: 'Essential',
      serviceName: 'Starter',
      tagline: 'Shoot & Deliver',
      description: 'Perfect for intimate sessions and essential coverage with professional quality.',
      color: 'from-blue-500 to-blue-600',
      badge: 'Photography',
      deliverables: [
        'Professional edited collection',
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
      description: 'Comprehensive coverage combining photography and video for complete storytelling.',
      color: 'from-purple-500 to-purple-600',
      badge: 'Photography & Video',
      deliverables: [
        'Extended photo coverage',
        'Cinematic video production',
        'Professional color grading',
        'Secure online gallery',
        'Two revision rounds',
        'Commercial licensing',
        'Multi-location access',
      ],
      notIncluded: ['Physical album', 'Extended travel logistics'],
      featured: true,
    },
    {
      id: 'premium',
      name: 'Luxury',
      serviceName: 'Premium',
      tagline: 'Collaborate & Create',
      description: 'Complete creative partnership with dedicated team for your most important projects.',
      color: 'from-amber-500 to-amber-600',
      badge: 'Full Production',
      deliverables: [
        'Comprehensive photo coverage',
        'Full-scale video production',
        'Behind-the-scenes documentation',
        'Complete digital archive',
        'Unlimited revisions',
        'Dedicated creative team',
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

    if (step === 2) {
      if (!formData.eventDate) {
        errors.eventDate = 'Preferred date is required';
      } else {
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

    if (step === 3) {
      if (!formData.message.trim()) errors.message = 'Please tell us about your project';
      else if (formData.message.length < 10) errors.message = 'Message must be at least 10 characters';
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
    
    if (!validateStep(currentStep)) {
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
        <div className="container mx-auto px-6 py-32">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="mx-auto max-w-2xl text-center"
          >
            <motion.div
              className="mb-8 flex justify-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, duration: 0.4, type: 'spring', stiffness: 100 }}
            >
              <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-primary/5 shadow-lg">
                <motion.div
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 360 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                >
                  <CheckCircle className="h-10 w-10 text-primary" />
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <h1 className="mb-4 text-5xl font-bold text-foreground">Booking Request Received!</h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <p className="mb-10 text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto">
                Thank you for choosing OneRod Creatives. We've received your booking inquiry and will review your project details carefully. Our team will be in touch within 24 hours to confirm availability and discuss your vision.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <Button
                asChild
                className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-10 text-sm font-bold uppercase tracking-widest transition-all hover:shadow-lg active:scale-95"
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

            <motion.div
              className="mt-12 p-6 rounded-lg bg-primary/5 border border-primary/10"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              <p className="text-xs text-muted-foreground">
                Check your email for confirmation. If you don't see it, check your spam folder or contact us at oneroadfilms1@gmail.com
              </p>
            </motion.div>
          </motion.div>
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
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-background pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10 text-center max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="label-pill mb-6 inline-flex">Transparent Pricing</span>
            <h1 className="mb-6 text-5xl font-bold tracking-tight text-foreground md:text-7xl text-balance leading-[1.1]">
              Book Your <span className="text-gradient">Moments</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Choose the experience that matches your vision. Fair pricing. Exceptional results. Direct communication.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Packages */}
      {!selectedPackage ? (
        <section className="py-20 bg-muted">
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
                Choose Your <span className="text-gradient">Perfect Package</span>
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
          className="py-16 bg-gradient-to-b from-muted to-background"
        >
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-3xl">
              {/* Step Indicator */}
              <div className="flex justify-between items-center mb-12 px-2">
                {[1, 2, 3, 4, 5].map((step) => (
                  <div key={step} className="flex items-center flex-1">
                    <motion.div
                      animate={{
                        scale: currentStep >= step ? 1 : 0.9,
                      }}
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all flex-shrink-0 ${
                        currentStep >= step
                          ? 'bg-primary text-primary-foreground shadow-md'
                          : 'bg-muted-foreground/20 text-muted-foreground'
                      }`}
                      role="img"
                      aria-label={`Step ${step} ${currentStep >= step ? 'completed' : ''}`}
                      aria-current={currentStep === step ? 'step' : undefined}
                    >
                      {step}
                    </motion.div>
                    {step < 5 && (
                      <motion.div
                        animate={{
                          backgroundColor: currentStep > step ? 'var(--primary)' : 'var(--muted-foreground-20)',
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
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-xs font-semibold hover:bg-primary/10"
                  >
                    Change Package
                  </Button>
                </div>
              </motion.div>

              <Card className="border-border bg-card shadow-lg">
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
                            <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-3">
                              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                                1
                              </span>
                              Your Details
                            </h3>
                          </div>

                          <div className="grid gap-4 md:grid-cols-2">
                            <div className="space-y-2">
                              <Label htmlFor="name" className="font-semibold text-foreground text-sm">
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
                              <Label htmlFor="email" className="font-semibold text-foreground text-sm">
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
                          className="space-y-6 pt-6 border-t border-border/50"
                          role="region"
                          aria-label="Event details"
                        >
                          <div>
                            <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-3">
                              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                                2
                              </span>
                              Your Vision
                            </h3>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="eventDate" className="font-semibold text-foreground text-sm">
                              Preferred Date <span className="text-primary">*</span>
                            </Label>
                            <Input
                              id="eventDate"
                              name="eventDate"
                              type="date"
                              required
                              aria-required="true"
                              aria-describedby={formErrors.eventDate ? 'eventDate-error' : undefined}
                              value={formData.eventDate}
                              onChange={handleInputChange}
                              disabled={isSubmitting}
                              className={`border-border bg-input text-foreground focus:border-primary focus:ring-1 focus:ring-primary/30 ${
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
                          className="space-y-6 pt-6 border-t border-border/50"
                          role="region"
                          aria-label="Project details"
                        >
                          <div>
                            <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-3">
                              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                                3
                              </span>
                              Your Story
                            </h3>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="message" className="font-semibold text-foreground text-sm">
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
                              className={`border-border bg-input text-foreground placeholder:text-muted-foreground resize-none focus:border-primary focus:ring-1 focus:ring-primary/30 ${
                                formErrors.message ? 'border-destructive focus:ring-destructive/30 focus:border-destructive' : ''
                              }`}
                            />
                            {formErrors.message && (
                              <p id="message-error" className="text-xs text-destructive font-medium">
                                {formErrors.message}
                              </p>
                            )}
                            {!formErrors.message && (
                              <p id="message-help" className="text-xs text-muted-foreground">
                                The more detail, the better we plan your shoot.
                              </p>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Step 4: Budget & Confirmation */}
                    <AnimatePresence mode="wait">
                      {currentStep >= 4 && (
                        <motion.div
                          key="step4"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3 }}
                          className="space-y-6 pt-6 border-t border-border/50"
                          role="region"
                          aria-label="Additional information"
                        >
                          <div>
                            <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-3">
                              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                                4
                              </span>
                              Budget & Notes
                            </h3>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="budget" className="font-semibold text-foreground text-sm">
                              Budget (Optional)
                            </Label>
                            <Input
                              id="budget"
                              name="budget"
                              placeholder="e.g., $3,000 - $5,000"
                              value={formData.budget}
                              onChange={handleInputChange}
                              disabled={isSubmitting}
                              className="border-border bg-input text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary/30"
                            />
                            <p className="text-xs text-muted-foreground">
                              This helps us align with your expectations.
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Step 5: Review & Submit */}
                    <AnimatePresence mode="wait">
                      {currentStep >= 5 && (
                        <motion.div
                          key="step5"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3 }}
                          className="space-y-6 pt-6 border-t border-border/50"
                          role="region"
                          aria-label="Review and confirm"
                        >
                          <div>
                            <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-3">
                              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                                5
                              </span>
                              Confirm & Send
                            </h3>
                          </div>

                          <div className="bg-muted p-5 rounded-lg border border-border/50">
                            <p className="text-foreground font-medium mb-3 text-sm">
                              You're submitting your booking inquiry for the{' '}
                              <span className="text-primary font-bold">{selectedPackageData?.name}</span> package
                              {pricing[selectedPackageData?.serviceName || ''] && (
                                <> (<span className="text-primary">${pricing[selectedPackageData?.serviceName || '']?.toLocaleString()}</span>)</>
                              )}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Our team will review your project details and contact you within 24 hours.
                            </p>
                          </div>
                        </motion.div>
                      )}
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
                    <motion.div className="pt-6 border-t border-border/50 flex gap-3 flex-col sm:flex-row">
                      {currentStep > 1 && (
                        <Button
                          type="button"
                          onClick={() => setCurrentStep(currentStep - 1)}
                          variant="outline"
                          className="sm:flex-1 h-11 font-semibold"
                        >
                          ← Previous
                        </Button>
                      )}

                      {currentStep < 5 ? (
                        <Button
                          type="button"
                          onClick={handleNextStep}
                          className="sm:flex-1 bg-primary hover:bg-primary/90 h-11 font-semibold"
                        >
                          Next <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      ) : (
                        <Button
                          type="submit"
                          className="sm:flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-bold h-11 uppercase tracking-wide text-sm"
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
                              Confirm Booking Request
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
