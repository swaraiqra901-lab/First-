import { BusinessInfo, ServiceItem, GalleryItem, WhyUsReason } from '../types';

import heroImg from '../assets/images/hero_nail_salon_1786461090475.jpg';
import manicureImg from '../assets/images/manicure_nail_art_1786461109973.jpg';
import pedicureImg from '../assets/images/pedicure_spa_relax_1786461126572.jpg';
import acrylicGelImg from '../assets/images/acrylic_gel_design_1786461147636.jpg';

export const BUSINESS_INFO: BusinessInfo = {
  name: "First Nails",
  address: "536 E Perkins St, Ukiah, CA 95482, United States",
  street: "536 E Perkins St",
  cityStateZip: "Ukiah, CA 95482",
  phone: "+1 707-468-9100",
  phoneFormatted: "(707) 468-9100",
  mapsUrl: "https://maps.app.goo.gl/sNtJmPQ7E5u7GrHe9",
  hours: [
    { day: "Monday – Saturday", hours: "Contact us for appointment times" },
    { day: "Sunday", hours: "Call for weekend availability" }
  ]
};

export const SERVICES: ServiceItem[] = [
  {
    id: "manicure",
    title: "Classic & Spa Manicures",
    category: "manicure",
    shortDesc: "Complete nail shaping, gentle cuticle care, hand massage, and high-shine polish.",
    fullDesc: "Pamper your hands with our signature manicure treatment. Includes precision nail shaping, warm cuticle treatment, light hand massage with rich moisturizers, and a long-lasting polish finish.",
    duration: "30 - 45 mins",
    highlights: ["Nail shaping & buffing", "Nourishing cuticle care", "Hydrating hand massage", "Premium polish application"],
    priceNote: "Contact us for pricing",
    popular: true
  },
  {
    id: "pedicure",
    title: "Relaxing Spa Pedicure",
    category: "pedicure",
    shortDesc: "Warm foot soak, exfoliation, nail care, relaxing foot massage, and expert polish.",
    fullDesc: "Rejuvenate tired feet in our clean, plush spa pedicure stations. Enjoy a soothing warm foot soak, scrub exfoliation, cuticle trimming, deep foot massage, and flawless nail color.",
    duration: "45 - 60 mins",
    highlights: ["Soothing warm foot bath", "Exfoliating foot scrub", "Precision nail & cuticle trim", "Relaxing leg & foot massage"],
    priceNote: "Call for details",
    popular: true
  },
  {
    id: "gel-nails",
    title: "Gel Nails & Gel Polish",
    category: "gel",
    shortDesc: "Durable, high-gloss LED-cured finish that lasts up to 2-3 weeks without chipping.",
    fullDesc: "Get bright, smudge-free color cured under LED light. Perfect for busy lifestyles requiring long-lasting shine and strength without damage to your natural nail bed.",
    duration: "45 - 60 mins",
    highlights: ["Instant drying under LED light", "Chip-resistant shine", "Wide array of gel shades", "Gentle removal & soak off"],
    priceNote: "Contact us for pricing",
    popular: true
  },
  {
    id: "acrylic-nails",
    title: "Acrylic Full Sets & Fills",
    category: "acrylic",
    shortDesc: "Strong, beautiful acrylic overlays or extensions tailored to your preferred length and shape.",
    fullDesc: "Enhance length and strength with custom acrylic sets. Crafted with expert technique to create seamless, natural-looking nail enhancements that resist breakage.",
    duration: "60 - 75 mins",
    highlights: ["Custom length & shape (Coffin, Almond, Square, Stiletto)", "High durability & resilience", "Smooth full set or refill", "Custom topcoat finish"],
    priceNote: "Call for details"
  },
  {
    id: "nail-extensions",
    title: "Nail Extensions",
    category: "extensions",
    shortDesc: "Premium tip and extension overlays for added length and sophisticated beauty.",
    fullDesc: "Ideal for clients wanting instant elegant length. Our technicians precisely apply lightweight extensions that look natural and feel comfortable every day.",
    duration: "60 - 90 mins",
    highlights: ["Natural-look nail tips", "Customizable length & curvature", "Strong bonding finish", "Custom color coating"],
    priceNote: "Contact us for pricing"
  },
  {
    id: "nail-art",
    title: "Custom Nail Art & Designs",
    category: "art",
    shortDesc: "Hand-painted artwork, French tips, ombre gradients, chrome finishes, and jewel accents.",
    fullDesc: "Express your unique aesthetic with customized nail artistry. From timeless French tips and delicate floral lines to bold metallic chrome accents and festive designs.",
    duration: "Varies by design",
    highlights: ["Hand-painted custom patterns", "Trendy French & Ombre designs", "Glitter & Chrome accents", "Rhinestone & Foil detail work"],
    priceNote: "Call for details",
    popular: true
  },
  {
    id: "other-care",
    title: "Other Nail Care Services",
    category: "care",
    shortDesc: "Nail repair, polish removal, cuticle nourishment, strength treatments, and custom touch-ups.",
    fullDesc: "Maintain healthy, radiant nails with our restorative treatments. Includes individual nail repair, gentle acrylic/gel removal, conditioning oil treatments, and polish changes.",
    duration: "15 - 30 mins",
    highlights: ["Nail repair & re-balancing", "Safe acrylic & gel removal", "Deep cuticle oil therapy", "Quick polish change"],
    priceNote: "Contact us for pricing"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Luxury Blush Nail Art",
    category: "art",
    imageUrl: manicureImg,
    tag: "Nail Art & Manicure"
  },
  {
    id: "g2",
    title: "Spa Pedicure Experience",
    category: "pedicure",
    imageUrl: pedicureImg,
    tag: "Relaxing Pedicure"
  },
  {
    id: "g3",
    title: "French Ombre Acrylic Extensions",
    category: "gel",
    imageUrl: acrylicGelImg,
    tag: "Acrylic & Gel Extensions"
  },
  {
    id: "g4",
    title: "Serene First Nails Interior",
    category: "salon",
    imageUrl: heroImg,
    tag: "Salon Environment"
  },
  {
    id: "g5",
    title: "Elegant Gel Gloss Finish",
    category: "manicure",
    imageUrl: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80",
    tag: "Gel Polish"
  },
  {
    id: "g6",
    title: "Custom Minimalist Nail Line Art",
    category: "art",
    imageUrl: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=800&q=80",
    tag: "Hand-Painted Design"
  },
  {
    id: "g7",
    title: "Precision Cuticle & Polish Care",
    category: "manicure",
    imageUrl: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=800&q=80",
    tag: "Classic Manicure"
  },
  {
    id: "g8",
    title: "Hydrating Foot Soak & Scrub",
    category: "pedicure",
    imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
    tag: "Foot Care"
  }
];

