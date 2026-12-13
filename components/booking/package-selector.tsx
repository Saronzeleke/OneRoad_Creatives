'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, ArrowRight } from 'lucide-react';

type PackageId = 'starter' | 'professional' | 'premium';

interface Package {
  id: PackageId;
  name: string;
  serviceName: string;
  tagline: string;
  color: string;
  badge: string;
  deliverables: string[];
  notIncluded: string[];
  featured?: boolean;
  price?: number;
}

interface PackageSelectorProps {
  packages: Package[];
  pricing: Record<string, number>;
  selectedPackage: PackageId | null;
  onSelectPackage: (id: PackageId) => void;
}

/**
 * Package selector with proper a11y and semantic HTML
 * Renders all packages upfront with better accessibility than modal
 */
export function PackageSelector({
  packages,
  pricing,
  selectedPackage,
  onSelectPackage,
}: PackageSelectorProps) {
  return (
    <section className="py-20 md:py-32 bg-muted relative overflow-hidden" id="packages">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <span className="inline-flex items-center bg-primary/10 border border-primary/40 text-primary text-xs font-bold uppercase tracking-[0.12em] px-4 py-1.5 rounded-md mb-5">
            Choose Your Package
          </span>
          <h2 className="h2-serif mb-4">
            Tailored <span className="text-primary">Solutions</span> for Every Vision
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Three thoughtfully designed packages to match your creative ambitions.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3 max-w-6xl mx-auto">
          {packages.map((pkg, idx) => {
            const price = pricing[pkg.serviceName];
            const displayedItems = pkg.deliverables.slice(0, 4);
            const remainingCount = pkg.deliverables.length - displayedItems.length;
            const isSelected = selectedPackage === pkg.id;

            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.12, duration: 0.65 }}
                className="relative h-full"
              >
                {/* Featured Badge */}
                {pkg.featured && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="absolute -top-5 left-0 right-0 z-20 flex justify-center"
                  >
                    <span className="inline-flex items-center bg-primary text-primary-foreground text-[10px] sm:text-xs font-bold uppercase tracking-[0.18em] px-4 py-1.5 rounded-t-md">
                      Most Popular
                    </span>
                  </motion.div>
                )}

                <Card
                  className={`relative flex h-full min-h-[340px] flex-col overflow-hidden transition-all duration-300 cursor-pointer
                    ${
                      pkg.featured
                        ? 'border-2 border-primary shadow-xl shadow-primary/10'
                        : 'border border-border/60 hover:border-primary/50 hover:shadow-lg'
                    }
                    ${isSelected ? 'ring-2 ring-primary ring-offset-2 ring-offset-muted' : ''}
                  `}
                  role="option"
                  aria-selected={isSelected}
                  aria-label={`${pkg.name} package`}
                >
                  <CardContent className="flex flex-1 flex-col p-5 md:p-6">
                    {/* Package Title */}
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      className="min-h-[42px]"
                    >
                      <h3 className="text-xl font-bold tracking-tight text-foreground">
                        {pkg.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-semibold tracking-wide text-primary">
                        {pkg.tagline}
                      </p>
                    </motion.div>

                    {/* Service Badge */}
                    <div className="mt-2 flex min-h-[26px] items-start">
                      <span
                        className={`inline-flex items-center rounded-sm border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide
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
                      transition={{ delay: idx * 0.1 + 0.1 }}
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
                        {displayedItems.map((item, i) => (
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
                        onClick={() => onSelectPackage(pkg.id)}
                        style={{
                          background: isSelected
                            ? 'var(--primary)'
                            : pkg.featured
                              ? 'var(--primary)'
                              : 'transparent',
                          color: isSelected
                            ? 'var(--primary-foreground)'
                            : pkg.featured
                              ? 'var(--primary-foreground)'
                              : 'var(--primary)',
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
                        {isSelected ? 'Selected' : 'Select Package'}
                        <ArrowRight className="ml-2 h-3.5 w-3.5" />
                      </Button>
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
