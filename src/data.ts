import { Product, QAStandard, Stat, GalleryItem } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'cocopeat-blocks',
    name: '5kg Cocopeat Blocks',
    description: 'Compressed organic substrate with high expansion rates, optimized for commercial nursery and greenhouse operations.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCh3_unkxl1QSfOFAt3iq_PkXHaT71Jjhgd6eIM7cXKdDkZiO3rnidiA7-mLrE2N22Jg78Q8dp6h844KwgEPjVpu5yFEtVc1T2K-u3tVx0giWwFW5zRizvBDQRU1Ajv2kdgLN2L8IQs4-P6zDSmXrNgbqvWp5qIEEt0FJxnglNavmXx2OAHH12FTVVgwD9xRKYAdkEO-JeYfJQybOiC0S86WtZXd0rc4xBwWyIyzGD6LCNONxpJnHaqoudQ2PvB3CfKKeqhwaB2R4Xp',
    details: [
      'High water retention capacity (up to 75-80L per block)',
      'Optimal air-fill porosity supporting rapid root colonization',
      'Low electrical conductivity (EC) through intensive washing',
      'Extremely low weed-seed and pathogen levels'
    ],
    specs: {
      moisture: '< 15%',
      ecRange: '< 0.5 mS/cm',
      expansion: '1:5 - 1:8',
      ph: '5.5 - 6.5'
    }
  },
  {
    id: 'coir-fibre',
    name: 'Industrial Coir Fibre',
    description: 'High-tensile natural fibre processed for upholstery, filtration systems, and erosion control applications.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDt2JZvvVR108HcHSo3aEfJJnn_tuRJhjP2cF12caa9ZSREkvbbXSwDOi0h7s-01jKFR0MnlS-3yQyl76rfiZlwGrJol08rkG2xELxpXI0hAiQFKH77utpGOTg0JZcrVeH6oDsGzigomOC0LnhUvcV6-9Fqgw4cSN_iX2mD7roFvVClbzquIqwbOTNfJu6N69k4ADMbTYXnROYwIeHOzcggxJIjSlLMi1WeAYmThA0m1DeAxLuk1a1EppB6ugZZHy3M0K4MKwZYFDi2',
    details: [
      'High-tensile natural strength with slow bio-degradability',
      'Extremely resilient to water damage and salt degradation',
      'Excellent acoustic damping and temperature insulation',
      'Uniform moisture absorption and quick-drying'
    ],
    specs: {
      moisture: '< 15%',
      ecRange: '< 1.5 mS/cm',
      expansion: 'N/A',
      ph: '6.0 - 7.0'
    }
  },
  {
    id: 'grow-bags',
    name: 'Buffered Grow Bags',
    description: 'Low-EC substrate slabs engineered for professional greenhouse hydroponics and specialized agricultural projects.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALyBBkYY5SqQ7gybzUHCurpX0F2gVQNdXZhL-dQ64VSLn4oxgasHod34C_WwurDQDTzl09BBIq0hFkdM39zbw7TG3j0hzCBMljAA12WxdJuaPpuOX4YmtDD1TurDWHToB-Y8y3HnmvI-EmsO5kfgsTadoNOxxEUktjqHvVMjQT2iix4suq0MOkqFxLgmKz4rTGsdZ4AdPMrGofSQChh1_5LBLrYs2TYc63z-2dDhmZprM17of3CDK0ADR5LdeyliEa6sDF-Ere-U0P',
    details: [
      'Pre-buffered with calcium/magnesium to offset potassium binding',
      'UV-stabilized dual-layered grow sleeve (up to 3 years protection)',
      'Custom pre-cut plant holes and drainage holes available',
      'Ideal air-to-water ratio for heavy fruit-bearing crops'
    ],
    specs: {
      moisture: '< 15%',
      ecRange: '< 0.5 mS/cm',
      expansion: '1:5 - 1:8',
      ph: '5.5 - 6.5'
    }
  }
];

export const QA_STANDARDS: QAStandard[] = [
  {
    id: 'source-integrity',
    title: 'Source Integrity',
    description: "Facility located in Pollachi's coir heartland, ensuring consistent raw material access and competitive pricing.",
    iconName: 'ShieldCheck'
  },
  {
    id: 'laboratory-precision',
    title: 'Laboratory Precision',
    description: 'Rigorous batch testing to verify EC levels, pH balance, and expansion volume compliance.',
    iconName: 'FlaskConical'
  },
  {
    id: 'export-supply-chain',
    title: 'Export Supply Chain',
    description: 'Managed logistics integrated with deep-water ports for efficient global container fulfillment.',
    iconName: 'Truck'
  }
];

