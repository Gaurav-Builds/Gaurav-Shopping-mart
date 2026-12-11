/* ==========================================================================
   GauravMart — 24-Product All-Department Catalog & Promotions
   ========================================================================== */

window.GAURAV_DEPARTMENTS = [
  { id: 'All', label: 'All Items', short: 'All' },
  { id: 'Electronics', label: 'Electronics & Mobiles', short: 'Electronics' },
  { id: 'Audio & Gaming', label: 'Audio & Gaming', short: 'Audio & Gaming' },
  { id: 'Fashion', label: 'Fashion & Footwear', short: 'Fashion' },
  { id: 'Travel', label: 'Travel & Luggage', short: 'Travel' },
  { id: 'Home & Kitchen', label: 'Home & Kitchen', short: 'Home & Kitchen' },
  { id: 'Health & Fitness', label: 'Health & Fitness', short: 'Fitness' },
  { id: 'Beauty & Living', label: 'Beauty, Gourmet & Books', short: 'Beauty & Living' }
];

window.GAURAV_PROMOS = {
  WELCOME10: {
    code: 'WELCOME10',
    type: 'percent',
    value: 10,
    maxDiscount: 3000,
    minOrder: 999,
    label: '10% off (up to ₹3,000) on orders above ₹999'
  },
  GAURAV500: {
    code: 'GAURAV500',
    type: 'flat',
    value: 500,
    minOrder: 2499,
    label: 'Flat ₹500 off on orders above ₹2,499'
  },
  MEGA15: {
    code: 'MEGA15',
    type: 'percent',
    value: 15,
    maxDiscount: 7500,
    minOrder: 9999,
    label: '15% Mega Saver (up to ₹7,500) on orders above ₹9,999'
  },
  FREESHIP: {
    code: 'FREESHIP',
    type: 'shipping',
    value: 0,
    minOrder: 0,
    label: 'Free Standard Delivery on any order'
  }
};

