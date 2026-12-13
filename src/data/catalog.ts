// Product, business unit and application cards, in the same order as on trafolink.pk
export type CardItem = {
  slug: string;
  title: string;
  text: string;
  image: number;
};

export const products: CardItem[] = [
  {
    slug: 'high-voltage-transformers-upto-500mva-400kv-class',
    title: 'High Voltage Transformers up to 500MVA, 400kV Class',
    text: 'Custom-built transformers for grid-level transmission and high-load industrial systems.',
    image: require('../../assets/img/products/pro-01.png'),
  },
  {
    slug: 'distribution-and-mediumpower-transformers',
    title: 'Distribution and MediumPower Transformers',
    text: 'Reliable and efficient transformers for safe voltage distribution up to 25MVA and 33kV',
    image: require('../../assets/img/products/pro-02.png'),
  },
  {
    slug: 'medium-voltage-switchgears',
    title: 'Medium Voltage Switchgears',
    text: 'Engineered switchgear systems for secure control and protection in 3.3kV to 36kV networks.',
    image: require('../../assets/img/products/pro-03.png'),
  },
  {
    slug: 'low-voltage-switchgears',
    title: 'Low Voltage Switchgears',
    text: 'Compact, customizable switchgear solutions for safe power management below 1000V.',
    image: require('../../assets/img/products/pro-04.png'),
  },
  {
    slug: 'packaged-substations',
    title: 'Packaged Substations',
    text: 'All-in-one compact substations combining transformer, switchgear, and control systems in a single enclosure.',
    image: require('../../assets/img/products/pro-05.png'),
  },
  {
    slug: 'solar-skids-plug-play',
    title: 'Solar Skids / Plug & Play',
    text: 'Pre-wired, ready-to-install solar power solutions designed for fast and flexible deployment.',
    image: require('../../assets/img/products/pro-06.png'),
  },
  {
    slug: 'battery-energy-storage-system',
    title: 'Battery Energy Storage System',
    text: 'Scalable energy storage units offering backup, load shifting, and grid stability.',
    image: require('../../assets/img/products/pro-07.png'),
  },
  {
    slug: 'ev-chargers',
    title: 'EV Chargers',
    text: 'Smart, fast, and user-friendly charging solutions for electric vehicles across residential and commercial use.',
    image: require('../../assets/img/products/pro-08.png'),
  },
  {
    slug: 'engineering-service-division',
    title: 'Engineering Service Division',
    text: 'Complete engineering services for power system design, installation, maintenance, and optimization.',
    image: require('../../assets/img/products/pro-09.png'),
  },
];

// The home page shows every product except the first one
export const homeProducts = products.slice(1);

export const businessUnits: CardItem[] = [
  {
    slug: 'power-saoc',
    title: 'Group of Trafo Link pvt Ltd Power SAOC',
    text: '7500 MVA Annual Capacity, Power Transformers up to 500 MVA, 400kV Class, Shunt Reactors, GIS up to 132 kV (Under Process)',
    image: require('../../assets/img/business-units/bu-01.png'),
  },
  {
    slug: 'technology-solutions',
    title: 'Group of Trafo Link pvt Ltd Technology Solutions',
    text: 'Low and Medium Switchgears, Package Substations and Tailor-made solutions,',
    image: require('../../assets/img/business-units/bu-02.png'),
  },
  {
    slug: 'transformer-oman-saoc',
    title: 'Group of Trafo Link pvt Ltd Transformer Oman SAOC',
    text: '5000 MVA Annual Capacity, Transformers for various, applications up to 10 MVA 33kV class, Inverter duty Transformers, Solar Skid Solutions.',
    image: require('../../assets/img/business-units/bu-03.png'),
  },
  {
    slug: 'engineering-services-division',
    title: 'Engineering Services Division',
    text: 'Field & Factory Repair, 24/7 Condition Assessment, Standby Support, Maintenance & AMC',
    image: require('../../assets/img/business-units/bu-04.png'),
  },
  {
    slug: 'technology-center',
    title: 'Technology Center',
    text: 'Established: 2012, R&D and Design center',
    image: require('../../assets/img/business-units/bu-05.png'),
  },
];

// The home page shows units 2-4
export const homeBusinessUnits = businessUnits.slice(1, 4);

export const applications = [
  { title: 'Renewables', image: require('../../assets/img/app-01.png') },
  { title: 'Power Generation', image: require('../../assets/img/app-02.png') },
  { title: 'Power Transmission', image: require('../../assets/img/app-03.png') },
  { title: 'Power Distribution', image: require('../../assets/img/app-04.png') },
  { title: 'Infrastructure', image: require('../../assets/img/app-05.png') },
  { title: 'Oil & Gas Industry', image: require('../../assets/img/app-06.png') },
  { title: 'Offshore', image: require('../../assets/img/app-07.png') },
  { title: 'Railways', image: require('../../assets/img/app-08.png') },
];

export const images = {
  logo: require('../../assets/img/logo.png'),
  footerLogo: require('../../assets/img/footer-logo.png'),
  slides: [
    require('../../assets/img/slider/slider-01.jpeg'),
    require('../../assets/img/slider/slider-02.jpeg'),
  ],
  highlightsBanner: require('../../assets/img/bg-01.png'),
  globe: require('../../assets/img/icon-04.png'),
  oneStop: require('../../assets/img/icon-01.png'),
  reliable: require('../../assets/img/icon-02.png'),
  installations: require('../../assets/img/icon-03.png'),
  about: require('../../assets/img/about-01.jpg'),
  presence: require('../../assets/img/image-01.png'),
  pageHeaderBg: require('../../assets/img/carousel-1.jpg'),
  darkSectionBg: require('../../assets/img/carousel-2.jpg'),
};