export const STATS: Stat[] = [
  {
    id: 'years',
    label: 'Years of Experience',
    targetValue: 15,
    displayText: '15'
  },
  {
    id: 'categories',
    label: 'Product Categories',
    targetValue: 10,
    displayText: '10+',
    suffix: '+'
  },
  {
    id: 'standards',
    label: 'Quality Standards',
    targetValue: 100,
    displayText: 'Export'
  },
  {
    id: 'capacity',
    label: 'Tons Monthly Capacity',
    targetValue: 450,
    displayText: '450',
    suffix: ' TN'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    category: 'inventory',
    title: 'Organized Warehouse',
    description: 'Standardized pallet packaging inside Jothy Coir modern export logistics center.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC0OMmwSMHlzCEupnjLDQfVgTCHZS_RNpDPqT2sQT28bvSgeQvePmCk2GfEsL-aX2xz9YQUez32hsxW09eRgq4lL9HzJ8EmXeM5qCp0qBVKEUekvcS-6vBpajx6-wTxkEtiwivTZDrl_9oMgFvpSN4U38JMjA2S2V3VgjphWU8Gk2gglK9D6Z7nb7tbzEHZF0FZKWSYcr_iGHoOIa-fKh9a5frF2ZziFcewwGsfs-apFYEK7aAEnIieNz_VrioNo2IlRKtaghjc1vg7'
  },
  {
    id: 'gal-2',
    category: 'processing',
    title: 'Consistent Automated Processing',
    description: 'Triple-washed raw fiber processing machine for consistent EC quality.',
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLu86w6iNXv3O_UB1N1_g_YXJt-7_u4dbrj51nwSrPBxMq15aqHqaPb6vDVcqs8cwNVLyP8o7dXCCRZyVmefxDQklsJCaamTpvQDYo2LrTc-qSVRNkfHDs7HViha5b4_BwZCIQprbvLeFm3bk5ly8G37C9XxanSIsu59cazUc1SVWGWPwWemZFO9sbfFJg6h76n3h3WJm5HLvoBAxhFt2v8ygNOgQgrWmk1cevzUzuoa1SWCoDXOAKSUTILH'
  },
  {
    id: 'gal-3',
    category: 'inventory',
    title: '5kg Cocopeat Compressed Blocks',
    description: 'Ready-to-load 5kg compressed blocks stored in humidity-controlled bays.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCh3_unkxl1QSfOFAt3iq_PkXHaT71Jjhgd6eIM7cXKdDkZiO3rnidiA7-mLrE2N22Jg78Q8dp6h844KwgEPjVpu5yFEtVc1T2K-u3tVx0giWwFW5zRizvBDQRU1Ajv2kdgLN2L8IQs4-P6zDSmXrNgbqvWp5qIEEt0FJxnglNavmXx2OAHH12FTVVgwD9xRKYAdkEO-JeYfJQybOiC0S86WtZXd0rc4xBwWyIyzGD6LCNONxpJnHaqoudQ2PvB3CfKKeqhwaB2R4Xp'
  },
  {
    id: 'gal-4',
    category: 'processing',
    title: 'High-Tensile Golden Coir Fiber',
    description: 'Grade-A industrial standard fiber baled and sorted for high-stress applications.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDt2JZvvVR108HcHSo3aEfJJnn_tuRJhjP2cF12caa9ZSREkvbbXSwDOi0h7s-01jKFR0MnlS-3yQyl76rfiZlwGrJol08rkG2xELxpXI0hAiQFKH77utpGOTg0JZcrVeH6oDsGzigomOC0LnhUvcV6-9Fqgw4cSN_iX2mD7roFvVClbzquIqwbOTNfJu6N69k4ADMbTYXnROYwIeHOzcggxJIjSlLMi1WeAYmThA0m1DeAxLuk1a1EppB6ugZZHy3M0K4MKwZYFDi2'
  },
  {
    id: 'gal-5',
    category: 'processing',
    title: 'Professional Hydroponic Grow Bags',
    description: 'Double-sleeved UV protected slabs deployed in standardized greenhouse environment.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALyBBkYY5SqQ7gybzUHCurpX0F2gVQNdXZhL-dQ64VSLn4oxgasHod34C_WwurDQDTzl09BBIq0hFkdM39zbw7TG3j0hzCBMljAA12WxdJuaPpuOX4YmtDD1TurDWHToB-Y8y3HnmvI-EmsO5kfgsTadoNOxxEUktjqHvVMjQT2iix4suq0MOkqFxLgmKz4rTGsdZ4AdPMrGofSQChh1_5LBLrYs2TYc63z-2dDhmZprM17of3CDK0ADR5LdeyliEa6sDF-Ere-U0P'
  }
];
