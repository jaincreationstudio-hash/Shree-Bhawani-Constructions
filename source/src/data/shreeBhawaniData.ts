import { FloorPlanType } from '../components/FloorPlanPlates';

export type SectionId = 'home' | 'projects' | 'gallery' | 'contact';
export type ProjectCategory = 'Residential' | 'Commercial';

export type GalleryCategory =
  | 'All'
  | 'Residential'
  | 'Commercial'
  | 'Exterior & Elevation'
  | 'Interior Design'
  | 'Floor Plans'
  | '3D Visualizations'
  | 'Landscaping';

export interface ProjectMediaItem {
  id: string;
  label: string;
  categoryLabel: string;
  mediaType: 'photo' | 'plan';
  imageSrc?: string;
  imageAlt?: string;
  planType?: FloorPlanType;
  planSubtitle?: string;
}

export interface PortfolioProject {
  id: string;
  number: string;
  projectName: string;
  category: ProjectCategory;
  clientName: string;
  location: string;
  siteAddress: string;
  plotDimensions: string;
  totalPlotArea: string;
  builtUpArea: string;
  orientation: string;
  roadAccess: string;
  numberOfFloors: string;
  projectType: string;
  designAndPlanningDetails: string;
  description: string;
  shortDescription: string;
  servicesProvided: string;
  coverImage: string;
  coverAlt: string;
  media: ProjectMediaItem[];
}

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  categories: Exclude<GalleryCategory, 'All'>[];
  primaryLabel: string;
  mediaType: 'photo';
  imageSrc: string;
  imageAlt: string;
  aspectClass: string;
}

export const COMPANY_INFO = {
  firmName: 'Shree Bhawani Constructions',
  giantTitle: 'SHREE BHAWANI',
  giantTitleSubline: 'CONSTRUCTIONS',
  engineerName: 'Er. Laxmikant V. A.',
  architectName: 'Ar. Shrilata L. A.',
  companyIntroCredit: 'Engineer: Er. Laxmikant V. A. · Architect: Ar. Shrilata L. A.',
  districtLocation: 'Er. Laxmikant V. A. · Ar. Shrilata L. A. · Kalaburagi',
  heroKicker: 'Er. Laxmikant V. A. (Engineer) · Ar. Shrilata L. A. (Architect)',
  heroSubline:
    'Led by Er. Laxmikant V. A. and Ar. Shrilata L. A. — crafting residential homes, commercial buildings, and landscaped courtyards across Kalaburagi.',
  heroImage: './images/hero-elevation.jpg',
  heroAlt: 'Shree Bhawani Constructions — contemporary natural-stone and concrete residence elevation',
  officeAddress:
    'Opposite Visweswaraya Colony, Shop No. 1 and 8, Chavan Complex, Sedam Road, Kalaburagi, Karnataka – 585105.',
  officeLocation: 'Sedam Road, Kalaburagi, Karnataka – 585105',
  email: 'office@shreebhawaniconstructions.in',
  contactNumber: '9743211575',
  whatsappNumber: '9743211575',
  whatsappIntl: '919743211575',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Opposite+Visweswaraya+Colony,+Shop+No.+1+and+8,+Chavan+Complex,+Sedam+Road,+Kalaburagi,+Karnataka+585105',
  accentHex: '#9A5B2F',
} as const;

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Residential',
  'Commercial',
  'Exterior & Elevation',
  'Interior Design',
  'Floor Plans',
  '3D Visualizations',
  'Landscaping',
];

const SERVICE_FOCUS =
  'Turnkey Civil Construction, Architectural Planning, RCC Structural Engineering & Material Craft';

/**
 * Five Independent Sample Projects (3 Residential + 2 Commercial)
 * Exclusively uses EX1–EX5 project photography + architectural floor plans and 3D views.
 */
