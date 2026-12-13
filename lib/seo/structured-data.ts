/**
 * JSON-LD Structured Data for SEO
 * Helps search engines understand business & services
 */

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'OneRod Creatives',
    description: 'Professional photography and videography services for weddings, events, and commercial projects',
    image: 'https://oneroadcreatives.com/images/oneroad-logo.PNG',
    url: 'https://oneroadcreatives.com',
    telephone: '+251913115381',
    email: 'oneroadfilms1@gmail.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Addis Ababa',
      addressCountry: 'ET',
    },
    areaServed: ['ET', 'US', 'GB', 'AU', 'IN'],
    contactType: 'Customer Service',
    sameAs: [
      'https://www.instagram.com/oneroadcreatives',
      'https://www.facebook.com/oneroadcreatives',
    ],
  };
}

export function getServiceSchema(service: {
  name: string;
  description: string;
  price?: number;
  image?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    provider: {
      '@type': 'LocalBusiness',
      name: 'OneRod Creatives',
    },
    ...(service.price && {
      priceRange: `$${service.price}`,
    }),
    ...(service.image && {
      image: service.image,
    }),
  };
}

export function getEventSchema(event: {
  name: string;
  description: string;
  startDate: string;
  endDate?: string;
  location?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.name,
    description: event.description,
    startDate: event.startDate,
    ...(event.endDate && { endDate: event.endDate }),
    ...(event.location && {
      location: {
        '@type': 'Place',
        name: event.location,
      },
    }),
    organizer: {
      '@type': 'Organization',
      name: 'OneRod Creatives',
    },
  };
}

export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `https://oneroadcreatives.com${item.url}`,
    })),
  };
}
