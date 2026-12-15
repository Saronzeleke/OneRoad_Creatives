'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin, Camera, ArrowUpRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const links = [
    { href: '/', label: 'Home' },
    { href: '/portfolio', label: 'Portfolio' },
    { href: '/services', label: 'Services' },
    { href: '/videos', label: 'Videos' },
    { href: '/collaborators', label: 'Collaborators' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];

  const contact = [
    { icon: Mail, label: 'Email', value: 'oneroadfilms1@gmail.com', href: 'mailto:oneroadfilms1@gmail.com' },
    { icon: Phone, label: 'Phone', value: '+251 9 31 15 38 13', href: 'tel:+251931153813' },
    { icon: MapPin, label: 'Location', value: 'Addis Ababa, Ethiopia', href: '#' },
  ];

  return (
    <footer className="relative border-t border-border/50 bg-background overflow-hidden">
      {/* Cinematic gradient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      
      <div className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-12 mb-16">
          {/* Brand & Tagline */}
          <motion.div 
            className="md:col-span-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Link href="/" className="group inline-flex items-center gap-3 mb-6">
              <div className="relative h-8 w-8 flex-shrink-0">
                <div className="h-8 w-8 rounded-lg border border-primary/50 bg-primary/15 flex items-center justify-center group-hover:border-primary group-hover:bg-primary/25 transition-all duration-300">
                  <Sparkles className="h-4 w-4 text-primary" />
                </div>
              </div>
              <span className="text-lg font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
                ONEROAD
                <span className="font-light text-foreground/90"> CREATIVES</span>
              </span>
            </Link>
            
            <p className="text-base text-foreground/90 dark:text-foreground/85 leading-relaxed mb-2">
              We capture stories with precision, craft visuals with intention.
            </p>
            <p className="text-sm text-muted-foreground/70 mb-8">
              Photography and film production for those who demand excellence.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              <motion.a
                href="https://www.instagram.com/oneroad_creative_?cplk=MW5kaTl1aGFrcGZtag%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-border/60 text-muted-foreground hover:border-primary/50 hover:bg-primary/10 hover:text-primary transition-all duration-300"
                aria-label="Instagram"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Camera className="h-4 w-4" />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Navigation */}
          <motion.div 
            className="md:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="mb-6 text-xs font-bold uppercase tracking-widest text-foreground/95">Navigate</h4>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-foreground/85 dark:text-foreground/70 hover:text-primary transition-colors font-medium"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 -translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Information */}
          <motion.div 
            className="md:col-span-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="mb-6 text-xs font-bold uppercase tracking-widest text-foreground/95">Get in Touch</h4>
            <div className="space-y-4">
              {contact.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="group flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors flex-shrink-0 mt-0.5">
                    <item.icon className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-foreground/85 uppercase tracking-wide">{item.label}</p>
                    <p className="text-sm text-foreground group-hover:text-primary transition-colors">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-border/40" />

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <motion.p 
            className="text-xs text-foreground/75 font-medium"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            &copy; {currentYear} ONEROAD CREATIVES.
          </motion.p>
          <motion.div 
            className="flex items-center gap-6 text-xs text-foreground/75"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Link href="#" className="hover:text-foreground transition-colors font-medium">Privacy Policy</Link>
            <div className="h-3 w-px bg-border/60" />
            <Link href="#" className="hover:text-foreground transition-colors font-medium">Terms of Service</Link>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
