import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Calendar, Menu, X, Sparkles, Clock } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';

interface HeaderProps {
  onOpenBooking: (serviceTitle?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBooking }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Why Choose Us', href: '#why-us' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Location & Contact', href: '#location' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 transition-all duration-300">
      {/* Top Banner */}
      <div className="bg-amber-950 text-amber-100/90 text-xs py-2 px-4 border-b border-amber-900/40">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <div className="flex items-center gap-4 flex-wrap justify-center sm:justify-start">
            <a 
              href={`tel:${BUSINESS_INFO.phone}`} 
              className="flex items-center gap-1.5 hover:text-white transition-colors"
              id="header-top-phone"
            >
              <Phone className="w-3.5 h-3.5 text-rose-300" />
              <span>{BUSINESS_INFO.phoneFormatted}</span>
            </a>
            <span className="hidden md:inline text-amber-700">•</span>
            <a 
              href={BUSINESS_INFO.mapsUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-white transition-colors hidden sm:flex"
              id="header-top-address"
            >
              <MapPin className="w-3.5 h-3.5 text-rose-300" />
              <span>{BUSINESS_INFO.street}, {BUSINESS_INFO.cityStateZip}</span>
            </a>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1 text-[11px] bg-amber-900/60 px-2.5 py-0.5 rounded-full text-rose-200">
              <Sparkles className="w-3 h-3 text-amber-300" />
              Walk-ins & Appointments Welcome
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav 
        className={`transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-sm py-3 border-b border-stone-200/80' 
            : 'bg-white/80 backdrop-blur-sm py-4 border-b border-stone-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group" id="header-logo-link">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-rose-100 to-amber-100 border border-amber-200/80 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
              <span className="font-serif text-xl font-bold text-stone-800 tracking-tight">FN</span>
            </div>
            <div>
              <span className="font-serif text-2xl font-bold tracking-tight text-stone-900 block leading-none">
                First Nails
              </span>
              <span className="text-[10px] tracking-widest uppercase text-amber-800 font-medium block mt-1">
                Ukiah, CA
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-stone-600">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-stone-900 transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-rose-400 hover:after:w-full after:transition-all"
                id={`nav-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold text-stone-700 bg-stone-100 hover:bg-stone-200 transition-colors border border-stone-200"
              id="header-call-btn"
            >
              <Phone className="w-3.5 h-3.5 text-stone-600" />
              <span>Call Salon</span>
            </a>
            <button
              onClick={() => onOpenBooking()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-stone-900 hover:bg-stone-800 transition-all shadow-sm hover:shadow-md cursor-pointer"
              id="header-book-btn"
            >
              <Calendar className="w-3.5 h-3.5 text-rose-300" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => onOpenBooking()}
              className="sm:hidden px-3.5 py-1.5 rounded-full text-xs font-semibold text-white bg-stone-900"
              id="mobile-header-book-btn"
            >
              Book
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-stone-700 hover:bg-stone-100 transition-colors"
              aria-label="Toggle Navigation Menu"
              id="mobile-menu-toggle-btn"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-stone-200 px-4 pt-3 pb-6 space-y-3 shadow-lg">
            <div className="flex flex-col space-y-2 pt-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-base font-medium text-stone-800 hover:bg-rose-50/50 hover:text-rose-900 transition-colors"
                  id={`mobile-nav-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="pt-4 border-t border-stone-100 flex flex-col gap-2.5">
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-stone-100 text-stone-800 font-medium text-sm border border-stone-200"
                id="mobile-menu-call-btn"
              >
                <Phone className="w-4 h-4 text-stone-600" />
                <span>Call +1 707-468-9100</span>
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-stone-900 text-white font-medium text-sm shadow-sm"
                id="mobile-menu-book-btn"
              >
                <Calendar className="w-4 h-4 text-rose-300" />
                <span>Book an Appointment</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
