import React from 'react';
import { Phone, MapPin, ExternalLink, Heart, Sparkles, Navigation } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';

interface FooterProps {
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  return (
    <footer className="bg-stone-950 text-stone-300 border-t border-stone-800 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-amber-200 to-rose-200 flex items-center justify-center text-stone-950 font-serif font-bold text-lg">
                FN
              </div>
              <span className="font-serif text-2xl font-bold text-white tracking-tight">
                First Nails
              </span>
            </div>

            <p className="text-xs text-stone-400 max-w-sm leading-relaxed">
              Ukiah's local nail salon offering high-quality manicures, spa pedicures, gel polishes, acrylic sets, and custom nail art in a clean, welcoming atmosphere.
            </p>

            <div className="pt-2 text-xs text-stone-400 space-y-2">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-rose-400 shrink-0" />
                <span>536 E Perkins St, Ukiah, CA 95482, United States</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-rose-400 shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phone}`} className="hover:text-white transition-colors font-semibold">
                  +1 707-468-9100
                </a>
              </div>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="lg:col-span-3 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-300 block">
              Quick Navigation
            </span>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <a href="#about" className="hover:text-white transition-colors">About First Nails</a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">Services & Care Menu</a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-white transition-colors">Why Choose Us</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">Nail Design Gallery</a>
              </li>
              <li>
                <a href="#location" className="hover:text-white transition-colors">Location & Directions</a>
              </li>
            </ul>
          </div>

          {/* Business & Maps Link */}
          <div className="lg:col-span-4 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-300 block">
              Google Maps & Booking
            </span>
            <p className="text-xs text-stone-400 leading-relaxed">
              Find us on Google Maps or schedule your visit online. Walk-ins are always welcomed subject to daily technician availability.
            </p>

            <div className="flex flex-col gap-2.5 pt-1">
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-stone-200 border border-stone-800 text-xs font-semibold transition-colors"
                id="footer-maps-link"
              >
                <div className="flex items-center gap-2">
                  <Navigation className="w-3.5 h-3.5 text-rose-400" />
                  <span>Open First Nails on Google Maps</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-stone-500" />
              </a>

              <button
                onClick={onOpenBooking}
                className="w-full py-2.5 px-4 rounded-xl bg-rose-200 hover:bg-white text-stone-950 font-semibold text-xs transition-colors cursor-pointer text-center"
                id="footer-book-btn"
              >
                Book Appointment Online
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Rights */}
        <div className="mt-12 pt-8 border-t border-stone-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} First Nails. All rights reserved. 536 E Perkins St, Ukiah, CA 95482.</p>
          <div className="flex items-center gap-1">
            <span>Crafted with care for Ukiah, CA</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
