export const COMPANY = {
  name: 'Andrew Harvey Groundworks',
  legalName: 'Andrew Harvey Limited',
  companyNumber: '03340832',
  tagline: 'Groundworks, Civil Engineering and Landscaping Contractors',
  established: 1997,
  phone: {
    office: '01539 722128',
    andrew: '07771 848707',
    mark: '07969 175238',
  },
  email: 'info@andrewharveygroundworks.co.uk',
  address: {
    street: '25 Underley Road',
    town: 'Kendal',
    county: 'Cumbria',
    postcode: 'LA9 5ET',
  },
  hours: {
    weekdays: 'Mon – Sat: 07:30am – 17:00pm',
    sunday: 'Sun: 10:00am – 16:00pm',
  },
  serviceAreas: [
    'Kendal',
    'Keswick',
    'Grasmere',
    'Ambleside',
    'Langdale',
    'Coniston',
    'Newby Bridge',
    'Windermere',
    'Cartmel',
    'Grange-over-Sands',
    'South Lakes',
    'North Lancashire',
    'North Yorkshire',
  ],
  social: {
    facebook: 'https://www.facebook.com/AndrewHarveyLimited/',
    instagram: 'https://www.instagram.com/andrewharveylimited/',
    linkedin: 'https://uk.linkedin.com/company/andrew-harvey-limited',
    google: 'https://maps.app.goo.gl/PGPDBSHdLXvXnK7K6',
    yell: 'https://www.yell.com/biz/andrew-harvey-ltd-kendal-5107802/',
  },
};

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Groundworks', href: '/groundworks' },
  { label: 'Landscaping', href: '/landscaping' },
  { label: 'Civil Engineering', href: '/civil-engineering' },
  { label: 'Plant Hire', href: '/plant-hire' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const SERVICES = [
  {
    id: 'groundworks',
    title: 'Groundworks',
    slug: 'groundworks',
    shortDescription:
      'Complete groundworks packages — from site clearance, excavation and foundations to drainage and construction to DPC level.',
    description:
      'For complete groundworks solutions you can rely on with an eye for detail, Andrew Harvey Ltd delivers site setup through to final landscaping. We provide comprehensive planning with RAMs to suit the site and working conditions across residential, commercial, agricultural, and equine projects.',
    image: '/images/groundworks-hero.webp',
    features: [
      'Site clearance & demolition',
      'Excavation & earthworks',
      'Foundations & structural concreting',
      'Construction to DPC level',
      'Drainage installation & trench works',
      'Ducting & service runs',
      'Underpinning',
      'Sustainable Drainage Systems (SuDS)',
    ],
  },
  {
    id: 'civil-engineering',
    title: 'Civil Engineering',
    slug: 'civil-engineering',
    shortDescription:
      'Highly experienced in completing road, kerb, path, concrete and driveway projects alongside structural engineers.',
    description:
      'We work closely with our clients and their structural engineers to provide a professional and cost-effective service across residential, commercial, and agricultural projects. From piled foundations to retaining walls, drainage, utilities, and infrastructure, we ensure every project runs smoothly.',
    image: '/images/civil-engineering-hero.webp',
    features: [
      'Road, kerb, path & driveway construction',
      'Retaining walls & external structural works',
      'Piled foundations',
      'Culverts & watercourse works',
      'Utilities & infrastructure',
      'Site preparation for large-scale developments',
      'Earthmoving & bulk excavation',
    ],
  },
  {
    id: 'landscaping',
    title: 'Landscaping',
    slug: 'landscaping',
    shortDescription:
      'Specialists in all aspects of hard and soft landscaping — from ground contouring to raised patios across Cumbria.',
    description:
      'Listening to our clients’ dreams and ideas, and working alongside a range of landscape architects, we have created many stunning outdoor areas. From ground contouring to raised patios, we complete hard and soft landscaping projects to the highest standards.',
    image: '/images/landscaping-hero.webp',
    features: [
      'Hard landscaping (patios, paths, driveways)',
      'Soft landscaping (ground contouring, lawn, planting)',
      'Retaining walls & terracing',
      'Fencing & boundary works',
      'Drainage & soakaway installation',
      'Equine facilities & paddock preparation',
      'Agricultural landscaping',
    ],
  },
  {
    id: 'plant-hire',
    title: 'Operated Plant Hire',
    slug: 'plant-hire',
    shortDescription:
      'Specialist operated plant hire with insured, LOLER-inspected machinery and NPORS-qualified operators.',
    description:
      'Alongside our contracting services, we offer operated plant hire across the South Lakes, North Lancashire, and North Yorkshire — from demolition, screening and crushing to general landscaping and bulk excavation. All our plant is insured and LOLER inspected, operated by experienced, NPORS and First Aid trained personnel.',
    image: '/images/plant-hire-hero.webp',
    features: [
      'Operated mini & tracked excavators',
      'Demolition, screening & crushing',
      'Tiltrotator-equipped plant',
      'Machine guidance systems (GPS)',
      'Insured & LOLER-inspected machinery',
      'NPORS & First Aid trained operators',
      'Flexible hire across Cumbria & North West',
    ],
  },
];

export const PROJECTS = [
  {
    id: 1,
    title: 'Residential New Build Groundworks',
    category: 'Groundworks',
    location: 'Kendal, Cumbria',
    description:
      'Complete groundworks package including site clearance, excavation, foundations, drainage, and construction to DPC level.',
    image: '/images/project-1.webp',
  },
  {
    id: 2,
    title: 'Commercial Site Preparation',
    category: 'Civil Engineering',
    location: 'South Lakes',
    description:
      'Large-scale earthmoving, retaining structures, and site preparation for a commercial development in the South Lakes region.',
    image: '/images/project-2.webp',
  },
  {
    id: 3,
    title: 'Hard Landscaping & SuDS Drainage',
    category: 'Landscaping',
    location: 'Windermere',
    description:
      'Complete hard landscaping, raised patio construction, and sustainable drainage system (SuDS) installation.',
    image: '/images/project-3.webp',
  },
  {
    id: 4,
    title: 'Agricultural & Equine Groundworks',
    category: 'Groundworks',
    location: 'North Cumbria',
    description:
      'Site clearance, groundworks, and drainage for an agricultural development including equine facilities.',
    image: '/images/project-4.webp',
  },
  {
    id: 5,
    title: 'Access Road & Infrastructure Works',
    category: 'Civil Engineering',
    location: 'Kirkby Lonsdale',
    description:
      'New access road construction including bulk earthworks, sub-base, kerb, path, drainage, and utility ducting.',
    image: '/images/project-5.webp',
  },
  {
    id: 6,
    title: 'Operated Plant Hire — Bulk Excavation',
    category: 'Plant Hire',
    location: 'Ambleside',
    description:
      'Operated plant hire supplying specialist tracked machinery with GPS guidance and NPORS-qualified operators.',
    image: '/images/project-6.webp',
  },
];
