'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, ArrowRight, MapPin, Clock } from 'lucide-react';
import { NAV_LINKS, COMPANY } from '@/lib/constants';
import { telLink } from '@/lib/utils';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll & close on Escape when mobile drawer is open
  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isMobileOpen]);

  return (
    <>
      {/* Top contact bar */}
      <div className="bg-[#052334] text-white text-[11px] sm:text-xs md:text-sm py-2 sm:py-2.5 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-1.5 text-center sm:text-left">
          <span className="text-white/85 font-medium tracking-wide truncate max-w-full">
            Groundworks, Civil Engineering &amp; Landscaping · Kendal, Cumbria
          </span>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <a
              href={telLink(COMPANY.phone.andrew)}
              className="font-semibold text-[#F1B129] hover:text-white transition-colors flex items-center gap-1.5"
            >
              <Phone size={12} />
              Andrew: {COMPANY.phone.andrew}
            </a>
            <span className="text-white/30">|</span>
            <a
              href={telLink(COMPANY.phone.mark)}
              className="font-semibold text-white hover:text-[#F1B129] transition-colors flex items-center gap-1.5"
            >
              <Phone size={12} />
              Mark: {COMPANY.phone.mark}
            </a>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 border-b border-gray-200 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md' : 'bg-white'
          }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-18 md:h-20">
            {/* Official Logo */}
            <Link href="/" className="flex items-center gap-3 shrink-0 py-1">
              <Image
                src="/images/andrew-harvey-logo.avif"
                alt="Andrew Harvey Groundworks Logo"
                width={200}
                height={60}
                className="h-9 sm:h-11 md:h-13 w-auto object-contain"
                priority
              />
            </Link>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-3 py-2 text-xs font-bold uppercase tracking-wider transition-colors rounded-md ${isActive
                      ? 'text-[#DF2626] bg-[#DF2626]/5'
                      : 'text-[#052334] hover:text-[#DF2626]'
                      }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/contact"
                className="ml-3 bg-[#DF2626] text-white px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-[#B91C1C] transition-colors shadow-sm"
              >
                Free Site Visit
              </Link>
            </div>

            {/* Mobile toggle button */}
            <button
              type="button"
              className="lg:hidden inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#052334]/5 hover:bg-[#052334]/10 text-[#052334] transition-colors"
              onClick={() => setIsMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={isMobileOpen}
            >
              <Menu size={20} />
            </button>
          </div>
        </nav>
      </header>

      {/* Modern Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <div className="fixed inset-0 z-[70] lg:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsMobileOpen(false)}
              className="fixed inset-0 bg-[#052334]/65 backdrop-blur-sm"
            />

            {/* Slide-over panel */}
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed top-0 right-0 bottom-0 w-[86vw] max-w-sm bg-[#052334] text-white shadow-2xl flex flex-col overflow-hidden"
              aria-label="Mobile navigation"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 bg-[#041B29]">
                <div className="bg-white rounded-lg px-2.5 py-1.5">
                  <Image
                    src="/images/andrew-harvey-logo.avif"
                    alt="Andrew Harvey Groundworks"
                    width={140}
                    height={40}
                    className="h-8 w-auto object-contain"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setIsMobileOpen(false)}
                  aria-label="Close menu"
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#DF2626] text-white flex items-center justify-center transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Navigation Links */}
              <div className="flex-1 overflow-y-auto px-4 py-5 space-y-1.5">
                <p className="px-3 text-[10px] font-bold uppercase tracking-widest text-[#F1B129]/80 mb-2">
                  Navigation
                </p>
                {NAV_LINKS.map((link, index) => {
                  const isActive = pathname === link.href;
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * index, duration: 0.25 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsMobileOpen(false)}
                        className={`group flex items-center justify-between px-4 py-3.5 rounded-xl font-semibold text-sm transition-all ${isActive
                          ? 'bg-[#DF2626] text-white shadow-lg shadow-[#DF2626]/25'
                          : 'text-white/85 hover:bg-white/10 hover:text-white'
                          }`}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={`w-1.5 h-1.5 rounded-full transition-colors ${isActive ? 'bg-[#F1B129]' : 'bg-white/30 group-hover:bg-[#F1B129]'
                              }`}
                          />
                          {link.label}
                        </span>
                        <ArrowRight
                          size={15}
                          className={`transition-transform ${isActive
                            ? 'text-white translate-x-0.5'
                            : 'text-white/40 group-hover:translate-x-1 group-hover:text-[#F1B129]'
                            }`}
                        />
                      </Link>
                    </motion.div>
                  );
                })}

                {/* Info Card inside drawer */}
                <div className="mt-6 pt-5 border-t border-white/10 px-2 space-y-2.5 text-xs text-white/70">
                  <div className="flex items-center gap-2.5">
                    <MapPin size={14} className="text-[#F1B129] shrink-0" />
                    <span>Kendal, Cumbria · Est. {COMPANY.established}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock size={14} className="text-[#F1B129] shrink-0" />
                    <span>Available 7 Days a Week</span>
                  </div>
                </div>
              </div>

              {/* Drawer Bottom Actions */}
              <div className="p-4 border-t border-white/10 bg-[#041B29] space-y-2.5">
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={telLink(COMPANY.phone.andrew)}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-white/10 hover:bg-white/15 text-white rounded-xl font-semibold text-xs transition-colors"
                  >
                    <Phone size={13} className="text-[#F1B129]" />
                    Andrew
                  </a>
                  <a
                    href={telLink(COMPANY.phone.mark)}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-white/10 hover:bg-white/15 text-white rounded-xl font-semibold text-xs transition-colors"
                  >
                    <Phone size={13} className="text-[#F1B129]" />
                    Mark
                  </a>
                </div>
                <Link
                  href="/contact"
                  onClick={() => setIsMobileOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3.5 bg-[#DF2626] hover:bg-[#B91C1C] text-white rounded-xl font-bold text-xs uppercase tracking-wider transition-colors shadow-lg shadow-[#DF2626]/25"
                >
                  Book a Free Site Visit
                  <ArrowRight size={15} />
                </Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile sticky bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 lg:hidden z-40 px-3 py-2.5 bg-white/95 backdrop-blur-md border-t border-gray-200 flex gap-2.5 shadow-[0_-4px_20px_rgba(5,35,52,0.08)]">
        <a
          href={telLink(COMPANY.phone.andrew)}
          className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#052334] text-white rounded-xl font-bold text-xs uppercase tracking-wider active:scale-[0.98] transition-transform"
        >
          <Phone size={14} className="text-[#F1B129]" />
          Call Us
        </a>
        <Link
          href="/contact"
          className="flex-1 flex items-center justify-center gap-1.5 py-3 bg-[#DF2626] text-white rounded-xl font-bold text-xs uppercase tracking-wider active:scale-[0.98] transition-transform"
        >
          Free Quote
          <ArrowRight size={14} />
        </Link>
      </div>
    </>
  );
}
