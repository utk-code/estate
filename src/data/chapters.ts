export interface HotspotItem {
  id: string;
  x: number; // percentage from left
  y: number; // percentage from top
  label: string;
  description: string;
  category?: string;
}

export interface Chapter {
  id: number;
  slug: string;
  frameStart: number;
  frameEnd: number;
  progressStart: number;
  progressEnd: number;
  tag: string;
  title: string;
  scriptAccent: string;
  description: string;
  location: string;
  specs: {
    label: string;
    value: string;
  }[];
  hotspots: HotspotItem[];
}

export const START_FRAME = 1;
export const END_FRAME = 490;
export const TOTAL_FRAMES = 490; // Concludes on the pool (frame 490), lake is excluded

export const CHAPTERS: Chapter[] = [
  {
    id: 1,
    slug: 'aerial-estate',
    frameStart: 0,
    frameEnd: 110,
    progressStart: 0,
    progressEnd: 0.22,
    tag: '01 / ESTATE ENCLAVE',
    title: 'THE SANCTUARY ESTATE',
    scriptAccent: '',
    description:
      'Private 0.85-acre deepwater peninsula framed by 180 linear feet of championship fairway and lake frontage. Monolithic mineral stucco volumes unite indoor living with subtropical landscape architecture.',
    location: 'Boca Raton, Florida · Golf & Waterway Boundary',
    specs: [
      { label: 'Grounds', value: '0.85 Acres' },
      { label: 'Security', value: '24/7 Guard-Gated' },
      { label: 'Frontage', value: '180 Ft Water & Fairway' },
    ],
    hotspots: [],
  },
  {
    id: 2,
    slug: 'motor-court',
    frameStart: 111,
    frameEnd: 185,
    progressStart: 0.22,
    progressEnd: 0.38,
    tag: '02 / MOTOR COURT',
    title: 'PORTAL & MOTOR COURT',
    scriptAccent: '',
    description:
      'Geometric hand-cut cast stone aggregate slabs interleaved with emerald synthetic turf insets. The grand arrival sequence introduces a secluded motor court flanked by sculpted frangipani and four-bay climate galleries.',
    location: 'Boca Raton, Florida · Private Arrival Court',
    specs: [
      { label: 'Surface', value: 'Cast Stone Aggregate' },
      { label: 'Detail', value: 'Serrated Turf Insets' },
      { label: 'Gallery', value: '4-Car Climate Suite' },
    ],
    hotspots: [],
  },
  {
    id: 3,
    slug: 'grand-threshold',
    frameStart: 186,
    frameEnd: 255,
    progressStart: 0.38,
    progressEnd: 0.52,
    tag: '03 / ENTRANCE THRESHOLD',
    title: 'THE TEN-FOOT PIVOT',
    scriptAccent: '',
    description:
      'An engineered 10-foot oversized pivot door framed in thermal low-iron impact glass opens into a micro-cement gallery foyer, accentuated by 11.5-foot finished ceilings and fluted unlacquered brass hardware.',
    location: 'Boca Raton, Florida · Primary Foyer',
    specs: [
      { label: 'Door', value: '10-Ft Pivot Thermal Glass' },
      { label: 'Ceilings', value: '11.5 Ft Finished' },
      { label: 'Flooring', value: 'Seamless Micro-Cement' },
    ],
    hotspots: [],
  },
  {
    id: 4,
    slug: 'culinary-atelier',
    frameStart: 256,
    frameEnd: 345,
    progressStart: 0.52,
    progressEnd: 0.70,
    tag: '04 / CULINARY ATELIER',
    title: 'CURVED CALACATTA',
    scriptAccent: '',
    description:
      'A sculptural central island carved from book-matched honed Calacatta marble pairs seamlessly with smoked white oak millwork. Fully integrated with Miele MasterCool appliances and a concealed preparation scullery.',
    location: 'Boca Raton, Florida · Chef Atelier',
    specs: [
      { label: 'Island', value: 'Book-Matched Calacatta' },
      { label: 'Millwork', value: 'Smoked White Oak' },
      { label: 'Appliances', value: 'Miele MasterCool Suite' },
    ],
    hotspots: [],
  },
  {
    id: 5,
    slug: 'grand-salon',
    frameStart: 346,
    frameEnd: 445,
    progressStart: 0.70,
    progressEnd: 0.90,
    tag: '05 / GRAND SALON',
    title: 'BACKLIT ONYX SALON',
    scriptAccent: '',
    description:
      'Floor-to-ceiling illuminated honey onyx feature wall illuminated by concealed 2700K circadian LED arrays, complemented by a 12-foot linear clean-burning vapor fireplace and concealed Sonance architectural audio.',
    location: 'Boca Raton, Florida · Main Level Reception',
    specs: [
      { label: 'Feature', value: 'Translucent Honey Onyx' },
      { label: 'Fireplace', value: '12-Ft Vapor Linear' },
      { label: 'Acoustics', value: 'Sonance In-Wall Matrix' },
    ],
    hotspots: [],
  },
  {
    id: 6,
    slug: 'pool-terrace',
    frameStart: 446,
    frameEnd: 490,
    progressStart: 0.90,
    progressEnd: 1.0,
    tag: '06 / RESORT TERRACE',
    title: 'AZURE HORIZON POOL',
    scriptAccent: '',
    description:
      'Zero-edge heated saltwater swimming pool encased in slip-resistant honed silver travertine slabs. Southwest solar orientation captures panoramic sunsets over the championship golf fairway and private waterway.',
    location: 'Boca Raton, Florida · Outdoor Oasis',
    specs: [
      { label: 'Pool', value: 'Zero-Edge Saltwater' },
      { label: 'Decking', value: 'Honed Silver Travertine' },
      { label: 'Exposure', value: 'Southwest Fairway Sunset' },
    ],
    hotspots: [],
  },
];

export const PROPERTY_SPECS = {
  price: '$14,850,000',
  title: 'The Sanctuary Residence',
  address: '4778 Casper Court, Boca Raton, FL 33431',
  sqft: '8,450 SQ FT',
  beds: '5 En-Suite Bedrooms',
  baths: '6.5 Bathrooms',
  lot: '0.85 Acre Golf Frontage',
  garage: '4-Car Climate Suite',
  built: '2025 Architectural Masterpiece',
};
