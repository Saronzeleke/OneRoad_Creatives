'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '@/hooks/use-theme';
import { usePathname } from 'next/navigation';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme, mounted } = useTheme();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Videos', href: '/videos' },
    { name: 'Services', href: '/services' },
    { name: 'Team', href: '/team' },
    { name: 'Collaborators', href: '/collaborators' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? 'border-b border-border/60 bg-background/90 backdrop-blur-2xl shadow-luxury-sm'
          : 'border-b border-transparent bg-background/40 backdrop-blur-xl'
      }`}
    >
      {/* ── Skip to Main Content ─────────────────────────── */}
      <a
        href="#main-content"
        className="absolute -top-12 left-0 z-50 bg-primary text-primary-foreground px-4 py-2 rounded font-bold text-sm focus:top-0 transition-all"
      >
        Skip to Main Content
      </a>
      <nav className="container mx-auto flex items-center justify-between px-6 py-4">
        
        {/* ── Logo ─────────────────────────────────────────── */}
        <Link href="/" className="group flex items-center focus:outline-none">
          {/* 
            IMPORTANT: Save your uploaded logo as `oneroad-logo.png` inside your `public/images/` folder.
            If you use the black-background version, the transparent background of your PNG will blend seamlessly.
          */}
          <Image
            src="/images/oneroad-logo.png"
            alt="ONEROAD CREATIVES Logo"
            width={180}
            height={60}
            priority
            sizes="180px"
            className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {/* ── Desktop Navigation ───────────────────────────── */}
        <div className="hidden lg:flex lg:items-center lg:gap-8">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`relative text-[11px] font-bold uppercase tracking-widest transition-colors duration-300 ${
                pathname === item.href
                  ? 'text-primary'
                  : 'text-foreground/90 hover:text-primary dark:text-foreground/80 dark:hover:text-foreground'
              }`}
            >
              {item.name}
              {pathname === item.href && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute -bottom-1.5 left-0 right-0 h-[1.5px] bg-primary"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </div>

        {/* ── Desktop Actions ──────────────────────────────── */}
        <div className="hidden lg:flex lg:items-center lg:gap-4">
          {mounted && (
            <>
              <button
                onClick={toggleTheme}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-all duration-200 hover:bg-secondary hover:text-foreground"
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={theme}
                    initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                    transition={{ duration: 0.18 }}
                  >
                    {theme === 'dark' ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
                  </motion.div>
                </AnimatePresence>
              </button>

              <div className="h-5 w-px bg-border/80" />
            </>
          )}

          <Button
            asChild
            size="sm"
            className="bg-primary text-primary-foreground shadow-glow-primary-sm hover:shadow-glow-primary hover:bg-primary/90 transition-all duration-300 text-[11px] font-bold uppercase tracking-widest px-6 h-10"
          >
            <Link href="/book">Book Now</Link>
          </Button>
        </div>

        {/* ── Mobile Controls ──────────────────────────────── */}
        <div className="flex items-center gap-2 lg:hidden">
          {mounted && (
            <button
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition-all"
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={theme}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.15 }}
                >
                  {theme === 'dark' ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
                </motion.div>
              </AnimatePresence>
            </button>
          )}
          <button
            className="flex h-9 w-9 items-center justify-center rounded-lg text-foreground hover:bg-secondary transition-all"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={mobileMenuOpen ? 'close' : 'open'}
                initial={{ opacity: 0, rotate: -30 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 30 }}
                transition={{ duration: 0.15 }}
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </motion.div>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      {/* ── Mobile Navigation ──────────────────────────────── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden border-t border-border/60 bg-background/95 backdrop-blur-2xl overflow-hidden"
          >
            <div className="container mx-auto px-6 py-6 space-y-1">
              {navigation.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.22 }}
                >
                  <Link
                    href={item.href}
                    className={`flex items-center py-3 text-sm font-bold uppercase tracking-widest transition-colors border-b border-border/40 last:border-0 ${
                      pathname === item.href
                        ? 'text-primary'
                        : 'text-foreground/80 hover:text-foreground'
                    }`}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  >
                    {item.name}
                    {pathname === item.href && (
                      <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" />
                    )}
                  </Link>
                </motion.div>
              ))}
              
              {/* Mobile CTA */}
              <div className="pt-6">
                <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-[11px] font-bold uppercase tracking-widest h-12">
                  <Link href="/book" onClick={() => {
                    setMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}>Book Now</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}