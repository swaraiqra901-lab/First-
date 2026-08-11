import React from 'react';
import { Calendar, Phone, MapPin, Sparkles, ShieldCheck, Heart, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';
import heroImg from '../assets/images/hero_nail_salon_1786461090475.jpg';

interface HeroProps {
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  return (
    <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-gradient-to-b from-[#FAF7F4] via-[#FCFBFA] to-white">
      {/* Background Decorative Accents */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-rose-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-amber-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-7 text-left space-y-6">
            
            {/* Top Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-100 border border-stone-200/80 text-stone-700 text-xs font-semibold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Ukiah's Local Premier Nail Salon</span>
            </div>

            {/* Heading */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-stone-900 tracking-tight leading-[1.08]">
              Beautiful Nails. <br className="hidden sm:inline" />
              <span className="italic font-normal text-stone-800 bg-gradient-to-r from-stone-900 via-rose-950 to-stone-800 bg-clip-text text-transparent">
                Exceptional Care.
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-stone-600 max-w-2xl font-normal leading-relaxed">
              Welcome to First Nails in Ukiah, California. We provide a tranquil, hygienic salon environment with expert technicians specializing in handcrafted manicures, soothing spa pedicures, durable gel polishes, acrylic sets, and personalized nail art tailored to your style.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={onOpenBooking}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full text-sm font-semibold text-white bg-stone-900 hover:bg-stone-800 active:scale-[0.99] transition-all shadow-md hover:shadow-lg cursor-pointer"
                id="hero-primary-cta"
              >
                <Calendar className="w-4 h-4 text-rose-300" />
                <span>Book an Appointment</span>
              </button>

              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full text-sm font-semibold text-stone-800 bg-white hover:bg-stone-50 transition-all border border-stone-300 shadow-xs hover:border-stone-400"
                id="hero-secondary-cta"
              >
                <Phone className="w-4 h-4 text-rose-800" />
                <span>Call {BUSINESS_INFO.phoneFormatted}</span>
              </a>
            </div>

            {/* Value Props Bar */}
            <div className="pt-6 border-t border-stone-200/60 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-medium text-stone-600">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>Sanitized Equipment</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Custom Nail Art</span>
              </div>
              <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                <MapPin className="w-4 h-4 text-rose-700 shrink-0" />
                <span>536 E Perkins St, Ukiah</span>
              </div>
            </div>

          </div>

          {/* Right Image Feature */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Frame Background Card */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-amber-200/50 via-rose-100/40 to-stone-200/60 rounded-3xl transform rotate-1 scale-[1.01] blur-xs" />

              {/* Main Image Container */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/80 bg-stone-100 group">
                <img
                  src={heroImg}
                  alt="First Nails luxury salon environment in Ukiah CA"
                  className="w-full h-[380px] sm:h-[460px] object-cover object-center group-hover:scale-102 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent" />

                {/* Bottom Overlay Label */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-4 rounded-xl border border-white/60 shadow-lg flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-amber-900 block">First Nails Salon</span>
                    <span className="text-sm font-medium text-stone-900 font-serif">536 E Perkins St, Ukiah</span>
                  </div>
                  <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-md text-xs font-semibold text-amber-900">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    <span>Top Quality</span>
                  </div>
                </div>

              </div>

              {/* Top Right Float Badge */}
              <div className="absolute -top-4 -right-4 bg-white p-3.5 rounded-2xl shadow-xl border border-stone-200 flex items-center gap-3 animate-bounce-slow hidden sm:flex">
                <div className="w-9 h-9 rounded-full bg-rose-100 text-rose-900 flex items-center justify-center">
                  <Heart className="w-5 h-5 fill-rose-500 text-rose-500" />
                </div>
                <div className="text-left pr-2">
                  <span className="text-xs font-bold text-stone-900 block">Trusted Local Service</span>
                  <span className="text-[11px] text-stone-500">Dedicated Care</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
