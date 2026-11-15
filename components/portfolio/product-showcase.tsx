'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface ProductShowcaseProps {
  products?: Array<{
    id: string;
    src: string;
    alt: string;
    caption?: string;
  }>;
}

export function ProductShowcase({ products }: ProductShowcaseProps) {
  const defaultProducts = [
    {
      id: 'product-1',
      src: '/images/PRODUCT PHOTOGRAPHY AND VIDEOGRAPHY REALSHOW/product1.PNG',
      alt: 'Professional food and beverage product photography with professional lighting',
      caption: 'Culinary Excellence',
    },
    {
      id: 'product-2',
      src: '/images/PRODUCT PHOTOGRAPHY AND VIDEOGRAPHY REALSHOW/product2.PNG',
      alt: 'Premium beverage product photography with glass and condensation',
      caption: 'Beverage Showcase',
    },
    {
      id: 'product-3',
      src: '/images/PRODUCT PHOTOGRAPHY AND VIDEOGRAPHY REALSHOW/product3.PNG',
      alt: 'Close-up product detail and texture photography',
      caption: 'Detail & Texture',
    },
    {
      id: 'product-4',
      src: '/images/PRODUCT PHOTOGRAPHY AND VIDEOGRAPHY REALSHOW/product4.PNG',
      alt: 'Commercial product display photography for branding',
      caption: 'Brand Presentation',
    },
    {
      id: 'product-5',
      src: '/images/PRODUCT PHOTOGRAPHY AND VIDEOGRAPHY REALSHOW/product5.jpg',
      alt: 'Food service and culinary product photography with artistic presentation',
      caption: 'Culinary Artistry',
    },
    {
      id: 'product-6',
      src: '/images/PRODUCT PHOTOGRAPHY AND VIDEOGRAPHY REALSHOW/product6.jpg',
      alt: 'Professional commercial product shot with studio lighting',
      caption: 'Commercial Quality',
    },
    {
      id: 'product-7',
      src: '/images/PRODUCT PHOTOGRAPHY AND VIDEOGRAPHY REALSHOW/product7.jpg',
      alt: 'Premium product photography showcasing quality and detail',
      caption: 'Visual Impact',
    },
    {
      id: 'product-8',
      src: '/images/PRODUCT PHOTOGRAPHY AND VIDEOGRAPHY REALSHOW/product8.jpg',
      alt: 'High-end product imagery for luxury brand presentation',
      caption: 'Brand Excellence',
    },
  ];

  const displayProducts = products || defaultProducts;
  const showcaseProducts = displayProducts.slice(0, 8); // Show ALL 8 products

  return (
    <section className="py-32 relative overflow-hidden bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6"
        >
          <div>
            <span className="label-pill mb-5 inline-flex">Commercial Excellence</span>
            <h2 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              Product & Commercial <br className="hidden sm:block" />Photography
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="group flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors"
          >
            View All Work
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        <motion.p
          className="text-foreground/70 dark:text-white/70 max-w-2xl mb-12 text-lg leading-relaxed font-light"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
        </motion.p>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {showcaseProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-lg cursor-pointer aspect-[4/3]"
            >
              <Image
                src={product.src}
                alt={product.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                loading={index < 2 ? 'eager' : 'lazy'}
                className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
              />
              {/* Subtle overlay */}
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
              
              {/* Caption - visible on hover */}
              {product.caption && (
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                  <p className="text-white text-sm font-semibold">{product.caption}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-12 text-center"
        >
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-3 px-8 py-4 border border-foreground/20 dark:border-white/20 rounded-lg text-foreground dark:text-white hover:bg-foreground/5 dark:hover:bg-white/5 transition-colors font-bold text-sm uppercase tracking-widest group"
          >
            Explore Complete Commercial Portfolio
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
