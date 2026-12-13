import type { ImageKey } from './categories';

export type BodyType = 'Open Body' | 'Closed Container' | 'High-Side Open' | 'Flatbed Trailer' | 'Tarpaulin Covered';

export type AvailabilityStatus = 'Available' | 'On Request' | 'Hub-Specific';

export interface VehicleSpecValue {
  /** Numeric value in base unit for sorting/filtering, or null when variant-dependent */
  numeric: number | null;
  /** Human-readable display label (never invented when unknown) */
  display: string;
}

export interface Vehicle {
  id: string;
  slug: string;
  name: string;
  brand: string;
  categorySlug: string;
  categoryLabel: string;
  /** Additional category slugs this vehicle belongs to (e.g., container-trucks + 24-32-feet-trucks) */
  additionalCategories?: string[];
  payloadCapacity: {
    /** Payload in kg for accurate filtering/sorting */
    kg: number;
    display: string;
  };
  loadingLength: {
    /** Loading length in feet for filtering/sorting */
    feet: number;
    display: string;
  };
  loadingWidth: VehicleSpecValue;
  loadingHeight: VehicleSpecValue;
  bodyType: BodyType;
  bodyConfigurations: string[];
  suitableCargo: string[];
  locations: string[];
  destinationCoverage: 'Intra-City & Regional' | 'Inter-State Pan-India' | 'Major Industrial Corridors';
  images: Array<{
    key: ImageKey;
    alt: string;
    caption: string;
  }>;
  description: string;
  highlights: string[];
  featured: boolean;
  availability: AvailabilityStatus;
  specNote?: string;
}

/**
 * CENTRALIZED VEHICLE CATALOG DATA
 * Specifications reflect standard Indian commercial truck body categories.
 * Variant-dependent dimensions (such as open-body tarpaulin height) are marked
 * explicitly as configurable/on-request rather than inventing fixed measurements.
 */
