import { ProjectItem } from '../types';

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'proj-n1-highway-compaction',
    title: 'N1 Arterial Highway Sub-Base Compaction',
    category: 'Roadworks & Compaction',
    location: 'Midrand to Centurion Corridor, Gauteng',
    client: 'SANRAL Civil Division',
    duration: '14 Months',
    completionDate: 'November 2024',
    image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=1200&q=80',
    description: 'Supplied full fleet of 12-ton Sino Smooth Drum Rollers, 90kg plate compactors, and water bowsers for 18km of 6-lane highway sub-base and gravel shoulder stabilization.',
    equipmentDeployed: [
      'Sino Roller 12-Ton Smooth Drum (x4)',
      'Heavy Plate Compactor 90kg (x8)',
      'CAT 320 20-Ton Excavator (x2)',
      '18,000L Water Bowser Truck (x2)'
    ],
    keyMetrics: [
      { label: 'Sub-base Layer Surface', value: '180,000 m²' },
      { label: 'Compaction Density Achieved', value: '98% MOD AASHTO' },
      { label: 'LTI-Free Hours Worked', value: '45,000 Hrs' },
      { label: 'Equipment Availability', value: '99.4%' }
    ]
  },
  {
    id: 'proj-platinum-mine-haulroad',
    title: 'Platinum Mine Heavy Haul Road Development',
    category: 'Mining Support',
    location: 'Rustenburg, North West',
    client: 'Impala Mining Contracting',
    duration: '8 Months',
    completionDate: 'August 2024',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80',
    description: 'Bulk earthworks, bench cutting, and heavy haul road construction capable of carrying 60-ton mining dump trucks. Delivered wet-hire plant with 24/7 dedicated site mechanics.',
    equipmentDeployed: [
      'CAT 320 20-Ton Excavators (x3)',
      'CAT D6 Bulldozer (x2)',
      'JCB 3CX TLB Loader (x2)',
      'Atlas Copco 100kVA Generators (x3)'
    ],
    keyMetrics: [
      { label: 'Excavated Rock & Soil', value: '320,000 m³' },
      { label: 'Haul Road Distance', value: '12.4 km' },
      { label: 'Site Safety Audit Score', value: '100% Compliant' }
    ]
  },
  {
    id: 'proj-logistics-park-foundation',
    title: 'Jet Park Logistics Estate Site Preparation',
    category: 'Commercial Earthworks',
    location: 'Boksburg, Gauteng',
    client: 'Growthpoint Industrial Properties',
    duration: '6 Months',
    completionDate: 'May 2024',
    image: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?auto=format&fit=crop&w=1200&q=80',
    description: 'Deep foundation trenching, utility pipeline placement, and terrace earthworks for a 45,000 m² distribution warehouse pad.',
    equipmentDeployed: [
      'Rammer Compactor 75kg (x12)',
      'Trench Tamper Bumper 4-Stroke (x6)',
      'JCB 3CX TLB Loader (x4)',
      'Atlas Copco Mobile Lighting Towers (x4)'
    ],
    keyMetrics: [
      { label: 'Terrace Platform Footprint', value: '45,000 m²' },
      { label: 'Utility Trenching Length', value: '3,800 m' },
      { label: 'Project On-Time Completion', value: '100%' }
    ]
  },
  {
    id: 'proj-municipal-water-pipeline',
    title: 'Ekurhuleni Metro Bulk Water Pipeline Trenching',
    category: 'Water Infrastructure',
    location: 'Kempton Park & Tembisa',
    client: 'Ekurhuleni Metropolitan Municipality',
    duration: '10 Months',
    completionDate: 'January 2025',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
    description: 'Narrow trench compaction around 900mm steel water mains in urban corridors without disturbing neighboring fiber and power lines.',
    equipmentDeployed: [
      'Trench Tamper Bumper 4-Stroke (x8)',
      'Rammer Compactor 75kg (x10)',
      'Heavy Plate Compactor 90kg (x6)',
      'Mobile Diesel Dewatering Pumps (x4)'
    ],
    keyMetrics: [
      { label: 'Bulk Pipeline Laid', value: '8.2 km' },
      { label: 'Compaction Pass Pass-Rate', value: '100%' },
      { label: 'Zero Service Strikes', value: 'Zero Damage' }
    ]
  },
  {
    id: 'proj-solar-farm-substation',
    title: '75MW Solar Farm Substation Civil Works',
    category: 'Civil Infrastructure',
    location: 'Postmasburg, Northern Cape',
    client: 'Mainstream Renewable Power',
    duration: '7 Months',
    completionDate: 'December 2024',
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80',
    description: 'Turnkey plant deployment for solar inverter pad levelling, transformer bay foundations, and security perimeter access roads.',
    equipmentDeployed: [
      'Sino Roller 12-Ton Smooth Drum (x2)',
      'CAT 320 20-Ton Excavators (x2)',
      'Heavy Plate Compactor 90kg (x6)',
      'Atlas Copco 100kVA Generators (x2)'
    ],
    keyMetrics: [
      { label: 'Inverter Concrete Pads', value: '42 Sub-bases' },
      { label: 'Cable Trenching', value: '14,000 m' },
      { label: 'Environmental Score', value: 'ISO 14001 Compliant' }
    ]
  }
];