window.GAURAV_PRODUCTS = [
  {
    id: 'gm-watch-01',
    name: 'Krono Titanium Series 4 Smartwatch',
    brand: 'Krono Labs',
    category: 'Electronics',
    price: 4999,
    mrp: 7999,
    rating: 4.8,
    reviewsCount: 642,
    stock: 14,
    badge: 'Bestseller',
    badgeType: 'default',
    flashDeal: true,
    claimedPercent: 82,
    image: 'assets/images/smart-watch.jpg',
    variants: ['Midnight Strap', 'Titanium Silver', 'Obsidian Sport'],
    shortDesc: 'AMOLED always-on display, dual-band GPS, SpO2 tracking, and 10-day battery.',
    description: 'Machined with a brushed titanium alloy frame and sapphire-coated glass, the Krono Series 4 tracks 110+ workouts, sleep stages, and heart-rate variability with pinpoint precision.',
    warranty: '1-Year Brand Warranty',
    specs: {
      Display: '1.46" AMOLED 60Hz',
      Battery: 'Up to 10 Days',
      Waterproof: '5 ATM Swim-Ready',
      Sensors: 'GPS, SpO2, ECG'
    },
    highlights: [
      'Bluetooth 5.3 wrist calling with AI noise reduction',
      'Fast magnetic dock reaches 80% charge in 35 minutes',
      'Quick-release 22mm hypoallergenic fluoroelastomer strap'
    ],
    reviews: [
      { user: 'Rohan M.', rating: 5, text: 'Display brightness outdoors is incredible and battery easily lasts over a week.', date: '2 days ago' },
      { user: 'Ananya S.', rating: 5, text: 'Lightweight titanium feel with accurate running GPS.', date: '1 week ago' }
    ]
  },
  {
    id: 'gm-phone-02',
    name: 'Veloce X1 Pro 5G Smartphone',
    brand: 'Veloce Mobile',
    category: 'Electronics',
    price: 44999,
    mrp: 54999,
    rating: 4.9,
    reviewsCount: 1120,
    stock: 9,
    badge: 'Flagship Deal',
    badgeType: 'deal',
    flashDeal: true,
    claimedPercent: 88,
    image: 'assets/images/smartphone.svg',
    variants: ['256GB Obsidian', '512GB Titanium Blue'],
    shortDesc: '120Hz LTPO OLED display, 50MP triple optical camera, and 80W hyper-charge.',
    description: 'Engineered for creators and power users, the Veloce X1 Pro delivers desktop-class speed, pro-grade low-light computational photography, and all-day 5,200mAh endurance.',
    warranty: '1-Year Manufacturer Warranty',
    specs: {
      Display: '6.7" 120Hz LTPO OLED',
      Camera: '50MP + 48MP + 12MP',
      Storage: '256GB / 512GB UFS 4.0',
      Charging: '80W Wired + 30W Wireless'
    },
    highlights: [
      'IP68 dust and water resistance with ceramic shield front',
      '4K 60fps Dolby Vision HDR video capture',
      'Dual-SIM 5G global band support'
    ],
    reviews: [
      { user: 'Siddharth K.', rating: 5, text: 'Zero shutter lag and the display looks razor sharp.', date: '3 days ago' },
      { user: 'Meera P.', rating: 5, text: 'Charges from 10% to 100% in under 35 minutes!', date: '5 days ago' }
    ]
  },
  {
    id: 'gm-laptop-03',
    name: 'Stratos Air 14 OLED Ultrabook',
    brand: 'Stratos Computing',
    category: 'Electronics',
    price: 78999,
    mrp: 94999,
    rating: 4.9,
    reviewsCount: 384,
    stock: 6,
    badge: 'Editor Choice',
    badgeType: 'new',
    flashDeal: false,
    image: 'assets/images/laptop.svg',
    variants: ['16GB / 512GB Silver', '32GB / 1TB Graphite'],
    shortDesc: '1.18 kg CNC aluminum chassis, 2.8K OLED panel, and 16-hour battery life.',
    description: 'Built for developers, designers, and executives on the move. Stratos Air 14 packs silent dual-vapor cooling, studio quad speakers, and Thunderbolt 4 connectivity in a featherlight frame.',
    warranty: '2-Year On-Site Warranty',
    specs: {
      Display: '14" 2.8K 90Hz OLED',
      Memory: '16GB LPDDR5X',
      Storage: '512GB NVMe Gen4 SSD',
      Weight: '1.18 kg Aluminum'
    },
    highlights: [
      '100% DCI-P3 factory color-calibrated screen',
      '1080p IR privacy camera with instant face unlock',
      'Backlit precision scissor keyboard and haptic glass trackpad'
    ],
    reviews: [
      { user: 'Vikram R.', rating: 5, text: 'Compiles big projects silently and lasts an entire workday unplugged.', date: '4 days ago' }
    ]
  },
  {
    id: 'gm-key-04',
    name: 'TactileOne 75% Wireless Mechanical Keyboard',
    brand: 'TactileOne',
    category: 'Electronics',
    price: 6499,
    mrp: 8999,
    rating: 4.8,
    reviewsCount: 418,
    stock: 19,
    badge: 'Creator Pick',
    badgeType: 'default',
    flashDeal: false,
    image: 'assets/images/keyboard.jpg',
    variants: ['Tactile Brown Switches', 'Linear Red Switches'],
    shortDesc: 'CNC aluminum frame, gasket-mounted hot-swap PCB, PBT keycaps, tri-mode wireless.',
    description: 'Experience buttery acoustics and effortless multi-device switching across Windows, macOS, and tablets with custom pre-lubed switches and double-shot PBT keycaps.',
    warranty: '1-Year Brand Warranty',
    specs: {
      Layout: '75% Compact (84 Keys)',
      Connectivity: '2.4GHz / BT 5.1 / USB-C',
      Mount: 'Poron Gasket Mount',
      Battery: '4,000mAh Rechargeable'
    },
    highlights: [
      'Hot-swappable 5-pin sockets for instant switch customization',
      'Pairs with up to 3 Bluetooth devices simultaneously',
      'Signature coral-accent Escape keycap included'
    ],
    reviews: [
      { user: 'Arjun D.', rating: 5, text: 'The thocky sound out of the box beats keyboards twice this price.', date: '1 week ago' }
    ]
  },
  {
    id: 'gm-head-05',
    name: 'Auralis Studio ANC Over-Ear Headphones',
    brand: 'Auralis Audio',
    category: 'Audio & Gaming',
    price: 7499,
    mrp: 11999,
    rating: 4.9,
    reviewsCount: 895,
    stock: 11,
    badge: '38% Off',
    badgeType: 'deal',
    flashDeal: true,
    claimedPercent: 76,
    image: 'assets/images/headphones.jpg',
    variants: ['Matte Obsidian', 'Brushed Silver'],
    shortDesc: '45dB hybrid active noise cancellation, 40mm Hi-Res drivers, 60-hour playtime.',
    description: 'Wrap yourself in studio-grade acoustic clarity. Custom acoustic chambers, plush slow-rebound memory foam earcups, and multipoint Bluetooth keep you immersed from flights to focus sessions.',
    warranty: '1-Year Replacement Warranty',
    specs: {
      ANC: 'Up to 45dB Hybrid',
      Battery: '60 Hours (ANC Off)',
      Drivers: '40mm Titanium Dynamic',
      Codecs: 'LDAC / AAC / SBC'
    },
    highlights: [
      '10-minute USB-C fast charge delivers 8 hours of listening',
      'Natural Transparency mode for quick conversations',
      'Fold-flat hard travel case and 3.5mm braided cable included'
    ],
    reviews: [
      { user: 'Priya N.', rating: 5, text: 'Blocks cabin noise completely on flights and never clamps my head.', date: '2 days ago' },
      { user: 'Kabir V.', rating: 5, text: 'Rich, balanced bass without muddying vocals.', date: '6 days ago' }
    ]
  },
  {
    id: 'gm-buds-06',
    name: 'Auralis AirPods-Style True Wireless Earbuds',
    brand: 'Auralis Audio',
    category: 'Audio & Gaming',
    price: 2999,
    mrp: 4999,
    rating: 4.7,
    reviewsCount: 1430,
    stock: 27,
    badge: 'Top Rated',
    badgeType: 'default',
    flashDeal: false,
    image: 'assets/images/earbuds.jpg',
    variants: ['Pearl White', 'Graphite Matte'],
    shortDesc: 'Spatial audio, 6-mic crystal calls, IPX5 sweatproof, 36h total battery case.',
    description: 'Featherweight 4.2g ergonomic earbuds engineered for all-day comfort, crisp voice isolation on windy streets, and ultra-low 45ms gaming mode.',
    warranty: '1-Year Brand Warranty',
    specs: {
      Playback: '36 Hours with Case',
      Microphones: '6-Mic ENC Array',
      Resistance: 'IPX5 Water & Sweat',
      Charging: 'USB-C & Qi Wireless'
    },
    highlights: [
      'Instant open-lid auto-pairing with wear detection pause',
      'Pocketable matte pebble charging case with LED indicator',
      'Three sizes of liquid-silicone ear tips in the box'
    ],
    reviews: [
      { user: 'Neha T.', rating: 5, text: 'Calls sound crystal clear even during my morning commute.', date: '3 days ago' }
    ]
  },
  {
    id: 'gm-ctrl-07',
    name: 'Vortex Pro Wireless Gaming Controller',
    brand: 'Vortex Play',
    category: 'Audio & Gaming',
    price: 4299,
    mrp: 5999,
    rating: 4.8,
    reviewsCount: 312,
    stock: 15,
    badge: 'New Drop',
    badgeType: 'new',
    flashDeal: false,
    image: 'assets/images/controller.svg',
    variants: ['Glacier White', 'Stealth Black'],
    shortDesc: 'Hall-Effect zero-drift joysticks, dual haptic motors, PC / Console / Mobile ready.',
    description: 'Engineered for competitive play with magnetic Hall-Effect analog sticks that never develop stick drift, remappable rear paddles, and 1,000Hz polling over 2.4GHz wireless.',
    warranty: '1-Year Brand Warranty',
    specs: {
      Sticks: 'Hall-Effect Anti-Drift',
      Polling: '1000Hz Low-Latency',
      Battery: '24 Hours Continuous',
      Platforms: 'PC, Android, iOS, Console'
    },
    highlights: [
      'Tactile hair-trigger lock switches for FPS responsiveness',
      'Subtle electric-blue LED thumbstick rings',
      'USB-C braided cable and wireless dongle included'
    ],
    reviews: [
      { user: 'Devansh G.', rating: 5, text: 'Hall effect sticks feel ultra-precise and the grip texture is top notch.', date: '5 days ago' }
    ]
  },
  {
    id: 'gm-spk-08',
    name: 'Resonance 360 Waterproof Smart Speaker',
    brand: 'Auralis Audio',
    category: 'Audio & Gaming',
    price: 3899,
    mrp: 5499,
    rating: 4.6,
    reviewsCount: 278,
    stock: 21,
    badge: 'Party Pick',
    badgeType: 'default',
    flashDeal: false,
    image: 'assets/images/speaker.svg',
    variants: ['Midnight Slate', 'Deep Navy'],
    shortDesc: '30W 360-degree omnidirectional sound, IP67 waterproof, 20-hour battery.',
    description: 'Fill rooms or poolside gatherings with punchy dual passive radiators and crisp highs. Link two speakers wirelessly for true stereo separation.',
    warranty: '1-Year Brand Warranty',
    specs: {
      Output: '30W RMS 360° Sound',
      Protection: 'IP67 Dust & Waterproof',
      Battery: '20 Hours Playtime',
      Bluetooth: 'v5.3 + Stereo Pair'
    },
    highlights: [
      'Floatable rugged acoustic weave housing',
      'Built-in powerbank mode to top up your phone',
      'Ambient top LED halo ring responds to volume'
    ],
    reviews: [
      { user: 'Karan B.', rating: 5, text: 'Surprisingly loud and clean bass for its compact size.', date: '1 week ago' }
    ]
  },
  {
    id: 'gm-shoe-09',
    name: 'Velocity Knit Pro Running Shoes',
    brand: 'StrideLab',
    category: 'Fashion',
    price: 3499,
    mrp: 5499,
    rating: 4.8,
    reviewsCount: 740,
    stock: 22,
    badge: '36% Off',
    badgeType: 'deal',
    flashDeal: true,
    claimedPercent: 71,
    image: 'assets/images/running-shoes.jpg',
    variants: ['UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'],
    shortDesc: 'Breathable engineered knit upper, nitrogen-infused foam midsole, 245g featherweight.',
    description: 'Designed for daily 10K runs and all-day urban walking. Responsive energy-return foam cushions every stride while high-traction carbon rubber grips wet roads.',
    warranty: '90-Day Sole Craft Warranty',
    specs: {
      Upper: '3D Breathable Knit',
      Midsole: 'AeroBounce Foam',
      Weight: '245g (UK 9)',
      Drop: '8mm Heel-to-Toe'
    },
    highlights: [
      'Seamless sock-like collar prevents heel friction',
      'Reflective coral heel accent for dusk visibility',
      'Machine-washable antibacterial Ortho-cushion insole'
    ],
    reviews: [
      { user: 'Aditya J.', rating: 5, text: 'Feels like walking on clouds. True to UK sizing.', date: '2 days ago' }
    ]
  },
  {
    id: 'gm-sung-10',
    name: 'Solis Matte Polarized Sunglasses',
    brand: 'Atelier Solis',
    category: 'Fashion',
    price: 1899,
    mrp: 2999,
    rating: 4.7,
    reviewsCount: 512,
    stock: 31,
    badge: 'Style Icon',
    badgeType: 'default',
    flashDeal: false,
    image: 'assets/images/sunglasses.jpg',
    variants: ['Matte Black / Smoke', 'Tortoise / Amber'],
    shortDesc: 'UV400 HD polarized TAC lenses, lightweight Italian bio-acetate frame, spring hinges.',
    description: 'Cut highway and water glare without darkening natural colors. Hand-finished matte frames paired with precision metallic hinges for weightless all-day wear.',
    warranty: '6-Month Frame Warranty',
    specs: {
      Protection: '100% UV400 Polarized',
      Frame: 'Matte Bio-Acetate',
      Hinges: 'Stainless Steel Flex',
      Fit: 'Universal Medium-Wide'
    },
    highlights: [
      'Anti-scratch hydrophobic oleophobic lens coating',
      'Includes collapsible vegan leather case and microfiber cloth',
      'Featherlight 26g ergonomic nose bridge'
    ],
    reviews: [
      { user: 'Rhea M.', rating: 5, text: 'Zero glare while driving and super classy matte finish.', date: '4 days ago' }
    ]
  },
  {
    id: 'gm-jkt-11',
    name: 'Meridian Weatherproof Urban Bomber Jacket',
    brand: 'Meridian Apparel',
    category: 'Fashion',
    price: 4299,
    mrp: 6499,
    rating: 4.7,
    reviewsCount: 239,
    stock: 16,
    badge: 'Seasonal Pick',
    badgeType: 'new',
    flashDeal: false,
    image: 'assets/images/jacket.svg',
    variants: ['Size S', 'Size M', 'Size L', 'Size XL'],
    shortDesc: 'Water-repellent technical twill, breathable quilted lining, hidden passport pocket.',
    description: 'Tailored for transitional weather and city commutes. Crafted from wind-blocking Japanese-style matte twill with YKK metal zippers and ribbed storm cuffs.',
    warranty: '30-Day Easy Exchange',
    specs: {
      Fabric: 'DWR Technical Twill',
      Fit: 'Modern Tailored Regular',
      Pockets: '4 Exterior + 2 Interior',
      Care: 'Gentle Cold Wash'
    },
    highlights: [
      'Sheds light rain while remaining breathable indoors',
      'Signature sleeve utility pocket with coral pull tab',
      'Soft brushed-cotton collar prevents neck irritation'
    ],
    reviews: [
      { user: 'Harsh S.', rating: 5, text: 'Looks sharp over both hoodies and button-down shirts.', date: '1 week ago' }
    ]
  },
  {
    id: 'gm-pack-12',
    name: 'Nomad Vault 24L Tech Laptop Backpack',
    brand: 'Nomad Carry',
    category: 'Travel',
    price: 3199,
    mrp: 4799,
    rating: 4.9,
    reviewsCount: 615,
    stock: 25,
    badge: 'Bestseller',
    badgeType: 'default',
    flashDeal: false,
    image: 'assets/images/backpack.jpg',
    variants: ['Charcoal Matte', 'Midnight Navy'],
    shortDesc: 'Waterproof ballistic fabric, suspended 16" laptop vault, luggage pass-through.',
    description: 'Clean architectural silhouette meets obsessive organization. Features weather-sealed zippers, fleece-lined tech pockets, and ergonomic air-channel back padding.',
    warranty: '3-Year Carry Warranty',
    specs: {
      Capacity: '24 Liters Cabin-Ready',
      Laptop: 'Up to 16" Suspended',
      Material: '900D Water-Resistant',
      Weight: '920 Grams'
    },
    highlights: [
      'Clamshell main compartment packs smoothly for weekend trips',
      'Hidden anti-theft RFID passport pocket on back panel',
      'Integrated magnetic sternum strap and trolley sleeve'
    ],
    reviews: [
      { user: 'Tanvi K.', rating: 5, text: 'Fits my 16-inch laptop, charger, bottle, and gym gear without looking bulky.', date: '3 days ago' }
    ]
  },
  {
    id: 'gm-suit-13',
    name: 'Horizon Polycarbonate Cabin Trolley (55cm)',
    brand: 'Nomad Carry',
    category: 'Travel',
    price: 6899,
    mrp: 9999,
    rating: 4.8,
    reviewsCount: 344,
    stock: 13,
    badge: 'Travel Ready',
    badgeType: 'default',
    flashDeal: false,
    image: 'assets/images/suitcase.svg',
    variants: ['Matte Slate', 'Obsidian Black'],
    shortDesc: 'Aerospace Makrolon shell, whisper-quiet 360° Hinomoto wheels, integrated TSA lock.',
    description: 'Glide effortlessly through airport terminals. Impact-absorbing ribbed polycarbonate shell paired with an aircraft-grade telescopic handle and interior compression divider.',
    warranty: '5-Year Shell & Wheel Warranty',
    specs: {
      Dimensions: '55 x 38 x 23 cm (Cabin)',
      Capacity: '42 Liters',
      Wheels: '360° Silent Dual Spinner',
      Lock: 'Flush TSA-Approved'
    },
    highlights: [
      'Ultra-light 2.9 kg unladen weight maximizes cabin allowance',
      'Removable washable antimicrobial laundry bag included',
      'Scratch-resistant micro-matte finish'
    ],
    reviews: [
      { user: 'Nikhil P.', rating: 5, text: 'Wheels are completely silent even on rough airport floors.', date: '5 days ago' }
    ]
  },
  {
    id: 'gm-espr-14',
    name: 'CremaCraft 15-Bar Home Espresso Machine',
    brand: 'CremaCraft Home',
    category: 'Home & Kitchen',
    price: 12999,
    mrp: 17999,
    rating: 4.8,
    reviewsCount: 410,
    stock: 8,
    badge: 'Barista Choice',
    badgeType: 'deal',
    flashDeal: false,
    image: 'assets/images/espresso.svg',
    variants: ['Matte Black & Walnut', 'Brushed Steel'],
    shortDesc: 'Italian 15-bar pump, PID thermal control, commercial steam wand, analog gauge.',
    description: 'Pull café-grade espresso shots with thick golden crema right on your kitchen counter. Heats in 40 seconds and whips velvety microfoam for lattes and cappuccinos.',
    warranty: '2-Year Appliance Warranty',
    specs: {
      Pressure: '15-Bar Italian Pump',
      Heating: '1350W PID Thermoblock',
      Tank: '1.5L Removable Reservoir',
      Portafilter: '58mm Walnut Handle'
    },
    highlights: [
      'Real-time extraction pressure gauge on front fascia',
      'Cup-warming stainless plate on top surface',
      'Includes tamper, stainless pitcher, and dual filter baskets'
    ],
    reviews: [
      { user: 'Shruti A.', rating: 5, text: 'Replaced my daily ₹350 cafe latte habit in a week!', date: '3 days ago' }
    ]
  },
  {
    id: 'gm-lamp-15',
    name: 'Lumina Architectural Smart LED Desk Lamp',
    brand: 'Lumina Studio',
    category: 'Home & Kitchen',
    price: 2799,
    mrp: 3999,
    rating: 4.7,
    reviewsCount: 289,
    stock: 24,
    badge: 'Workspace Essential',
    badgeType: 'default',
    flashDeal: false,
    image: 'assets/images/desk-lamp.svg',
    variants: ['Matte Black & Brass', 'Warm Ivory'],
    shortDesc: 'CRI 97+ eye-care LEDs, stepless warm-to-cool dimmer, Qi wireless base charger.',
    description: 'Sculptural lighting designed to eliminate screen glare during late-night study or design work. Precision brass hinges hold any angle smoothly.',
    warranty: '2-Year LED Warranty',
    specs: {
      ColorAccuracy: 'CRI 97+ Flicker-Free',
      Temperature: '2700K – 6500K Stepless',
      Base: '15W Wireless Phone Pad',
      Lifespan: '50,000 Hours'
    },
    highlights: [
      'Auto ambient-light sensor adjusts brightness automatically',
      'Weighted matte base keeps lamp rock steady',
      'Touch-capacitive slide dimmer with 45-min focus timer'
    ],
    reviews: [
      { user: 'Pranav M.', rating: 5, text: 'Looks like an architect gallery piece and charges my phone too.', date: '6 days ago' }
    ]
  },
  {
    id: 'gm-air-16',
    name: 'PureAir Pro True HEPA-13 Smart Air Purifier',
    brand: 'PureAir Home',
    category: 'Home & Kitchen',
    price: 10499,
    mrp: 14999,
    rating: 4.8,
    reviewsCount: 530,
    stock: 12,
    badge: 'Clean Air Pick',
    badgeType: 'new',
    flashDeal: false,
    image: 'assets/images/air-purifier.svg',
    variants: ['Covers 550 sq.ft', 'Covers 850 sq.ft Pro'],
    shortDesc: 'Captures 99.97% PM2.5 & allergens, live laser AQI display, whisper 22dB sleep mode.',
    description: 'Breathe crisp mountain-fresh air indoors. 360-degree triple-stage filtration combines pre-filter, medical-grade HEPA-13, and activated carbon for odor & smoke removal.',
    warranty: '2-Year Motor Warranty',
    specs: {
      Filtration: 'True HEPA-13 + Carbon',
      CADR: '420 m³/hr Rapid Clean',
      Noise: '22dB Whisper Sleep',
      Control: 'OLED Touch & Mobile App'
    },
    highlights: [
      'Clears a standard bedroom in under 11 minutes',
      'Color-coded live PM2.5 digital readout on front ring',
      'Filter health monitor with 12-month filter lifespan'
    ],
    reviews: [
      { user: 'Deepak C.', rating: 5, text: 'Dropped room AQI from 180 to 14 in fifteen minutes. Dead quiet at night.', date: '2 days ago' }
    ]
  },
  {
    id: 'gm-bot-17',
    name: 'HydroPulse Smart LED Temperature Steel Bottle',
    brand: 'HydroPulse',
    category: 'Health & Fitness',
    price: 1299,
    mrp: 1999,
    rating: 4.7,
    reviewsCount: 924,
    stock: 40,
    badge: 'Everyday Fav',
    badgeType: 'default',
    flashDeal: false,
    image: 'assets/images/bottle.jpg',
    variants: ['750ml Midnight Navy', '1L Matte Slate'],
    shortDesc: 'Triple-wall 316 steel, 24h ice-cold / 12h hot, touch LED cap temperature ring.',
    description: 'Never burn your tongue or settle for lukewarm water again. A gentle tap on the brushed stainless cap displays the exact drink temperature inside.',
    warranty: '1-Year Insulation Warranty',
    specs: {
      Capacity: '750 ml / 1000 ml',
      Material: 'BPA-Free 316 Stainless',
      Retention: '24h Cold / 12h Hot',
      Cap: 'Touch LED Thermal Ring'
    },
    highlights: [
      'Sweat-free powder-coated matte exterior fits car cup holders',
      'Leakproof medical-grade silicone gasket seal',
      '2-year sealed cap battery requires zero recharging'
    ],
    reviews: [
      { user: 'Sneha G.', rating: 5, text: 'Ice cubes literally stay frozen until the next morning.', date: '4 days ago' }
    ]
  },
  {
    id: 'gm-yoga-18',
    name: 'ZenGrip Natural Cork & Rubber Yoga Mat',
    brand: 'ZenGrip Studio',
    category: 'Health & Fitness',
    price: 2199,
    mrp: 3299,
    rating: 4.8,
    reviewsCount: 367,
    stock: 28,
    badge: 'Eco-Friendly',
    badgeType: 'new',
    flashDeal: false,
    image: 'assets/images/yoga-mat.svg',
    variants: ['6mm Studio Cushion', '8mm Joint-Care'],
    shortDesc: 'Sustainably harvested Portuguese cork surface gets grippier with moisture.',
    description: 'Say goodbye to slipping during hot yoga or HIIT sessions. Naturally antimicrobial cork pairs with a dense tree-rubber base that lays flat immediately with zero curl.',
    warranty: '1-Year Studio Guarantee',
    specs: {
      Dimensions: '185 x 68 cm Extra-Wide',
      Thickness: '6mm High-Density',
      Surface: 'Antimicrobial Natural Cork',
      Extras: 'Cotton Carry Strap'
    },
    highlights: [
      'Zero PVC, TPE, or synthetic chemical odors',
      'Self-cleaning natural cork resists sweat buildup',
      'Includes heavy-duty woven carry sling'
    ],
    reviews: [
      { user: 'Kavya R.', rating: 5, text: 'Best grip I have ever tried for vinyasa flows—zero slipping!', date: '5 days ago' }
    ]
  },
  {
    id: 'gm-dumb-19',
    name: 'TitanFlex Quick-Dial Adjustable Dumbbell (24kg)',
    brand: 'TitanFlex Athletics',
    category: 'Health & Fitness',
    price: 8999,
    mrp: 12999,
    rating: 4.9,
    reviewsCount: 256,
    stock: 10,
    badge: 'Home Gym Hit',
    badgeType: 'deal',
    flashDeal: false,
    image: 'assets/images/dumbbells.svg',
    variants: ['Single 24kg Unit', 'Pair (2 x 24kg)'],
    shortDesc: 'Replaces 15 dumbbell sets — twist dial smoothly from 2.5kg to 24kg in 1 second.',
    description: 'Transform any corner of your home into a strength studio. Precision interlocking steel plates and knurled anti-slip grip deliver rock-solid balance for every lift.',
    warranty: '3-Year Structural Warranty',
    specs: {
      Range: '2.5 kg – 24 kg (15 Steps)',
      Mechanism: '1-Second Dual Twist Dial',
      Handle: 'Knurled Chrome Steel',
      Tray: 'Heavy-Duty Dock Included'
    },
    highlights: [
      'Saves over 80% floor space compared to traditional racks',
      'Safety interlock ensures plates only release inside dock',
      'Protective coated plates prevent floor scratches'
    ],
    reviews: [
      { user: 'Manish T.', rating: 5, text: 'Super smooth weight change between drop sets. Built like a tank.', date: '1 week ago' }
    ]
  },
  {
    id: 'gm-skin-20',
    name: 'Botanica Glow Vitamin C & Ceramide Ritual Set',
    brand: 'Botanica Lab',
    category: 'Beauty & Living',
    price: 1699,
    mrp: 2499,
    rating: 4.8,
    reviewsCount: 582,
    stock: 34,
    badge: 'Clean Beauty',
    badgeType: 'default',
    flashDeal: false,
    image: 'assets/images/skincare.svg',
    variants: ['All Skin Types Duo', 'Sensitive Calm Duo'],
    shortDesc: '15% stabilized Vitamin C serum + barrier-repair ceramide cloud cream, dermatologist tested.',
    description: 'Clinically formulated with cold-pressed botanical antioxidants, niacinamide, and vegan squalane for luminous hydration without heaviness or synthetic fragrance.',
    warranty: 'Fresh Batch Guaranteed',
    specs: {
      Contents: '30ml Serum + 50ml Cream',
      Actives: '15% Vit-C + 5 Ceramides',
      Formula: 'Vegan & Paraben-Free',
      Packaging: 'UV-Shield Amber Glass'
    },
    highlights: [
      'Non-comedogenic lightweight finish ideal for humid weather',
      'Cruelty-free certified with recyclable glass & ceramic vessels',
      'Visible radiance boost in 14 days of daily AM/PM use'
    ],
    reviews: [
      { user: 'Ishita V.', rating: 5, text: 'Absorbs instantly with zero stickiness and brightened my skin tone.', date: '2 days ago' }
    ]
  },
  {
    id: 'gm-perf-21',
    name: 'Noir Amber & Oud Eau de Parfum (100ml)',
    brand: 'Maison Aurelia',
    category: 'Beauty & Living',
    price: 3699,
    mrp: 4999,
    rating: 4.9,
    reviewsCount: 419,
    stock: 18,
    badge: 'Signature Scent',
    badgeType: 'new',
    flashDeal: false,
    image: 'assets/images/perfume.svg',
    variants: ['100ml Full Flacon', '50ml Travel Flacon'],
    shortDesc: '22% perfume oil concentration, cardamom & saffron top, smoked oud & amber base.',
    description: 'A captivating unisex evening fragrance crafted in small batches. Opens with crisp bergamot and warm spice before settling into a velvety 12-hour sandalwood and amber trail.',
    warranty: '100% Authentic Sealed',
    specs: {
      Concentration: 'Eau de Parfum (22%)',
      Longevity: '10–12 Hours Wear',
      Notes: 'Bergamot, Oud, Amber',
      Volume: '100 ml Heavy Glass'
    },
    highlights: [
      'Precision fine-mist atomizer with weighted magnetic cap',
      'IFRA-certified phthalate-free luxury fragrance oils',
      'Presented in a gift-ready rigid embossed box'
    ],
    reviews: [
      { user: 'Aarav N.', rating: 5, text: 'Got three compliments the very first evening I wore it.', date: '3 days ago' }
    ]
  },
  {
    id: 'gm-gour-22',
    name: 'Artisanal Coffee, Matcha & Wildflower Honey Box',
    brand: 'Harvest & Roaster',
    category: 'Beauty & Living',
    price: 1599,
    mrp: 2299,
    rating: 4.9,
    reviewsCount: 305,
    stock: 26,
    badge: 'Gourmet Gift',
    badgeType: 'default',
    flashDeal: false,
    image: 'assets/images/gourmet-box.svg',
    variants: ['Whole Bean Box', 'Pour-Over Ground Box'],
    shortDesc: 'Single-estate Chikmagalur Arabica, ceremonial green matcha, raw Himalayan honey.',
    description: 'Elevate morning rituals or impress clients with a curated trio of single-origin pantry treasures roasted and packed within 48 hours of dispatch.',
    warranty: 'Freshly Packed Guarantee',
    specs: {
      Coffee: '250g Estate Arabica',
      Matcha: '50g First-Harvest Tin',
      Honey: '250g Raw Wildflower',
      Origin: 'Single-Origin Organic'
    },
    highlights: [
      'Zero refined sugars, additives, or artificial flavorings',
      'Reusable airtight matte ceramic canister included',
      'Complimentary handwritten gift card option at checkout'
    ],
    reviews: [
      { user: 'Ritika S.', rating: 5, text: 'The coffee aroma as soon as you open the canister is heavenly.', date: '4 days ago' }
    ]
  },
  {
    id: 'gm-book-23',
    name: 'Modern Architecture & Design Collector Trilogy',
    brand: 'Folio Press',
    category: 'Beauty & Living',
    price: 2499,
    mrp: 3699,
    rating: 4.8,
    reviewsCount: 194,
    stock: 17,
    badge: 'Collector Edition',
    badgeType: 'default',
    flashDeal: false,
    image: 'assets/images/book-set.svg',
    variants: ['3-Volume Slipcase Set'],
    shortDesc: 'Linen-bound coffee-table hardcover trilogy covering minimalist interiors, industrial design, and typography.',
    description: 'Printed on heavyweight 150gsm archival matte art paper with over 600 full-bleed photographs and essays from celebrated contemporary architects and industrial designers.',
    warranty: 'Protective Box Shipping',
    specs: {
      Format: '3 Linen Hardcovers',
      Pages: '780 Total Art Pages',
      Paper: '150gsm Archival Matte',
      Case: 'Embossed Rigid Slipcase'
    },
    highlights: [
      'Smyth-sewn lay-flat binding for effortless viewing',
      'Striking coffee-table centerpiece for living rooms and studios',
      'Curated index of 120 landmark architectural works'
    ],
    reviews: [
      { user: 'Samarth L.', rating: 5, text: 'Print quality and linen textures feel museum-grade.', date: '1 week ago' }
    ]
  },
  {
    id: 'gm-cam-24',
    name: 'Sentinel 4K AI Indoor Smart Security Camera',
    brand: 'Sentinel Home',
    category: 'Home & Kitchen',
    price: 3299,
    mrp: 4999,
    rating: 4.7,
    reviewsCount: 468,
    stock: 20,
    badge: 'Smart Home',
    badgeType: 'new',
    flashDeal: false,
    image: 'assets/images/smart-camera.svg',
    variants: ['Single Camera', '2-Pack Bundle'],
    shortDesc: '360° pan-tilt 4K UHD video, color night vision, pet & person AI alerts, physical privacy shutter.',
    description: 'Watch over your home, loved ones, or pets from anywhere in crisp 4K clarity. One tap rotates the lens completely inside the housing for guaranteed physical privacy.',
    warranty: '1-Year Brand Warranty',
    specs: {
      Resolution: '4K UHD + Starlight Night',
      Coverage: '360° Pan / 114° Tilt',
      Audio: 'Two-Way Clear Intercom',
      Storage: 'MicroSD 256GB & Cloud'
    },
    highlights: [
      'On-device AI distinguishes pets, people, and crying alerts',
      'Works with voice assistants and smart displays',
      'End-to-end AES-256 encrypted video stream'
    ],
    reviews: [
      { user: 'Pooja K.', rating: 5, text: 'Crystal clear night vision and love the physical privacy mode.', date: '3 days ago' }
    ]
  }
];
