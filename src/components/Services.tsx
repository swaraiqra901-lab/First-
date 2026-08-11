import React, { useState } from 'react';
import { Sparkles, Clock, Check, Phone, Calendar, ChevronRight } from 'lucide-react';
import { SERVICES, BUSINESS_INFO } from '../data/salonData';
import { ServiceItem } from '../types';

interface ServicesProps {
  onOpenBooking: (serviceTitle?: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onOpenBooking }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'manicure', label: 'Manicures' },
    { id: 'pedicure', label: 'Pedicures' },
    { id: 'gel', label: 'Gel Polish' },
    { id: 'acrylic', label: 'Acrylics' },
    { id: 'art', label: 'Nail Art' },
    { id: 'care', label: 'Special Care' },
  ];

  const filteredServices = selectedCategory === 'all'
    ? SERVICES
    : SERVICES.filter(s => s.category === selectedCategory || (selectedCategory === 'acrylic' && s.category === 'extensions'));

  return (
    <section id="services" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100/80 text-amber-900 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-700" />
            <span>Nail Care Menu</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900">
            Our Premium Services
          </h2>

          <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
            From classic essential manicures to custom artistic extensions, every service is delivered with sanitized equipment, high-grade products, and meticulous care.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-stone-900 text-white shadow-sm'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
              id={`service-tab-${cat.id}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="group bg-gradient-to-b from-[#FCFBFA] to-[#FAF8F5] rounded-2xl p-6 border border-stone-200/90 shadow-2xs hover:shadow-xl hover:border-amber-300/80 transition-all duration-300 flex flex-col justify-between relative"
            >
              {service.popular && (
                <div className="absolute top-4 right-4 bg-amber-900 text-amber-100 text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full border border-amber-800">
                  Popular
                </div>
              )}

              <div>
                {/* Title & Category */}
                <h3 className="font-serif text-2xl font-bold text-stone-900 mb-2 group-hover:text-amber-900 transition-colors">
                  {service.title}
                </h3>

                <p className="text-xs text-stone-600 leading-relaxed mb-4">
                  {service.shortDesc}
                </p>

                {/* Duration & Price Note */}
                <div className="flex items-center justify-between gap-2 py-2.5 px-3 rounded-lg bg-stone-100/80 border border-stone-200/60 mb-5 text-xs font-medium text-stone-700">
                  <div className="flex items-center gap-1.5 text-stone-600">
                    <Clock className="w-3.5 h-3.5 text-rose-800" />
                    <span>{service.duration}</span>
                  </div>
                  <span className="font-semibold text-amber-900 bg-amber-50 px-2 py-0.5 rounded border border-amber-200/60">
                    {service.priceNote}
                  </span>
                </div>

                {/* Highlights List */}
                <ul className="space-y-2 mb-6">
                  {service.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-stone-700">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-stone-200/80 flex items-center gap-2">
                <button
                  onClick={() => onOpenBooking(service.title)}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-medium text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  id={`book-service-${service.id}`}
                >
                  <Calendar className="w-3.5 h-3.5 text-rose-300" />
                  <span>Book Service</span>
                </button>
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="py-2.5 px-3 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-medium flex items-center justify-center transition-colors border border-stone-200"
                  title="Call to inquire"
                  id={`call-service-${service.id}`}
                >
                  <Phone className="w-3.5 h-3.5 text-stone-600" />
                </a>
              </div>

            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="mt-12 p-6 rounded-2xl bg-amber-50/60 border border-amber-200/70 text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xs font-semibold text-amber-950 uppercase tracking-wider">
            Custom Nail Designs & Combinations
          </p>
          <p className="text-xs text-amber-900 leading-relaxed">
            Have a specific nail photo or inspiration from social media? Bring your picture or call us at <a href={`tel:${BUSINESS_INFO.phone}`} className="font-bold underline">{BUSINESS_INFO.phoneFormatted}</a> to discuss custom nail art, group bookings, or repair questions.
          </p>
        </div>

      </div>
    </section>
  );
};