export const WHY_CHOOSE_US: WhyUsReason[] = [
  {
    id: "w1",
    icon: "Sparkles",
    title: "Professional Nail Care",
    description: "Our skilled technicians are dedicated to mastering classic techniques and modern nail trends with artistic accuracy."
  },
  {
    id: "w2",
    icon: "Eye",
    title: "Attention to Detail",
    description: "We carefully inspect cuticle health, edge symmetry, and smooth finishes on every single nail."
  },
  {
    id: "w3",
    icon: "ShieldCheck",
    title: "Clean & Welcoming Environment",
    description: "We adhere strictly to health and sanitation standards, utilizing sanitized tools and clean spa equipment for your peace of mind."
  },
  {
    id: "w4",
    icon: "Award",
    title: "Beautiful, Long-Lasting Results",
    description: "We use high-grade polishes, gels, and acrylics designed to hold brilliant color and resist chipping."
  },
  {
    id: "w5",
    icon: "HeartHandshake",
    title: "Friendly Customer Service",
    description: "Enjoy a calm, welcoming atmosphere where every guest receives personalized care and attentive service."
  },
  {
    id: "w6",
    icon: "MapPin",
    title: "Convenient Ukiah Location",
    description: "Located centrally at 536 E Perkins St with easy access and nearby parking for your salon visit."
  }
];

export const ABOUT_TEXT = {
  title: "Welcome to First Nails",
  subtitle: "Ukiah's Destination for Elegant Nail Styling & Rejuvenation",
  intro: "At First Nails in Ukiah, California, we believe that taking care of your nails is an essential ritual of self-care and confidence. Located conveniently on East Perkins Street, our salon is crafted to offer a tranquil escape where modern beauty meets meticulous craftsmanship.",
  details: [
    "Cleanliness & Complete Sanitization: Your health and safety are our highest priorities. All tools undergo thorough multi-step sterilization, and single-use liners and buffers are used for every service.",
    "Uncompromising Attention to Detail: From flawless acrylic shaping to smooth gel coats and intricate hand-painted nail art, our technicians take pride in precision.",
    "Comfortable, Welcoming Atmosphere: Relax in comfortable seating while our friendly team listens to your aesthetic preferences.",
    "Customer Satisfaction Guaranteed: We want you to walk out feeling pampered, refreshed, and confident in your long-lasting manicure or pedicure."
  ]
};
