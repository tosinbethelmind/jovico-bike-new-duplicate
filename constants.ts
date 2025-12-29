import { Product, ProductCategory, ServicePackage, Testimonial } from './types';

export const COMPANY_PHONE = "08033139171";
export const COMPANY_ADDRESS = "Amuwo-Odofin, Lagos, Nigeria";
export const WHATSAPP_LINK = "https://wa.me/2348033139171";

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Spectre X Sport',
    category: ProductCategory.BIKES,
    price: 4000000,
    image: 'https://images.unsplash.com/photo-1622185135505-2d79504399d9?auto=format&fit=crop&q=80&w=800',
    specs: {
      power: '4000W',
      battery: '72V Graphene',
      range: '120km',
      speed: '100km/h'
    },
    description: 'The flagship high-performance electric sport bike designed for Lagos highways. Features advanced regenerative braking and sport suspension.',
    inStock: true,
    isNew: true
  },
  {
    id: 'p2',
    name: 'Surge Yz Sport',
    category: ProductCategory.BIKES,
    price: 2400000,
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=800',
    specs: {
      power: '2000W',
      battery: '72V Lead-Acid',
      range: '80km',
      speed: '75km/h'
    },
    description: 'A versatile commuter bike balancing power and efficiency. Perfect for daily navigation through city traffic.',
    inStock: true
  },
  {
    id: 'p3',
    name: 'EcoRider Delivery',
    category: ProductCategory.BIKES,
    price: 950000,
    image: 'https://images.unsplash.com/photo-1609630856027-a2e6fb4e4024?auto=format&fit=crop&q=80&w=800',
    specs: {
      power: '1000W',
      battery: '60V Lead-Acid',
      range: '60km',
      speed: '50km/h'
    },
    description: 'Built specifically for logistics and delivery services. Rugged frame with heavy load capacity.',
    inStock: true
  },
  {
    id: 'p4',
    name: 'Graphene Power Pack Pro',
    category: ProductCategory.BATTERIES,
    price: 850000,
    image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800',
    specs: {
      voltage: '72V',
      battery: '35Ah Graphene'
    },
    description: 'High-density graphene battery technology offering 3x the cycle life of standard lead-acid batteries.',
    inStock: false
  },
  {
    id: 'p5',
    name: 'HyperDrive 3000 Motor',
    category: ProductCategory.MOTORS,
    price: 450000,
    image: 'https://images.unsplash.com/photo-1562408590-e32931084e23?auto=format&fit=crop&q=80&w=800',
    specs: {
      power: '3000W',
      voltage: '72V'
    },
    description: 'High-torque brushless DC hub motor for conversion kits or replacements.',
    inStock: true
  },
  {
    id: 'p6',
    name: 'Smart Vector Controller',
    category: ProductCategory.CONTROLLERS,
    price: 150000,
    image: 'https://images.unsplash.com/photo-1616788494707-ec7632607ba9?auto=format&fit=crop&q=80&w=800',
    specs: {
      voltage: '48V-72V',
      power: '100A'
    },
    description: 'Sine wave controller for smooth acceleration and silent operation.',
    inStock: true
  }
];

export const SERVICES: ServicePackage[] = [
  {
    id: 's1',
    title: 'Standard Maintenance',
    price: '₦25,000',
    description: 'Regular checkup to keep your e-bike running smoothly.',
    features: ['Brake adjustment', 'Tire pressure check', 'Electrical system diagnostic', 'Bolt tightening']
  },
  {
    id: 's2',
    title: 'Battery Health Service',
    price: '₦45,000',
    description: 'Deep dive into your battery performance and connections.',
    features: ['Cell balancing', 'Capacity testing', 'Terminal cleaning', 'Firmware update']
  },
  {
    id: 's3',
    title: 'Annual Pro Plan',
    price: '₦75,000/year',
    description: 'Complete peace of mind for heavy users.',
    features: ['3 Standard services', 'Priority booking', '10% off spare parts', 'Emergency roadside assistance (Lagos)']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Chinedu O.',
    location: 'Lekki Phase 1',
    text: "The Spectre X Sport is a beast! I've been riding it to work for 6 months and haven't visited a petrol station since. Jovico's after-sales support is top-notch.",
    role: 'Software Engineer',
    rating: 5
  },
  {
    id: 't2',
    name: 'Bayo Logistics',
    location: 'Ikeja',
    text: "We bought 5 EcoRider bikes for our dispatch fleet. The savings on fuel are massive, and maintenance is minimal compared to our petrol bikes.",
    role: 'Business Owner',
    rating: 5
  },
  {
    id: 't3',
    name: 'Sarah A.',
    location: 'Surulere',
    text: "I was skeptical about e-bikes in Lagos, but the technicians at Jovico explained everything clearly. My Surge Yz is perfect for my daily commute.",
    role: 'Banker',
    rating: 4
  }
];