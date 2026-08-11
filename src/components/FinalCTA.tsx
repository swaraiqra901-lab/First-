import React from 'react';
import { Calendar, Phone, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';

interface FinalCTAProps {
  onOpenBooking: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenBooking }) => {
  return (
    <section className="py-20 bg-gradient-to-tr from-amber-950 via-stone-900 to-amber-900 text-white relative overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-900/60 border border-rose-700/50 text-rose-200 text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>Experience First Nails In Ukiah</span>
        </div>

        <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
          Your Perfect Nails Are Waiting.
        </h2>

        <p className="text-stone-300 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
          Book your appointment online or call our Ukiah salon today. Our team is ready to deliver a relaxing, clean, and beautiful nail care experience.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-sm font-bold text-stone-950 bg-rose-200 hover:bg-white active:scale-98 transition-all shadow-lg hover:shadow-xl cursor-pointer"
            id="final-cta-book-btn"
          >
            <Calendar className="w-4 h-4 text-stone-900" />
            <span>Book an Appointment</span>
          </button>

          <a
            href={`tel:${BUSINESS_INFO.phone}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-sm font-bold text-white bg-stone-800/90 hover:bg-stone-700 transition-all border border-stone-600 shadow-sm"
            id="final-cta-call-btn"
          >
            <Phone className="w-4 h-4 text-rose-300" />
            <span>Call {BUSINESS_INFO.phoneFormatted}</span>
          </a>
        </div>

      </div>
    </section>
  );
};
