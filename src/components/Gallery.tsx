import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/salonData';
import { GalleryItem } from '../types';
import { Sparkles, Maximize2, X, ChevronLeft, ChevronRight, Phone } from 'lucide-react';

export const Gallery: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');
  const [activeImage, setActiveImage] = useState<GalleryItem | null>(null);

  const categories = [
    { id: 'all', label: 'All Showcase' },
    { id: 'manicure', label: 'Manicure & Gel' },
    { id: 'pedicure', label: 'Spa Pedicure' },
    { id: 'art', label: 'Nail Art' },
    { id: 'salon', label: 'Salon Interior' },
  ];

  const filteredItems = filter === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === filter || (filter === 'manicure' && item.category === 'gel'));

  const handleNext = () => {
    if (!activeImage) return;
    const currentIndex = filteredItems.findIndex(i => i.id === activeImage.id);
    const nextIndex = (currentIndex + 1) % filteredItems.length;
    setActiveImage(filteredItems[nextIndex]);
  };

  const handlePrev = () => {
    if (!activeImage) return;
    const currentIndex = filteredItems.findIndex(i => i.id === activeImage.id);
    const prevIndex = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
    setActiveImage(filteredItems[prevIndex]);
  };

  return (
    <section id="gallery" className="py-20 bg-stone-50/80 border-y border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-100/80 text-rose-900 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-rose-700" />
            <span>Inspiration Gallery</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900">
            Nail Design & Salon Showcase
          </h2>

          <p className="text-stone-600 text-base sm:text-lg">
            Explore our portfolio of manicures, pedicures, acrylic sets, and artistic designs crafted right here at First Nails in Ukiah.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                filter === cat.id
                  ? 'bg-stone-900 text-white shadow-sm'
                  : 'bg-white text-stone-600 hover:bg-stone-200 border border-stone-200/80'
              }`}
              id={`gallery-filter-${cat.id}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveImage(item)}
              className="group relative rounded-2xl overflow-hidden bg-white border border-stone-200 shadow-2xs hover:shadow-xl transition-all duration-300 cursor-pointer h-72"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-5 flex flex-col justify-end text-white">
                <span className="text-[10px] uppercase font-bold tracking-wider text-rose-300 block mb-1">
                  {item.tag}
                </span>
                <h3 className="font-serif text-lg font-bold leading-tight">
                  {item.title}
                </h3>
                <div className="mt-3 inline-flex items-center gap-1.5 text-xs text-amber-200 font-medium">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Click to expand</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <div className="fixed inset-0 z-50 bg-stone-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full bg-stone-900 rounded-3xl overflow-hidden border border-stone-800 shadow-2xl flex flex-col md:flex-row">
            
            {/* Image Box */}
            <div className="relative flex-1 bg-black flex items-center justify-center min-h-[300px] md:min-h-[480px]">
              <img
                src={activeImage.imageUrl}
                alt={activeImage.title}
                className="max-h-[80vh] w-auto object-contain"
                referrerPolicy="no-referrer"
              />

              {/* Prev / Next Controls */}
              <button
                onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-stone-900/80 hover:bg-stone-800 text-white border border-stone-700 transition-colors cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={(e) => { e.stopPropagation(); handleNext(); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-stone-900/80 hover:bg-stone-800 text-white border border-stone-700 transition-colors cursor-pointer"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Side Info */}
            <div className="p-6 md:w-80 bg-stone-900 text-white flex flex-col justify-between border-t md:border-t-0 md:border-l border-stone-800">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider font-bold text-rose-300">
                    {activeImage.tag}
                  </span>
                  <button
                    onClick={() => setActiveImage(null)}
                    className="p-1.5 rounded-full text-stone-400 hover:text-white hover:bg-stone-800 transition-colors cursor-pointer"
                    id="close-lightbox-btn"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <h3 className="font-serif text-2xl font-bold text-stone-100">
                  {activeImage.title}
                </h3>

                <p className="text-xs text-stone-400 leading-relaxed">
                  Crafted by our skilled technicians at First Nails in Ukiah. Bring this photo to your appointment or call us to request a similar nail design!
                </p>
              </div>

              <div className="pt-6 space-y-2">
                <a
                  href={`tel:+17074689100`}
                  className="w-full py-3 rounded-xl bg-rose-200 text-stone-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-white transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call to Request Design</span>
                </a>
              </div>

            </div>

          </div>
        </div>
      )}
    </section>
  );
};
