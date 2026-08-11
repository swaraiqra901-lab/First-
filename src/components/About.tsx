import React from 'react';
import { ShieldCheck, Sparkles, Heart, CheckCircle2, Phone, MapPin } from 'lucide-react';
import { ABOUT_TEXT, BUSINESS_INFO } from '../data/salonData';
import manicureImg from '../assets/images/manicure_nail_art_1786461109973.jpg';

interface AboutProps {
  onOpenBooking: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenBooking }) => {
  return (
    <section id="about" className="py-20 bg-stone-50/70 border-y border-stone-200/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Image Collage */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="rounded-2xl overflow-hidden shadow-xl border border-stone-200/80 bg-white">
                <img
                  src={manicureImg}
                  alt="Professional nail care and manicure at First Nails Ukiah"
                  className="w-full h-[400px] lg:h-[460px] object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Floating Stat Box */}
              <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-stone-900 text-white p-5 rounded-2xl shadow-xl max-w-xs border border-stone-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-rose-500/20 text-rose-300 flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5 text-rose-300" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-rose-200 block">Our Promise</span>
                    <span className="text-sm font-medium text-stone-100">Cleanliness & Unmatched Quality</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Text & Features */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-100/70 text-rose-900 text-xs font-semibold uppercase tracking-wider">
              <span>About Our Salon</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 leading-tight">
              {ABOUT_TEXT.title}
            </h2>

            <p className="text-stone-700 text-base sm:text-lg leading-relaxed font-normal">
              {ABOUT_TEXT.intro}
            </p>

            {/* Core Values / Features */}
            <div className="space-y-3 pt-2">
              {ABOUT_TEXT.details.map((detail, idx) => {
                const [title, ...rest] = detail.split(': ');
                return (
                  <div key={idx} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-stone-200/80 shadow-2xs">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-stone-900 text-sm block">{title}</span>
                      <span className="text-xs text-stone-600 leading-normal block mt-0.5">{rest.join(': ')}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Action Row */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenBooking}
                className="px-6 py-3 rounded-full bg-stone-900 text-white font-semibold text-xs tracking-wider uppercase hover:bg-stone-800 transition-colors shadow-sm cursor-pointer"
                id="about-book-btn"
              >
                Book Your Visit
              </button>
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold text-xs tracking-wider uppercase transition-colors border border-stone-300"
                id="about-call-btn"
              >
                <Phone className="w-3.5 h-3.5 text-stone-600" />
                <span>Call {BUSINESS_INFO.phoneFormatted}</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
