import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { Product } from '../types';

interface BreadcrumbsNavProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  products: Product[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export default function BreadcrumbsNav({
  currentPage,
  setCurrentPage,
  selectedCategory,
  setSelectedCategory,
  products,
  searchQuery,
  setSearchQuery,
}: BreadcrumbsNavProps) {
  // Don't show breadcrumbs on home or admin pages
  if (
    currentPage === 'home' ||
    currentPage === 'admin' ||
    currentPage === 'admin-login'
  ) {
    return null;
  }

  const crumbs: { label: string; page?: string }[] = [
    { label: 'Home', page: 'home' },
  ];

  if (currentPage === 'shop') {
    crumbs.push({ label: 'Shop' });
    if (selectedCategory && selectedCategory !== 'All') {
      crumbs.push({ label: selectedCategory });
    }
  } else if (currentPage === 'cart') {
    crumbs.push({ label: 'Cart' });
  } else if (currentPage === 'checkout') {
    crumbs.push({ label: 'Cart', page: 'cart' });
    crumbs.push({ label: 'Checkout' });
  } else if (currentPage === 'wishlist') {
    crumbs.push({ label: 'Wishlist' });
  } else if (currentPage === 'login') {
    crumbs.push({ label: 'Sign In' });
  } else if (currentPage === 'profile') {
    crumbs.push({ label: 'Profile' });
  } else if (currentPage === 'about') {
    crumbs.push({ label: 'About Us' });
  } else if (currentPage === 'contact') {
    crumbs.push({ label: 'Contact' });
  } else if (currentPage === 'track') {
    crumbs.push({ label: 'Track Order' });
  } else if (currentPage === 'privacy') {
    crumbs.push({ label: 'Privacy Policy' });
  } else if (currentPage === 'terms') {
    crumbs.push({ label: 'Terms of Service' });
  } else if (currentPage.startsWith('detail-')) {
    const productId = currentPage.replace('detail-', '');
    const product = products.find((p) => p.id === productId);
    crumbs.push({ label: 'Shop', page: 'shop' });
    if (product) {
      crumbs.push({ label: product.name });
    }
  }

  if (crumbs.length <= 1) return null;

  return (
    <nav
      aria-label="Breadcrumb"
      className="w-full border-b border-stone-200 bg-stone-50 px-4 py-2 text-sm"
    >
      <ol className="mx-auto flex max-w-7xl flex-wrap items-center gap-1 text-stone-500">
        {crumbs.map((crumb, idx) => (
          <li key={idx} className="flex items-center gap-1">
            {idx > 0 && <ChevronRight className="h-3 w-3 flex-shrink-0 text-stone-400" />}
            {crumb.page ? (
              <button
                onClick={() => {
                  if (crumb.page === 'home') {
                    setSearchQuery('');
                    setSelectedCategory('All');
                  }
                  setCurrentPage(crumb.page!);
                }}
                className="flex items-center gap-1 hover:text-stone-900 transition-colors"
              >
                {idx === 0 && <Home className="h-3 w-3" />}
                <span>{crumb.label}</span>
              </button>
            ) : (
              <span className="font-medium text-stone-800">{crumb.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
