'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { Database } from '@/types/database';

type PortfolioItem = Database['public']['Tables']['portfolio_items']['Row'];

interface PortfolioGalleryProps {
  items: PortfolioItem[];
  categories: string[];
}

export function PortfolioGallery({ items, categories }: PortfolioGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredItems =
    selectedCategory === 'all'
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <>
      {/* Category Filter */}
      {categories.length > 0 && (
        <div className="mb-8 flex flex-wrap gap-2 justify-center">
          <CategoryButton
            category="all"
            selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
          />
          {categories.map((category) => (
            <CategoryButton
              key={category}
              category={category}
              selected={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
            />
          ))}
        </div>
      )}

      {/* Gallery Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item) => (
          <PortfolioCard key={item.id} item={item} />
        ))}
      </div>
    </>
  );
}

function CategoryButton({
  category,
  selected,
  onClick,
}: {
  category: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
        selected
          ? 'bg-primary text-primary-foreground'
          : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
      }`}
    >
      {category.charAt(0).toUpperCase() + category.slice(1)}
    </button>
  );
}

function PortfolioCard({ item }: { item: PortfolioItem }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="group relative overflow-hidden rounded-lg border bg-card">
      <div className="relative aspect-square">
        <Image
          src={item.image_path}
          alt={item.alt_text || item.title}
          fill
          className="object-cover transition-transform group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold">{item.title}</h3>
        {item.category && (
          <span className="text-sm text-muted-foreground">{item.category}</span>
        )}
        {item.description && (
          <p className="mt-2 text-sm text-muted-foreground">
            {isExpanded ? item.description : `${item.description.slice(0, 100)}...`}
            {item.description.length > 100 && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="ml-2 text-primary hover:underline"
              >
                {isExpanded ? 'Show less' : 'Read more'}
              </button>
            )}
          </p>
        )}
      </div>
    </div>
  );
}
