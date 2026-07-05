import { ServiceItem } from '../types';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'heavy-plant-hire',
    title: 'Heavy Plant & Machinery Hire',
    tagline: 'Modern 20-ton excavators, rollers, dozers, and TLBs for tier-1 bulk earthworks.',
    description: 'Madidis Group Holdings delivers high-capacity heavy plant equipment meticulously maintained to OEM standards. Available for long-term civil contracts or rapid short-term site mobilization.',
    iconName: 'Truck',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=80',
    features: [
      'Late-model machinery equipped with telemetry and GPS grade control',
      'Option for Wet Hire (includes certified, medically fit operators) or Dry Hire',
      'Pre-delivery 120-point mechanical inspection with safety sign-off',
      '24/7 dedicated mobile field mechanics for maximum site uptime'
    ],
    industriesServed: [
      'Civil Engineering & Highways',
      'Open-cast Mining & Extraction',
      'Commercial Property Developments',
      'Municipal Infrastructure'
    ],
    highlights: [
      { label: 'Fleet Availability', value: '99.2%' },
      { label: 'Max Capacity', value: '25-Ton Earthmoving' },
      { label: 'Min Hire Period', value: 'Daily / Weekly / Monthly' }
    ]
  },
  {
    id: 'compaction-light-equipment',
    title: 'Compaction & Light Equipment Fleet',
    tagline: 'Upright rammers, plate compactors, trench tampers, and concrete tools.',
    description: 'Precision compaction equipment built for high density soil consolidation in utility trenches, foundation sub-bases, paving pads, and tight structural corners.',
    iconName: 'ShieldCheck',
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80',
    features: [
      'Honda and Robin Subaru 4-stroke low-emission industrial engines',
      'Vibration isolated handles reducing operator fatigue on long shifts',
      'Slimline trench models for tight pipe conduits and sewer slots',
      'Integrated water spray tanks on plate compactors for asphalt work'
    ],
    industriesServed: [
      'Utility & Pipe Trenching',
      'Paving & Driveway Contractors',
      'Building Foundations & Terracing',
      'Landscape Civil Works'
    ],
    highlights: [
      { label: 'Compaction Range', value: '12 kN - 280 kN' },
      { label: 'Same-day Delivery', value: 'Gauteng & Surrounds' },
      { label: 'Fuel Options', value: 'Petrol & Diesel Units' }
    ]
  },
  {
    id: 'wet-and-dry-hire',
    title: 'Certified Wet & Dry Hire Options',
    tagline: 'Tailored equipment hire solutions with or without elite machine operators.',
    description: 'Choose between standalone machine rental (Dry Hire) or full-service deployment with qualified, medically certified plant operators trained to international safety standards (Wet Hire).',
    iconName: 'Users',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
    features: [
      'Operators certified with valid CETA/TETA competency badges & medical certificates',
      'Comprehensive on-site risk assessment and induction assistance',
      'Fuel management and bowser refueling logistics available on request',
      'Full liability and machine breakdown insurance support'
    ],
    industriesServed: [
      'Main Construction Contractors',
      'Sub-Contract Speciality Teams',
      'Government & Parastatal Works',
      'Emergency Infrastructure Repairs'
    ],
    highlights: [
      { label: 'Operator Safety', value: '100% Medically Fit' },
      { label: 'Induction Ready', value: 'Safety Files Compliant' },
      { label: 'Support Hotline', value: '24/7 Dispatch' }
    ]
  },
  {
    id: 'site-logistics-transport',
    title: 'Plant Logistics & Lowbed Transport',
    tagline: 'Reliable site delivery, machine transport, and heavy lowbed haulage.',
    description: 'We handle the complete logistical movement of heavy machinery directly to your jobsite. Our dedicated lowbed transport fleet ensures prompt, safe mobilization anywhere across Southern Africa.',
    iconName: 'Compass',
    image: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?auto=format&fit=crop&w=800&q=80',
    features: [
      'Abnormal load permits and escort vehicle management for heavy machinery',
      'GPS tracked delivery transport with live ETA dispatch notifications',
      'On-site unloading by certified riggers and transport operators',
      'Emergency site recovery and replacement machine swapped in < 4 hours'
    ],
    industriesServed: [
      'Remote Mine Sites',
      'Interstate Highway Projects',
      'Urban Demolition Zones',
      'Renewable Energy Solar/Wind Farms'
    ],
    highlights: [
      { label: 'Payload Capacity', value: 'Up to 60-Ton Lowbed' },
      { label: 'Delivery Radius', value: 'SADC Region Wide' },
      { label: 'On-time Delivery', value: '98.8% Track Record' }
    ]
  }
];
