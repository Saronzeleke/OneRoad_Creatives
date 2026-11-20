'use client';

import { motion } from 'framer-motion';
import { MessageSquare, Lightbulb, CheckCircle2 } from 'lucide-react';

export function ServiceProcess() {
  const steps = [
    {
      num: 1,
      title: 'Consultation',
      desc: 'Deep dive into your vision, timeline, budget, and goals. We listen first, then build the roadmap.',
      icon: MessageSquare,
    },
    {
      num: 2,
      title: 'Production',
      desc: 'Professional-grade execution. Cinema equipment, expert lighting, meticulous composition. Every decision serves your vision.',
      icon: Lightbulb,
    },
    {
      num: 3,
      title: 'Delivery',
      desc: 'Raw files, final edits, every format you need. Unlimited revisions. Yours forever. No restrictions.',
      icon: CheckCircle2,
    },
  ];

  return (
    <section className="py-12 md:py-16 bg-background relative w-full">
      <div className="w-full px-6">
        <div className="max-w-full mb-10 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">How We Work</h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            Three stages. Transparent. Premium results.
          </p>
        </div>

        {/* Desktop timeline */}
        <div className="hidden md:grid grid-cols-3 gap-6 w-full">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative group"
              >
                {/* Connector line on top (except last) */}
                {idx < steps.length - 1 && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6, delay: idx * 0.1 + 0.2 }}
                    className="absolute -right-3 top-5 w-6 h-0.5 bg-primary/30 origin-left -z-10"
                  />
                )}

                {/* Card */}
                <div className="relative pt-14">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="absolute -top-1 left-0 h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg shadow-primary/30"
                  >
                    <Icon className="w-5 h-5" />
                  </motion.div>

                  <h3 className="text-lg font-bold text-foreground mb-1.5">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile layout */}
        <div className="md:hidden space-y-6 w-full">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="flex gap-4 pb-6 border-b border-border/50 last:border-0"
              >
                <div className="flex-shrink-0 h-9 w-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 pt-0.5">
                  <h3 className="text-base font-bold text-foreground mb-1">{step.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
