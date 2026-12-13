export interface TransportService {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  seoTitle: string;
  seoDescription: string;
  overview: string;
  idealFor: string[];
  vehicleOptions: string[];
  processHighlights: string[];
  icon: 'truck' | 'package-check' | 'shield' | 'warehouse' | 'route' | 'building';
}

export const SERVICES: TransportService[] = [
  {
    id: 'goods-transportation',
    slug: 'goods-transportation',
    name: 'Commercial Goods Transportation',
    shortDescription:
      'End-to-end commercial road freight across India with mini trucks, tempos, medium Eicher trucks, containers, and heavy vehicles.',
    seoTitle: 'Commercial Goods Transportation Services in India | Trucks & Tempos',
    seoDescription:
      'Reliable commercial goods transportation across Indian cities and industrial corridors. Choose from 750 kg mini trucks to 40 ft trailers with transparent quotes.',
    overview:
      'Our core commercial goods transportation service matches your shipment weight, cargo dimensions, and route schedule to the right commercial vehicle category—eliminating oversized truck costs or under-capacity delays.',
    idealFor: [
      'B2B factory-to-warehouse dispatches',
      'Wholesale market and distributor replenishment',
      'Scheduled inter-city commercial cargo movement',
      'Multi-drop regional retail supply',
    ],
    vehicleOptions: ['Mini Trucks (750 kg–1.5 T)', 'Pickups & Tempos (1.5–3.5 T)', '14–22 Ft Trucks', '32 Ft Containers & Heavy Trucks'],
    processHighlights: [
      'Vehicle size verification against your cargo dimensions',
      'Route-based quotation before vehicle dispatch',
      'Dedicated coordinator support via WhatsApp and phone',
    ],
    icon: 'truck',
  },
  {
    id: 'full-truck-load',
    slug: 'full-truck-load',
    name: 'Full Truck Load (FTL) Freight',
    shortDescription:
      'Dedicated commercial trucks from 14 ft to 32 ft and heavy multi-axle rigs for direct point-to-point cargo transit.',
    seoTitle: 'Full Truck Load (FTL) Transportation Services Across India',
    seoDescription:
      'Book dedicated Full Truck Load (FTL) vehicles including 14 ft, 17 ft, 19 ft, 22 ft, and 32 ft trucks for direct factory-to-destination delivery.',
    overview:
      'With Full Truck Load (FTL), the entire commercial vehicle is dedicated exclusively to your consignment—minimizing intermediate handling, reducing transit time, and protecting fragile or high-value shipments.',
    idealFor: [
      'Direct plant-to-customer deliveries',
      'High-volume palletized or crated loads',
      'Time-sensitive commercial consignments',
      'Zero-transshipment cargo requirements',
    ],
    vehicleOptions: ['14 ft & 17 ft Eicher', '19 ft & 22 ft Taurus', '32 ft SXL & MXL Containers', '12-Wheeler Heavy Trucks'],
    processHighlights: [
      'Direct origin-to-destination routing with no hub re-loading',
      'Choice of open, tarpaulin-covered, or sealed container bodies',
      'Predictable pickup scheduling aligned with loading dock hours',
    ],
    icon: 'route',
  },
  {
    id: 'container-cargo',
    slug: 'container-cargo',
    name: 'Closed Container Transportation',
    shortDescription:
      'Weather-proof 14 ft, 20 ft, and 32 ft SXL/MXL steel container trucks for moisture-sensitive and high-value goods.',
    seoTitle: 'Closed Container Truck Transportation (14ft – 32ft SXL/MXL) India',
    seoDescription:
      'Protect FMCG, electronics, e-commerce, and pharma goods with closed steel container trucks in 14 ft to 32 ft SXL and MXL sizes.',
    overview:
      'Closed container trucks safeguard commercial cargo against monsoon rain, highway dust, and pilferage. Ideal for packaged consumer goods, electronics, garments, and e-commerce linehaul.',
    idealFor: [
      'E-commerce and express parcel linehaul',
      'Consumer electronics and appliances',
      'Packaged FMCG and pharmaceuticals',
      'Monsoon-season inter-state dispatches',
    ],
    vehicleOptions: ['14 ft Closed Container', '17–20 ft Closed Container', '32 ft SXL (7.5 T)', '32 ft MXL (15 T)'],
    processHighlights: [
      'Lockable rear doors for tamper-evident seal placement',
      'Clean dry steel flooring suitable for cartons and pallets',
      'High-cube options available on major trunk corridors',
    ],
    icon: 'shield',
  },
  {
    id: 'intra-city-tempo',
    slug: 'intra-city-tempo',
    name: 'Intra-City Tempo & Pickup Distribution',
    shortDescription:
      'Fast urban cargo movement using mini trucks, Bolero pickups, and Tata 407 tempos for local commercial deliveries.',
    seoTitle: 'Intra-City Tempo & Mini Truck Transport Services in India',
    seoDescription:
      'Hire mini trucks, commercial pickups, and tempos for local city deliveries, wholesale markets, and commercial shifting.',
    overview:
      'Urban freight demands compact footprints that comply with city entry timings and navigate tight commercial streets. Our light fleet covers local market runs, hub-to-store drops, and intra-city business logistics.',
    idealFor: [
      'Last-mile retail and distributor deliveries',
      'Commercial office & shop goods shifting',
      'Wholesale mandi and hardware market runs',
      'Short-haul airport or railhead cargo transfers',
    ],
    vehicleOptions: ['Tata Ace Gold (750 kg)', 'Ashok Leyland Dost+ (1.5 T)', 'Bolero Pik-Up (1.7 T)', 'Tata 407 Tempo (2.5 T)'],
    processHighlights: [
      'Compact vehicles suited for urban commercial zones',
      'Single-trip or multi-point urban delivery coordination',
      'Quick WhatsApp quotation for urgent local dispatches',
    ],
    icon: 'package-check',
  },
  {
    id: 'industrial-heavy-haulage',
    slug: 'industrial-heavy-haulage',
    name: 'Industrial & Heavy Project Haulage',
    shortDescription:
      '12-wheeler heavy trucks and 40-feet flatbed trailers for machinery, steel, construction materials, and port freight.',
    seoTitle: 'Heavy Cargo & 40 Feet Trailer Transportation Services India',
    seoDescription:
      'Move heavy industrial machinery, steel, and EXIM containers using 12-wheeler heavy trucks and 40 ft flatbed trailers.',
    overview:
      'Heavy manufacturing and infrastructure projects require specialized multi-axle trucks and flatbed trailers. We assist with vehicle specification matching, loading readiness, and corridor planning for heavy tonnage.',
    idealFor: [
      'Factory machinery and industrial equipment',
      'Steel coils, TMT bars, and structural fabrication',
      'Port-to-plant EXIM container movement',
      'Bulk construction and infrastructure supplies',
    ],
    vehicleOptions: ['22 ft Taurus (9–10 T)', '12-Wheeler Heavy Truck (21–25 T)', '40 ft Flatbed Trailer', '40 ft Skeletal Trailer'],
    processHighlights: [
      'Open-deck top and side crane-loading compatibility',
      'Careful matching of cargo weight to axle-legal limits',
      'Advance scheduling for port and industrial estate gates',
    ],
    icon: 'warehouse',
  },
  {
    id: 'commercial-relocation',
    slug: 'commercial-relocation',
    name: 'Commercial & Warehouse Shifting',
    shortDescription:
      'Dedicated closed and open trucks for shifting offices, retail stores, industrial workshops, and warehouse stock.',
    seoTitle: 'Commercial Office, Shop & Warehouse Shifting Transport India',
    seoDescription:
      'Hire commercial tempos, 14 ft, and 17 ft closed trucks for structured warehouse stock transfers, office equipment, and store relocation.',
    overview:
      'Moving a commercial establishment or shifting inventory between warehouses requires reliable vehicle sizing and punctual placement. We supply the right truck size for your commercial move.',
    idealFor: [
      'Warehouse-to-warehouse inventory transfers',
      'Retail store fixtures and stock relocation',
      'Office IT hardware and workstation shifting',
      'Exhibition and event cargo movement',
    ],
    vehicleOptions: ['Tata 407 Tempo', '14 ft Closed Container', '17 ft Closed Container', '22 ft Truck'],
    processHighlights: [
      'Closed container options protect equipment from dust and rain',
      'Flexible vehicle sizing based on inventory volume',
      'Direct coordination with your site facility team',
    ],
    icon: 'building',
  },
];

export function getServiceBySlug(slug: string): TransportService | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
