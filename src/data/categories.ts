export type ImageKey =
  | 'hero-highway'
  | 'mini-truck'
  | 'pickup-truck'
  | 'medium-truck'
  | 'large-truck'
  | 'container-truck'
  | 'heavy-duty'
  | 'tempo'
  | 'trailer'
  | 'fleet-hub';

export interface VehicleCategory {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  capacityRange: string;
  typicalLengthRange: string;
  idealFor: string[];
  imageKey: ImageKey;
  imageAlt: string;
  showOnHome: boolean;
  /** Optional filter predicate category keys when a collection spans multiple lengths */
  filterGroup?: string[];
}

export const CATEGORIES: VehicleCategory[] = [
  {
    id: 'mini-trucks',
    slug: 'mini-trucks',
    name: 'Mini Trucks',
    shortName: 'Mini Trucks',
    description:
      'Agile last-mile cargo carriers ideal for intra-city commercial deliveries, retail stock, and narrow urban roads.',
    seoTitle: 'Mini Trucks for Commercial Cargo Transport in India | 750 kg – 1.5 Ton',
    seoDescription:
      'Explore commercial mini trucks like Tata Ace and Dost variants for urban deliveries, retail distribution, and light cargo transport across India.',
    capacityRange: '750 kg – 1.5 Ton',
    typicalLengthRange: '7 ft – 8.5 ft',
    idealFor: ['FMCG & Retail', 'E-commerce Last Mile', 'Appliances & Furniture', 'Hardware'],
    imageKey: 'mini-truck',
    imageAlt: 'Commercial Indian mini truck parked at an urban distribution bay',
    showOnHome: true,
  },
  {
    id: 'pickup-trucks',
    slug: 'pickup-trucks',
    name: 'Pickup Trucks',
    shortName: 'Pickup Trucks',
    description:
      'Sturdy 1.2 to 2 ton utility pickups built for both city lanes and inter-town highway commercial dispatches.',
    seoTitle: 'Commercial Pickup Trucks for Goods Transport | 1.2 – 2 Ton Capacity',
    seoDescription:
      'Compare commercial pickup trucks including Bolero Pik-Up and Dost Plus with payload specs, cargo bed lengths, and direct quote enquiry.',
    capacityRange: '1.2 Ton – 2.0 Ton',
    typicalLengthRange: '8 ft – 9.5 ft',
    idealFor: ['Agri Produce', 'Building Materials', 'Wholesale Trade', 'Regional Distribution'],
    imageKey: 'pickup-truck',
    imageAlt: 'Indian commercial pickup truck ready for cargo loading in a logistics yard',
    showOnHome: true,
  },
  {
    id: '14-17-feet-trucks',
    slug: '14-17-feet-trucks',
    name: '14–17 Feet Trucks',
    shortName: '14–17 Ft Trucks',
    description:
      'Versatile medium commercial trucks (Eicher 14 ft & 17 ft) balancing strong payload capacity with highway speed.',
    seoTitle: '14 Feet & 17 Feet Trucks (Eicher) for Cargo Transportation in India',
    seoDescription:
      'View 14 feet and 17 feet medium truck specifications, loading dimensions, and payload capacities for inter-city commercial goods movement.',
    capacityRange: '3.5 Ton – 5.5 Ton',
    typicalLengthRange: '14 ft – 17 ft',
    idealFor: ['Manufacturing Parts', 'Packaged Goods', 'Industrial Supplies', 'Office Relocation'],
    imageKey: 'medium-truck',
    imageAlt: 'Indian 14-feet medium commercial truck parked beside a clean warehouse dock',
    showOnHome: true,
  },
  {
    id: '19-22-feet-trucks',
    slug: '19-22-feet-trucks',
    name: '19–22 Feet Trucks',
    shortName: '19–22 Ft Trucks',
    description:
      'High-volume rigid trucks suited for palletized industrial goods, full-truckload manufacturing dispatches, and bulk cargo.',
    seoTitle: '19 Feet & 22 Feet Rigid Commercial Trucks | 7 – 10 Ton Payload',
    seoDescription:
      'Browse 19 ft and 22 ft commercial trucks for full-truckload highway transportation across major Indian industrial corridors.',
    capacityRange: '7 Ton – 10 Ton',
    typicalLengthRange: '19 ft – 22 ft',
    idealFor: ['Bulk Industrial Goods', 'Machinery & Crates', 'Textiles & Paper', 'Wholesale Loads'],
    imageKey: 'large-truck',
    imageAlt: 'Indian 19 to 22 feet multi-axle commercial truck at a loading bay',
    showOnHome: true,
  },
  {
    id: '24-32-feet-trucks',
    slug: '24-32-feet-trucks',
    name: '24–32 Feet Trucks',
    shortName: '24–32 Ft Trucks',
    description:
      'Long-body linehaul trucks and SXL/MXL vehicles engineered for high-cube, long-distance inter-state logistics.',
    seoTitle: '24 Feet to 32 Feet Linehaul & SXL/MXL Trucks in India',
    seoDescription:
      'Compare 24 ft and 32 ft long-body trucks (SXL and MXL) with internal loading dimensions and route availability for inter-state freight.',
    capacityRange: '7 Ton – 18 Ton',
    typicalLengthRange: '24 ft – 32 ft',
    idealFor: ['E-commerce Linehaul', 'Auto Components', 'White Goods', 'High-Volume FMCG'],
    imageKey: 'container-truck',
    imageAlt: '32-feet commercial linehaul truck travelling on an Indian highway corridor',
    showOnHome: true,
  },
  {
    id: 'heavy-trucks',
    slug: 'heavy-trucks',
    name: 'Heavy-Duty Trucks',
    shortName: 'Heavy-Duty',
    description:
      '10-wheeler and 12-wheeler multi-axle heavy cargo trucks designed for dense industrial freight and bulk tonnage.',
    seoTitle: 'Heavy-Duty 10 & 12 Wheeler Commercial Trucks in India | 16 – 28+ Ton',
    seoDescription:
      'Explore heavy-duty multi-axle trucks for bulk industrial materials, steel, cement, and high-tonnage inter-state transportation.',
    capacityRange: '16 Ton – 28+ Ton',
    typicalLengthRange: '22 ft – 28 ft',
    idealFor: ['Steel & Metals', 'Construction Bulk', 'Heavy Industrial Raw Material', 'Minerals'],
    imageKey: 'heavy-duty',
    imageAlt: 'Heavy-duty 12-wheeler Indian commercial cargo truck on an expressway',
    showOnHome: true,
  },
  {
    id: 'tempo',
    slug: 'tempo',
    name: 'Tempo Vehicles',
    shortName: 'Tempos',
    description:
      'Dependable light commercial tempos (such as Tata 407 and LCVs) for medium urban & regional commercial loads.',
    seoTitle: 'Commercial Tempo Vehicles for Goods Transport | 1.5 – 3.5 Ton',
    seoDescription:
      'Discover commercial tempo vehicles for urban and regional freight movement with verified payload and body options.',
    capacityRange: '1.5 Ton – 3.5 Ton',
    typicalLengthRange: '9.5 ft – 12 ft',
    idealFor: ['Local Commercial Shifts', 'Hardware & Timber', 'Mandi & Dairy', 'Distributors'],
    imageKey: 'tempo',
    imageAlt: 'Indian commercial tempo goods vehicle parked in an urban distribution hub',
    showOnHome: true,
  },
  {
    id: 'container-trucks',
    slug: 'container-trucks',
    name: 'Container Trucks',
    shortName: 'Containers',
    description:
      'Weather-sealed closed steel container trucks protecting high-value, moisture-sensitive, and fragile commercial freight.',
    seoTitle: 'Closed Container Trucks (14ft, 20ft, 32ft SXL/MXL) in India',
    seoDescription:
      'Book closed-body container trucks in 14 ft, 20 ft, and 32 ft SXL/MXL configurations for weather-proof commercial cargo transit.',
    capacityRange: '4 Ton – 18 Ton',
    typicalLengthRange: '14 ft – 32 ft',
    idealFor: ['Electronics & Appliances', 'Pharma & FMCG', 'E-commerce Parcels', 'Packaged Exports'],
    imageKey: 'container-truck',
    imageAlt: 'Closed steel container cargo truck moving along a modern Indian highway',
    showOnHome: true,
  },
  {
    id: 'trailer-trucks',
    slug: 'trailer-trucks',
    name: 'Trailer Trucks',
    shortName: 'Trailers',
    description:
      '40-feet flatbed, semi-low-bed, and container trailers built for oversized machinery, project cargo, and EXIM containers.',
    seoTitle: '40 Feet Flatbed & Semi-Trailer Trucks for Heavy Cargo in India',
    seoDescription:
      'Explore 40-feet flatbed and skeletal trailer trucks for industrial machinery, oversized structural cargo, and port-to-plant freight.',
    capacityRange: '20 Ton – 35+ Ton',
    typicalLengthRange: '40 ft+',
    idealFor: ['Heavy Machinery', 'Steel Coils & Pipes', 'EXIM Containers', 'Project Cargo'],
    imageKey: 'trailer',
    imageAlt: '40-feet flatbed commercial semi-trailer truck on a port logistics corridor',
    showOnHome: true,
  },
  {
    id: 'medium-trucks',
    slug: 'medium-trucks',
    name: 'Medium Trucks (14–22 Ft)',
    shortName: 'Medium Trucks',
    description:
      'Complete range of 14 ft, 17 ft, 19 ft, and 22 ft medium-duty commercial trucks for regional and national B2B freight.',
    seoTitle: 'Medium Commercial Trucks (14 ft to 22 ft) for Cargo Transport',
    seoDescription:
      'Compare medium commercial trucks from 14 ft to 22 ft with open and closed body options, payload specs, and instant quote enquiry.',
    capacityRange: '3.5 Ton – 10 Ton',
    typicalLengthRange: '14 ft – 22 ft',
    idealFor: ['Factory Dispatches', 'Regional Warehousing', 'Palletized Loads', 'Retail Supply'],
    imageKey: 'medium-truck',
    imageAlt: 'Indian medium commercial truck parked cleanly at a freight terminal',
    showOnHome: false,
    filterGroup: ['14-17-feet-trucks', '19-22-feet-trucks'],
  },
];

export function getCategoryBySlug(slug: string): VehicleCategory | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
