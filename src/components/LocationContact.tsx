import React from 'react';
import { MapPin, Phone, ExternalLink, Navigation, Clock, ShieldCheck, Mail, Calendar } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';

interface LocationContactProps {
  onOpenBooking: () => void;
}

export const LocationContact: React.FC<LocationContactProps> = ({ onOpenBooking }) => {
  return (
    <section id="location" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100/80 text-amber-900 text-xs font-semibold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5 text-amber-700" />
            <span>Visit Us In Ukiah</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900">
            Location & Contact Information
          </h2>

          <p className="text-stone-600 text-base sm:text-lg">
            We are conveniently located on East Perkins Street in Ukiah, California. Stop by or call us to plan your next nail treatment!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Business Info Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Address & Phone Box */}
            <div className="bg-[#FAF8F5] p-8 rounded-2xl border border-stone-200/90 shadow-xs space-y-6">
              
              <div>
                <span className="text-xs uppercase tracking-widest font-bold text-amber-900 block mb-1">
                  Business Name
                </span>
                <h3 className="font-serif text-3xl font-bold text-stone-900">
                  {BUSINESS_INFO.name}
                </h3>
              </div>

              <div className="space-y-4 pt-2">
                
                {/* Address */}
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5 text-amber-800" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider block">Address</span>
                    <p className="text-sm font-semibold text-stone-900 mt-0.5">
                      536 E Perkins St<br />
                      Ukiah, CA 95482
                    </p>
                    <span className="text-xs text-stone-500 block mt-0.5">United States</span>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3 pt-2">
                  <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-900 flex items-center justify-center shrink-0 mt-0.5">
                    <Phone className="w-5 h-5 text-rose-800" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider block">Phone Number</span>
                    <a
                      href={`tel:${BUSINESS_INFO.phone}`}
                      className="text-lg font-bold text-stone-900 hover:text-amber-900 transition-colors block mt-0.5"
                    >
                      {BUSINESS_INFO.phone}
                    </a>
                    <span className="text-xs text-stone-500 block">Tap to call directly</span>
                  </div>
                </div>

              </div>

              {/* Primary Action Buttons */}
              <div className="pt-4 border-t border-stone-200/80 flex flex-col sm:flex-row gap-3">
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="flex-1 py-3.5 px-5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-sm"
                  id="location-call-now-btn"
                >
                  <Phone className="w-4 h-4 text-rose-300" />
                  <span>Call Now</span>
                </a>

                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3.5 px-5 rounded-xl bg-white hover:bg-stone-50 text-stone-800 font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors border border-stone-300 shadow-2xs"
                  id="location-get-directions-btn"
                >
                  <Navigation className="w-4 h-4 text-rose-800" />
                  <span>Get Directions</span>
                </a>
              </div>

            </div>

            {/* Hours & Appointments Info */}
            <div className="bg-stone-900 text-white p-6 rounded-2xl border border-stone-800 space-y-4">
              <div className="flex items-center gap-2 text-rose-300 text-xs uppercase font-bold tracking-wider">
                <Clock className="w-4 h-4" />
                <span>Hours & Availability</span>
              </div>
              <p className="text-xs text-stone-300 leading-relaxed">
                We accept both walk-ins and advance appointments. For today's specific opening hours or group availability, please call us directly at <a href={`tel:${BUSINESS_INFO.phone}`} className="text-rose-200 underline font-semibold">{BUSINESS_INFO.phoneFormatted}</a>.
              </p>
              <button
                onClick={onOpenBooking}
                className="w-full py-3 rounded-xl bg-rose-200 hover:bg-white text-stone-950 font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                id="location-book-online-btn"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Request Appointment Online</span>
              </button>
            </div>

          </div>

          {/* Right Column: Google Maps Embed Frame */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="bg-[#FAF8F5] p-3 rounded-2xl border border-stone-200/90 shadow-sm flex-1 flex flex-col justify-between">
              
              {/* Map Iframe */}
              <div className="relative w-full h-[360px] sm:h-[420px] rounded-xl overflow-hidden border border-stone-200/80 bg-stone-200">
                <iframe
                  title="First Nails Location Map in Ukiah CA"
                  src="https://maps.google.com/maps?q=First+Nails+536+E+Perkins+St+Ukiah+CA+95482&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                  allowFullScreen
                />
              </div>

              {/* Map Link Footer */}
              <div className="pt-3 px-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-600">
                <div className="flex items-center gap-1.5 font-medium text-stone-800">
                  <MapPin className="w-4 h-4 text-rose-700 shrink-0" />
                  <span>536 E Perkins St, Ukiah, CA 95482</span>
                </div>
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-amber-900 font-bold hover:underline"
                  id="open-google-maps-link"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
