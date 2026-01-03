'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCartIcon, MagnifyingGlassIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

/**
 * Navigation Component
 * 
 * Features:
 * - Sticky header with blur backdrop on scroll
 * - Desktop: left-aligned logo + nav links, right: search/cart/auth
 * - Mobile: hamburger menu → left slideout, floating cart button
 * - Active link styling with cyan underline
 * 
 * Props:
 * - logo: { src, alt }
 * - navigation: Array<{ label, url, openInNewTab? }>
 * - cartCount: number
 */

export default function Nav({ logo, navigation = [], cartCount = 0 }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-base ${
          isScrolled
            ? 'bg-bg-900/60 backdrop-blur-nav shadow-card'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-grid mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0 transition-opacity hover:opacity-80 duration-fast">
              <Image src={logo.src} alt={logo.alt} width={140} height={40} priority />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-7 ml-12">
              {navigation.map((link) => (
                <Link
                  key={link.url}
                  href={link.url}
                  target={link.openInNewTab ? '_blank' : undefined}
                  rel={link.openInNewTab ? 'noopener noreferrer' : undefined}
                  className="text-sm font-medium text-text-100 hover:text-primary-500 transition-colors duration-fast relative group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-500 transition-all duration-fast group-hover:w-full" />
                </Link>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="hidden md:flex items-center space-x-4">
              <button
                aria-label="Search"
                className="p-2 text-text-100 hover:text-primary-500 transition-colors duration-fast"
              >
                <MagnifyingGlassIcon className="w-5 h-5" />
              </button>
              <button
                aria-label={`Cart (${cartCount} items)`}
                className="relative p-2 text-text-100 hover:text-primary-500 transition-colors duration-fast"
              >
                <ShoppingCartIcon className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-accent-400 text-text-100 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
              <Link
                href="/auth"
                className="text-sm font-medium text-text-100 hover:text-primary-500 transition-colors duration-fast"
              >
                Sign In
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              aria-label="Toggle menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-text-100"
            >
              {mobileMenuOpen ? (
                <XMarkIcon className="w-6 h-6" />
              ) : (
                <Bars3Icon className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Slideout */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-opacity duration-slow ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-bg-900/80 backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        />
        
        {/* Slideout Panel */}
        <div
          className={`absolute top-0 left-0 bottom-0 w-4/5 max-w-sm bg-surface-100 shadow-elevated transform transition-transform duration-slow ${
            mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="p-6 space-y-6">
            <Image src={logo.src} alt={logo.alt} width={120} height={36} />
            <nav className="space-y-4">
              {navigation.map((link) => (
                <Link
                  key={link.url}
                  href={link.url}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-base font-medium text-text-100 hover:text-primary-500 transition-colors duration-fast"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="pt-6 border-t border-surface-200">
              <Link
                href="/auth"
                className="block text-base font-medium text-primary-500 hover:text-primary-300 transition-colors duration-fast"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Floating Cart Button */}
      <button
        aria-label={`Cart (${cartCount} items)`}
        className="md:hidden fixed bottom-6 right-6 z-30 w-14 h-14 bg-primary-500 text-text-100 rounded-full shadow-elevated flex items-center justify-center hover:scale-110 transition-transform duration-fast"
      >
        <ShoppingCartIcon className="w-6 h-6" />
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-accent-400 text-text-100 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
            {cartCount}
          </span>
        )}
      </button>
    </>
  );
}
