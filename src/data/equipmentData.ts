import { EquipmentItem } from '../types';

export const EQUIPMENT_FLEET: EquipmentItem[] = [
  {
    id: 'rammer-compactor-75kg',
    name: 'Rammer Compactor 75kg',
    category: 'compaction',
    categoryLabel: 'Compaction Equipment',
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80',
    badge: 'Popular',
    operatingWeight: '75 kg',
    powerOutput: '3.0 kW Honda GX160',
    fuelType: 'Petrol',
    dailyRate: 850,
    weeklyRate: 4800,
    availability: 'Available',
    wetHireAvailable: true,
    shortDesc: 'High-impact petrol upright rammer ideal for cohesive soil, clay compaction, and narrow trench work.',
    fullDesc: 'Engineered for tough site conditions, the 75kg Upright Rammer Compactor provides heavy-duty compaction force for backfill, trenching, foundation preparation, and pipeline installation. Features low vibration handgrips and robust engine guard protection.',
    specs: [
      { label: 'Operating Weight', value: '75 kg' },
      { label: 'Impact Force', value: '14.0 kN' },
      { label: 'Percussion Rate', value: '650 - 700 bpm' },
      { label: 'Stroke Height', value: '70 mm' },
      { label: 'Shoe Size', value: '280 x 330 mm' },
      { label: 'Engine', value: 'Honda GX160 4-Stroke Air Cooled' },
      { label: 'Tank Capacity', value: '2.8 Liters' }
    ],
    features: [
      'Heavy-duty dual air filtration system',
      'Integrated throttle control lever on handlebar',
      'Low hand-arm vibration dampening system',
      'Protective roll cage and engine shroud',
      'Includes safety shutdown mechanism'
    ]
  },
  {
    id: 'plate-compactor-90kg',
    name: 'Heavy Plate Compactor 90kg',
    category: 'compaction',
    categoryLabel: 'Compaction Equipment',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
    badge: 'High Demand',
    operatingWeight: '90 kg',
    powerOutput: '4.1 kW Robin Suburu EX17',
    fuelType: 'Petrol',
    dailyRate: 950,
    weeklyRate: 5400,
    availability: 'Available',
    wetHireAvailable: true,
    shortDesc: 'Reversible heavy vibratory plate compactor for asphalt, granular soil, and block paving.',
    fullDesc: 'Delivering superior travel speed and high centrifugal compaction force, this 90kg vibratory plate is perfect for road shoulders, driveway sub-bases, block paving bedding, and general earthworks.',
    specs: [
      { label: 'Operating Weight', value: '90 kg' },
      { label: 'Centrifugal Force', value: '18.0 kN' },
      { label: 'Plate Size', value: '500 x 580 mm' },
      { label: 'Vibration Frequency', value: '5600 vpm' },
      { label: 'Travel Speed', value: '24 m/min' },
      { label: 'Water Tank', value: '12L removable tank for asphalt work' }
    ],
    features: [
      'Built-in removable water tank for asphalt lubrication',
      'Self-cleaning cast iron base plate',
      'Foldable guide handle for easy transport',
      'Vibration isolated engine mountings'
    ]
  },
  {
    id: 'trench-tamper-4stroke',
    name: 'Trench Tamper Bumper 4-Stroke',
    category: 'compaction',
    categoryLabel: 'Compaction Equipment',
    image: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?auto=format&fit=crop&w=800&q=80',
    badge: 'Specialist Hire',
    operatingWeight: '68 kg',
    powerOutput: '2.8 kW Robin EH12-2D',
    fuelType: 'Petrol',
    dailyRate: 780,
    weeklyRate: 4300,
    availability: 'Available',
    wetHireAvailable: true,
    shortDesc: 'Slimline heavy-duty trench tamper designed specifically for utility channels and tight foundation walls.',
    fullDesc: 'Designed to excel in deep confined trenches, utility conduits, and pipe laying projects. The balanced slim profile allows precise maneuvering near walls and bridge abutments without risking edge collapse.',
    specs: [
      { label: 'Operating Weight', value: '68 kg' },
      { label: 'Impact Power', value: '12.5 kN' },
      { label: 'Foot Width', value: '230 mm narrow shoe' },
      { label: 'Engine', value: '4-Stroke Petrol' },
      { label: 'Fuel Consumption', value: '1.1 L/hr' }
    ],
    features: [
      'Narrow 230mm shoe footprint for narrow utility slots',
      'High impact height for quick soil consolidation',
      'Dual fuel filter design prevents dust ingress',
      'Lift bar handles for two-man loading'
    ]
  },
  {
    id: 'sino-roller-12ton',
    name: 'Sino Roller 12-Ton Smooth Drum',
    category: 'paving',
    categoryLabel: 'Rollers & Paving',
    image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=800&q=80',
    badge: 'Heavy Plant',
    operatingWeight: '12 500 kg',
    powerOutput: '110 kW Cummins Turbo Diesel',
    fuelType: 'Diesel',
    dailyRate: 3800,
    weeklyRate: 21500,
    availability: 'Available',
    wetHireAvailable: true,
    shortDesc: '12-Ton single drum vibratory soil compactor roller for major highway sub-bases and commercial pads.',
    fullDesc: 'Heavyweight compaction performance powered by a robust Cummins turbo diesel engine. Features dual amplitude vibration systems, air-conditioned operator cab, and padfoot shell kit options for cohesive earthworks.',
    specs: [
      { label: 'Operating Weight', value: '12,500 kg' },
      { label: 'Drum Width', value: '2,130 mm' },
      { label: 'Vibration Frequency', value: '30 / 33 Hz' },
      { label: 'Centrifugal Force', value: '280 / 190 kN' },
      { label: 'Engine', value: 'Cummins QSB4.5 Turbo Diesel' },
      { label: 'Gradeability', value: '45%' }
    ],
    features: [
      'FOPS / ROPS fully enclosed climate controlled cab',
      'Optional bolt-on padfoot shell kit included',
      'Hydrostatic drum & axle drive for maximum traction',
      'Integrated compaction meter & frequency display'
    ]
  },
  {
    id: 'cat-320-excavator',
    name: 'CAT 320 20-Ton Hydraulic Excavator',
    category: 'earthmoving',
    categoryLabel: 'Earthmoving Equipment',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=80',
    badge: 'Top Choice',
    operatingWeight: '22,500 kg',
    powerOutput: '129 kW CAT C4.4 Engine',
    fuelType: 'Diesel',
    dailyRate: 5200,
    weeklyRate: 29500,
    availability: 'Available',
    wetHireAvailable: true,
    shortDesc: 'Industry benchmark 20-ton tracked excavator with smart hydraulics, rock bucket, and quick coupler.',
    fullDesc: 'The Caterpillar 320 brings premium efficiency and high digging forces to site bulk earthworks, quarrying, deep sewer trenching, and foundation excavation. Equipped with 2D Grade Control assist and heavy-duty rock bucket.',
    specs: [
      { label: 'Operating Weight', value: '22,500 kg' },
      { label: 'Bucket Capacity', value: '1.2 m³ Heavy Duty' },
      { label: 'Max Digging Depth', value: '6,720 mm' },
      { label: 'Max Reach', value: '9,860 mm' },
      { label: 'Engine', value: 'CAT C4.4 ACERT' },
      { label: 'Hydraulic Flow', value: '429 L/min' }
    ],
    features: [
      'Factory integrated 2D Grade assist & payload system',
      'Quick coupler for rapid breaker & bucket interchange',
      'Wet Hire includes certified Tier-1 Operator',
      'Satellite GPS telematics and fuel monitor'
    ]
  },
  {
    id: 'tlb-backhoe-loader',
    name: 'JCB 3CX 4x4 Backhoe Loader (TLB)',
    category: 'earthmoving',
    categoryLabel: 'Earthmoving Equipment',
    image: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=800&q=80',
    badge: 'Versatile',
    operatingWeight: '8,070 kg',
    powerOutput: '68 kW Diesel Engine',
    fuelType: 'Diesel',
    dailyRate: 3200,
    weeklyRate: 18000,
    availability: 'Available',
    wetHireAvailable: true,
    shortDesc: 'Multi-purpose 4x4 Tractor Loader Backhoe for site clearing, bucket loading, and trench digging.',
    fullDesc: 'The ultimate workhorse for municipal and construction sites. Combines a 1.0m³ front loader bucket with an extendable rear backhoe arm capable of 5.4m digging depth.',
    specs: [
      { label: 'Operating Weight', value: '8,070 kg' },
      { label: 'Front Bucket Capacity', value: '1.0 m³ Clamshell 4-in-1' },
      { label: 'Rear Dig Depth', value: '5,460 mm Extendable Dipper' },
      { label: 'Engine Power', value: '68 kW (92 hp)' },
      { label: 'Transmission', value: '4-Speed Powershift' }
    ],
    features: [
      '4-in-1 front loader bucket with fold-over forks',
      'Extendable rear backhoe dipper arm',
      'Auxiliary hydraulic lines for hydraulic hammer/breaker',
      'All-wheel drive with differential lock'
    ]
  },
  {
    id: 'generator-100kva',
    name: 'Atlas Copco 100kVA Silent Diesel Generator',
    category: 'generators',
    categoryLabel: 'Power & Lighting',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80',
    badge: 'Essential',
    operatingWeight: '1,850 kg',
    powerOutput: '100 kVA / 80 kW Prime Power',
    fuelType: 'Diesel',
    dailyRate: 1850,
    weeklyRate: 10200,
    availability: 'Available',
    wetHireAvailable: false,
    shortDesc: 'Super-silent acoustic canopy 100kVA 3-phase generator for site power and outage backup.',
    fullDesc: 'Heavy-duty site generator housed in a weatherproof, sound-attenuated enclosure (68 dBA @ 7m). Features automatic mains failure (AMF) control panel, bundled fuel tank, and multiple heavy socket outlets.',
    specs: [
      { label: 'Prime Power Output', value: '100 kVA / 80 kW' },
      { label: 'Voltage / Phase', value: '400V / 230V Three Phase' },
      { label: 'Engine', value: 'Deutz / Perkins Water-Cooled' },
      { label: 'Sound Level', value: '68 dBA at 7 meters' },
      { label: 'Fuel Tank Capacity', value: '250 Liters (18h continuous load)' }
    ],
    features: [
      'Bunded base frame prevents fuel spills',
      'DeepSea Digital Auto Start controller',
      'External quick fuel tank connections',
      'Forklift pockets and single point lifting eye'
    ]
  },
  {
    id: 'mobile-light-tower',
    name: 'Atlas Copco 4x1000W Mobile Light Tower',
    category: 'lifting',
    categoryLabel: 'Lifting & Site Utilities',
    image: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80',
    badge: 'Night Shift Ready',
    operatingWeight: '980 kg',
    powerOutput: '6.0 kW Kubota Diesel Generator',
    fuelType: 'Diesel',
    dailyRate: 1200,
    weeklyRate: 6500,
    availability: 'Available',
    wetHireAvailable: false,
    shortDesc: 'Trailer-mounted vertical hydraulic light tower providing 360-degree illumination for night operations.',
    fullDesc: 'High efficiency 9-meter hydraulic mast light tower equipped with 4 x 1000W high-output floodlights covering up to 4,000 m². Trailer mounted with tow hitch for easy towing across sites.',
    specs: [
      { label: 'Mast Height', value: '9.0 Meters Hydraulic' },
      { label: 'Lamps', value: '4 x 1000W High Efficiency Metal Halide / LED' },
      { label: 'Illuminated Area', value: '4,000 m²' },
      { label: 'Fuel Autonomy', value: '60 Hours continuous run' },
      { label: 'Tow Hitch', value: 'Standard Ball / Pintle Ring' }
    ],
    features: [
      '360-degree manual mast rotation',
      'Automatic twilight sensor and timer control',
      'Heavy-duty stabilizer legs rated up to 80 km/h wind',
      'Road legal trailer chassis with light package'
    ]
  }
];
