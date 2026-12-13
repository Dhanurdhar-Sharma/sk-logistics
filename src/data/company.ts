export interface TestimonialItem {
  id: string;
  authorName: string;
  companyAndRole: string;
  city: string;
  quote: string;
  vehicleUsed?: string;
  isPlaceholder: boolean;
}

export interface CompanyInfo {
  name: string;
  shortName: string;
  tagline: string;
  legalNote: string;
  isPlaceholderProfile: boolean;
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    additionalPhones?: Array<{ display: string; href: string }>;
    whatsappNumber: string; // Digits only with country code, e.g. 9198XXXXXXXX
    whatsappDisplay: string;
    email: string;
    dispatchHours: string;
  };
  address: {
    line1: string;
    line2: string;
    city: string;
    state: string;
    pincode?: string;
    country: string;
  };
  registration: {
    gstin: string;
    pan: string;
  };
  forms: {
    /**
     * External static-friendly form endpoint (e.g. Formspree: https://formspree.io/f/YOUR_ID
     * or Web3Forms: https://api.web3forms.com/submit).
     * Leave empty or keep placeholder flag true until configured; the UI will NEVER fake a
     * successful submission and will offer direct WhatsApp/Email fallback when unconfigured.
     */
    endpoint: string;
    provider: 'formspree' | 'web3forms' | 'unconfigured';
    web3formsAccessKey?: string;
  };
  supabase: {
    /**
     * Supabase Project URL & Anon Key for static-compatible Enquiry Storage + Admin Auth (/admin).
     * You can either set PUBLIC_SUPABASE_URL & PUBLIC_SUPABASE_ANON_KEY in .env / GitHub Actions
     * OR fill these values directly. Keep Service Role Key strictly secret (never put it here).
     */
    url: string;
    anonKey: string;
    tableName: string;
  };
  socials: {
    linkedin?: string;
    instagram?: string;
    facebook?: string;
    youtube?: string;
  };
  whyChooseUs: Array<{
    title: string;
    description: string;
    icon: 'truck' | 'users' | 'badge-indian-rupee' | 'layers' | 'clock' | 'headphones';
  }>;
  industriesServed: Array<{
    name: string;
    description: string;
    icon: 'factory' | 'shopping-bag' | 'package' | 'hard-hat' | 'wheat' | 'boxes';
    typicalVehicles: string;
  }>;
  testimonials: TestimonialItem[];
}

/**
 * CENTRALIZED COMPANY CONFIGURATION
 * Replace placeholder values below with verified company details before production go-live.
 */