export const VEHICLES: Vehicle[] = [
  {
    id: 'veh-tata-ace-gold',
    slug: 'tata-ace-gold-mini-truck',
    name: 'Tata Ace Gold (Chota Hathi)',
    brand: 'Tata Motors',
    categorySlug: 'mini-trucks',
    categoryLabel: 'Mini Trucks',
    payloadCapacity: {
      kg: 750,
      display: '750 kg (approx. 0.75 Ton)',
    },
    loadingLength: {
      feet: 7.2,
      display: '7.2 ft (approx. 2,200 mm)',
    },
    loadingWidth: {
      numeric: 4.9,
      display: '4.9 ft (approx. 1,490 mm)',
    },
    loadingHeight: {
      numeric: null,
      display: 'Open deck (custom tarpaulin / closed box options available)',
    },
    bodyType: 'Open Body',
    bodyConfigurations: ['Standard Open Deck', 'Closed Box Variant (On Request)'],
    suitableCargo: ['Retail Cartons', 'Appliances', 'E-commerce Parcels', 'Hardware & Electricals'],
    locations: ['Mumbai', 'Pune', 'Delhi NCR', 'Bengaluru', 'Hyderabad', 'Chennai', 'Ahmedabad'],
    destinationCoverage: 'Intra-City & Regional',
    images: [
      {
        key: 'mini-truck',
        alt: 'Tata Ace Gold style commercial mini truck ready for urban cargo loading',
        caption: 'Compact footprint ideal for tight city lanes and retail distribution',
      },
      {
        key: 'fleet-hub',
        alt: 'Urban logistics dispatch bay for light commercial vehicles',
        caption: 'Scheduled hub placement for intra-city deliveries',
      },
    ],
    description:
      'A compact, highly maneuverable mini truck widely used across Indian cities for last-mile commercial deliveries, shop replenishment, and light business shifting.',
    highlights: [
      'Navigates narrow commercial markets and residential lanes easily',
      'Low deck height simplifies manual loading and unloading',
      'Available in open deck and closed-box variants subject to hub stock',
    ],
    featured: true,
    availability: 'Available',
    specNote: 'Exact internal cargo deck dimensions may vary slightly between Petrol, Diesel, and CNG body builds.',
  },
  {
    id: 'veh-ashok-leyland-dost-plus',
    slug: 'ashok-leyland-dost-plus-mini-truck',
    name: 'Ashok Leyland Dost+ LCV',
    brand: 'Ashok Leyland',
    categorySlug: 'mini-trucks',
    categoryLabel: 'Mini Trucks',
    additionalCategories: ['pickup-trucks'],
    payloadCapacity: {
      kg: 1500,
      display: '1,500 kg (1.5 Ton)',
    },
    loadingLength: {
      feet: 8.7,
      display: '8.7 ft (approx. 2,645 mm)',
    },
    loadingWidth: {
      numeric: 5.3,
      display: '5.3 ft (approx. 1,620 mm)',
    },
    loadingHeight: {
      numeric: null,
      display: 'Open body (side-wall height varies by body build)',
    },
    bodyType: 'Open Body',
    bodyConfigurations: ['Fixed Side Deck', 'High-Side Cage Variant'],
    suitableCargo: ['FMCG Crates', 'Agri Produce', 'Beverages', 'Wholesale Stock'],
    locations: ['Mumbai', 'Pune', 'Chennai', 'Bengaluru', 'Hyderabad', 'Surat', 'Jaipur'],
    destinationCoverage: 'Intra-City & Regional',
    images: [
      {
        key: 'mini-truck',
        alt: 'Ashok Leyland Dost Plus style 1.5 ton light commercial vehicle',
        caption: '1.5-ton payload class bridging mini trucks and pickups',
      },
    ],
    description:
      'A heavy-duty light commercial vehicle offering higher payload than entry-level mini trucks while retaining strong urban agility for regional wholesale and distributor runs.',
    highlights: [
      '1,500 kg nominal payload capacity for denser commercial loads',
      'Longer 8.7 ft cargo bed compared to standard mini trucks',
      'Well-suited for city-to-suburb distributor routes',
    ],
    featured: false,
    availability: 'Available',
  },
  {
    id: 'veh-mahindra-bolero-pikup',
    slug: 'mahindra-bolero-pikup-truck',
    name: 'Mahindra Bolero Pik-Up (8–9 Ft)',
    brand: 'Mahindra',
    categorySlug: 'pickup-trucks',
    categoryLabel: 'Pickup Trucks',
    payloadCapacity: {
      kg: 1700,
      display: '1,500 – 1,700 kg (up to 1.7 Ton)',
    },
    loadingLength: {
      feet: 8.5,
      display: '8.5 ft – 9.0 ft (Extra Long variant)',
    },
    loadingWidth: {
      numeric: 5.5,
      display: 'approx. 5.5 ft',
    },
    loadingHeight: {
      numeric: null,
      display: 'Open bed (tarpaulin / cage options on request)',
    },
    bodyType: 'Open Body',
    bodyConfigurations: ['Standard Open Pickup', 'Extra-Long 9 ft Deck'],
    suitableCargo: ['Construction Hardware', 'Agri Sacks', 'Furniture', 'Industrial Spares'],
    locations: ['Mumbai', 'Delhi NCR', 'Pune', 'Jaipur', 'Indore', 'Ahmedabad', 'Lucknow', 'Bengaluru'],
    destinationCoverage: 'Intra-City & Regional',
    images: [
      {
        key: 'pickup-truck',
        alt: 'Indian commercial pickup truck in a paved logistics yard',
        caption: 'Rugged suspension and dependable highway/semi-urban capability',
      },
    ],
    description:
      'India’s workhorse commercial pickup truck engineered for mixed road conditions, regional wholesale movement, hardware supplies, and medium-weight urban freight.',
    highlights: [
      'Reliable performance across city roads and regional highways',
      'Available in standard 8 ft and Extra-Long 9 ft cargo beds',
      'Strong chassis suited for dense hardware and agri sacks',
    ],
    featured: true,
    availability: 'Available',
    specNote: 'Payload varies between 1,300 kg and 1,700 kg depending on FB / Extra Long model variant.',
  },
  {
    id: 'veh-tata-407-tempo',
    slug: 'tata-407-tempo',
    name: 'Tata 407 Commercial Tempo',
    brand: 'Tata Motors',
    categorySlug: 'tempo',
    categoryLabel: 'Tempo Vehicles',
    payloadCapacity: {
      kg: 2500,
      display: '2,250 – 2,500 kg (approx. 2.5 Ton)',
    },
    loadingLength: {
      feet: 10,
      display: '9.5 ft – 10 ft',
    },
    loadingWidth: {
      numeric: 6,
      display: 'approx. 6.0 ft',
    },
    loadingHeight: {
      numeric: null,
      display: 'Open deck (5–6 ft tarpaulin or closed body on request)',
    },
    bodyType: 'High-Side Open',
    bodyConfigurations: ['Open High-Side Deck', 'Tarpaulin Covered', 'Closed Box (Hub-Specific)'],
    suitableCargo: ['Timber & Hardware', 'Commercial Shifting', 'Industrial Drums', 'Wholesale Goods'],
    locations: ['Mumbai', 'Pune', 'Delhi NCR', 'Kolkata', 'Chennai', 'Bengaluru', 'Nagpur'],
    destinationCoverage: 'Intra-City & Regional',
    images: [
      {
        key: 'tempo',
        alt: 'Tata 407 style commercial tempo vehicle at an Indian urban distribution center',
        caption: 'Proven 2.5-ton commercial tempo for regional & metro freight',
      },
    ],
    description:
      'A classic 4-wheeler commercial tempo carrier providing a dependable 2.5-ton payload bridge between small pickups and 14-feet medium trucks.',
    highlights: [
      'Up to 10 ft deck length for longer commercial items and pipes',
      'Widely accepted across industrial estates and wholesale mandis',
      'Tarpaulin weather protection available on request',
    ],
    featured: false,
    availability: 'Available',
  },
  {
    id: 'veh-14ft-eicher',
    slug: '14-feet-eicher-truck',
    name: '14 Feet Eicher Truck (LCV)',
    brand: 'Eicher',
    categorySlug: '14-17-feet-trucks',
    categoryLabel: '14–17 Feet Trucks',
    additionalCategories: ['medium-trucks', 'container-trucks'],
    payloadCapacity: {
      kg: 4000,
      display: '3.5 – 4.0 Ton (up to 4,000 kg)',
    },
    loadingLength: {
      feet: 14,
      display: '14 ft',
    },
    loadingWidth: {
      numeric: 6.5,
      display: 'approx. 6.5 ft',
    },
    loadingHeight: {
      numeric: 6.5,
      display: '6.5 ft (Closed Container) / Variable (Open Body)',
    },
    bodyType: 'Open Body',
    bodyConfigurations: ['14 ft Open Body', '14 ft Closed Container', '14 ft High-Side Tarpaulin'],
    suitableCargo: ['Factory Goods', 'FMCG Cartons', 'Machinery & Spares', 'Commercial Relocation'],
    locations: ['Mumbai', 'Pune', 'Delhi NCR', 'Ahmedabad', 'Bengaluru', 'Chennai', 'Hyderabad', 'Jaipur', 'Indore'],
    destinationCoverage: 'Inter-State Pan-India',
    images: [
      {
        key: 'medium-truck',
        alt: '14 feet Eicher commercial medium truck parked cleanly at a logistics dock',
        caption: 'Popular 14 ft medium truck available in Open and Closed Container bodies',
      },
      {
        key: 'container-truck',
        alt: 'Closed container truck option on an Indian highway corridor',
        caption: 'Closed container build available for weather-sensitive cargo',
      },
    ],
    description:
      'One of India’s most requested inter-city commercial vehicles. The 14-feet Eicher truck delivers balanced 3.5–4 ton capacity with fast highway turnaround and wide city-entry compatibility.',
    highlights: [
      'Available in both Open Body and Closed Steel Container builds',
      'Ideal balance of freight volume and economical per-km trip cost',
      'Widely available across major Indian industrial hubs',
    ],
    featured: true,
    availability: 'Available',
    specNote: 'Internal width (approx. 6–6.5 ft) and height (6–7 ft in container variants) depend on specific body fabrication.',
  },
  {
    id: 'veh-17ft-eicher',
    slug: '17-feet-eicher-pro-truck',
    name: '17 Feet Eicher Pro Truck',
    brand: 'Eicher',
    categorySlug: '14-17-feet-trucks',
    categoryLabel: '14–17 Feet Trucks',
    additionalCategories: ['medium-trucks', 'container-trucks'],
    payloadCapacity: {
      kg: 5000,
      display: '4.5 – 5.5 Ton',
    },
    loadingLength: {
      feet: 17,
      display: '17 ft',
    },
    loadingWidth: {
      numeric: 6.8,
      display: 'approx. 6.5 – 7.0 ft',
    },
    loadingHeight: {
      numeric: 7,
      display: '7.0 ft (Container) / Variable (Open Body)',
    },
    bodyType: 'Tarpaulin Covered',
    bodyConfigurations: ['17 ft Open Body', '17 ft Tarpaulin Covered', '17 ft Closed Container'],
    suitableCargo: ['Palletized Cargo', 'Packaging Rolls', 'Pharma & FMCG', 'Auto Components'],
    locations: ['Mumbai', 'Pune', 'Delhi NCR', 'Ahmedabad', 'Bengaluru', 'Chennai', 'Hyderabad', 'Kolkata'],
    destinationCoverage: 'Inter-State Pan-India',
    images: [
      {
        key: 'medium-truck',
        alt: '17 feet Eicher Pro commercial truck at a modern warehouse loading bay',
        caption: 'Extra 3 ft deck length over 14 ft trucks for volumetric loads',
      },
    ],
    description:
      'Designed for businesses needing extra floor area beyond a 14-footer without stepping up to heavy 6-wheeler rates. Suited for volumetric factory and warehouse dispatches.',
    highlights: [
      '17 ft loading length accommodates standard commercial pallets efficiently',
      'Up to 5.5 ton nominal payload depending on permit & axle spec',
      'Open, tarpaulin, and closed container configurations supported',
    ],
    featured: true,
    availability: 'Available',
  },
  {
    id: 'veh-19ft-open-truck',
    slug: '19-feet-commercial-truck',
    name: '19 Feet Medium Cargo Truck',
    brand: 'Eicher / Tata LPT',
    categorySlug: '19-22-feet-trucks',
    categoryLabel: '19–22 Feet Trucks',
    additionalCategories: ['medium-trucks'],
    payloadCapacity: {
      kg: 7000,
      display: '7.0 Ton (approx. 7,000 kg)',
    },
    loadingLength: {
      feet: 19,
      display: '19 ft',
    },
    loadingWidth: {
      numeric: 7.2,
      display: 'approx. 7.0 – 7.2 ft',
    },
    loadingHeight: {
      numeric: 7,
      display: '7.0 ft (Container) / Variable (Open)',
    },
    bodyType: 'Open Body',
    bodyConfigurations: ['19 ft Open Body', '19 ft Closed Container'],
    suitableCargo: ['Industrial Machinery', 'Textiles & Yarn', 'Bulk Retail Stock', 'Building Supplies'],
    locations: ['Mumbai', 'Pune', 'Surat', 'Ahmedabad', 'Delhi NCR', 'Bengaluru', 'Chennai', 'Indore'],
    destinationCoverage: 'Inter-State Pan-India',
    images: [
      {
        key: 'large-truck',
        alt: '19 feet commercial cargo truck positioned at a warehouse dock',
        caption: '7-ton class rigid truck for inter-state B2B dispatches',
      },
    ],
    description:
      'A high-demand 6-wheeler medium truck engineered for 7-ton full-truckload inter-state freight across manufacturing and textile corridors.',
    highlights: [
      'Supports up to 7 metric tons of balanced industrial cargo',
      'Wider 7+ ft cargo bay accommodates double-row pallet or drum loading',
      'Strong Pan-India availability on major trunk highways',
    ],
    featured: false,
    availability: 'Available',
  },
  {
    id: 'veh-22ft-taurus',
    slug: '22-feet-taurus-truck',
    name: '22 Feet Taurus Rigid Truck',
    brand: 'Tata / Ashok Leyland',
    categorySlug: '19-22-feet-trucks',
    categoryLabel: '19–22 Feet Trucks',
    additionalCategories: ['medium-trucks'],
    payloadCapacity: {
      kg: 9500,
      display: '9.0 – 10.0 Ton',
    },
    loadingLength: {
      feet: 22,
      display: '22 ft',
    },
    loadingWidth: {
      numeric: 7.5,
      display: 'approx. 7.2 – 7.5 ft',
    },
    loadingHeight: {
      numeric: null,
      display: 'Open high-side body (custom tarpaulin height on request)',
    },
    bodyType: 'High-Side Open',
    bodyConfigurations: ['22 ft High-Side Open', '22 ft Tarpaulin Covered', '22 ft Container (Hub-Specific)'],
    suitableCargo: ['Steel Pipes & Fabrication', 'Paper Reels', 'Agri Commodities', 'Bulk Manufacturing'],
    locations: ['Mumbai', 'Pune', 'Delhi NCR', 'Kolkata', 'Hyderabad', 'Chennai', 'Raipur', 'Ahmedabad'],
    destinationCoverage: 'Inter-State Pan-India',
    images: [
      {
        key: 'large-truck',
        alt: '22 feet Taurus multi-axle Indian commercial cargo truck at loading dock',
        caption: '9–10 ton workhorse for long-distance industrial and bulk trade',
      },
    ],
    description:
      'A staple 22-feet rigid highway truck widely deployed for bulk industrial goods, longer steel/pipe consignments, and inter-state distributor transfers.',
    highlights: [
      '22 ft length ideal for long structural items and palletized loads',
      '9 to 10 ton capacity keeps per-ton highway freight economical',
      'Reliable availability across industrial manufacturing clusters',
    ],
    featured: true,
    availability: 'Available',
  },
  {
    id: 'veh-32ft-sxl-container',
    slug: '32-feet-single-axle-container',
    name: '32 Feet Single-Axle Container (SXL)',
    brand: 'Tata / Eicher / BharatBenz',
    categorySlug: '24-32-feet-trucks',
    categoryLabel: '24–32 Feet Trucks',
    additionalCategories: ['container-trucks'],
    payloadCapacity: {
      kg: 7500,
      display: '7.0 – 7.5 Ton (High-Volume Light Freight)',
    },
    loadingLength: {
      feet: 32,
      display: '32 ft',
    },
    loadingWidth: {
      numeric: 8,
      display: 'approx. 8.0 ft',
    },
    loadingHeight: {
      numeric: 8,
      display: 'approx. 8.0 – 8.5 ft (High-Cube variants available)',
    },
    bodyType: 'Closed Container',
    bodyConfigurations: ['32 ft SXL Standard Container', '32 ft SXL High-Cube (HQ)'],
    suitableCargo: ['E-commerce Parcels', 'Consumer Electronics', 'White Goods', 'Packaging & Plastics'],
    locations: ['Mumbai', 'Bhiwandi', 'Delhi NCR', 'Gurugram', 'Bengaluru', 'Chennai', 'Hyderabad', 'Kolkata', 'Pune'],
    destinationCoverage: 'Inter-State Pan-India',
    images: [
      {
        key: 'container-truck',
        alt: '32 feet single-axle closed steel container truck on an Indian expressway',
        caption: 'Weather-sealed 32 ft SXL container for volumetric linehaul',
      },
    ],
    description:
      'The industry standard for volumetric, weather-protected linehaul across India. Built for lighter, space-intensive goods such as electronics, appliances, and e-commerce parcels.',
    highlights: [
      'Lockable, rain-proof steel container protects sensitive cargo',
      '32 x 8 x 8 ft (approx.) interior maximizes cubic capacity',
      'Ideal for hub-to-hub retail and e-commerce express linehaul',
    ],
    featured: true,
    availability: 'Available',
    specNote: 'High-Cube (HQ) 32 ft SXL containers with ~9–9.5 ft internal height available subject to lane availability.',
  },
  {
    id: 'veh-32ft-mxl-container',
    slug: '32-feet-multi-axle-container',
    name: '32 Feet Multi-Axle Container (MXL)',
    brand: 'Tata / Ashok Leyland / BharatBenz',
    categorySlug: '24-32-feet-trucks',
    categoryLabel: '24–32 Feet Trucks',
    additionalCategories: ['container-trucks'],
    payloadCapacity: {
      kg: 15000,
      display: '14.0 – 16.0 Ton (up to 18 Ton in select configs)',
    },
    loadingLength: {
      feet: 32,
      display: '32 ft',
    },
    loadingWidth: {
      numeric: 8,
      display: 'approx. 8.0 ft',
    },
    loadingHeight: {
      numeric: 8,
      display: 'approx. 8.0 – 8.5 ft',
    },
    bodyType: 'Closed Container',
    bodyConfigurations: ['32 ft MXL Closed Container', '32 ft MXL High-Cube'],
    suitableCargo: ['Dense FMCG Cartons', 'Auto Components', 'Pharma', 'Heavy Appliances'],
    locations: ['Mumbai', 'Pune', 'Delhi NCR', 'Chennai', 'Bengaluru', 'Hyderabad', 'Ahmedabad', 'Kolkata'],
    destinationCoverage: 'Major Industrial Corridors',
    images: [
      {
        key: 'container-truck',
        alt: '32 feet multi-axle closed container truck on an Indian industrial corridor',
        caption: 'Multi-axle 32 ft container combining high volume with 15-ton payload',
      },
    ],
    description:
      'When your cargo fills a 32-feet container and exceeds 7.5 tons, the 32 ft Multi-Axle (MXL) container delivers double the payload capacity with full weather protection.',
    highlights: [
      'Handles 14 to 16+ tons inside a fully sealed 32 ft steel body',
      'Multi-axle stability for long-haul national highway corridors',
      'Supports heavy palletized manufacturing and FMCG freight',
    ],
    featured: false,
    availability: 'Available',
  },
  {
    id: 'veh-bharatbenz-heavy',
    slug: 'bharatbenz-12-wheeler-heavy-truck',
    name: '12-Wheeler Heavy Cargo Truck (21–25 Ton)',
    brand: 'BharatBenz / Tata Prima / Ashok Leyland',
    categorySlug: 'heavy-trucks',
    categoryLabel: 'Heavy-Duty Trucks',
    payloadCapacity: {
      kg: 21000,
      display: '21.0 – 25.0 Ton',
    },
    loadingLength: {
      feet: 24,
      display: '22 ft – 25 ft',
    },
    loadingWidth: {
      numeric: 7.8,
      display: 'approx. 7.5 – 8.0 ft',
    },
    loadingHeight: {
      numeric: null,
      display: 'Open heavy-duty body (height varies by consignment & tarpaulin)',
    },
    bodyType: 'High-Side Open',
    bodyConfigurations: ['22–25 ft Open Body', 'Tarpaulin Covered Bulk'],
    suitableCargo: ['Steel & TMT Bars', 'Industrial Raw Material', 'Cement & Aggregates', 'Heavy Machinery'],
    locations: ['Mumbai', 'Pune', 'Raipur', 'Jamshedpur', 'Delhi NCR', 'Ahmedabad', 'Chennai', 'Hyderabad'],
    destinationCoverage: 'Major Industrial Corridors',
    images: [
      {
        key: 'heavy-duty',
        alt: '12-wheeler heavy-duty Indian commercial cargo truck on an expressway',
        caption: 'High-tonnage multi-axle platform for heavy industrial corridors',
      },
    ],
    description:
      'Built for dense, heavy-tonnage industrial consignments across India’s primary manufacturing, steel, and infrastructure corridors.',
    highlights: [
      '21 to 25 ton legal payload capacity across multi-axle configuration',
      'Reinforced deck suitable for dense steel, coils, and crated machinery',
      'Long-haul highway reliability with experienced heavy-fleet drivers',
    ],
    featured: true,
    availability: 'Available',
    specNote: 'Exact legal payload depends on axle configuration (10-wheeler vs 12-wheeler vs 14-wheeler) and state GVW norms.',
  },
  {
    id: 'veh-40ft-flatbed-trailer',
    slug: '40-feet-flatbed-trailer',
    name: '40 Feet Flatbed Semi-Trailer',
    brand: 'Tata / Volvo / BharatBenz Prime Mover',
    categorySlug: 'trailer-trucks',
    categoryLabel: 'Trailer Trucks',
    payloadCapacity: {
      kg: 28000,
      display: '25.0 – 35.0 Ton (configuration dependent)',
    },
    loadingLength: {
      feet: 40,
      display: '40 ft',
    },
    loadingWidth: {
      numeric: 8,
      display: 'approx. 8.0 ft',
    },
    loadingHeight: {
      numeric: null,
      display: 'Flatbed open deck (subject to road & bridge clearance)',
    },
    bodyType: 'Flatbed Trailer',
    bodyConfigurations: ['40 ft Flatbed Trailer', '40 ft Skeletal Container Trailer', 'Low-Bed (On Request)'],
    suitableCargo: ['Heavy Machinery', 'Steel Plates & Pipes', '40 ft EXIM Containers', 'Infrastructure Equipment'],
    locations: ['Nhava Sheva / Mumbai', 'Mundra', 'Chennai Port', 'Delhi NCR', 'Pune', 'Ahmedabad', 'Bengaluru'],
    destinationCoverage: 'Major Industrial Corridors',
    images: [
      {
        key: 'trailer',
        alt: '40 feet flatbed commercial semi-trailer truck on a port logistics highway',
        caption: '40 ft flatbed & container trailer for project and port freight',
      },
    ],
    description:
      'Heavy-haulage 40-feet flatbed and skeletal semi-trailers engineered for port-to-factory EXIM containers, oversized industrial machinery, and long structural cargo.',
    highlights: [
      'Full 40 ft open flatbed supports crane top-loading and side-loading',
      'Supports 20 ft / 40 ft ISO containers with twist-locks on skeletal configs',
      'Route survey & escort coordination available for project cargo on request',
    ],
    featured: false,
    availability: 'On Request',
    specNote: 'Payload capacity (25–35+ ton) depends on 2-axle vs 3-axle trailer bed and prime mover GVW.',
  },
];

export function getVehicleBySlug(slug: string): Vehicle | undefined {
  return VEHICLES.find((v) => v.slug === slug);
}

export function getVehiclesByCategory(categorySlug: string, filterGroup?: string[]): Vehicle[] {
  const targetSlugs = filterGroup && filterGroup.length > 0 ? filterGroup : [categorySlug];
  return VEHICLES.filter(
    (v) =>
      targetSlugs.includes(v.categorySlug) ||
      (v.additionalCategories && v.additionalCategories.some((c) => targetSlugs.includes(c)))
  );
}

export function getFeaturedVehicles(): Vehicle[] {
  return VEHICLES.filter((v) => v.featured);
}
