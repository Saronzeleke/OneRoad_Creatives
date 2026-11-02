import Link from 'next/link';
import { Mail, Phone, MapPin, Camera, Play, ArrowUpRight } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border/60 bg-background overflow-hidden">
      {/* Subtle gradient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-4">
            <Link href="/" className="group flex items-center gap-2.5 mb-4 w-fit">
              <div className="relative h-7 w-7 flex-shrink-0">
                <div className="h-7 w-7 rounded-md border border-primary/40 bg-primary/10 flex items-center justify-center">
                  <div className="h-2.5 w-2.5 rounded-full bg-primary opacity-90" />
                </div>
              </div>
              <span className="text-base font-semibold tracking-tight text-foreground">
                ONEROAD
                <span className="font-light text-muted-foreground"> CREATIVES </span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-[260px]">
              Professional photography and video production. Crafting visual stories that endure.
            </p>

            <div className="mt-6 flex items-center gap-2">
              <a
                href="https://www.instagram.com/oneroad_creative_?cplk=MW5kaTl1aGFrcGZtag%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-all duration-200 hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                aria-label="Instagram"
              >
                <Camera className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-2">
            <h4 className="mb-5 text-xs font-semibold uppercase tracking-widest text-muted-foreground/70">Navigate</h4>
            <ul className="space-y-3">
              {[
                { href: '/', label: 'Home' },
                { href: '/portfolio', label: 'Portfolio' },
                { href: '/services', label: 'Services' },
                { href: '/collaborators', label: 'Collaborators' },
                { href: '/about', label: 'About' },
                { href: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          {/* <div className="md:col-span-3">
            <h4 className="mb-5 text-xs font-semibold uppercase tracking-widest text-muted-foreground/70">Services</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {['Portrait Photography', 'Event Photography', 'Commercial Photography', 'Wedding Photography', 'Video Production'].map((s) => (
                <li key={s}>
                  <Link href="/services" className="transition-colors hover:text-foreground">{s}</Link>
                </li>
              ))}
            </ul>
          </div> */}

          {/* Contact */}
          {/* <div className="md:col-span-3">
            <h4 className="mb-5 text-xs font-semibold uppercase tracking-widest text-muted-foreground/70">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a href="mailto:amanuelendashaw75@gmail.com" className="group flex items-start gap-3 text-sm text-muted-foreground transition-colors hover:text-foreground">
                  <Mail className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  amanuelendashaw75@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+251931153813" className="group flex items-start gap-3 text-sm text-muted-foreground transition-colors hover:text-foreground">
                  <Phone className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  +251931153813
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>Addis Abeba<br /> Ethiopia</span>
              </li>
            </ul>
          </div> */}
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border/60 pt-8">
          <p className="text-xs text-muted-foreground/60">
            &copy; {currentYear} ONEROAD CREATIVES. All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-xs text-muted-foreground/60">
            <Link href="#" className="hover:text-muted-foreground transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-muted-foreground transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