export const SHREE_BHAWANI_PROJECTS: PortfolioProject[] = [
  {
    id: 'project-01-modern-independent-house',
    number: '01',
    projectName: 'Modern Independent House',
    category: 'Residential',
    clientName: 'Mr. Prakash & Mrs. Meena Kulkarni',
    location: 'Visweswaraya Colony, Kalaburagi',
    siteAddress: 'Plot 14, 3rd Cross, Visweswaraya Colony, Sedam Road',
    plotDimensions: '30 × 40 ft',
    totalPlotArea: '1,200 sq. ft.',
    builtUpArea: '2,150 sq. ft.',
    orientation: 'North-Facing',
    roadAccess: 'Single Road (30 ft Wide)',
    numberOfFloors: 'G+1 (Ground + First Floor)',
    projectType: 'Independent 3BHK Contemporary Residence',
    designAndPlanningDetails:
      'Vastu-aligned North entry with dedicated covered ground-floor car porch, open living-dining volume, modular kitchen with utility setback, shaded first-floor balcony, and cross-ventilated bedrooms.',
    shortDescription:
      'A sunlit 30×40 North-facing G+1 independent residence pairing stacked natural stone cladding, cantilevered white framing, covered car parking, and serene modern interiors.',
    description:
      'Designed for a family on a standard 30×40 urban plot, this G+1 independent house balances practical ground-floor parking with bright, generous living areas. A cantilevered balcony frame shields the first-floor sit-out while maintaining privacy from the street, and a neat compound planter belt brings greenery directly to the entrance threshold.',
    servicesProvided: SERVICE_FOCUS,
    coverImage: './images/projects/EX1.jpeg',
    coverAlt:
      'EX1 — Contemporary two-story independent residence with stone cladding and cantilevered balcony',
    media: [
      {
        id: 'sb-p1-ex',
        label: 'Exterior Elevation View (EX1)',
        categoryLabel: 'Exterior & Elevation',
        mediaType: 'photo',
        imageSrc: './images/projects/EX1.jpeg',
        imageAlt:
          'EX1 — Contemporary two-story independent residence with stone cladding and cantilevered balcony',
      },
      {
        id: 'p1-m5',
        label: 'Ground Floor Plan (30 × 40 ft)',
        categoryLabel: 'Ground Floor Plan',
        mediaType: 'plan',
        planType: 'p1-ground',
        planSubtitle: 'GROUND FLOOR · 30×40 FT · NORTH FACING',
      },
      {
        id: 'p1-m6',
        label: 'First Floor Plan (30 × 40 ft)',
        categoryLabel: 'First Floor Plan',
        mediaType: 'plan',
        planType: 'p1-first',
        planSubtitle: 'FIRST FLOOR · MASTER SUITE & LOUNGE',
      },
      {
        id: 'p1-m7',
        label: '3D Architectural Massing View',
        categoryLabel: '3D Architectural View',
        mediaType: 'plan',
        planType: 'p1-3d',
        planSubtitle: '3D ELEVATION & LOUVER STUDY',
      },
    ],
  },
  {
    id: 'project-02-premium-duplex-residence',
    number: '02',
    projectName: 'Premium Duplex Residence',
    category: 'Residential',
    clientName: 'Mr. Arvind Deshpande',
    location: 'Sedam Road Layout, Kalaburagi',
    siteAddress: 'Site 28, Near Park Circle, Sedam Road Extension',
    plotDimensions: '40 × 60 ft',
    totalPlotArea: '2,400 sq. ft.',
    builtUpArea: '4,650 sq. ft.',
    orientation: 'East-Facing',
    roadAccess: 'Single Road (40 ft Wide)',
    numberOfFloors: 'G+2 (Ground + Two Upper Floors)',
    projectType: 'Luxury 4BHK Duplex with Home Office & Terrace Garden',
    designAndPlanningDetails:
      'Grand East-facing foyer leading into a double-height living pavilion, 2-car sheltered porch, manicured front garden, modular island kitchen, three upper suites, and a second-floor terrace lounge.',
    shortDescription:
      'A sculptural 40×60 East-facing G+2 luxury duplex featuring warm timber soffits, brick-clad central pier, recessed dusk illumination, and bespoke family interiors.',
    description:
      'Conceived as an enduring multi-generational family residence, this 40×60 East-facing G+2 duplex celebrates generous spatial volume and natural materials. Recessed warm soffit lighting traces the deep overhanging balconies at twilight, while large glass openings tie every floor to the front porch and upper terrace.',
    servicesProvided: SERVICE_FOCUS,
    coverImage: './images/projects/EX2.jpeg',
    coverAlt:
      'EX2 — Evening illuminated luxury duplex residence with warm timber soffits and brick facade',
    media: [
      {
        id: 'sb-p2-ex',
        label: 'Dusk Architectural Elevation (EX2)',
        categoryLabel: 'Exterior & Elevation',
        mediaType: 'photo',
        imageSrc: './images/projects/EX2.jpeg',
        imageAlt:
          'EX2 — Evening illuminated luxury duplex residence with warm timber soffits and brick facade',
      },
      {
        id: 'p2-m6',
        label: 'Ground Floor Plan (40 × 60 ft)',
        categoryLabel: 'Ground Floor Plan',
        mediaType: 'plan',
        planType: 'p2-ground',
        planSubtitle: 'GROUND FLOOR · 40×60 FT · EAST FACING',
      },
      {
        id: 'p2-m7',
        label: 'First Floor Plan (Suites & Void)',
        categoryLabel: 'First Floor Plan',
        mediaType: 'plan',
        planType: 'p2-first',
        planSubtitle: 'FIRST FLOOR · MASTER & FAMILY DEN',
      },
      {
        id: 'p2-m8',
        label: 'Second Floor Plan (Terrace & Studio)',
        categoryLabel: 'Second Floor Plan',
        mediaType: 'plan',
        planType: 'p2-second',
        planSubtitle: 'SECOND FLOOR · HOME OFFICE & TERRACE',
      },
      {
        id: 'p2-m9',
        label: '3D Duplex Massing Study',
        categoryLabel: '3D Architectural View',
        mediaType: 'plan',
        planType: 'p2-3d',
        planSubtitle: '3D CANTILEVER & SOLAR OVERHANG',
      },
    ],
  },
  {
    id: 'project-03-compact-family-residence',
    number: '03',
    projectName: 'Compact Family Residence',
    category: 'Residential',
    clientName: 'Mr. Shivanand Gowda',
    location: 'Jewargi Road, Kalaburagi',
    siteAddress: 'Plot 09, 2nd Main, Jewargi Road Residential Layout',
    plotDimensions: '30 × 40 ft',
    totalPlotArea: '1,200 sq. ft.',
    builtUpArea: '2,040 sq. ft.',
    orientation: 'South-Facing',
    roadAccess: 'Single Road (30 ft Wide)',
    numberOfFloors: 'Ground + First Floor (G+1)',
    projectType: 'Space-Efficient 3BHK Contemporary Home',
    designAndPlanningDetails:
      'Thermally comfortable South-facing composition with deep shaded balcony planters, stacked basalt stone cladding, zero-corridor open dining core, parents’ ground-floor suite, and bright upper bedrooms.',
    shortDescription:
      'A smart, thermally comfortable 30×40 South-facing Ground + First Floor residence built around shaded stone planes, planted balcony greens, and zero-waste interior planning.',
    description:
      'Tailored for a compact South-facing plot, this family home transforms intense southern sunlight into an architectural asset. Deep roof projections, textured stone piers, and lush balcony planters keep indoor temperatures comfortable all year while maximizing every square foot of usable room area.',
    servicesProvided: SERVICE_FOCUS,
    coverImage: './images/projects/EX4.jpeg',
    coverAlt:
      'EX4 — Compact multi-level contemporary family home with stone cladding and balcony greenery',
    media: [
      {
        id: 'sb-p3-ex',
        label: 'Front Street Elevation (EX4)',
        categoryLabel: 'Exterior & Elevation',
        mediaType: 'photo',
        imageSrc: './images/projects/EX4.jpeg',
        imageAlt:
          'EX4 — Compact multi-level contemporary family home with stone cladding and balcony greenery',
      },
      {
        id: 'p3-m5',
        label: 'Ground Floor Plan (30 × 40 ft)',
        categoryLabel: 'Ground Floor Plan',
        mediaType: 'plan',
        planType: 'p3-ground',
        planSubtitle: 'GROUND FLOOR · 30×40 FT · SOUTH FACING',
      },
      {
        id: 'p3-m6',
        label: 'First Floor Plan (Bedrooms & Study)',
        categoryLabel: 'First Floor Plan',
        mediaType: 'plan',
        planType: 'p3-first',
        planSubtitle: 'FIRST FLOOR · ZERO-WASTE LAYOUT',
      },
      {
        id: 'p3-m7',
        label: '3D Passive Cooling Massing',
        categoryLabel: '3D Architectural View',
        mediaType: 'plan',
        planType: 'p3-3d',
        planSubtitle: '3D SOUTH SHADING STUDY',
      },
    ],
  },
  {
    id: 'project-04-commercial-office-building',
    number: '04',
    projectName: 'Commercial Office Building',
    category: 'Commercial',
    clientName: 'M/s. Shree Ganesh Enterprises',
    location: 'Station Road, Kalaburagi',
    siteAddress: 'Corner Site 07, Old Station Main Road',
    plotDimensions: '40 × 60 ft',
    totalPlotArea: '2,400 sq. ft.',
    builtUpArea: '5,600 sq. ft.',
    orientation: 'South-East Corner',
    roadAccess: 'Corner Plot (Two Intersecting Streets)',
    numberOfFloors: 'G+2 (Ground Retail + 2 Upper Floors)',
    projectType: 'Corner Retail Showroom & Commercial Office Building',
    designAndPlanningDetails:
      'High-visibility corner storefront maximizing street frontage from both roads, terracotta jali solar shading screens, dedicated stilt parking bay, external stair access, and flexible upper office floors.',
    shortDescription:
      'A high-visibility 40×60 corner-plot G+2 commercial building featuring a glazed ground-floor retail showroom, terracotta jali facade screens, covered parking, and bright upper office bays.',
    description:
      'Situated at a busy neighborhood intersection, this 40×60 corner commercial building turns dual street frontage into strong rental and brand value. Ground-floor retail bays open cleanly onto the corner street apron while upper floors deliver well-shaded, column-efficient office and studio spaces.',
    servicesProvided: SERVICE_FOCUS,
    coverImage: './images/projects/EX3.jpeg',
    coverAlt:
      'EX3 — South-East corner mixed commercial retail showroom and upper floor architectural elevation',
    media: [
      {
        id: 'sb-p4-ex',
        label: 'Corner Commercial Elevation (EX3)',
        categoryLabel: 'Exterior & Elevation',
        mediaType: 'photo',
        imageSrc: './images/projects/EX3.jpeg',
        imageAlt:
          'EX3 — South-East corner mixed commercial retail showroom and upper floor architectural elevation',
      },
      {
        id: 'p4-m4',
        label: 'Ground Floor Plan (Retail & Parking)',
        categoryLabel: 'Ground Floor Plan',
        mediaType: 'plan',
        planType: 'p4-ground',
        planSubtitle: 'GROUND FLOOR · 40×60 FT · CORNER PLOT',
      },
      {
        id: 'p4-m5',
        label: 'First Floor Plan (Open Office & Boardroom)',
        categoryLabel: 'First Floor Plan',
        mediaType: 'plan',
        planType: 'p4-first',
        planSubtitle: 'FIRST FLOOR · WORKSTATION LAYOUT',
      },
      {
        id: 'p4-m6',
        label: 'Second Floor Plan (Executive Suites)',
        categoryLabel: 'Second Floor Plan',
        mediaType: 'plan',
        planType: 'p4-second',
        planSubtitle: 'SECOND FLOOR · CABINS & LOUNGE',
      },
      {
        id: 'p4-m7',
        label: '3D Corner Facade Axonometric',
        categoryLabel: '3D Architectural View',
        mediaType: 'plan',
        planType: 'p4-3d',
        planSubtitle: '3D CORNER GLAZING & LOUVER STUDY',
      },
    ],
  },
  {
    id: 'project-05-retail-commercial-complex',
    number: '05',
    projectName: 'Retail and Commercial Complex',
    category: 'Commercial',
    clientName: 'Patil Commercial Estates',
    location: 'Ring Road Corridor, Kalaburagi',
    siteAddress: 'Survey 112/B, Dual-Access Link Road, Ring Road',
    plotDimensions: '50 × 80 ft',
    totalPlotArea: '4,000 sq. ft.',
    builtUpArea: '11,800 sq. ft.',
    orientation: 'East-Facing Through-Plot',
    roadAccess: 'Two-Side Road Access (Front & Rear)',
    numberOfFloors: 'Basement + G+3 (Multiple Floors)',
    projectType: 'Multi-Tenant Retail Showroom, Clinics & Commercial Suites',
    designAndPlanningDetails:
      'Through-site circulation separating customer entry on the primary road from parking access on the rear road, bold vertical timber-fluted facade framing, stone accent boxes, and modular tenant bays.',
    shortDescription:
      'A landmark 50×80 two-side-road commercial complex uniting crisp geometric elevation fins, warm vertical wood cladding, dual street access, and flexible showroom & office suites.',
    description:
      'Built on a prime 50×80 through-plot with dual road access, this multi-floor commercial building maximizes frontage while keeping vehicular access organized cleanly. Crisp projected framing boxes provide self-shading over windows, and modular floor plates support retail showrooms, medical clinics, and professional offices.',
    servicesProvided: SERVICE_FOCUS,
    coverImage: './images/projects/EX5.jpeg',
    coverAlt:
      'EX5 — East-facing contemporary elevation with vertical timber fins and modern facade framing',
    media: [
      {
        id: 'sb-p5-ex',
        label: 'East-Facing Facade Elevation (EX5)',
        categoryLabel: 'Exterior & Elevation',
        mediaType: 'photo',
        imageSrc: './images/projects/EX5.jpeg',
        imageAlt:
          'EX5 — East-facing contemporary elevation with vertical timber fins and modern facade framing',
      },
      {
        id: 'p5-m5',
        label: 'Ground Floor Plan (Showrooms & Dual Access)',
        categoryLabel: 'Ground Floor Plan',
        mediaType: 'plan',
        planType: 'p5-ground',
        planSubtitle: 'GROUND FLOOR · 50×80 FT · TWO-SIDE ROAD',
      },
      {
        id: 'p5-m6',
        label: 'Typical Upper Floors Plan (Suites A–D)',
        categoryLabel: 'Upper Floors Plan',
        mediaType: 'plan',
        planType: 'p5-typical',
        planSubtitle: '1ST–3RD FLOORS · MODULAR COMMERCIAL SUITES',
      },
      {
        id: 'p5-m7',
        label: '3D Multi-Floor Complex Massing',
        categoryLabel: '3D Architectural View',
        mediaType: 'plan',
        planType: 'p5-3d',
        planSubtitle: '3D CANTILEVER & DUAL-ROAD ACCESS STUDY',
      },
    ],
  },
];

