export interface ServiceLocation {
  id: string;
  slug: string;
  city: string;
  state: string;
  region: 'West' | 'North' | 'South' | 'East' | 'Central';
  hubType: string;
  seoTitle: string;
  seoDescription: string;
  summary: string;
  industrialZones: string[];
  availableCategories: string[];
  keyCorridors: string[];
  isConfigurableNote?: string;
}

export const LOCATIONS: ServiceLocation[] = [
  {
    id: 'loc-mumbai',
    slug: 'mumbai-navi-mumbai',
    city: 'Mumbai & Navi Mumbai',
    state: 'Maharashtra',
    region: 'West',
    hubType: 'Primary Hub & Port Corridor',
    seoTitle: 'Truck & Tempo Transport Services in Mumbai, Navi Mumbai & Bhiwandi',
    seoDescription:
      'Book mini trucks, pickups, 14–32 ft containers, and 40 ft trailers in Mumbai, Navi Mumbai, Taloja, and Bhiwandi for local and Pan-India cargo.',
    summary:
      'Serving Mumbai Metro, Bhiwandi warehousing clusters, Taloja MIDC, and Nhava Sheva (JNPT) port corridors with full light, medium, container, and trailer fleets.',
    industrialZones: ['Bhiwandi Logistics Park', 'Taloja MIDC', 'TTC Navi Mumbai', 'Andheri / Vasai Industrial Belt', 'JNPT Port Corridor'],
    availableCategories: ['Mini Trucks', 'Pickups & Tempos', '14–22 Ft Trucks', '32 Ft Containers', '40 Ft Trailers'],
    keyCorridors: ['Mumbai – Pune', 'Mumbai – Ahmedabad – Delhi', 'Mumbai – Bengaluru – Chennai', 'Mumbai – Nagpur'],
  },
  {
    id: 'loc-pune',
    slug: 'pune',
    city: 'Pune',
    state: 'Maharashtra',
    region: 'West',
    hubType: 'Manufacturing & Auto Hub',
    seoTitle: 'Commercial Truck & Container Transport Services in Pune',
    seoDescription:
      'Reliable commercial trucks, 14–17 ft Eicher, and 32 ft containers across Chakan, Pimpri-Chinchwad, Ranjangaon, and Pune city.',
    summary:
      'Supporting automotive, engineering, and FMCG manufacturing across Chakan, Bhosari, Pimpri-Chinchwad, and Ranjangaon MIDC with inter-state FTL and local vehicles.',
    industrialZones: ['Chakan MIDC', 'Pimpri-Chinchwad (PCMC)', 'Ranjangaon MIDC', 'Hinjawadi / Talegaon'],
    availableCategories: ['Mini Trucks', 'Pickup Trucks', '14–17 Ft Trucks', '19–22 Ft Trucks', '32 Ft Containers'],
    keyCorridors: ['Pune – Mumbai', 'Pune – Bengaluru', 'Pune – Chennai', 'Pune – Delhi NCR'],
  },
  {
    id: 'loc-delhi-ncr',
    slug: 'delhi-ncr',
    city: 'Delhi NCR (Delhi, Gurugram, Noida)',
    state: 'Delhi / Haryana / UP',
    region: 'North',
    hubType: 'Northern Distribution Hub',
    seoTitle: 'Truck, Tempo & Container Transport Services in Delhi NCR, Gurugram & Noida',
    seoDescription:
      'Commercial cargo transport across Delhi, Gurugram, Manesar, Faridabad, Noida, and Ghaziabad. Mini trucks to 32 ft SXL/MXL containers.',
    summary:
      'Covering NCR industrial and warehousing zones including Okhla, Kundli, Manesar, Faridabad, and Noida-Greater Noida with Pan-India linehaul and urban vehicles.',
    industrialZones: ['Okhla Industrial Area', 'IMT Manesar & Gurugram', 'Noida & Greater Noida', 'Kundli / Sanjay Gandhi Transport Nagar'],
    availableCategories: ['Mini Trucks', 'Pickup Trucks', 'Tempo Vehicles', '14–32 Ft Trucks', 'Heavy-Duty Trucks'],
    keyCorridors: ['Delhi NCR – Mumbai', 'Delhi NCR – Ahmedabad', 'Delhi NCR – Bengaluru', 'Delhi NCR – Kolkata'],
  },
  {
    id: 'loc-ahmedabad',
    slug: 'ahmedabad',
    city: 'Ahmedabad & Sanand',
    state: 'Gujarat',
    region: 'West',
    hubType: 'Industrial & Textile Corridor',
    seoTitle: 'Commercial Truck & Cargo Transportation Services in Ahmedabad, Gujarat',
    seoDescription:
      'Book commercial trucks, tempos, and container vehicles in Ahmedabad, Sanand, Changodar, and Naroda for Gujarat and Pan-India freight.',
    summary:
      'Serving Gujarat’s primary manufacturing and chemical-textile hubs across Changodar, Sanand, Vatva, and Naroda with regular western and northern trunk departures.',
    industrialZones: ['Sanand GIDC', 'Changodar Industrial Estate', 'Vatva & Naroda GIDC', 'Bavla'],
    availableCategories: ['Pickup Trucks', '14–17 Ft Trucks', '19–22 Ft Trucks', 'Container Trucks', 'Heavy-Duty Trucks'],
    keyCorridors: ['Ahmedabad – Mumbai', 'Ahmedabad – Delhi NCR', 'Ahmedabad – Surat', 'Ahmedabad – Jaipur'],
  },
  {
    id: 'loc-bengaluru',
    slug: 'bengaluru',
    city: 'Bengaluru',
    state: 'Karnataka',
    region: 'South',
    hubType: 'Southern Tech & E-Commerce Hub',
    seoTitle: 'Truck, Tempo & Container Transport in Bengaluru, Karnataka',
    seoDescription:
      'Commercial goods transport in Bengaluru covering Peenya, Nelamangala, Hosur Road, and Whitefield with mini trucks to 32 ft containers.',
    summary:
      'Serving Bengaluru’s warehousing, aerospace, engineering, and e-commerce hubs across Peenya, Nelamangala, Bommasandra, and Electronic City.',
    industrialZones: ['Peenya Industrial Area', 'Nelamangala Logistics Hub', 'Bommasandra & Jigani', 'Hoskote'],
    availableCategories: ['Mini Trucks', 'Pickup Trucks', '14–17 Ft Trucks', '32 Ft Containers', 'Heavy-Duty Trucks'],
    keyCorridors: ['Bengaluru – Chennai', 'Bengaluru – Hyderabad', 'Bengaluru – Mumbai / Pune', 'Bengaluru – Delhi NCR'],
  },
  {
    id: 'loc-chennai',
    slug: 'chennai',
    city: 'Chennai',
    state: 'Tamil Nadu',
    region: 'South',
    hubType: 'Auto, Port & Southern Gateway',
    seoTitle: 'Truck & Container Transport Services in Chennai, Tamil Nadu',
    seoDescription:
      'Hire commercial trucks, 14–32 ft containers, and 40 ft trailers in Chennai, Sriperumbudur, Ambattur, and Ennore port corridors.',
    summary:
      'Supporting automotive, electronics, and port-linked logistics across Sriperumbudur, Oragadam, Ambattur, Guindy, and Chennai/Ennore port zones.',
    industrialZones: ['Sriperumbudur & Oragadam', 'Ambattur Industrial Estate', 'Manali / Ennore Corridor', 'Maraimalai Nagar'],
    availableCategories: ['Mini Trucks', '14–17 Ft Trucks', '24–32 Ft Trucks', 'Container Trucks', '40 Ft Trailers'],
    keyCorridors: ['Chennai – Bengaluru', 'Chennai – Hyderabad', 'Chennai – Mumbai', 'Chennai – Coimbatore'],
  },
  {
    id: 'loc-hyderabad',
    slug: 'hyderabad',
    city: 'Hyderabad',
    state: 'Telangana',
    region: 'South',
    hubType: 'Pharma & Central-South Hub',
    seoTitle: 'Commercial Truck & Container Transport in Hyderabad, Telangana',
    seoDescription:
      'Commercial truck and tempo services in Hyderabad covering Jeedimetla, Patancheru, Shamshabad, and Medchal industrial corridors.',
    summary:
      'Providing closed container and open cargo fleet services for pharma, manufacturing, and retail hubs across Patancheru, Jeedimetla, Medchal, and Shamshabad.',
    industrialZones: ['Jeedimetla IDA', 'Patancheru & Pashamylaram', 'Medchal Logistics Corridor', 'Shamshabad'],
    availableCategories: ['Mini Trucks', 'Pickup Trucks', '14–22 Ft Trucks', 'Container Trucks', 'Heavy-Duty Trucks'],
    keyCorridors: ['Hyderabad – Bengaluru', 'Hyderabad – Mumbai / Pune', 'Hyderabad – Chennai', 'Hyderabad – Vijayawada'],
  },
  {
    id: 'loc-kolkata',
    slug: 'kolkata',
    city: 'Kolkata & Howrah',
    state: 'West Bengal',
    region: 'East',
    hubType: 'Eastern Gateway Hub',
    seoTitle: 'Commercial Truck & Tempo Transport Services in Kolkata, West Bengal',
    seoDescription:
      'Book commercial trucks, tempos, and container vehicles in Kolkata, Dankuni, Howrah, and Dhulagarh for Eastern and Pan-India cargo.',
    summary:
      'Connecting Eastern India distribution centers in Dankuni, Dhulagarh, Uluberia, and Howrah with Pan-India trunk corridors.',
    industrialZones: ['Dankuni Logistics Hub', 'Dhulagarh', 'Howrah / Sankrail', 'Taratala'],
    availableCategories: ['Tempo Vehicles', '14–17 Ft Trucks', '19–22 Ft Trucks', 'Container Trucks', 'Heavy-Duty Trucks'],
    keyCorridors: ['Kolkata – Delhi NCR', 'Kolkata – Mumbai', 'Kolkata – Guwahati', 'Kolkata – Bhubaneswar'],
  },
  {
    id: 'loc-jaipur',
    slug: 'jaipur',
    city: 'Jaipur',
    state: 'Rajasthan',
    region: 'North',
    hubType: 'North-West Trade Hub',
    seoTitle: 'Truck & Pickup Transportation Services in Jaipur, Rajasthan',
    seoDescription:
      'Commercial pickups, 14–22 ft trucks, and heavy vehicles in Jaipur (VKI Area, Sitapura, Bagru) for Rajasthan and Pan-India freight.',
    summary:
      'Supporting stone, textile, engineering, and retail trade across Vishwakarma Industrial Area (VKI), Sitapura, and Bagru along NH-48.',
    industrialZones: ['VKI Industrial Area', 'Sitapura RIICO', 'Bagru', 'Kukas'],
    availableCategories: ['Pickup Trucks', 'Tempo Vehicles', '14–22 Ft Trucks', 'Heavy-Duty Trucks'],
    keyCorridors: ['Jaipur – Delhi NCR', 'Jaipur – Ahmedabad', 'Jaipur – Mumbai', 'Jaipur – Jodhpur'],
  },
  {
    id: 'loc-indore',
    slug: 'indore',
    city: 'Indore & Pithampur',
    state: 'Madhya Pradesh',
    region: 'Central',
    hubType: 'Central India Industrial Hub',
    seoTitle: 'Commercial Truck & Container Transport in Indore & Pithampur, MP',
    seoDescription:
      'Book 14–32 ft commercial trucks, pickups, and heavy freight vehicles in Indore, Dewas Naka, and Pithampur SEZ.',
    summary:
      'Serving Central India’s industrial heartland across Pithampur, Dewas Naka, and Sanwer Road with direct links to West, North, and South India.',
    industrialZones: ['Pithampur Industrial Area', 'Dewas Naka Logistics Hub', 'Sanwer Road', 'Lasudia'],
    availableCategories: ['Pickup Trucks', '14–17 Ft Trucks', '19–22 Ft Trucks', 'Container Trucks'],
    keyCorridors: ['Indore – Mumbai', 'Indore – Delhi NCR', 'Indore – Ahmedabad', 'Indore – Nagpur'],
  },
];

export function getLocationBySlug(slug: string): ServiceLocation | undefined {
  return LOCATIONS.find((l) => l.slug === slug);
}
