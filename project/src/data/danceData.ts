export interface DanceForm {
  name: string;
  description: string;
  significance: string;
  image: string;
  category: 'classical' | 'folk' | 'tribal' | 'devotional';
  steps?: Array<{
    name: string;
    description: string;
    image: string;
  }>;
  techniques?: string[];
  costume?: string;
  music?: string;
  history?: string;
}

export interface StateData {
  name: string;
  description: string;
  dances: DanceForm[];
  culture: string;
  history: string;
  coordinates: { x: number; y: number };
}

export const statesData: Record<string, StateData> = {
  'andhra-pradesh': {
    name: 'Andhra Pradesh',
    description: 'Known for the classical dance form Kuchipudi and vibrant folk traditions.',
    coordinates: { x: 25, y: 60 },
    culture: 'Rich temple tradition with dance as devotional expression',
    history: 'Ancient dance traditions dating back to 3rd century BCE',
    dances: [
      {
        name: 'Kuchipudi',
        description: 'Classical dance-drama from Andhra Pradesh combining dance with narrative',
        significance: 'One of eight classical dance forms of India',
        category: 'classical',
        image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg',
        steps: [
          {
            name: 'Tarangam',
            description: 'Dancing on the rim of a brass plate',
            image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg'
          },
          {
            name: 'Jala Chitra Nrityam',
            description: 'Drawing with toes while dancing',
            image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
          }
        ],
        techniques: ['Dramatic storytelling', 'Fluid movements', 'Expressive gestures', 'Rhythmic footwork'],
        costume: 'Traditional silk saree with temple jewelry',
        music: 'Carnatic classical music'
      },
      {
        name: 'Lambadi',
        description: 'Folk dance of the nomadic Lambadi tribe',
        significance: 'Represents the cultural heritage of nomadic communities',
        category: 'folk',
        image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
      },
      {
        name: 'Dappu',
        description: 'Energetic drum dance performed during festivals',
        significance: 'Celebrates harvest and community gatherings',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg'
      },
      {
        name: 'Veeranatyam',
        description: 'Heroic dance depicting valor and bravery',
        significance: 'Honors warriors and martial traditions',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      },
      {
        name: 'Kolattam',
        description: 'Stick dance performed in circular formations',
        significance: 'Promotes unity and coordination',
        category: 'folk',
        image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
      }
    ]
  },
  'arunachal-pradesh': {
    name: 'Arunachal Pradesh',
    description: 'Home to diverse tribal dance forms reflecting the state\'s rich cultural diversity.',
    coordinates: { x: 55, y: 20 },
    culture: 'Tribal traditions with nature-based spiritual practices',
    history: 'Ancient tribal customs passed down through generations',
    dances: [
      {
        name: 'Aji Lamu',
        description: 'Traditional dance of the Monpa tribe',
        significance: 'Celebrates harvest and community bonding',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      },
      {
        name: 'Chalo',
        description: 'Ritual dance performed during festivals',
        significance: 'Invokes blessings from nature spirits',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg'
      },
      {
        name: 'Ponung',
        description: 'War dance of the Adi tribe',
        significance: 'Displays courage and tribal unity',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
      },
      {
        name: 'Popir',
        description: 'Harvest celebration dance',
        significance: 'Thanksgiving to nature for abundant crops',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg'
      },
      {
        name: 'Rekham Pada',
        description: 'Traditional folk dance with bamboo instruments',
        significance: 'Preserves ancient musical traditions',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      }
    ]
  },
  'assam': {
    name: 'Assam',
    description: 'Famous for Bihu dance and the classical Sattriya dance form.',
    coordinates: { x: 50, y: 25 },
    culture: 'Vaishnavite traditions blended with folk celebrations',
    history: 'Rich cultural heritage from Ahom kingdom and Vaishnavite monasteries',
    dances: [
      {
        name: 'Bihu',
        description: 'Vibrant folk dance celebrating the Assamese New Year',
        significance: 'Symbol of Assamese cultural identity',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg',
        steps: [
          {
            name: 'Jeng Bihu',
            description: 'Graceful movements mimicking nature',
            image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
          },
          {
            name: 'Husori',
            description: 'Group performance with traditional songs',
            image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
          }
        ],
        techniques: ['Flowing hand movements', 'Quick footwork', 'Expressive gestures', 'Group coordination'],
        costume: 'Traditional Assamese attire with gamosa',
        music: 'Dhol, pepa, and traditional Bihu songs'
      },
      {
        name: 'Sattriya',
        description: 'Classical dance form from Assamese monasteries',
        significance: 'One of eight recognized classical dance forms',
        category: 'classical',
        image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg'
      },
      {
        name: 'Bagurumba',
        description: 'Traditional dance of Bodo community',
        significance: 'Celebrates Bodo cultural heritage',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg'
      },
      {
        name: 'Jhumur',
        description: 'Folk dance of tea garden communities',
        significance: 'Expresses joy and community spirit',
        category: 'folk',
        image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
      },
      {
        name: 'Bhortal',
        description: 'Devotional dance with cymbals',
        significance: 'Part of Vaishnavite worship traditions',
        category: 'devotional',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      }
    ]
  },
  'bihar': {
    name: 'Bihar',
    description: 'Rich in folk dance traditions reflecting rural life and festivals.',
    coordinates: { x: 40, y: 35 },
    culture: 'Agricultural society with vibrant folk traditions',
    history: 'Ancient Magadha kingdom with Buddhist and Hindu influences',
    dances: [
      {
        name: 'Jat-Jatin',
        description: 'Folk dance depicting love stories',
        significance: 'Celebrates romantic folklore',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      },
      {
        name: 'Bidesia',
        description: 'Dance-drama about migration',
        significance: 'Reflects social issues and emotions',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg'
      },
      {
        name: 'Jhijhiya',
        description: 'Devotional dance for goddess Durga',
        significance: 'Part of religious festivals',
        category: 'devotional',
        image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg'
      },
      {
        name: 'Natua',
        description: 'Acrobatic folk dance',
        significance: 'Displays physical prowess and entertainment',
        category: 'folk',
        image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
      },
      {
        name: 'Kajari Nritya',
        description: 'Monsoon celebration dance',
        significance: 'Welcomes the rainy season',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      }
    ]
  },
  'chhattisgarh': {
    name: 'Chhattisgarh',
    description: 'Known for tribal dance forms and folk traditions.',
    coordinates: { x: 35, y: 45 },
    culture: 'Tribal heritage with nature worship',
    history: 'Ancient tribal civilizations with rich oral traditions',
    dances: [
      {
        name: 'Panthi',
        description: 'Devotional dance for Saint Guru Ghasidas',
        significance: 'Spiritual expression of Satnam community',
        category: 'devotional',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      },
      {
        name: 'Raut Nacha',
        description: 'Dance of cowherd community',
        significance: 'Celebrates pastoral life and Krishna legends',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg'
      },
      {
        name: 'Karma',
        description: 'Harvest festival dance',
        significance: 'Thanksgiving to nature and ancestors',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg'
      },
      {
        name: 'Sua Nacha',
        description: 'Parrot dance performed by women',
        significance: 'Celebrates love and devotion',
        category: 'folk',
        image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
      },
      {
        name: 'Gendi',
        description: 'Stilt dance showing balance and skill',
        significance: 'Displays acrobatic abilities',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      }
    ]
  },
  'goa': {
    name: 'Goa',
    description: 'Unique blend of Indian and Portuguese influenced dance forms.',
    coordinates: { x: 18, y: 60 },
    culture: 'Coastal culture with Portuguese colonial influences',
    history: 'Fusion of Indian traditions with European elements',
    dances: [
      {
        name: 'Fugdi',
        description: 'Traditional women\'s folk dance',
        significance: 'Celebrates sisterhood and community bonding',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      },
      {
        name: 'Dhalo',
        description: 'Harvest celebration dance',
        significance: 'Thanksgiving for good harvest',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg'
      },
      {
        name: 'Dekhni',
        description: 'Semi-classical dance with Portuguese influence',
        significance: 'Reflects cultural fusion',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg'
      },
      {
        name: 'Kunbi',
        description: 'Traditional farmer community dance',
        significance: 'Celebrates agricultural life',
        category: 'folk',
        image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
      },
      {
        name: 'Ghode Modni',
        description: 'Horse dance depicting warrior traditions',
        significance: 'Honors martial heritage',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      }
    ]
  },
  'gujarat': {
    name: 'Gujarat',
    description: 'Famous for Garba and Dandiya Raas, especially during Navratri.',
    coordinates: { x: 18, y: 40 },
    culture: 'Vibrant festival culture with devotional traditions',
    history: 'Ancient trade routes and devotional movements',
    dances: [
      {
        name: 'Garba',
        description: 'Circular dance performed during Navratri',
        significance: 'Devotion to Goddess Durga',
        category: 'devotional',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg',
        steps: [
          {
            name: 'Be Taali',
            description: 'Two-clap rhythm pattern',
            image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
          },
          {
            name: 'Teen Taali',
            description: 'Three-clap rhythm pattern',
            image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
          }
        ],
        techniques: ['Circular movements', 'Rhythmic clapping', 'Graceful spins', 'Group coordination'],
        costume: 'Colorful chaniya choli with mirror work',
        music: 'Traditional Gujarati folk songs with dhol'
      },
      {
        name: 'Dandiya Raas',
        description: 'Stick dance performed with colorful sticks',
        significance: 'Celebrates victory of good over evil',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg'
      },
      {
        name: 'Tippani',
        description: 'Folk dance with rhythmic movements',
        significance: 'Celebrates community work and unity',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg'
      },
      {
        name: 'Padhar',
        description: 'Traditional tribal dance',
        significance: 'Preserves tribal cultural identity',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
      },
      {
        name: 'Bhavai',
        description: 'Acrobatic dance with pot balancing',
        significance: 'Displays skill and devotion',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      }
    ]
  },
  'haryana': {
    name: 'Haryana',
    description: 'Known for energetic folk dances celebrating rural life.',
    coordinates: { x: 28, y: 25 },
    culture: 'Agricultural society with warrior traditions',
    history: 'Ancient Kurukshetra region with epic significance',
    dances: [
      {
        name: 'Phag',
        description: 'Holi celebration dance',
        significance: 'Welcomes spring season',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      },
      {
        name: 'Dhamal',
        description: 'Energetic men\'s folk dance',
        significance: 'Celebrates strength and vigor',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg'
      },
      {
        name: 'Loor',
        description: 'Women\'s folk dance',
        significance: 'Expresses feminine grace and beauty',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg'
      },
      {
        name: 'Ghoomar',
        description: 'Graceful spinning dance',
        significance: 'Celebrates womanhood',
        category: 'folk',
        image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
      },
      {
        name: 'Khoria',
        description: 'Harvest celebration dance',
        significance: 'Thanksgiving for good crops',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      }
    ]
  },
  'himachal-pradesh': {
    name: 'Himachal Pradesh',
    description: 'Mountain state with diverse folk dance traditions.',
    coordinates: { x: 25, y: 20 },
    culture: 'Himalayan culture with Buddhist and Hindu influences',
    history: 'Ancient hill kingdoms with rich folklore',
    dances: [
      {
        name: 'Nati',
        description: 'Traditional folk dance of Himachal',
        significance: 'Celebrates mountain culture',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      },
      {
        name: 'Kullu Nati',
        description: 'Regional variation from Kullu valley',
        significance: 'Preserves local traditions',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg'
      },
      {
        name: 'Chhanak Chham',
        description: 'Masked dance from Buddhist monasteries',
        significance: 'Spiritual purification ritual',
        category: 'devotional',
        image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg'
      },
      {
        name: 'Kayang Mala',
        description: 'Circle dance of Kinnaur',
        significance: 'Community bonding and celebration',
        category: 'folk',
        image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
      },
      {
        name: 'Jhora',
        description: 'Slow-paced folk dance',
        significance: 'Reflects peaceful mountain life',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      }
    ]
  },
  'jharkhand': {
    name: 'Jharkhand',
    description: 'Rich tribal dance heritage with martial dance forms.',
    coordinates: { x: 42, y: 40 },
    culture: 'Tribal traditions with nature worship',
    history: 'Ancient tribal civilizations with oral traditions',
    dances: [
      {
        name: 'Paika',
        description: 'Martial dance with swords and shields',
        significance: 'Displays warrior skills',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      },
      {
        name: 'Chhau',
        description: 'Masked dance-drama',
        significance: 'Depicts mythological stories',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg'
      },
      {
        name: 'Santhali',
        description: 'Traditional dance of Santhal tribe',
        significance: 'Preserves tribal identity',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg'
      },
      {
        name: 'Karma',
        description: 'Harvest festival dance',
        significance: 'Thanksgiving to nature',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
      },
      {
        name: 'Jhumar',
        description: 'Group folk dance',
        significance: 'Community celebration',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      }
    ]
  },
  'karnataka': {
    name: 'Karnataka',
    description: 'Home to Yakshagana and various classical dance traditions.',
    coordinates: { x: 18, y: 65 },
    culture: 'Rich temple traditions with diverse art forms',
    history: 'Ancient kingdoms with patronage of arts',
    dances: [
      {
        name: 'Yakshagana',
        description: 'Traditional dance-drama with elaborate costumes',
        significance: 'Depicts mythological stories',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg',
        steps: [
          {
            name: 'Charis',
            description: 'Basic movement patterns',
            image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
          },
          {
            name: 'Kalashas',
            description: 'Stylized gestures and poses',
            image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
          }
        ],
        techniques: ['Elaborate makeup', 'Dramatic expressions', 'Rhythmic movements', 'Storytelling'],
        costume: 'Colorful costumes with ornate headgear',
        music: 'Traditional Karnataka music with drums'
      },
      {
        name: 'Dollu Kunitha',
        description: 'Drum dance with large drums',
        significance: 'Celebrates community festivals',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg'
      },
      {
        name: 'Kamsale',
        description: 'Dance with bronze cymbals',
        significance: 'Devotional expression',
        category: 'devotional',
        image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg'
      },
      {
        name: 'Veeragase',
        description: 'Vigorous dance honoring Lord Shiva',
        significance: 'Displays devotion and energy',
        category: 'devotional',
        image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
      },
      {
        name: 'Bharatanatyam',
        description: 'Classical dance form practiced in Karnataka',
        significance: 'Spiritual and artistic expression',
        category: 'classical',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      }
    ]
  },
  'kerala': {
    name: 'Kerala',
    description: 'Famous for Kathakali and Mohiniyattam classical dance forms.',
    coordinates: { x: 15, y: 80 },
    culture: 'Maritime culture with strong performing arts tradition',
    history: 'Ancient temple traditions and martial arts influence',
    dances: [
      {
        name: 'Kathakali',
        description: 'Elaborate classical dance-drama with intricate makeup',
        significance: 'Combines dance, drama, music, and visual arts',
        category: 'classical',
        image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg',
        steps: [
          {
            name: 'Kalasham',
            description: 'Basic stance and posture',
            image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg'
          },
          {
            name: 'Chuvadu',
            description: 'Footwork patterns',
            image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
          }
        ],
        techniques: ['Elaborate makeup', 'Dramatic expressions', 'Martial arts influence', 'Storytelling'],
        costume: 'Colorful costumes with elaborate headgear',
        music: 'Traditional Kerala percussion ensemble'
      },
      {
        name: 'Mohiniyattam',
        description: 'Graceful classical dance performed by women',
        significance: 'Represents feminine divine energy',
        category: 'classical',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      },
      {
        name: 'Theyyam',
        description: 'Ritual dance with divine possession',
        significance: 'Connects with local deities',
        category: 'devotional',
        image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg'
      },
      {
        name: 'Thiruvathirakali',
        description: 'Women\'s group dance',
        significance: 'Celebrates feminine solidarity',
        category: 'folk',
        image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
      },
      {
        name: 'Oppana',
        description: 'Muslim women\'s wedding dance',
        significance: 'Celebrates matrimonial joy',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      }
    ]
  },
  'madhya-pradesh': {
    name: 'Madhya Pradesh',
    description: 'Central India\'s diverse folk dance traditions.',
    coordinates: { x: 30, y: 45 },
    culture: 'Diverse tribal and folk traditions',
    history: 'Ancient kingdoms with rich cultural heritage',
    dances: [
      {
        name: 'Matki',
        description: 'Pot dance balancing earthen pots',
        significance: 'Displays skill and grace',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      },
      {
        name: 'Tertali',
        description: 'Dance with cymbals tied to body',
        significance: 'Devotional expression',
        category: 'devotional',
        image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg'
      },
      {
        name: 'Rai',
        description: 'Folk dance of Bundelkhand',
        significance: 'Celebrates regional culture',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg'
      },
      {
        name: 'Gaur',
        description: 'Tribal dance of Gond community',
        significance: 'Preserves tribal traditions',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
      },
      {
        name: 'Grida',
        description: 'Harvest celebration dance',
        significance: 'Thanksgiving for good harvest',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      }
    ]
  },
  'maharashtra': {
    name: 'Maharashtra',
    description: 'Known for Lavani and diverse folk dance traditions.',
    coordinates: { x: 20, y: 50 },
    culture: 'Marathi culture with warrior traditions',
    history: 'Maratha empire with rich performing arts',
    dances: [
      {
        name: 'Lavani',
        description: 'Traditional dance form with powerful rhythm',
        significance: 'Expresses various emotions and stories',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg',
        steps: [
          {
            name: 'Ughada',
            description: 'Opening movements',
            image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
          },
          {
            name: 'Nirguni',
            description: 'Philosophical expressions',
            image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
          }
        ],
        techniques: ['Powerful expressions', 'Rhythmic movements', 'Emotional storytelling', 'Traditional music'],
        costume: 'Nine-yard saree with traditional jewelry',
        music: 'Dholki and traditional Marathi songs'
      },
      {
        name: 'Tamasha',
        description: 'Folk theatre with dance and music',
        significance: 'Entertainment and social commentary',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg'
      },
      {
        name: 'Koli',
        description: 'Fishermen community dance',
        significance: 'Celebrates coastal life',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg'
      },
      {
        name: 'Dhangari Gaja',
        description: 'Shepherd community dance',
        significance: 'Celebrates pastoral life',
        category: 'folk',
        image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
      },
      {
        name: 'Povada',
        description: 'Heroic ballad dance',
        significance: 'Honors historical heroes',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      }
    ]
  },
  'manipur': {
    name: 'Manipur',
    description: 'Home to the classical Manipuri dance and martial arts.',
    coordinates: { x: 52, y: 30 },
    culture: 'Vaishnavite traditions with martial arts',
    history: 'Ancient kingdom with unique cultural identity',
    dances: [
      {
        name: 'Manipuri',
        description: 'Classical dance form with graceful movements',
        significance: 'One of eight classical dance forms',
        category: 'classical',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg',
        steps: [
          {
            name: 'Raas Leela',
            description: 'Divine love dance',
            image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
          },
          {
            name: 'Pung Cholom',
            description: 'Drum dance',
            image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
          }
        ],
        techniques: ['Graceful movements', 'Devotional expressions', 'Circular patterns', 'Spiritual themes'],
        costume: 'Traditional Manipuri attire with transparent veil',
        music: 'Pung drums and traditional songs'
      },
      {
        name: 'Thang Ta',
        description: 'Martial arts dance with weapons',
        significance: 'Preserves warrior traditions',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg'
      },
      {
        name: 'Pung Cholom',
        description: 'Drum dance performed by men',
        significance: 'Devotional expression',
        category: 'devotional',
        image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg'
      },
      {
        name: 'Lai Haraoba',
        description: 'Ritual dance for local deities',
        significance: 'Connects with ancestral spirits',
        category: 'devotional',
        image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
      },
      {
        name: 'Maibi Dance',
        description: 'Priestess ritual dance',
        significance: 'Spiritual healing and divination',
        category: 'devotional',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      }
    ]
  },
  'meghalaya': {
    name: 'Meghalaya',
    description: 'Tribal state with unique matrilineal dance traditions.',
    coordinates: { x: 50, y: 28 },
    culture: 'Matrilineal tribal society with Christian influences',
    history: 'Ancient tribal kingdoms with oral traditions',
    dances: [
      {
        name: 'Shad Suk Mynsiem',
        description: 'Thanksgiving dance of Khasi tribe',
        significance: 'Celebrates harvest and gratitude',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      },
      {
        name: 'Nongkrem',
        description: 'Religious festival dance',
        significance: 'Seeks divine blessings',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg'
      },
      {
        name: 'Laho',
        description: 'Victory celebration dance',
        significance: 'Celebrates triumph and success',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg'
      },
      {
        name: 'Do Dru-sua',
        description: 'Garo tribal dance',
        significance: 'Preserves Garo cultural identity',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
      },
      {
        name: 'Shad Nongkrem',
        description: 'Sacred grove dance',
        significance: 'Honors nature spirits',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      }
    ]
  },
  'mizoram': {
    name: 'Mizoram',
    description: 'Famous for Cheraw bamboo dance and tribal traditions.',
    coordinates: { x: 52, y: 32 },
    culture: 'Tribal Christian society with bamboo culture',
    history: 'Ancient tribal migrations with oral traditions',
    dances: [
      {
        name: 'Cheraw',
        description: 'Famous bamboo dance with rhythmic movements',
        significance: 'Symbol of Mizo cultural identity',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg',
        steps: [
          {
            name: 'Basic Cheraw',
            description: 'Dancing between bamboo sticks',
            image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
          },
          {
            name: 'Advanced Patterns',
            description: 'Complex rhythmic sequences',
            image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
          }
        ],
        techniques: ['Precise timing', 'Agile movements', 'Coordination', 'Rhythmic patterns'],
        costume: 'Traditional Mizo attire',
        music: 'Bamboo instruments and folk songs'
      },
      {
        name: 'Khuallam',
        description: 'Guest welcome dance',
        significance: 'Honors visitors and guests',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg'
      },
      {
        name: 'Chheihlam',
        description: 'Harvest celebration dance',
        significance: 'Thanksgiving for good harvest',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg'
      },
      {
        name: 'Sarlamkai',
        description: 'Victory dance',
        significance: 'Celebrates success and achievement',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
      },
      {
        name: 'Tlanglam',
        description: 'Funeral dance',
        significance: 'Honors the departed',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      }
    ]
  },
  'nagaland': {
    name: 'Nagaland',
    description: 'Diverse tribal dance forms reflecting warrior culture.',
    coordinates: { x: 54, y: 28 },
    culture: 'Tribal warrior society with headhunting history',
    history: 'Ancient tribal kingdoms with oral traditions',
    dances: [
      {
        name: 'Chang Lo',
        description: 'Traditional dance of Chang tribe',
        significance: 'Celebrates tribal identity',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      },
      {
        name: 'Zeliang Dance',
        description: 'Harvest festival dance',
        significance: 'Thanksgiving to nature',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg'
      },
      {
        name: 'Aoling',
        description: 'Spring festival dance',
        significance: 'Welcomes new agricultural season',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg'
      },
      {
        name: 'War Dance',
        description: 'Martial dance depicting battles',
        significance: 'Honors warrior traditions',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
      },
      {
        name: 'Rongmei Dance',
        description: 'Traditional dance of Rongmei tribe',
        significance: 'Preserves tribal heritage',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      }
    ]
  },
  'odisha': {
    name: 'Odisha',
    description: 'Home to the classical Odissi dance and temple traditions.',
    coordinates: { x: 40, y: 45 },
    culture: 'Temple-centric culture with classical arts',
    history: 'Ancient Kalinga kingdom with rich temple architecture',
    dances: [
      {
        name: 'Odissi',
        description: 'Classical dance inspired by temple sculptures',
        significance: 'One of eight classical dance forms',
        category: 'classical',
        image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg',
        steps: [
          {
            name: 'Chauka',
            description: 'Basic square stance',
            image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg'
          },
          {
            name: 'Tribhangi',
            description: 'Three-bend posture',
            image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
          }
        ],
        techniques: ['Sculptural poses', 'Fluid movements', 'Devotional expressions', 'Temple traditions'],
        costume: 'Traditional Odissi costume with silver jewelry',
        music: 'Odissi classical music'
      },
      {
        name: 'Ghumura',
        description: 'Folk dance with large drums',
        significance: 'Celebrates community festivals',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg'
      },
      {
        name: 'Chhau',
        description: 'Masked dance-drama',
        significance: 'Depicts mythological stories',
        category: 'folk',
        image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
      },
      {
        name: 'Dalkhai',
        description: 'Harvest celebration dance',
        significance: 'Celebrates agricultural prosperity',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      },
      {
        name: 'Karma',
        description: 'Tribal festival dance',
        significance: 'Honors nature and ancestors',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg'
      }
    ]
  },
  'punjab': {
    name: 'Punjab',
    description: 'Famous for energetic Bhangra and Gidda dances.',
    coordinates: { x: 25, y: 20 },
    culture: 'Sikh culture with agricultural traditions',
    history: 'Land of five rivers with warrior heritage',
    dances: [
      {
        name: 'Bhangra',
        description: 'Energetic harvest celebration dance',
        significance: 'Symbol of Punjabi cultural identity',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg',
        steps: [
          {
            name: 'Shoulder Movements',
            description: 'Characteristic shoulder shrugs',
            image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg'
          },
          {
            name: 'Thumka',
            description: 'Hip movements with energy',
            image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
          }
        ],
        techniques: ['Energetic movements', 'Shoulder work', 'Rhythmic steps', 'Celebratory spirit'],
        costume: 'Colorful kurta, lungi, and turban',
        music: 'Dhol, tumbi, and Punjabi folk songs'
      },
      {
        name: 'Gidda',
        description: 'Traditional women\'s folk dance',
        significance: 'Celebrates feminine joy and sisterhood',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      },
      {
        name: 'Jhumar',
        description: 'Graceful folk dance',
        significance: 'Expresses love and romance',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg'
      },
      {
        name: 'Sammi',
        description: 'Traditional dance of women',
        significance: 'Celebrates seasonal changes',
        category: 'folk',
        image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
      },
      {
        name: 'Malwai Giddha',
        description: 'Regional variation of Gidda',
        significance: 'Preserves local traditions',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      }
    ]
  },
  'rajasthan': {
    name: 'Rajasthan',
    description: 'Royal state with diverse folk dance traditions.',
    coordinates: { x: 22, y: 30 },
    culture: 'Royal heritage with desert culture',
    history: 'Rajput kingdoms with rich cultural patronage',
    dances: [
      {
        name: 'Ghoomar',
        description: 'Graceful spinning dance of Rajasthani women',
        significance: 'Celebrates womanhood and grace',
        category: 'folk',
        image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg',
        steps: [
          {
            name: 'Basic Ghoomar',
            description: 'Graceful spinning movements',
            image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
          },
          {
            name: 'Hand Gestures',
            description: 'Elegant arm movements',
            image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
          }
        ],
        techniques: ['Graceful spins', 'Flowing movements', 'Elegant gestures', 'Traditional rhythm'],
        costume: 'Colorful ghagra choli with odhni',
        music: 'Traditional Rajasthani folk songs'
      },
      {
        name: 'Kalbelia',
        description: 'Snake charmer community dance',
        significance: 'UNESCO recognized cultural heritage',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg'
      },
      {
        name: 'Bhavai',
        description: 'Acrobatic dance with pot balancing',
        significance: 'Displays skill and devotion',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg'
      },
      {
        name: 'Terah Taali',
        description: 'Dance with thirteen cymbals',
        significance: 'Devotional expression',
        category: 'devotional',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      },
      {
        name: 'Kathputli',
        description: 'Puppet dance tradition',
        significance: 'Storytelling through puppetry',
        category: 'folk',
        image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
      }
    ]
  },
  'sikkim': {
    name: 'Sikkim',
    description: 'Himalayan state with Buddhist dance traditions.',
    coordinates: { x: 45, y: 22 },
    culture: 'Buddhist culture with Himalayan influences',
    history: 'Former kingdom with Tibetan Buddhist heritage',
    dances: [
      {
        name: 'Maruni',
        description: 'Traditional folk dance',
        significance: 'Celebrates cultural heritage',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      },
      {
        name: 'Singhi Chaam',
        description: 'Snow lion mask dance',
        significance: 'Buddhist ritual performance',
        category: 'devotional',
        image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg'
      },
      {
        name: 'Yak Chaam',
        description: 'Yak dance from monasteries',
        significance: 'Spiritual purification',
        category: 'devotional',
        image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg'
      },
      {
        name: 'Tamang Selo',
        description: 'Tamang community dance',
        significance: 'Preserves ethnic identity',
        category: 'folk',
        image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
      },
      {
        name: 'Gha To Chaam',
        description: 'Monastery ritual dance',
        significance: 'Buddhist ceremonial tradition',
        category: 'devotional',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      }
    ]
  },
  'tamil-nadu': {
    name: 'Tamil Nadu',
    description: 'Birthplace of Bharatanatyam and rich temple dance traditions.',
    coordinates: { x: 20, y: 75 },
    culture: 'Ancient Tamil culture with temple traditions',
    history: 'Chola and Pallava dynasties with classical arts patronage',
    dances: [
      {
        name: 'Bharatanatyam',
        description: 'Ancient temple dance known for precise movements',
        significance: 'One of the oldest classical dance forms',
        category: 'classical',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg',
        steps: [
          {
            name: 'Aramandi',
            description: 'Basic sitting position with bent knees',
            image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
          },
          {
            name: 'Adavus',
            description: 'Basic dance units combining steps and gestures',
            image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
          },
          {
            name: 'Mudras',
            description: 'Hand gestures conveying meaning',
            image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg'
          },
          {
            name: 'Abhinaya',
            description: 'Expressive storytelling through facial expressions',
            image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg'
          }
        ],
        techniques: ['Precise geometric lines', 'Complex rhythmic patterns', 'Devotional themes', 'Integration of arts'],
        costume: 'Traditional silk saree with temple jewelry',
        music: 'Carnatic classical music'
      },
      {
        name: 'Karagattam',
        description: 'Folk dance with pot balancing',
        significance: 'Village entertainment and devotion',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg'
      },
      {
        name: 'Kavadi Aattam',
        description: 'Devotional dance for Lord Murugan',
        significance: 'Pilgrimage and penance expression',
        category: 'devotional',
        image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg'
      },
      {
        name: 'Mayilattam',
        description: 'Peacock dance',
        significance: 'Celebrates natural beauty',
        category: 'folk',
        image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
      },
      {
        name: 'Poikkaal Kuthirai',
        description: 'Dummy horse dance',
        significance: 'Folk entertainment tradition',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      }
    ]
  },
  'telangana': {
    name: 'Telangana',
    description: 'Rich folk dance traditions and devotional performances.',
    coordinates: { x: 27, y: 58 },
    culture: 'Deccan culture with folk traditions',
    history: 'Nizami heritage with diverse cultural influences',
    dances: [
      {
        name: 'Bonalu',
        description: 'Festival dance honoring goddess Mahakali',
        significance: 'State festival celebration',
        category: 'devotional',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      },
      {
        name: 'Bathukamma',
        description: 'Floral festival dance',
        significance: 'Celebrates feminine power and nature',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg'
      },
      {
        name: 'Perini Shivatandavam',
        description: 'Vigorous dance honoring Lord Shiva',
        significance: 'Warrior dance tradition',
        category: 'devotional',
        image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg'
      },
      {
        name: 'Oggu Katha',
        description: 'Narrative dance with storytelling',
        significance: 'Preserves oral traditions',
        category: 'folk',
        image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
      },
      {
        name: 'Lambadi',
        description: 'Nomadic tribe dance',
        significance: 'Preserves tribal heritage',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      }
    ]
  },
  'tripura': {
    name: 'Tripura',
    description: 'Tribal state with unique dance traditions.',
    coordinates: { x: 48, y: 32 },
    culture: 'Tribal culture with Bengali influences',
    history: 'Ancient tribal kingdom with oral traditions',
    dances: [
      {
        name: 'Hojagiri',
        description: 'Balance dance on earthen pots',
        significance: 'Displays skill and grace',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      },
      {
        name: 'Garia',
        description: 'Harvest festival dance',
        significance: 'Celebrates agricultural prosperity',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg'
      },
      {
        name: 'Lebang Boomani',
        description: 'Bamboo dance tradition',
        significance: 'Celebrates bamboo culture',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg'
      },
      {
        name: 'Mamita',
        description: 'Traditional folk dance',
        significance: 'Preserves cultural heritage',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
      },
      {
        name: 'Bizu Dance',
        description: 'New Year celebration dance',
        significance: 'Welcomes new beginnings',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      }
    ]
  },
  'uttar-pradesh': {
    name: 'Uttar Pradesh',
    description: 'Home to Kathak classical dance and diverse folk traditions.',
    coordinates: { x: 30, y: 35 },
    culture: 'Gangetic plains culture with Mughal influences',
    history: 'Ancient kingdoms with rich cultural synthesis',
    dances: [
      {
        name: 'Kathak',
        description: 'Classical dance known for spins and storytelling',
        significance: 'One of eight classical dance forms',
        category: 'classical',
        image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg',
        steps: [
          {
            name: 'Tatkar',
            description: 'Basic rhythmic footwork patterns',
            image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
          },
          {
            name: 'Pirouettes',
            description: 'Spinning sequences with precision',
            image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
          },
          {
            name: 'Tukras',
            description: 'Pure dance with complex rhythms',
            image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg'
          },
          {
            name: 'Bhava',
            description: 'Expressive storytelling',
            image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg'
          }
        ],
        techniques: ['Fast spins and turns', 'Intricate footwork', 'Graceful arm movements', 'Storytelling'],
        costume: 'Flowing anarkali or lehenga with ghungroos',
        music: 'Hindustani classical music'
      },
      {
        name: 'Raslila',
        description: 'Devotional dance depicting Krishna stories',
        significance: 'Spiritual expression of divine love',
        category: 'devotional',
        image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg'
      },
      {
        name: 'Charkula',
        description: 'Dance with multi-tiered oil lamps',
        significance: 'Celebrates divine light',
        category: 'devotional',
        image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg'
      },
      {
        name: 'Nautanki',
        description: 'Folk theatre with dance',
        significance: 'Entertainment and social commentary',
        category: 'folk',
        image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
      },
      {
        name: 'Dadra',
        description: 'Light classical dance form',
        significance: 'Romantic and devotional themes',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      }
    ]
  },
  'uttarakhand': {
    name: 'Uttarakhand',
    description: 'Himalayan state with mountain folk dance traditions.',
    coordinates: { x: 28, y: 25 },
    culture: 'Himalayan culture with pilgrimage traditions',
    history: 'Ancient kingdoms in the Himalayas',
    dances: [
      {
        name: 'Barada Nati',
        description: 'Traditional folk dance of hills',
        significance: 'Celebrates mountain culture',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      },
      {
        name: 'Pandav Nritya',
        description: 'Dance depicting Mahabharata stories',
        significance: 'Preserves epic traditions',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg'
      },
      {
        name: 'Jhora',
        description: 'Slow-paced community dance',
        significance: 'Promotes social bonding',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg'
      },
      {
        name: 'Chholiya',
        description: 'Sword dance of Kumaon',
        significance: 'Displays martial traditions',
        category: 'folk',
        image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
      },
      {
        name: 'Jhenta',
        description: 'Harvest celebration dance',
        significance: 'Thanksgiving for crops',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      }
    ]
  },
  'west-bengal': {
    name: 'West Bengal',
    description: 'Rich cultural heritage with diverse dance traditions.',
    coordinates: { x: 45, y: 35 },
    culture: 'Bengali culture with artistic traditions',
    history: 'Bengal renaissance with cultural awakening',
    dances: [
      {
        name: 'Chhau',
        description: 'Masked dance-drama with martial arts',
        significance: 'UNESCO recognized cultural heritage',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      },
      {
        name: 'Baul',
        description: 'Mystical dance of wandering minstrels',
        significance: 'Spiritual expression through movement',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg'
      },
      {
        name: 'Santhal',
        description: 'Tribal dance of Santhal community',
        significance: 'Preserves tribal heritage',
        category: 'tribal',
        image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg'
      },
      {
        name: 'Gambhira',
        description: 'Folk dance with social themes',
        significance: 'Social commentary and entertainment',
        category: 'folk',
        image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg'
      },
      {
        name: 'Kathi Dance',
        description: 'Stick dance with rhythmic movements',
        significance: 'Celebrates martial traditions',
        category: 'folk',
        image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg'
      }
    ]
  }
};

export const getAllDances = (): DanceForm[] => {
  const allDances: DanceForm[] = [];
  Object.values(statesData).forEach(state => {
    allDances.push(...state.dances);
  });
  return allDances;
};

export const searchDances = (query: string, category?: string): DanceForm[] => {
  const allDances = getAllDances();
  return allDances.filter(dance => {
    const matchesSearch = dance.name.toLowerCase().includes(query.toLowerCase()) ||
                         dance.description.toLowerCase().includes(query.toLowerCase()) ||
                         dance.significance.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = !category || category === 'all' || dance.category === category;
    return matchesSearch && matchesCategory;
  });
};

export const getStateByDance = (danceName: string): string | null => {
  for (const [stateKey, stateData] of Object.entries(statesData)) {
    if (stateData.dances.some(dance => dance.name.toLowerCase() === danceName.toLowerCase())) {
      return stateKey;
    }
  }
  return null;
};