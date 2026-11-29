'use client';

import { PageLayout } from '@/components/layout/page-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ArrowRight, Check, CheckCircle, Zap, Users, Heart, CreditCard } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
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
      name: 'Starter',
      serviceName: 'Starter',
      duration: '2-4 hours',
      description: 'Perfect for portraits, headshots, and small projects',
      color: 'from-blue-500 to-blue-600',
      badge: 'Includes Photos',
      deliverables: [
        '2-4 hours of photography',
        '50+ edited digital photos',
        'Digital delivery (cloud link)',
        'Basic retouching included',
        'Usage rights included',
      ],
      notIncluded: ['Prints', 'Video content', 'Same-day delivery'],
    },
    {
      id: 'professional',
      name: 'Professional',
      serviceName: 'Professional',
      duration: '6-8 hours',
      description: 'Ideal for weddings, events, and important moments',
      color: 'from-purple-500 to-purple-600',
      badge: 'Includes Video & Photos',
      deliverables: [
        '6-8 hours of photography',
        '150+ edited digital photos',
        'Video highlights reel (2-3 min)',
        'Advanced retouching',
        'Private gallery + cloud download',
        'One revision round',
        'Commercial usage rights',
      ],
      notIncluded: ['Physical album', 'Travel outside 30-mile radius'],
      featured: true,
    },
    {
      id: 'premium',
      name: 'Premium',
      serviceName: 'Premium',
      duration: 'Full day',
      description: 'Complete coverage with video and premium deliverables',
      color: 'from-amber-500 to-amber-600',
      badge: 'Includes Album & Video',
      deliverables: [
        '10+ hours full day coverage',
        '300+ edited digital photos',
        'Professional video highlights (5-7 min)',
        'Behind-the-scenes content',
        'Premium photo album (20 pages)',
        'Luxury album + digital files',
        'Unlimited revisions',
        'Commercial + resale rights',
        'Second photographer included',
        'Priority support',
      ],
      notIncluded: [],
    },
  ];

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
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mx-auto max-w-2xl text-center"
          >
            <div className="mb-6 flex justify-center">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <CheckCircle className="h-8 w-8 text-primary" />
              </div>
            </div>
            <h1 className="mb-4 text-4xl font-bold text-foreground">Booking Request Received!</h1>
            <p className="mb-8 text-lg text-muted-foreground leading-relaxed">
              Thank you for choosing OneRod Creatives. We've received your booking inquiry and will review your project details. Our team will be in touch within 24 hours to confirm availability and discuss your vision.
            </p>
            <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-10 text-sm font-bold uppercase tracking-widest">
              <a href="/">Return Home</a>
            </Button>
          </motion.div>
        </div>
      </PageLayout>
    );
  }

  const selectedPackageData = packages.find((p) => p.id === selectedPackage);

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10 text-center max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="label-pill mb-6 inline-flex">Transparent Pricing</span>
            <h1 className="mb-6 text-5xl font-bold tracking-tight text-foreground md:text-7xl text-balance leading-[1.1]">
              Book Your <span className="text-gradient">Perfect Shoot</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Choose the package that fits your vision. Clear pricing. Professional deliverables. No surprises.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Trust Elements Section */}
      {!selectedPackage && (
        <section className="py-20 bg-gradient-to-b from-background to-muted">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {/* Happy Clients */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <Users className="h-7 w-7 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">40+ Happy Clients</h3>
                <p className="text-muted-foreground">
                  Trusted by couples, businesses, and creators worldwide.
                </p>
              </motion.div>

              {/* Satisfaction Guaranteed */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-center"
              >
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <Heart className="h-7 w-7 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">Satisfaction Guaranteed</h3>
                <p className="text-muted-foreground">
                  We're committed to delivering exceptional results every time.
                </p>
              </motion.div>

              {/* Flexible Payment */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-center"
              >
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <CreditCard className="h-7 w-7 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">Flexible Payment Terms</h3>
                <p className="text-muted-foreground">
                  Payment plans available to suit your budget.
                </p>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* Pricing Packages */}
      {!selectedPackage ? (
        <section className="py-32 bg-muted">
          <div className="container mx-auto px-6">
            {pricingError && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8 p-4 bg-destructive/10 border border-destructive/30 rounded-lg text-destructive text-sm max-w-4xl mx-auto"
              >
                {pricingError}
              </motion.div>
            )}

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {packages.map((pkg, idx) => {
                const price = pricing[pkg.serviceName];
                return (
                  <motion.div
                    key={pkg.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card
                      className={`border-2 h-full flex flex-col transition-all hover:shadow-lg ${
                        pkg.featured ? 'border-primary shadow-lg md:scale-105' : 'border-border'
                      }`}
                    >
                      {pkg.featured && (
                        <div
                          className={`bg-gradient-to-r ${pkg.color} text-white px-4 py-2 text-center text-sm font-bold flex items-center justify-center gap-1`}
                        >
                          <Zap className="h-4 w-4" />
                          Most Popular
                        </div>
                      )}
                      <CardContent className="p-8 flex flex-col flex-grow">
                        <h3 className="text-2xl font-semibold text-foreground mb-2">{pkg.name}</h3>
                        <p className="text-muted-foreground mb-6 text-sm">{pkg.description}</p>

                        {/* Badge */}
                        <div className="mb-6">
                          <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                            {pkg.badge}
                          </span>
                        </div>

                        {/* Price */}
                        <div className="mb-8">
                          {pricingLoading ? (
                            <div className="h-10 bg-muted rounded animate-pulse" />
                          ) : price ? (
                            <>
                              <div className="text-4xl font-bold text-foreground">${price.toLocaleString()}</div>
                              <div className="text-sm text-muted-foreground mt-1">{pkg.duration}</div>
                            </>
                          ) : (
                            <div className="text-lg text-muted-foreground">Contact for pricing</div>
                          )}
                        </div>

                        {/* Deliverables */}
                        <div className="space-y-3 mb-8 flex-grow">
                          <div className="font-semibold text-foreground mb-4">What's Included:</div>
                          {pkg.deliverables.map((item, i) => (
                            <div key={i} className="flex items-start gap-3">
                              <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                              <span className="text-sm text-foreground">{item}</span>
                            </div>
                          ))}

                          {pkg.notIncluded.length > 0 && (
                            <>
                              <div className="font-semibold text-foreground mt-6 mb-3">Not Included:</div>
                              {pkg.notIncluded.map((item, i) => (
                                <div key={i} className="flex items-start gap-3 opacity-60">
                                  <div className="h-5 w-5 border border-muted-foreground rounded flex-shrink-0 mt-0.5" />
                                  <span className="text-sm text-muted-foreground">{item}</span>
                                </div>
                              ))}
                            </>
                          )}
                        </div>

                        <Button
                          onClick={() => {
                            setSelectedPackage(pkg.id as 'starter' | 'professional' | 'premium');
                            setCurrentStep(1);
                            setFormErrors({});
                          }}
                          className={`w-full h-12 font-semibold ${
                            pkg.featured
                              ? 'bg-primary hover:bg-primary/90 text-primary-foreground'
                              : 'bg-secondary hover:bg-secondary/90 text-secondary-foreground'
                          }`}
                        >
                          Choose {pkg.name}
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>

            {/* Custom Inquiry */}
            <div className="mt-16 text-center">
              <Card className="border-dashed border-2 border-border bg-transparent max-w-2xl mx-auto">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold text-foreground mb-3">Need a Custom Package?</h3>
                  <p className="text-muted-foreground mb-6">
                    Have a unique project in mind? We offer custom packages tailored to your specific needs.
                  </p>
                  <Button
                    onClick={() => {
                      setSelectedPackage('professional');
                      setCurrentStep(1);
                      setFormErrors({});
                    }}
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary/5"
                  >
                    Contact Us for Custom Quote
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      ) : (
        // Booking Form Section
        <section className="py-32 bg-muted">
          <div className="container mx-auto px-6">
            <div className="mx-auto max-w-3xl">
              {/* Step Indicator */}
              <div className="flex justify-between items-center mb-12 px-2">
                {[1, 2, 3, 4, 5].map((step) => (
                  <div key={step} className="flex items-center flex-1">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all flex-shrink-0 ${
                        currentStep >= step
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted-foreground/20 text-muted-foreground'
                      }`}
                      role="img"
                      aria-label={`Step ${step} ${currentStep >= step ? 'completed' : ''}`}
                      aria-current={currentStep === step ? 'step' : undefined}
                    >
                      {step}
                    </div>
                    {step < 5 && (
                      <div
                        className={`h-1 flex-1 mx-1 md:mx-2 transition-all ${
                          currentStep > step ? 'bg-primary' : 'bg-muted-foreground/20'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                ))}
              </div>

              {/* Package Selection Summary */}
              <div className="mb-8 p-4 bg-primary/5 border border-primary/20 rounded-lg">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Selected Package</p>
                    <p className="text-lg sm:text-xl font-bold text-foreground">
                      {selectedPackageData?.name} - ${pricing[selectedPackageData?.serviceName || '']?.toLocaleString() || 'Loading...'}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSelectedPackage(null);
                      setCurrentStep(1);
                      setFormErrors({});
                    }}
                  >
                    Change
                  </Button>
                </div>
              </div>

              <Card className="border-border bg-card">
                <CardContent className="p-6 md:p-12">
                  <form onSubmit={handleSubmit} className="space-y-8" noValidate>
                    {/* Step 1: Your Information */}
                    {currentStep >= 1 && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="space-y-6"
                        role="region"
                        aria-label="Your information"
                      >
                        <div>
                          <h3 className="text-xl font-bold text-foreground mb-5 flex items-center gap-3">
                            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                              1
                            </span>
                            Your Information
                          </h3>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">
                          <div className="space-y-2">
                            <Label htmlFor="name" className="font-semibold text-foreground">
                              Full Name <span className="text-primary">*</span>
                            </Label>
                            <Input
                              id="name"
                              name="name"
                              required
                              aria-required="true"
                              aria-describedby={formErrors.name ? 'name-error' : undefined}
                              placeholder="Your full name"
                              value={formData.name}
                              onChange={handleInputChange}
                              disabled={isSubmitting}
                              className={`border-border bg-input text-foreground placeholder:text-muted-foreground ${
                                formErrors.name ? 'border-destructive focus:ring-destructive' : ''
                              }`}
                            />
                            {formErrors.name && (
                              <p id="name-error" className="text-xs text-destructive">
                                {formErrors.name}
                              </p>
                            )}
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="email" className="font-semibold text-foreground">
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
                              className={`border-border bg-input text-foreground placeholder:text-muted-foreground ${
                                formErrors.email ? 'border-destructive focus:ring-destructive' : ''
                              }`}
                            />
                            {formErrors.email && (
                              <p id="email-error" className="text-xs text-destructive">
                                {formErrors.email}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="phone" className="font-semibold text-foreground">
                            Phone <span className="text-primary">*</span>
                          </Label>
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            required
                            aria-required="true"
                            aria-describedby={formErrors.phone ? 'phone-error' : undefined}
                            placeholder="+251 93 115 3813"
                            value={formData.phone}
                            onChange={handleInputChange}
                            disabled={isSubmitting}
                            className={`border-border bg-input text-foreground placeholder:text-muted-foreground ${
                              formErrors.phone ? 'border-destructive focus:ring-destructive' : ''
                            }`}
                          />
                          {formErrors.phone && (
                            <p id="phone-error" className="text-xs text-destructive">
                              {formErrors.phone}
                            </p>
                          )}
                        </div>
                      </motion.div>
                    )}

                    {/* Step 2: Event Details */}
                    {currentStep >= 2 && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="space-y-6 pt-6 border-t border-border/50"
                        role="region"
                        aria-label="Event details"
                      >
                        <div>
                          <h3 className="text-xl font-bold text-foreground mb-5 flex items-center gap-3">
                            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                              2
                            </span>
                            Event Details
                          </h3>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="eventDate" className="font-semibold text-foreground">
                            Preferred Event Date <span className="text-primary">*</span>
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
                            className={`border-border bg-input text-foreground ${
                              formErrors.eventDate ? 'border-destructive focus:ring-destructive' : ''
                            }`}
                          />
                          {formErrors.eventDate && (
                            <p id="eventDate-error" className="text-xs text-destructive">
                              {formErrors.eventDate}
                            </p>
                          )}
                        </div>
                      </motion.div>
                    )}

                    {/* Step 3: Project Details */}
                    {currentStep >= 3 && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="space-y-6 pt-6 border-t border-border/50"
                        role="region"
                        aria-label="Project details"
                      >
                        <div>
                          <h3 className="text-xl font-bold text-foreground mb-5 flex items-center gap-3">
                            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                              3
                            </span>
                            Project Details
                          </h3>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="message" className="font-semibold text-foreground">
                            Tell us about your project <span className="text-primary">*</span>
                          </Label>
                          <Textarea
                            id="message"
                            name="message"
                            required
                            aria-required="true"
                            aria-describedby={formErrors.message ? 'message-error' : 'message-help'}
                            placeholder="Share your vision, style preferences, location, theme, and any special requests..."
                            rows={6}
                            value={formData.message}
                            onChange={handleInputChange}
                            disabled={isSubmitting}
                            className={`border-border bg-input text-foreground placeholder:text-muted-foreground resize-none ${
                              formErrors.message ? 'border-destructive focus:ring-destructive' : ''
                            }`}
                          />
                          {formErrors.message && (
                            <p id="message-error" className="text-xs text-destructive">
                              {formErrors.message}
                            </p>
                          )}
                          {!formErrors.message && (
                            <p id="message-help" className="text-xs text-muted-foreground">
                              The more details you provide, the better we can plan your shoot.
                            </p>
                          )}
                        </div>
                      </motion.div>
                    )}

                    {/* Step 4: Budget & Confirmation */}
                    {currentStep >= 4 && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="space-y-6 pt-6 border-t border-border/50"
                        role="region"
                        aria-label="Additional information"
                      >
                        <div>
                          <h3 className="text-xl font-bold text-foreground mb-5 flex items-center gap-3">
                            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                              4
                            </span>
                            Additional Info
                          </h3>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="budget" className="font-semibold text-foreground">
                            Budget (Optional)
                          </Label>
                          <Input
                            id="budget"
                            name="budget"
                            placeholder="e.g., $3,000 - $5,000"
                            value={formData.budget}
                            onChange={handleInputChange}
                            disabled={isSubmitting}
                            className="border-border bg-input text-foreground placeholder:text-muted-foreground"
                          />
                          <p className="text-xs text-muted-foreground">
                            Help us tailor recommendations to your needs.
                          </p>
                        </div>
                      </motion.div>
                    )}

                    {/* Step 5: Review & Submit */}
                    {currentStep >= 5 && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="space-y-6 pt-6 border-t border-border/50"
                        role="region"
                        aria-label="Review and confirm"
                      >
                        <div>
                          <h3 className="text-xl font-bold text-foreground mb-5 flex items-center gap-3">
                            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                              5
                            </span>
                            Review & Confirm
                          </h3>
                        </div>

                        <div className="bg-muted p-6 rounded-lg">
                          <p className="text-muted-foreground mb-4">
                            You're about to submit your booking inquiry for the{' '}
                            <strong>{selectedPackageData?.name}</strong> package (
                            ${pricing[selectedPackageData?.serviceName || '']?.toLocaleString() || 'Price pending'}). Our team will review your request and contact you
                            within 24 hours.
                          </p>
                          <p className="text-sm text-muted-foreground">
                            By submitting, you agree to our booking terms and privacy policy.
                          </p>
                        </div>
                      </motion.div>
                    )}

                    {/* Error Message */}
                    {submitStatus === 'error' && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="rounded-md bg-destructive/10 border border-destructive/30 p-4 text-sm text-destructive"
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
                          className="sm:flex-1 h-12"
                        >
                          ← Previous
                        </Button>
                      )}

                      {currentStep < 5 ? (
                        <Button
                          type="button"
                          onClick={handleNextStep}
                          className="sm:flex-1 bg-primary hover:bg-primary/90 h-12"
                        >
                          Next <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      ) : (
                        <Button
                          type="submit"
                          className="sm:flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-bold h-12 uppercase tracking-wide"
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
                              <ArrowRight className="h-5 w-5" />
                            </span>
                          )}
                        </Button>
                      )}
                    </motion.div>

                    <p className="text-xs text-center text-muted-foreground">
                      We respect your privacy. Your information will only be used to process your booking
                      request.
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      )}
    </PageLayout>
  );
}