export const COMPANY: CompanyInfo = {
  name: 'SK Logistics',
  shortName: 'SK Logistics',
  tagline: 'Commercial Truck, Tempo & Heavy Cargo Transportation Across India',
  legalNote: 'All disputes subject to Jaipur jurisdiction only.',
  isPlaceholderProfile: false,
  contact: {
    phoneDisplay: '+91 86196 87664',
    phoneHref: 'tel:+918619687664',
    additionalPhones: [
      { display: '+91 88750 02046', href: 'tel:+918875002046' },
      { display: '+91 75682 11836', href: 'tel:+917568211836' },
    ],
    whatsappNumber: '918619687664',
    whatsappDisplay: '+91 86196 87664',
    email: 'sklogisticsbagroo@gmail.com',
    dispatchHours: 'Monday – Saturday, 08:00 AM – 09:00 PM IST',
  },
  address: {
    line1: 'B.O.: 21, Saran Chambers, Near Mittal Kanta',
    line2: 'RIICO Vistar, Bagru',
    city: 'Jaipur',
    state: 'Rajasthan',
    country: 'India',
  },
  registration: {
    gstin: '08ASBPM7322C1Z2',
    pan: 'ASBPM7322C',
  },
  forms: {
    endpoint: '',
    provider: 'unconfigured',
  },
  supabase: {
    url: 'https://ccysnobaikcjhxhlshco.supabase.co',
    anonKey: 'sb_publishable_-NHFloWfGi6_7ih81RoMCQ_Kl11yPQu',
    tableName: 'enquiries',
  },
  socials: {
    linkedin: 'https://www.linkedin.com',
    instagram: 'https://www.instagram.com',
    facebook: 'https://www.facebook.com',
  },
  whyChooseUs: [
    {
      title: 'Reliable Transportation',
      description:
        'Structured dispatch coordination for commercial loads using fleet categories suited to your cargo weight and dimensions.',
      icon: 'truck',
    },
    {
      title: 'Experienced Team',
      description:
        'Operations coordinators who help match vehicle body length, loading height, and route requirements before dispatch.',
      icon: 'users',
    },
    {
      title: 'Competitive Quotations',
      description:
        'Clear, route-based trip quotations provided directly after reviewing pickup city, destination, and vehicle specification.',
      icon: 'badge-indian-rupee',
    },
    {
      title: 'Multiple Vehicle Options',
      description:
        'From compact 750 kg mini trucks and pickups to 14–32 ft containers, heavy multi-axle trucks, and 40 ft trailers.',
      icon: 'layers',
    },
    {
      title: 'Timely Delivery Focus',
      description:
        'Planned pickup windows and corridor-appropriate vehicle selection aimed at predictable transit schedules.',
      icon: 'clock',
    },
    {
      title: 'Customer Assistance',
      description:
        'Direct support via WhatsApp, phone, and structured quote forms from enquiry through vehicle placement.',
      icon: 'headphones',
    },
  ],
  industriesServed: [
    {
      name: 'Manufacturing',
      description: 'Raw materials, machined components, packaging rolls, and finished factory dispatches.',
      icon: 'factory',
      typicalVehicles: '14–22 ft Trucks, 32 ft Containers',
    },
    {
      name: 'Retail',
      description: 'Store replenishment, FMCG cartons, consumer durables, and regional warehouse transfers.',
      icon: 'shopping-bag',
      typicalVehicles: 'Mini Trucks, Tempos, 14–17 ft Trucks',
    },
    {
      name: 'E-commerce',
      description: 'Hub-to-hub linehaul, closed-container parcel movement, and last-mile urban distribution.',
      icon: 'package',
      typicalVehicles: '32 ft SXL/MXL Containers, Pickups',
    },
    {
      name: 'Construction',
      description: 'Steel bars, hardware, tiles, plumbing supplies, and site equipment movement.',
      icon: 'hard-hat',
      typicalVehicles: 'Pickups, 19–22 ft Open Trucks, Heavy Trucks',
    },
    {
      name: 'Agriculture',
      description: 'Packaged agri-inputs, sacks, produce crates, and mandi-to-processing hub transport.',
      icon: 'wheat',
      typicalVehicles: 'Pickups, Tempos, 17–22 ft Open Trucks',
    },
    {
      name: 'Industrial Goods',
      description: 'Palletized machinery, electrical panels, drums, and heavy project cargo.',
      icon: 'boxes',
      typicalVehicles: 'Heavy-Duty Trucks, 40 ft Flatbed Trailers',
    },
  ],
  testimonials: [
    {
      id: 'placeholder-1',
      authorName: '[Client Name — Placeholder]',
      companyAndRole: '[Operations Manager, Verified Manufacturing Client]',
      city: 'Pune / Bhiwandi Corridor',
      quote:
        'Placeholder slot for an authentic, verified customer review describing fleet placement and communication quality. Replace in src/data/company.ts before publishing.',
      vehicleUsed: '14 Feet Eicher Truck',
      isPlaceholder: true,
    },
    {
      id: 'placeholder-2',
      authorName: '[Client Name — Placeholder]',
      companyAndRole: '[Supply Chain Lead, Verified Retail / FMCG Client]',
      city: 'Delhi NCR – Ahmedabad',
      quote:
        'Placeholder slot for an authentic client review covering closed-container safety and quotation clarity. Only verified client feedback should be published here.',
      vehicleUsed: '32 Feet Container Truck',
      isPlaceholder: true,
    },
    {
      id: 'placeholder-3',
      authorName: '[Client Name — Placeholder]',
      companyAndRole: '[Procurement Coordinator, Verified Industrial Client]',
      city: 'Bengaluru – Chennai',
      quote:
        'Placeholder slot for an authentic client testimonial on multi-city cargo coordination and pickup vehicle availability.',
      vehicleUsed: 'Pickup & Tempo Fleet',
      isPlaceholder: true,
    },
  ],
};