/**
 * 18 Gallery Photographs (GL1–GL18) exclusively for the Gallery Section.
 */
export const SHREE_BHAWANI_GALLERY: GalleryItem[] = [
  {
    id: 'sb-gl1',
    title: 'Modern Modular Kitchen Suite',
    subtitle: 'Warm beige & grey glossy cabinetry, black chimney & sunlit stone counter',
    categories: ['Residential', 'Interior Design'],
    primaryLabel: 'Interior Design',
    mediaType: 'photo',
    imageSrc: './images/gallery/GL1.jpeg',
    imageAlt: 'GL1 — Contemporary modular kitchen with matte cabinetry and natural window daylight',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'sb-gl2',
    title: 'Meditation Courtyard & Warli Mural',
    subtitle: 'Stone-clad Buddha niche paired with hand-painted crimson Warli courtyard wall',
    categories: ['Residential', 'Landscaping'],
    primaryLabel: 'Landscaping',
    mediaType: 'photo',
    imageSrc: './images/gallery/GL2.jpeg',
    imageAlt: 'GL2 — Courtyard garden with illuminated Buddha stone niche and red Warli mural',
    aspectClass: 'aspect-[3/2]',
  },
  {
    id: 'sb-gl3',
    title: 'Timber-Slatted Entrance Veranda',
    subtitle: 'Fluted wooden ceiling, brass Ganesha circular niche & travertine passage',
    categories: ['Residential', 'Interior Design', 'Exterior & Elevation'],
    primaryLabel: 'Interior Design',
    mediaType: 'photo',
    imageSrc: './images/gallery/GL3.jpeg',
    imageAlt: 'GL3 — Entrance veranda with slatted wood ceiling and sculptural wall niche',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'sb-gl4',
    title: 'Twilight Illuminated G+2 Elevation',
    subtitle: 'Stone cladding, warm soffit lighting & landscaped first-floor balcony',
    categories: ['Residential', 'Exterior & Elevation', '3D Visualizations'],
    primaryLabel: '3D Visualizations',
    mediaType: 'photo',
    imageSrc: './images/gallery/GL4.jpeg',
    imageAlt: 'GL4 — Evening illuminated G+2 contemporary residential facade',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'sb-gl5',
    title: 'Three-Level Terracotta Jali Facade',
    subtitle: 'Perforated terracotta jali screens, brick piers & glass-railed balconies',
    categories: ['Residential', 'Exterior & Elevation'],
    primaryLabel: 'Exterior & Elevation',
    mediaType: 'photo',
    imageSrc: './images/gallery/GL5.jpeg',
    imageAlt: 'GL5 — Three-story contemporary residential elevation with terracotta jali screens',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'sb-gl6',
    title: 'Marble & Timber Luxury Bath Suite',
    subtitle: 'Black-gold veined marble walls, floating oak vanity & sunken soaking tub',
    categories: ['Residential', 'Interior Design'],
    primaryLabel: 'Interior Design',
    mediaType: 'photo',
    imageSrc: './images/gallery/GL6.jpeg',
    imageAlt: 'GL6 — Luxury marble bathroom interior with floating wooden vanity and tub',
    aspectClass: 'aspect-square',
  },
  {
    id: 'sb-gl7',
    title: 'Fluted Teak Master Bedroom Suite',
    subtitle: 'Curved timber cove ceiling, full-height slatted headboard & soft neutral palette',
    categories: ['Residential', 'Interior Design'],
    primaryLabel: 'Interior Design',
    mediaType: 'photo',
    imageSrc: './images/gallery/GL7.jpeg',
    imageAlt: 'GL7 — Modern master bedroom with fluted wood paneling and curved false ceiling',
    aspectClass: 'aspect-square',
  },
  {
    id: 'sb-gl8',
    title: 'Sculpted Timber Ceiling Dining Hall',
    subtitle: 'Geometric wooden coffered ceiling, warm cove lighting & fluted accent wall',
    categories: ['Residential', 'Interior Design'],
    primaryLabel: 'Interior Design',
    mediaType: 'photo',
    imageSrc: './images/gallery/GL8.jpeg',
    imageAlt: 'GL8 — Luxury dining room with geometric wood ceiling and fluted timber wall',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'sb-gl9',
    title: 'Front Lawn, Pergola & Entry Porch',
    subtitle: 'Manicured side lawn, wooden garden pergola, warm porch soffits & planters',
    categories: ['Residential', 'Landscaping', 'Exterior & Elevation'],
    primaryLabel: 'Landscaping',
    mediaType: 'photo',
    imageSrc: './images/gallery/GL9.jpeg',
    imageAlt: 'GL9 — Landscaped residential front lawn with timber pergola and covered entry porch',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'sb-gl10',
    title: 'Exposed Brick & Concrete Corner Residence',
    subtitle: 'Red brick volume, rooftop pergola frame & warm dusk architectural lighting',
    categories: ['Residential', 'Commercial', 'Exterior & Elevation', '3D Visualizations'],
    primaryLabel: 'Exterior & Elevation',
    mediaType: 'photo',
    imageSrc: './images/gallery/GL10.jpeg',
    imageAlt: 'GL10 — Corner multi-level contemporary building with red brick cladding and rooftop pergola',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'sb-gl11',
    title: 'Palm-Lined Courtyard & Brick Pavers',
    subtitle: 'Red interlocking courtyard paving, tall palms, pergola & chevron porch ceiling',
    categories: ['Residential', 'Landscaping'],
    primaryLabel: 'Landscaping',
    mediaType: 'photo',
    imageSrc: './images/gallery/GL11.jpeg',
    imageAlt: 'GL11 — Palm-lined landscaped courtyard with brick pavers and wooden ceiling porch',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'sb-gl12',
    title: 'Garden Pergola & Circular Porch Niche',
    subtitle: 'Shaded courtyard pathway connecting lush lawn beds with carved wooden alcove',
    categories: ['Residential', 'Landscaping', '3D Visualizations'],
    primaryLabel: 'Landscaping',
    mediaType: 'photo',
    imageSrc: './images/gallery/GL12.jpeg',
    imageAlt: 'GL12 — Landscaped courtyard garden with pergola, palms, and Buddha porch alcove',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'sb-gl13',
    title: 'Shree Nilaya — Daylight Stone Facade',
    subtitle: 'Symmetrical G+1 elevation with brick pillars, terracotta jali & teak eaves',
    categories: ['Residential', 'Exterior & Elevation'],
    primaryLabel: 'Exterior & Elevation',
    mediaType: 'photo',
    imageSrc: './images/gallery/GL13.jpeg',
    imageAlt: 'GL13 — Daylight front elevation of modern two-story residence with timber soffits',
    aspectClass: 'aspect-[3/2]',
  },
  {
    id: 'sb-gl14',
    title: 'Sunlit Buddha Wall & Stepping Garden',
    subtitle: 'Linear stone pavers across courtyard grass bordered by serene art & foliage',
    categories: ['Residential', 'Landscaping'],
    primaryLabel: 'Landscaping',
    mediaType: 'photo',
    imageSrc: './images/gallery/GL14.jpeg',
    imageAlt: 'GL14 — Sunlit meditation garden with golden Buddha wall and stepping stone lawn',
    aspectClass: 'aspect-[3/2]',
  },
  {
    id: 'sb-gl15',
    title: 'Aerial Courtyard Landscape Plan View',
    subtitle: 'Top-down site zoning of paved driveway, curved lawn, pergola & perimeter palms',
    categories: ['Residential', 'Floor Plans', 'Landscaping'],
    primaryLabel: 'Floor Plans',
    mediaType: 'photo',
    imageSrc: './images/gallery/GL15.jpeg',
    imageAlt: 'GL15 — Top-down aerial landscape plan showing curved lawn, paving, and planter beds',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'sb-gl16',
    title: 'Rooftop Terrace Deck & Garden Walk',
    subtitle: 'Timber boardwalk, concrete stepping stones, low bollard lighting & brick parapet',
    categories: ['Commercial', 'Residential', 'Landscaping'],
    primaryLabel: 'Landscaping',
    mediaType: 'photo',
    imageSrc: './images/gallery/GL16.jpeg',
    imageAlt: 'GL16 — Rooftop terrace garden with timber deck, lawn stepping pavers, and bollard lights',
    aspectClass: 'aspect-[3/2]',
  },
  {
    id: 'sb-gl17',
    title: 'Stepped Fountain Courtyard Garden',
    subtitle: 'Symmetrical water-cascade stone wall, white Buddha sculpture & timber bench deck',
    categories: ['Residential', 'Landscaping', '3D Visualizations'],
    primaryLabel: 'Landscaping',
    mediaType: 'photo',
    imageSrc: './images/gallery/GL17.jpeg',
    imageAlt: 'GL17 — Elevated view of stepped fountain garden court with Buddha statue and hedges',
    aspectClass: 'aspect-[3/2]',
  },
  {
    id: 'sb-gl18',
    title: 'Landscaped Contemporary Villa Facade',
    subtitle: 'Floating white balcony box, stacked grey stone cladding & lush perimeter planting',
    categories: ['Residential', 'Exterior & Elevation', 'Landscaping'],
    primaryLabel: 'Exterior & Elevation',
    mediaType: 'photo',
    imageSrc: './images/gallery/GL18.jpeg',
    imageAlt: 'GL18 — Contemporary residential villa elevation surrounded by lush garden beds',
    aspectClass: 'aspect-[4/3]',
  },
];
