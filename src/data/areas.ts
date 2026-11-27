export interface Area {
  slug: string;
  name: string;
  intro: string;
  highlights: string[];
}

export const areas: Area[] = [
  {
    slug: 'chester-springs',
    name: 'Chester Springs',
    intro: 'We provide basement waterproofing throughout Chester Springs. From interior drains and sump systems to crawl space moisture control, we help homeowners keep lower levels dry.',
    highlights: [
      'Local service across Chester Springs neighborhoods',
      'Experience with local soil and foundation conditions',
      'Clear recommendations after every inspection',
    ],
  },
  {
    slug: 'malvern',
    name: 'Malvern',
    intro: 'Malvern homeowners rely on us for waterproofing inspections, sump pump installation, and full basement systems. We communicate clearly and work carefully in finished and unfinished spaces.',
    highlights: [
      'Coverage throughout Malvern',
      'Support for both partial and full-perimeter solutions',
      'Attention to discharge routing and backup options',
    ],
  },
  {
    slug: 'exton',
    name: 'Exton',
    intro: 'Exton is part of our service area for basement waterproofing and crawl space work. Whether you have seepage or want a preventive system, we respond with a practical plan.',
    highlights: [
      'Service across Exton communities',
      'Capability with interior and exterior approaches',
      'Flexible scheduling for homeowners',
    ],
  },
  {
    slug: 'downingtown',
    name: 'Downingtown',
    intro: 'Downingtown properties are within our service territory for waterproofing and drainage solutions. We help homeowners address wet basements and foundation moisture.',
    highlights: [
      'Service for Downingtown residents',
      'Focus on lasting drainage and sump performance',
      'Honest assessments of repair options',
    ],
  },
  {
    slug: 'west-chester',
    name: 'West Chester',
    intro: 'West Chester homeowners can request waterproofing inspections, crack repair, and full system installation. We bring careful evaluation to every property.',
    highlights: [
      'Coverage for West Chester-area homes',
      'Experience with older and newer foundations',
      'Clear communication from estimate through completion',
    ],
  },
  {
    slug: 'phoenixville',
    name: 'Phoenixville',
    intro: 'Phoenixville residents can count on us for basement waterproofing and moisture control. We provide practical solutions for seepage, humidity, and drainage issues.',
    highlights: [
      'Convenient service for Phoenixville properties',
      'Interior systems and sump solutions',
      'Respectful work in occupied homes',
    ],
  },
  {
    slug: 'wayne',
    name: 'Wayne',
    intro: 'Wayne is within our service area for residential waterproofing. We help homeowners with perimeter drains, wall sealing, and crawl space encapsulation.',
    highlights: [
      'Service for Wayne and nearby communities',
      'Support for one-time repairs and full systems',
      'Practical scheduling and clear pricing',
    ],
  },
  {
    slug: 'devon',
    name: 'Devon',
    intro: 'Devon homeowners can request basement waterproofing including inspections, sump upgrades, and moisture control. We extend reliable service across the Chester Springs region.',
    highlights: [
      'Coverage for Devon properties',
      'Range of waterproofing and drainage services',
      'Focus on durable, well-documented installations',
    ],
  },
];

export function getAreaBySlug(slug: string): Area | undefined {
  return areas.find((a) => a.slug === slug);
}
