export const en = {
  meta: {
    lang: 'en',
    title: 'CropPulse Stake — Precision Field Telemetry | AgriSense Tech Sdn. Bhd.',
  },
  skipLink: 'Skip to main content',
  videoControls: {
    play: 'Play scene video',
    pause: 'Pause scene video',
  },
  nav: {
    brand: 'CropPulse Stake',
    company: 'AGRISENSE TECH',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    cta: 'Order / Quote',
    langLabel: 'Language',
    links: {
      highlights: 'Highlights',
      lineup: 'Lineup & Angles',
      durability: 'Durability',
      demonstration: 'Demonstration',
      packages: 'Packages',
      faq: 'FAQ',
    },
  },
  hero: {
    welcome: 'AgriSense Tech Sdn. Bhd. presents',
    heading: 'CropPulse Stake',
    tagline:
      'Solar-powered, IP68 soil telemetry engineered for Malaysian paddy plots and commercial estates.',
    exploreCta: 'Explore Lineup',
    packagesCta: 'See Packages',
    videoLabel: 'CropPulse Stake studio reveal',
    quickSpecs: [
      { label: 'Subsurface Probes', value: 'Moisture, Water Depth, pH' },
      { label: 'Enclosure Rating', value: 'IP68 Waterproof' },
      { label: 'Power System', value: 'Monocrystalline Solar + Long-Life Battery' },
      { label: 'Commercial Range', value: 'Up to 10 km LoRa + Repeater' },
    ],
  },
  highlights: {
    heading: 'Catch the highlights',
    subtitle:
      'Select any core engineering milestone to preview its dedicated hardware scene or jump directly to the full specification.',
    jumpCta: 'Jump to section',
    items: [
      {
        id: 'solar',
        title: 'Monocrystalline Solar + Long-Life Battery',
        summary: 'Angled top silicon array paired with an internal long-life battery for continuous open-field operation.',
        video: '/videos/scene-solar.mp4',
        target: '#durability',
      },
      {
        id: 'ip68',
        title: 'IP68 Waterproof Seal',
        summary: 'Compression-sealed matte enclosure engineered for standing paddy water, mud, and monsoon rain.',
        video: '/videos/scene-ip68.mp4',
        target: '#durability',
      },
      {
        id: 'probes',
        title: '3-Probe Subsurface Sensing',
        summary: 'Simultaneous root-zone soil moisture, standing water depth, and pH level instrumentation.',
        video: '/videos/scene-soil.mp4',
        target: '#demonstration',
      },
      {
        id: 'lora',
        title: '10 km LoRa Range',
        summary: 'Commercial LoRa stake grids relay via autonomous Solar Repeaters to the central CropPulse Field Hub.',
        video: '/videos/scene-network.mp4',
        target: '#demonstration',
      },
    ],
  },
  lineup: {
    heading: 'Lineup, angles & coverage',
    subtitle:
      'Inspect the CropPulse Stake across four camera presets and compare how each deployment tier scales across your land.',
    angleLabel: 'View / Angle Preset',
    tierLabel: 'Lineup Tier',
    angles: [
      {
        id: 'front',
        label: 'Front View',
        caption: 'Vertical matte body with engraved CropPulse Stake mark and top omnidirectional LoRa antenna.',
        video: '/videos/scene-hero.mp4',
        crop: { objectPosition: '50% 48%', scale: 1.05 },
      },
      {
        id: 'threeQuarter',
        label: '3/4 Angle',
        caption: 'Hooded monocrystalline solar head angled for Malaysian equatorial sunlight capture.',
        video: '/videos/scene-solar.mp4',
        crop: { objectPosition: '46% 32%', scale: 1.85 },
      },
      {
        id: 'teardown',
        label: 'Teardown View',
        caption: 'Internal LoRa PCB, sealed long-life lithium battery, and dual IP68 O-ring compression collar.',
        video: '/videos/scene-teardown.mp4',
        crop: { objectPosition: '46% 58%', scale: 1.55 },
      },
      {
        id: 'field',
        label: 'Field View',
        caption: 'Three dedicated stainless/gold probes protected above a hardened steel insertion cone.',
        video: '/videos/scene-soil.mp4',
        crop: { objectPosition: '49% 87%', scale: 2.2 },
      },
    ],
    tiers: [
      {
        id: 'lite',
        label: 'Lite Single',
        units: '1x Solar Stake',
        coverage: '1-Zone Direct',
        sync: 'Direct smartphone sync',
        price: 'RM169',
        desc: 'Purpose-built for individual paddy bays or single-zone farm plots with zero field Wi-Fi required.',
      },
      {
        id: 'pro',
        label: 'Pro Dual',
        units: '2x Solar Stakes',
        coverage: '2-Zone Coverage',
        sync: 'Direct smartphone sync + full analytics',
        price: 'RM199',
        desc: 'Best-value dual-stake pack to compare moisture and pH variance across two separate zones.',
      },
      {
        id: 'industry',
        label: 'Industry Node',
        units: 'Custom LoRa Grid',
        coverage: 'Up to 10 km LoRa Repeater + Field Hub',
        sync: 'Autonomous estate telemetry',
        price: 'Custom Quote',
        desc: 'Commercial LoRa stake grids connected via Solar Repeaters to a solar CropPulse Field Hub.',
      },
    ],
    comparisonTitle: 'Coverage & range comparison',
    comparisonCols: [
      {
        tier: 'CropPulse Lite',
        metric: '1-Zone Direct',
        detail: '1x Solar Stake • Direct smartphone sync',
        price: 'RM169',
        barWidth: '28%',
      },
      {
        tier: 'CropPulse Pro Pack',
        metric: '2-Zone Coverage',
        detail: '2x Solar Stakes • Full mobile analytics',
        price: 'RM199',
        barWidth: '52%',
        highlight: true,
      },
      {
        tier: 'CropPulse Industry',
        metric: 'Up to 10 km LoRa',
        detail: 'LoRa Stake Grid + Solar Repeater + Field Hub',
        price: 'Custom Quote',
        barWidth: '100%',
      },
    ],
  },
  durability: {
    eyebrow: 'Durability & Zero-Waste Engineering',
    heading: 'Looks sleek, built tough.',
    subtitle:
      'Every millimetre of the CropPulse Stake is engineered for tropical mud, standing water, and multi-season battery endurance.',
    blocks: [
      {
        id: 'ip68',
        title: 'IP68 Water & Mud Resistance',
        body: 'Dual silicone O-ring compression seals isolate the internal electronics from standing paddy water, thick mud, and agrochemical sprays.',
        video: '/videos/scene-ip68.mp4',
        tag: 'IP68 RATED',
      },
      {
        id: 'solar',
        title: 'Monocrystalline Solar + Long-Life Battery',
        body: 'An integrated hooded monocrystalline solar cell continuously replenishes the internal long-life battery across shifting tropical weather.',
        video: '/videos/scene-solar.mp4',
        tag: 'SOLAR AUTONOMY',
      },
    ],
    zeroWaste: {
      title: 'Zero-Waste Minimalist Architecture',
      subtitle:
        'Battery endurance in remote fields is defined by what we deliberately leave out.',
      items: [
        {
          title: 'No RGB lighting',
          body: 'Decorative RGB LEDs drain battery continuously, attract nocturnal insects, and add zero agronomic value. Every watt-hour is reserved strictly for sensing and telemetry.',
        },
        {
          title: 'No wind sensor',
          body: 'Mechanical wind cups introduce moving bearings that jam with mud and spray residue while increasing power draw. CropPulse stays dedicated to subsurface soil and water telemetry.',
        },
      ],
    },
  },
  about: {
    eyebrow: 'About AgriSense Tech Sdn. Bhd.',
    heading: 'Field-hardened precision agriculture for Malaysia.',
    paragraphs: [
      'AgriSense Tech Sdn. Bhd. designs practical ground-level telemetry hardware tailored for Malaysian paddy plots and commercial plantations. Field instruments must survive submerged soil, high humidity, and remote deployment without constant servicing.',
      'By focusing strictly on root-zone moisture, water depth, and pH—and pairing our hardware with a separate licensed Company Drone & Crew Rental service—we help growers turn real field measurements into timely action.',
    ],
    pillars: [
      { label: 'Company', value: 'AgriSense Tech Sdn. Bhd.' },
      { label: 'Focus', value: 'Malaysian paddy plots & commercial estates' },
      { label: 'Engineering', value: 'Sealed IP68 solar sensing, zero parasitic features' },
    ],
  },
  demo: {
    eyebrow: 'Interactive Demonstration',
    heading: 'Live telemetry & network architecture.',
    subtitle:
      'Test simulated root-zone field scenarios and compare Standard direct sync against Industry 10 km LoRa infrastructure.',
    simulatedBadge: 'Simulated Field Data',
    telemetry: {
      heading: 'Live Telemetry Console',
      scenarios: {
        normal: 'Normal',
        dry: 'Dry Soil',
        acidic: 'High Acidity',
      },
      statusOk: 'In Range',
      statusAlert: 'Alert Triggered',
      metrics: {
        moisture: 'Soil Moisture',
        depth: 'Water Depth',
        ph: 'pH Level',
      },
      chartTitle: '7-day simulated soil moisture trend (%)',
      chartDays: ['D-6', 'D-5', 'D-4', 'D-3', 'D-2', 'D-1', 'Now'],
      actionLabel: 'Recommended field action',
      droneCta: 'Request Drone & Crew Rental',
      data: {
        normal: {
          status: 'ok',
          action:
            'Moisture, water depth, and pH are within expected agronomic bounds. Maintain regular monitoring.',
          droneNote: '',
        },
        dry: {
          status: 'alert',
          action:
            'Low soil moisture and shallow standing water detected. Check irrigation flow or schedule aerial scouting for dry patches.',
          droneNote:
            'Dry Soil alert follow-up: requesting Company Drone & Crew Rental for aerial scouting.',
        },
        acidic: {
          status: 'alert',
          action:
            'Low pH indicates elevated soil acidity at root depth. Schedule lime treatment or targeted spraying in the flagged zone.',
          droneNote:
            'High Acidity alert follow-up: requesting Company Drone & Crew Rental for targeted spraying.',
        },
      },
    },
    network: {
      heading: 'Network Architecture',
      standardTab: 'Standard Mode',
      industryTab: 'Industry Mode (10 km)',
      standardDesc:
        'Built for small-to-medium plots. CropPulse Stakes sync directly to your smartphone on site—no field Wi-Fi or SIM card required.',
      industryDesc:
        'Built for commercial estates. LoRa Stakes transmit via autonomous Solar Repeaters (up to 10 km range) to a central solar CropPulse Field Hub.',
      svgLabels: {
        phone: 'Smartphone',
        directSync: 'Direct Sync',
        stake: 'CropPulse Stake',
        loraGrid: 'LoRa Stake Grid',
        repeater: 'Solar Repeater',
        hub: 'CropPulse Field Hub',
        range: 'Up to 10 km',
      },
    },
  },
  packages: {
    eyebrow: 'Packages & Farm Calculator',
    heading: 'Choose your CropPulse configuration.',
    subtitle:
      'Transparent hardware packages for individual plots and custom commercial LoRa grids for estates.',
    bestValue: 'Best Value',
    tiers: [
      {
        id: 'lite',
        name: 'CropPulse Lite',
        price: 'RM169',
        unit: 'one-time',
        desc: '1x Solar Stake for single-zone monitoring with direct smartphone sync.',
        features: [
          '1x Solar CropPulse Stake (IP68 waterproof)',
          'Soil moisture, water depth & pH 3-probe array',
          'Internal long-life battery (no RGB / no wind sensor)',
          'Direct smartphone sync for 1 zone',
        ],
        cta: 'Order Lite — RM169',
        note: 'Order enquiry for CropPulse Lite (RM169, 1x Solar Stake).',
      },
      {
        id: 'pro',
        name: 'CropPulse Pro Pack',
        price: 'RM199',
        unit: 'one-time',
        bestValue: true,
        desc: '2x Solar Stakes for 2-zone coverage and full mobile analytics.',
        features: [
          '2x Solar CropPulse Stakes (2-zone coverage)',
          'Full mobile analytics & historical trend tracking',
          'Threshold alerts for dry soil & high acidity',
          'IP68 waterproof with monocrystalline solar charging',
        ],
        cta: 'Order Pro Pack — RM199',
        note: 'Order enquiry for CropPulse Pro Pack (RM199, 2x Solar Stakes).',
      },
      {
        id: 'industry',
        name: 'CropPulse Industry',
        price: 'Custom Quote',
        unit: 'estate deployment',
        desc: 'Custom LoRa Stake grid with solar CropPulse Field Hub and 10 km Solar Repeater.',
        features: [
          'Custom commercial LoRa Stake grid',
          'Solar CropPulse Field Hub',
          'Solar Repeater long-range relay (up to 10 km)',
          'Estate commissioning & technical support',
        ],
        cta: 'Request Custom Quote',
        note: 'Custom quote request for CropPulse Industry commercial LoRa deployment.',
      },
    ],
    calculator: {
      heading: 'Interactive Industry Farm Calculator',
      subtitle:
        'Estimate recommended LoRa Stakes, Field Hubs, and Solar Repeaters for your commercial estate.',
      areaLabel: 'Farm Area',
      distanceLabel: 'Max Distance to Field Hub',
      unitHa: 'Hectares',
      unitAcre: 'Acres',
      outputs: {
        stakes: 'LoRa Stakes',
        hubs: 'Field Hubs',
        repeaters: 'Solar Repeaters',
      },
      assumptions:
        'Sizing basis: 1 LoRa Stake per 2 ha; 1 Field Hub per 250 ha; 1 Solar Repeater per Field Hub when distance exceeds 2 km (up to 10 km reach).',
      cta: 'Quote This Configuration',
      noteTemplate: (area, unit, km, stakes, hubs, repeaters) =>
        `Industry Farm Calculator estimate: ${area} ${unit}, max distance ${km} km -> ${stakes} LoRa Stakes, ${hubs} Field Hub(s), ${repeaters} Solar Repeater(s).`,
    },
  },
  drone: {
    badge: 'Separate Service • Drones Are Not Sold',
    heading: 'Company Drone & Crew Rental Service',
    statement: 'Drones are NOT sold.',
    body: 'AgriSense Tech Sdn. Bhd. does not sell drones. When your CropPulse Stake readings flag localized drought stress, water-level issues, or high soil acidity, book our dedicated Company Drone & Crew Rental Service. Our trained operators handle aerial scouting or targeted spraying on demand.',
    points: [
      { label: 'Service Model', value: 'Rental crew & mission only (no aircraft purchase)' },
      { label: 'Operators', value: 'AgriSense Tech trained flight crew' },
      { label: 'Missions', value: 'Aerial scouting & targeted precision spraying' },
    ],
    cta: 'Book Drone & Crew Service',
    note: 'Enquiry for Company Drone & Crew Rental Service (aerial scouting / targeted spraying).',
  },
  gallery: {
    heading: 'Gallery',
    filters: {
      all: 'All',
      hardware: 'Hardware',
      field: 'Field & Prototypes',
      progress: 'Progress',
    },
    emptyFilter: 'No images published in this category yet.',
    closeLightbox: 'Close viewer',
    items: {
      stakeFullTitle: 'CropPulse Stake Studio Profile',
      stakeFullCaption: 'Full vertical unit showing top antenna, hooded monocrystalline solar head, and 3-probe tip.',
      stakeFullAlt: 'CropPulse Stake full studio photograph.',
      solarTitle: 'Monocrystalline Solar Head',
      solarCaption: 'Close crop of the angled monocrystalline solar panel and antenna mount.',
      solarAlt: 'Close-up of CropPulse Stake monocrystalline solar panel.',
      probesTitle: 'IP68 Seal & 3-Probe Tip',
      probesCaption: 'Dual IP68 O-ring collar, clear sleeve, three sensor probes, and steel cone tip.',
      probesAlt: 'Close-up of CropPulse Stake IP68 seal and three probes.',
      bodyTitle: 'Engraved Matte Body',
      bodyCaption: 'Matte dark enclosure with vertical CropPulse Stake engraving and AgriSense Tech mark.',
      bodyAlt: 'Close-up of CropPulse Stake engraved body.',
    },
  },
  faq: {
    heading: 'Frequently asked questions',
    items: [
      {
        q: 'How does the battery perform on cloudy or rainy days?',
        a: 'CropPulse Stake runs on its internal long-life battery during low sunlight and recharges via its monocrystalline solar panel when daylight returns. Actual runtime depends on weather conditions and reporting interval.',
      },
      {
        q: 'Do I need Wi-Fi in open paddy fields?',
        a: 'No. Standard units (Lite and Pro Pack) sync directly to your smartphone on site. CropPulse Industry uses LoRa Stakes with a Solar Repeater and CropPulse Field Hub reaching up to 10 km without field Wi-Fi.',
      },
      {
        q: 'Why are there no RGB lights or wind sensors on the stake?',
        a: 'Both are intentionally omitted to eliminate parasitic power draw and mechanical failure points, maximizing battery endurance in humid, muddy fields.',
      },
      {
        q: 'Can I buy the agricultural drone along with CropPulse?',
        a: 'No. Drones are not sold. We offer a separate Company Drone & Crew Rental Service with trained operators for aerial scouting or targeted spraying when sensor data flags an issue.',
      },
      {
        q: 'Which CropPulse package fits my farm?',
        a: 'Choose Lite (RM169) for 1-zone direct smartphone monitoring, Pro Pack (RM199 — Best Value) for 2-zone coverage and full mobile analytics, or Industry for commercial LoRa grids up to 10 km.',
      },
    ],
  },
  contact: {
    heading: 'Contact & Enquiries',
    subtitle:
      'Have a question about CropPulse hardware, estate LoRa deployments, or Drone & Crew Rental? Reach out directly or open the enquiry form.',
    emailLabel: 'Official Email',
    socialLabel: 'Social Channels',
    openModalCta: 'Open Order / Quote Form',
  },
  modal: {
    title: 'Order / Custom Quote / Drone Service',
    close: 'Close',
    requestType: 'Request Type',
    options: {
      lite: 'CropPulse Lite (RM169)',
      pro: 'CropPulse Pro Pack (RM199)',
      industry: 'CropPulse Industry (Custom Quote)',
      drone: 'Company Drone & Crew Rental',
    },
    name: 'Full Name',
    email: 'Email Address',
    phone: 'Phone / WhatsApp (Optional)',
    location: 'Farm or Estate Location (Optional)',
    quantity: 'Quantity',
    message: 'Project Notes / Message',
    submit: 'Review & Prepare Email',
    errors: {
      nameRequired: 'Please enter your full name.',
      emailRequired: 'Please enter your email address.',
      emailInvalid: 'Please enter a valid email address.',
      quantityInvalid: 'Quantity must be at least 1.',
      messageRequired: 'Please add a short note about your request.',
    },
    summaryTitle: 'Enquiry Ready',
    summaryDesc:
      'Your request details are prepared below. Open your email app to send this enquiry to AgriSense Tech Sdn. Bhd.',
    openMail: 'Open Email App',
    backEdit: 'Edit Details',
    mailSubjectPrefix: 'CropPulse Enquiry',
  },
  footer: {
    rights: '© 2026 AgriSense Tech Sdn. Bhd.',
    notice: 'Drones are not sold. Company Drone & Crew Rental Service only.',
  },
}
