import React from 'react';
import { WHY_CHOOSE_US, BUSINESS_INFO } from '../data/salonData';
import { Sparkles, Eye, ShieldCheck, Award, HeartHandshake, MapPin, Phone } from 'lucide-react';

interface WhyChooseUsProps {
  onOpenBooking: () => void;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ onOpenBooking }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-amber-800" />;
      case 'Eye': return <Eye className="w-6 h-6 text-amber-800" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-amber-800" />;
      case 'Award': return <Award className="w-6 h-6 text-amber-800" />;
      case 'HeartHandshake': return <HeartHandshake className="w-6 h-6 text-amber-800" />;
      case 'MapPin': return <MapPin className="w-6 h-6 text-amber-800" />;
      default: return <Sparkles className="w-6 h-6 text-amber-800" />;
    }
  };

  return (
    <section id="why-us" className="py-20 bg-stone-900 text-white relative overflow-hidden">
      {/* Background Subtle Gradient Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-stone-800/60 via-stone-900 to-stone-950 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-950/80 border border-rose-800/50 text-rose-300 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>The First Nails Advantage</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-stone-100">
            Why Choose First Nails
          </h2>

          <p className="text-stone-300 text-base sm:text-lg font-light leading-relaxed">
            We hold ourselves to elevated standards in cleanliness, technique, and personal service so that every appointment feels relaxing and worthwhile.
          </p>
        </div>

        {/* 6 Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US.map((item) => (
            <div
              key={item.id}
              className="bg-stone-800/80 border border-stone-700/80 p-8 rounded-2xl hover:border-amber-400/60 hover:bg-stone-800 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-100 to-rose-100 flex items-center justify-center mb-6 shadow-sm group-hover:scale-105 transition-transform">
                  {getIcon(item.icon)}
                </div>

                <h3 className="font-serif text-2xl font-bold text-stone-100 mb-3 group-hover:text-rose-200 transition-colors">
                  {item.title}
                </h3>

                <p className="text-stone-300 text-sm leading-relaxed font-light">
                  {item.description}
                </p>
              </div>

              <div className="pt-6 mt-4 border-t border-stone-700/50 flex items-center text-xs text-rose-300 font-medium">
                <span>First Nails Quality</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-stone-800/90 border border-stone-700 px-8 py-6 rounded-2xl shadow-xl">
            <span className="text-sm font-medium text-stone-200">
              Ready to experience Ukiah's premier nail care?
            </span>
            <div className="flex items-center gap-3">
              <button
                onClick={onOpenBooking}
                className="px-5 py-2.5 rounded-full bg-rose-200 text-stone-950 hover:bg-white font-semibold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                id="why-us-book-btn"
              >
                Schedule Appointment
              </button>
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="px-5 py-2.5 rounded-full bg-stone-700 text-stone-100 hover:bg-stone-600 font-semibold text-xs uppercase tracking-wider transition-colors"
                id="why-us-call-btn"
              >
                Call Salon
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
