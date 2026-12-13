'use client';

import Image from 'next/image';
import { PageLayout } from '@/components/layout/page-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ArrowRight, CheckCircle, Mail, Headphones, Calendar } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COUNTRIES } from '@/lib/constants/countries';
import { validateBookingForm } from '@/lib/utils/validation';
import { useBookingForm } from '@/lib/hooks/useBookingForm';
import { BookingStep1 } from '@/components/booking/booking-step-1';
import { BookingStep2 } from '@/components/booking/booking-step-2';
import { BookingStep3 } from '@/components/booking/booking-step-3';
import { PackageSelector } from '@/components/booking/package-selector';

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
  const [submittedName, setSubmittedName] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [bookingReference, setBookingReference] = useState('');
  const [showToast, setShowToast] = useState(false);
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
    countryCode: 'ET',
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
                style={{
                  background: pkg.featured ? 'var(--primary)' : 'transparent',
                  color: pkg.featured ? 'var(--primary-foreground)' : 'var(--primary)',
                  border: '2px solid var(--primary)',
                  fontWeight: 'bold',
                  textTransform: 'uppercase',
                  letterSpacing: 'wider',
                  padding: '10px',
                  borderRadius: '6px',
                  fontSize: '14px',
                  transition: 'all 300ms',
                  cursor: 'pointer',
                }}
                className="h-10 w-full rounded-md"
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

  const getPhoneFormatHint = (countryCode: string): string => {
    const hints: Record<string, string> = {
      'ET': 'Format: 9 digits (e.g., 912345678)',
      'US': 'Format: 10 digits (e.g., 2025551234)',
      'GB': 'Format: 10 digits (e.g., 2071838750)',
      'CA': 'Format: 10 digits',
      'AU': 'Format: 9 digits',
      'DE': 'Format: 11 digits',
      'FR': 'Format: 9 digits',
      'IN': 'Format: 10 digits',
      'BR': 'Format: 11 digits',
      'MX': 'Format: 10 digits',
    };
    return hints[countryCode] || 'Enter without country code';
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
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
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
      countryCode: formData.countryCode || 'ET',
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
      setSubmittedName(formData.name);
      
      // Generate and show booking reference
      const ref = `BR${Date.now().toString().slice(-6)}`;
      setBookingReference(ref);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 5000);
      
      setFormData({ name: '', email: '', phone: '', countryCode: 'ET', message: '', eventDate: '', budget: '' });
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
        <div className="relative min-h-screen flex items-center justify-center px-6 py-14 sm:py-16 md:py-20" style={{ background: 'var(--background)', color: 'var(--foreground)' }} ref={successSectionRef}>
          <div className="absolute inset-0 opacity-50 pointer-events-none" style={{ background: `linear-gradient(135deg, var(--primary), var(--background))`, opacity: 0.03 }} />
          
          <motion.div
            className="w-full max-w-2xl relative z-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Checkmark Icon */}
            <motion.div
              className="mb-10 flex justify-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1, duration: 0.5, type: 'spring', stiffness: 100 }}
            >
              <div className="relative">
                <div className="absolute inset-0 rounded-full blur-2xl" style={{ width: '120px', height: '120px', background: 'var(--primary)', opacity: 0.1 }} />
                <div className="relative inline-flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full border-2" style={{ borderColor: 'var(--primary)', background: `linear-gradient(135deg, var(--card) 0%, var(--surface-highlight) 100%)`, boxShadow: `0 0 60px var(--primary)20` }}>
                  <CheckCircle className="h-11 w-11 sm:h-14 sm:w-14" style={{ color: 'var(--primary)' }} strokeWidth={1.2} />
                </div>
              </div>
            </motion.div>

            {/* Headline Section */}
            <motion.div
              className="mb-8 text-center"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <h1 className="h2-serif mb-2" style={{ color: 'var(--foreground)' }}>
                Thank you, <span className="text-transparent bg-clip-text" style={{ backgroundImage: `linear-gradient(to right, var(--primary), var(--primary))`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{submittedName}</span>!
              </h1>
              <p className="body-text" style={{ color: 'var(--muted-foreground)' }}>
                Your booking confirmation has been received
              </p>
            </motion.div>

            {/* Confirmation Email Card */}
            <motion.div
              className="mb-8 p-6 sm:p-7 rounded-xl backdrop-blur-xl border transition-all"
              style={{ background: `linear-gradient(135deg, var(--card) 0%, var(--surface-highlight) 100%)`, borderColor: 'var(--border)' }}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className="text-center">
                <p className="text-xs uppercase tracking-widest font-semibold mb-2" style={{ color: 'var(--primary)' }}>Confirmation Email</p>
                <p className="text-sm sm:text-base font-mono font-medium break-all mb-3" style={{ color: 'var(--primary)' }}>
                  {submittedEmail}
                </p>
                <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                  Check your spam folder if you don't see the email within a few minutes
                </p>
              </div>
            </motion.div>

            {/* What Happens Next Card */}
            <motion.div
              className="mb-8 p-6 sm:p-7 rounded-xl backdrop-blur-xl border transition-all"
              style={{ background: `linear-gradient(135deg, var(--card) 0%, var(--surface-highlight) 100%)`, borderColor: 'var(--border)' }}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className="mb-5">
                <h2 className="h4-sans mb-1" style={{ color: 'var(--foreground)' }}>What Happens Next</h2>
                <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>Here's the timeline for your booking</p>
              </div>
              
              <div className="space-y-4">
                {/* Step 1 */}
                <motion.div
                  className="flex gap-4 pb-4 border-b"
                  style={{ borderColor: 'var(--border)' }}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5, duration: 0.4 }}
                  whileHover={{ x: 5 }}
                >
                  <div className="flex-shrink-0 h-10 w-10 rounded-full border flex items-center justify-center" style={{ background: `var(--primary)15`, borderColor: 'var(--primary)' }}>
                    <Mail className="h-5 w-5" style={{ color: 'var(--primary)' }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold leading-tight" style={{ color: 'var(--foreground)' }}>We've received your request</p>
                    <p className="text-xs mt-1" style={{ color: 'var(--muted-foreground)' }}>Your booking is now logged in our system</p>
                  </div>
                </motion.div>

                {/* Step 2 */}
                <motion.div
                  className="flex gap-4 pb-4 border-b"
                  style={{ borderColor: 'var(--border)' }}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.55, duration: 0.4 }}
                  whileHover={{ x: 5 }}
                >
                  <div className="flex-shrink-0 h-10 w-10 rounded-full border flex items-center justify-center" style={{ background: `var(--primary)15`, borderColor: 'var(--primary)' }}>
                    <Headphones className="h-5 w-5" style={{ color: 'var(--primary)' }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold leading-tight" style={{ color: 'var(--foreground)' }}>Our team will review it</p>
                    <p className="text-xs mt-1" style={{ color: 'var(--muted-foreground)' }}>We're analyzing your project details to give the best proposal</p>
                  </div>
                </motion.div>

                {/* Step 3 */}
                <motion.div
                  className="flex gap-4"
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6, duration: 0.4 }}
                  whileHover={{ x: 5 }}
                >
                  <div className="flex-shrink-0 h-10 w-10 rounded-full border flex items-center justify-center" style={{ background: `var(--primary)15`, borderColor: 'var(--primary)' }}>
                    <Calendar className="h-5 w-5" style={{ color: 'var(--primary)' }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold leading-tight" style={{ color: 'var(--foreground)' }}>We'll get back to you soon</p>
                    <p className="text-xs mt-1" style={{ color: 'var(--muted-foreground)' }}>Usually within 24 hours with a detailed proposal</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-3 justify-center"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.5 }}
            >
              <Button
                asChild
                className="h-11 sm:h-12 rounded-lg px-8 text-xs font-semibold uppercase tracking-wider transition-all"
                style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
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
                className="h-11 sm:h-12 rounded-lg px-8 text-xs font-semibold uppercase tracking-wider transition-all border"
                style={{ background: 'var(--card)', color: 'var(--foreground)', borderColor: 'var(--border)' }}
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
        <section className="py-12 bg-muted">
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
      {/* MOBILE HERO */}
       {/* MOBILE HERO */}
      <section 
        className="md:hidden relative w-full h-[calc(100svh-4.5rem)] overflow-hidden flex flex-col justify-end" 
        style={{ background: 'var(--background)' }}
      >
        {/* Background Image Container */}
        <div className="absolute inset-x-0 top-0 h-[58%] w-full">
          <Image
            src="/images/wedding.jpg"
            alt="Capture your perfect moment - wedding photography"
            fill
            className="object-cover object-top"
            priority
            sizes="100vw"
            quality={85}
          />
          
          {/* Smooth Gradient Fade into Solid Background */}
          <div 
            className="absolute inset-0 w-full h-full" 
            style={{ 
              backgroundImage: `linear-gradient(to top, var(--background) 8%, rgba(0, 0, 0, 0.35) 55%, transparent 100%)` 
            }} 
          />
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 w-full px-6 pb-4 pt-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-2.5"
          >
            {/* Label */}
            <motion.span
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="label-eyebrow block text-[11px]"
              style={{ color: 'var(--foreground)', opacity: 0.9 }}
            >
              Book Your Shoot
            </motion.span>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="h1-hero text-3xl leading-[1.12]"
              style={{ color: 'var(--foreground)' }}
            >
              Capture Your <span className="text-primary italic">Perfect</span> Moment
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="body-text text-xs leading-relaxed max-w-sm"
              style={{ color: 'var(--foreground)', opacity: 0.85 }}
            >
              Professional photography and videography for weddings, events, and commercial projects.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col gap-2 pt-1"
            >
              <Button
                asChild
                size="lg"
                className="h-10 px-6 text-xs font-bold uppercase tracking-wider w-full"
                style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
              >
                <a href="#packages" className="inline-flex items-center justify-center gap-2">
                  <span>Explore Packages</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-10 px-6 text-xs font-bold uppercase tracking-wider w-full"
                style={{ background: 'transparent', color: 'var(--foreground)', borderColor: 'var(--border)', borderWidth: '1px' }}
              >
                <a href="/portfolio" className="inline-flex items-center justify-center gap-2">
                  <span>View Portfolio</span>
                </a>
              </Button>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="text-[11px] uppercase tracking-[0.15em] flex items-center gap-2 pt-1"
              style={{ color: 'var(--muted-foreground)' }}
            >
              <span>Photography</span>
              <span className="h-0.5 w-2" style={{ background: 'var(--primary)', opacity: 0.3 }} />
              <span>Film</span>
              <span className="h-0.5 w-2" style={{ background: 'var(--primary)', opacity: 0.3 }} />
              <span>Events</span>
            </motion.div>
          </motion.div>
        </div>
      </section>


      {/* DESKTOP HERO */}
      <section className="hidden md:flex items-center relative overflow-hidden h-screen" style={{ background: 'var(--background)', color: 'var(--foreground)' }}>
        <div className="container mx-auto max-w-7xl px-6 lg:px-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full">
            
            {/* LEFT: Text */}
            <div className="lg:col-span-6 flex flex-col justify-center px-6 md:px-8 lg:px-10 py-12 md:py-16 lg:py-20">
              {/* Label */}
              <motion.span
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.05 }}
                className="label-eyebrow mb-2"
              >
                Book Your Shoot
              </motion.span>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="h1-hero mb-3"
                style={{ fontSize: 'clamp(2.2rem, 3.5vw, 3.5rem)', lineHeight: 1.0 }}
              >
                Capture Your <span className="text-primary italic">Perfect</span> Moment
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="body-text max-w-md mb-5"
                style={{ color: 'var(--muted-foreground)' }}
              >
                Professional photography and videography for weddings, events, and commercial projects.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-wrap items-center gap-2 mb-4"
              >
                <Button
                  asChild
                  className="h-10 rounded-md px-6 text-xs font-bold uppercase tracking-widest"
                  style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
                >
                  <a href="#packages">Explore Packages</a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-10 rounded-md px-6 text-xs font-bold uppercase tracking-widest"
                  style={{ background: 'transparent', color: 'var(--foreground)', borderWidth: '1px', borderColor: 'var(--border)', borderStyle: 'solid' }}
                >
                  <a href="/portfolio">Portfolio</a>
                </Button>
              </motion.div>

              {/* Services */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.25 }}
                className="text-xs uppercase tracking-[0.15em] flex items-center gap-2"
                style={{ color: 'var(--muted-foreground)' }}
              >
                <span>Photography</span>
                <span className="h-0.5 w-2" style={{ background: 'var(--primary)', opacity: 0.3 }} />
                <span>Film</span>
                <span className="h-0.5 w-2" style={{ background: 'var(--primary)', opacity: 0.3 }} />
                <span>Events</span>
              </motion.div>
            </div>

            {/* RIGHT: Image */}
            <motion.div
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="lg:col-span-6 relative h-screen"
            >
              <Image
                src="/images/wedding.jpg"
                alt="Wedding photography"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                quality={85}
                className="object-cover object-center"
              />
              <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(to right, rgba(var(--background-rgb), 0.4), transparent, transparent)' }} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* OLD STRUCTURE TO REMOVE - DELETED */}

      {/* Pricing Packages */}
      {!selectedPackage ? (
        <section id="packages" className="py-14 bg-muted">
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
              <h3 className="h2-serif text-foreground mb-4">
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

                {/* Premium */}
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
            <div className="mt-10 text-center">
              <Card className="border-dashed border-2 border-border bg-transparent max-w-2xl mx-auto">
                <CardContent className="p-6">
                  <h3 className="h4-sans text-foreground mb-2">Something Unique in Mind?</h3>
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
          className="py-12 relative bg-black"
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
                            <h3 className="h4-sans text-white mb-4 flex items-center gap-3">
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

                            {/* Country & Phone Fields */}
                            <div className="space-y-2">
                              <Label htmlFor="countryCode" className="font-semibold text-white text-sm">
                                Country <span className="text-primary">*</span>
                              </Label>
                              <select
                                id="countryCode"
                                name="countryCode"
                                value={formData.countryCode}
                                onChange={handleInputChange}
                                disabled={isSubmitting}
                                style={{
                                  background: 'var(--input)',
                                  color: 'var(--foreground)',
                                  border: '2px solid var(--border)',
                                  borderRadius: '6px',
                                  padding: '10px',
                                  fontSize: '14px',
                                  cursor: 'pointer',
                                }}
                                className="w-full h-10"
                              >
                                <option value="ET">🇪🇹 Ethiopia (+251)</option>
                                <option value="US">🇺🇸 United States (+1)</option>
                                <option value="GB">🇬🇧 United Kingdom (+44)</option>
                                <option value="CA">🇨🇦 Canada (+1)</option>
                                <option value="AU">🇦🇺 Australia (+61)</option>
                                <option value="DE">🇩🇪 Germany (+49)</option>
                                <option value="FR">🇫🇷 France (+33)</option>
                                <option value="IN">🇮🇳 India (+91)</option>
                                <option value="BR">🇧🇷 Brazil (+55)</option>
                                <option value="MX">🇲🇽 Mexico (+52)</option>
                              </select>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="phone" className="font-semibold text-white text-sm">
                              Phone Number <span className="text-primary">*</span>
                            </Label>
                            <div className="flex gap-0 items-center">
                              <div style={{
                                background: 'var(--muted)',
                                color: 'var(--muted-foreground)',
                                border: '2px solid var(--border)',
                                borderRadius: '6px 0 0 6px',
                                padding: '10px 12px',
                                fontWeight: '500',
                                fontSize: '14px',
                                whiteSpace: 'nowrap',
                              }}>
                                {COUNTRIES.find((c) => c.code === formData.countryCode)?.prefix || '+'}
                              </div>
                              <Input
                                id="phone"
                                name="phone"
                                type="tel"
                                required
                                aria-required="true"
                                aria-describedby={formErrors.phone ? 'phone-error' : undefined}
                                placeholder="Enter phone number"
                                value={formData.phone}
                                onChange={handleInputChange}
                                disabled={isSubmitting}
                                style={{ borderRadius: '0 6px 6px 0' }}
                                className={`flex-1 border-2 bg-input text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/40 ${
                                  formErrors.phone ? 'border-destructive focus:ring-destructive/40 focus:border-destructive' : 'border-border'
                                }`}
                              />
                            </div>
                            {formErrors.phone && (
                              <p id="phone-error" className="text-xs text-destructive font-medium">
                                {formErrors.phone}
                              </p>
                            )}
                            <p className="text-xs text-muted-foreground">
                              {getPhoneFormatHint(formData.countryCode)}
                            </p>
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
                            <h3 className="h4-sans text-white mb-4 flex items-center gap-3">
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
                            <h3 className="h4-sans text-white mb-4 flex items-center gap-3">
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
