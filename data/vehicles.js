// Fictional demo inventory. Vehicle images are sourced from Unsplash; see docs/asset-licenses.md.
window.APEX_VEHICLES = [
  {
      id: "2021-Toyota-4Runner-TRD-Off-Road",
  year: 2021,
  make: "Toyota",
  model: "4Runner",
  trim: "TRD Off-Road",
  price: 35900,
  mileage: 36120,
  transmission: "Automatic",
  fuel: "Gasoline",
  condition: "Pre-owned",
  body: "SUV",
  exterior: "White",
  interior: "Black",
  engine: "4.0L V6",
  drivetrain: "4WD",
  vin: "DEMO-APEX-001",
  description: "Built for adventure, this 4Runner TRD Off-Road combines proven durability with serious off-road capability. Its spacious interior and rugged construction make it equally comfortable on everyday drives and outdoor adventures.",
  features: ["Part-time 4WD", "Multi-Terrain Select", "Crawl Control", "Rear locking differential", "Touchscreen infotainment", "Backup camera"],
  images: [
    "https://commons.wikimedia.org/wiki/Special:FilePath/19%20Toyota%204Runner%20TRD%20Off-Road.jpg"
  ]
  },

  {
  id: "2022-Ford-Bronco-Outer-Banks",
  year: 2022,
  make: "Ford",
  model: "Bronco",
  trim: "Outer Banks",
  price: 42900,
  mileage: 28450,
  transmission: "Automatic",
  fuel: "Gasoline",
  condition: "Pre-owned",
  body: "SUV",
  exterior: "Cactus Gray",
  interior: "Black",
  engine: "2.3L EcoBoost Turbocharged I4",
  drivetrain: "4WD",
  vin: "DEMO-APEX-002",
  description: "Adventure-ready and unmistakably rugged, this Bronco Outer Banks blends iconic styling with modern comfort. Its capable four-wheel-drive system and versatile interior make it ready for both city streets and outdoor exploration.",
  features: ["Advanced 4x4 system", "Removable roof panels", "Terrain Management System", "Heated front seats", "SYNC infotainment", "Rearview camera"],
  images: [
    "https://images.unsplash.com/photo-1775114501677-18ba958f38c6?auto=format&fit=crop&w=1400&q=85"
  ]
},

{
  id: "2023-Hyundai-Palisade-SEL",
  year: 2023,
  make: "Hyundai",
  model: "Palisade",
  trim: "SEL",
  price: 36900,
  mileage: 22100,
  transmission: "Automatic",
  fuel: "Gasoline",
  condition: "New",
  body: "SUV",
  exterior: "White",
  interior: "Black",
  engine: "3.8L V6",
  drivetrain: "FWD",
  vin: "DEMO-APEX-003",
  description: "Designed for comfortable family travel, this Palisade SEL offers three-row seating, a spacious cabin, and thoughtful technology. Its smooth V6 performance makes everyday commuting and longer road trips enjoyable.",
  features: ["Three-row seating", "Heated front seats", "Blind-spot monitoring", "Apple CarPlay", "Android Auto", "Smart cruise control"],
  images: [
    "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai%20Palisade%202023.jpg"
  ]
},

{
  id: "2022-Jeep-Wrangler-Unlimited-Sahara",
  year: 2022,
  make: "Jeep",
  model: "Wrangler Unlimited",
  trim: "Sahara",
  price: 38900,
  mileage: 31900,
  transmission: "Automatic",
  fuel: "Gasoline",
  condition: "Pre-owned",
  body: "SUV",
  exterior: "Tuscadero Pearl",
  interior: "Black",
  engine: "3.6L V6",
  drivetrain: "4WD",
  vin: "DEMO-APEX-004",
  description: "Combining legendary Jeep capability with everyday comfort, this Wrangler Sahara delivers distinctive styling and versatile off-road performance. Its removable roof and doors create an open-air driving experience.",
  features: ["Command-Trac 4WD", "Removable roof", "Removable doors", "Touchscreen infotainment", "Apple CarPlay", "Rearview camera"],
  images: [
    "https://commons.wikimedia.org/wiki/Special:FilePath/2022%20Jeep%20Wrangler%20Unlimited%20Sahara%20in%20Tuscadero%20Pearl%2C%20Front%20Left%2C%2001-16-2022.jpg"
  ]
},
{
  id: "2022-Chevrolet-Tahoe-LT",
  year: 2022,
  make: "Chevrolet",
  model: "Tahoe",
  trim: "LT",
  price: 48900,
  mileage: 29500,
  transmission: "Automatic",
  fuel: "Gasoline",
  condition: "Pre-owned",
  body: "SUV",
  exterior: "Black",
  interior: "Jet Black",
  engine: "5.3L V8",
  drivetrain: "4WD",
  vin: "DEMO-APEX-005",
  description: "Spacious, powerful, and refined, this Tahoe LT delivers full-size SUV versatility with comfortable three-row seating. Its V8 engine and generous cargo capacity make it an excellent choice for families and road trips.",
  features: ["Three-row seating", "Leather-appointed seating", "Power liftgate", "Bose premium audio", "Wireless Apple CarPlay", "Rear parking sensors"],
  images: [
    "https://images.unsplash.com/photo-1757922589576-129377dadac9?auto=format&fit=crop&w=1400&q=85"
  ]
},

{
  id: "2023-Kia-Telluride-SX",
  year: 2023,
  make: "Kia",
  model: "Telluride",
  trim: "SX",
  price: 43900,
  mileage: 18750,
  transmission: "Automatic",
  fuel: "Gasoline",
  condition: "New",
  body: "SUV",
  exterior: "Wolf Gray",
  interior: "Black",
  engine: "3.8L V6",
  drivetrain: "AWD",
  vin: "DEMO-APEX-006",
  description: "A premium three-row SUV with bold styling and a thoughtfully designed interior, this Telluride SX offers impressive comfort and everyday versatility. Its refined cabin and advanced technology make every journey more enjoyable.",
  features: ["All-wheel drive", "Three-row seating", "Panoramic sunroof", "Harman Kardon audio", "Surround-view monitor", "Heated and ventilated front seats"],
  images: [
    "https://commons.wikimedia.org/wiki/Special:FilePath/2023%20Kia%20Telluride%20front%20end.jpg"
  ]
},

{
  id: "2023-Ford-F150-Lariat",
  year: 2023,
  make: "Ford",
  model: "F-150",
  trim: "Lariat",
  price: 52900,
  mileage: 19800,
  transmission: "Automatic",
  fuel: "Gasoline",
  condition: "New",
  body: "Pickup Truck",
  exterior: "Oxford White",
  interior: "Black",
  engine: "3.5L EcoBoost Twin-Turbo V6",
  drivetrain: "4WD",
  vin: "DEMO-APEX-007",
  description: "Powerful, capable, and refined, this F-150 Lariat combines impressive towing capability with a comfortable and technology-focused interior. It is designed to handle demanding work while maintaining everyday driving comfort.",
  features: ["4WD", "Pro Trailer Backup Assist", "Leather-trimmed seats", "SYNC 4 infotainment", "Heated and ventilated front seats", "360-degree camera"],
  images: [
    "https://commons.wikimedia.org/wiki/Special:FilePath/Ford%20F-150%20Lariat%202023.jpg"
  ]
},


{
  id: "2022-Toyota-Tundra-Limited",
  year: 2022,
  make: "Toyota",
  model: "Tundra",
  trim: "Limited",
  price: 48900,
  mileage: 26700,
  transmission: "Automatic",
  fuel: "Gasoline",
  condition: "Pre-owned",
  body: "Pickup Truck",
  exterior: "Celestial Silver Metallic",
  interior: "Black",
  engine: "3.5L Twin-Turbo V6",
  drivetrain: "4WD",
  vin: "DEMO-APEX-008",
  description: "This Tundra Limited combines modern truck capability with premium comfort and bold styling. Its twin-turbocharged V6 delivers strong performance while the spacious cabin provides a comfortable environment for work and travel.",
  features: ["Four-wheel drive", "Toyota Safety Sense", "Large touchscreen display", "Heated front seats", "Trailer Backup Guide", "Power sliding rear window"],
  images: [
    "https://commons.wikimedia.org/wiki/Special:FilePath/2022%20Toyota%20Tundra%20Limited%20%28United%20States%29%20front%20view.jpg"
  ]
},

{
  id: "2023-Toyota-Tacoma-TRD-Off-Road",
  year: 2023,
  make: "Toyota",
  model: "Tacoma",
  trim: "TRD Off-Road",
  price: 38900,
  mileage: 24100,
  transmission: "Automatic",
  fuel: "Gasoline",
  condition: "New",
  body: "Pickup Truck",
  exterior: "Black",
  interior: "Black",
  engine: "3.5L V6",
  drivetrain: "4WD",
  vin: "DEMO-APEX-009",
  description: "Ready for adventure, this Tacoma TRD Off-Road delivers rugged capability in a versatile midsize pickup. Its proven V6 performance and off-road-focused equipment make it a strong companion for outdoor exploration and everyday driving.",
  features: ["Part-time 4WD", "Multi-Terrain Select", "Crawl Control", "Electronically locking rear differential", "Touchscreen infotainment", "Backup camera"],
  images: [
    "https://commons.wikimedia.org/wiki/Special:FilePath/2023%20Toyota%20Tacoma%20TRD%20Off-Road%20Double%20Cab%20in%20Black%2C%20front%20left.jpg"
  ]
},

{
  id: "2022-Chevrolet-Silverado-1500-High-Country",
  year: 2022,
  make: "Chevrolet",
  model: "Silverado 1500",
  trim: "High Country",
  price: 55900,
  mileage: 22400,
  transmission: "Automatic",
  fuel: "Gasoline",
  condition: "Pre-owned",
  body: "Pickup Truck",
  exterior: "Black",
  interior: "Jet Black",
  engine: "6.2L V8",
  drivetrain: "4WD",
  vin: "DEMO-APEX-010",
  description: "Combining premium refinement with serious truck capability, this Silverado High Country features a powerful V8 engine and an upscale interior. Its advanced technology and comfortable cabin make it equally suited for demanding work and everyday travel.",
  features: ["Four-wheel drive", "Leather-appointed interior", "Bose premium audio", "Head-up display", "Wireless Apple CarPlay", "Advanced trailering technology"],
  images: [
    "https://commons.wikimedia.org/wiki/Special:FilePath/Chevrolet%20Silverado%20High%20Country%20Duramax%202022.jpg"
  ]
},

{
  id: "2022-GMC-Sierra-1500-Denali",
  year: 2022,
  make: "GMC",
  model: "Sierra 1500",
  trim: "Denali",
  price: 57900,
  mileage: 18900,
  transmission: "Automatic",
  fuel: "Gasoline",
  condition: "Pre-owned",
  body: "Pickup Truck",
  exterior: "Onyx Black",
  interior: "Jet Black",
  engine: "6.2L V8",
  drivetrain: "4WD",
  vin: "DEMO-APEX-011",
  description: "Designed for drivers who want capability without sacrificing luxury, this Sierra Denali combines bold truck styling with a refined cabin. Its powerful V8 engine and premium technology deliver a confident and comfortable driving experience.",
  features: ["Four-wheel drive", "Premium leather interior", "Bose premium audio", "MultiPro tailgate", "Head-up display", "Surround-view camera"],
  images: [
    "https://commons.wikimedia.org/wiki/Special:FilePath/2022%20GMC%20Sierra%20Denali%20front%20view.jpg"
  ]
},

{
  id: "2022-Ram-2500-Laramie",
  year: 2022,
  make: "Ram",
  model: "2500",
  trim: "Laramie",
  price: 61900,
  mileage: 31500,
  transmission: "Automatic",
  fuel: "Diesel",
  condition: "Pre-owned",
  body: "Pickup Truck",
  exterior: "Granite Crystal Metallic",
  interior: "Black",
  engine: "6.7L Cummins Turbo Diesel I6",
  drivetrain: "4WD",
  vin: "DEMO-APEX-012",
  description: "Built for serious capability, this Ram 2500 Laramie combines heavy-duty performance with a comfortable and well-equipped interior. Its Cummins turbo diesel engine provides substantial torque for demanding towing and hauling needs.",
  features: ["Cummins turbo diesel", "Four-wheel drive", "Heavy-duty towing capability", "Leather-trimmed seating", "Uconnect infotainment", "Trailer brake controller"],
  images: [
    "https://images.unsplash.com/photo-1722915376935-68279beb1d43?auto=format&fit=crop&w=1400&q=85"
  ]
},

{
  id: "2021-Toyota-Highlander-XLE",
  year: 2021,
  make: "Toyota",
  model: "Highlander",
  trim: "XLE",
  price: 32900,
  mileage: 28400,
  transmission: "Automatic",
  fuel: "Gasoline",
  condition: "Pre-owned",
  body: "SUV",
  exterior: "Silver",
  interior: "Black",
  engine: "3.5L V6",
  drivetrain: "AWD",
  vin: "DEMO-APEX-013",
  description: "Spacious, comfortable, and family-friendly, this Highlander XLE delivers smooth V6 performance with three-row seating and practical everyday versatility. Its refined interior and advanced safety technology make it an excellent choice for longer journeys.",
  features: ["All-wheel drive", "Three-row seating", "Power moonroof", "Heated front seats", "Apple CarPlay", "Blind-spot monitoring"],
  images: [
    "https://commons.wikimedia.org/wiki/Special:FilePath/Toyota_Highlander_2021_%28Front_view%29.jpg"
  ]
},


{
  id: "2022-Lexus-NX-350-Premium",
  year: 2022,
  make: "Lexus",
  model: "NX 350",
  trim: "Premium",
  price: 42900,
  mileage: 19300,
  transmission: "Automatic",
  fuel: "Gasoline",
  condition: "Pre-owned",
  body: "SUV",
  exterior: "Cloudburst Gray",
  interior: "Black",
  engine: "2.4L Turbocharged I4",
  drivetrain: "AWD",
  vin: "DEMO-APEX-014",
  description: "Modern, refined, and technology-focused, this NX 350 Premium combines turbocharged performance with a sophisticated cabin. Its comfortable interior, advanced driver assistance systems, and confident all-wheel drive make it an excellent luxury SUV.",
  features: ["All-wheel drive", "Turbocharged engine", "Panoramic view monitor", "Heated front seats", "Lexus Safety System+", "Power moonroof"],
  images: [
    "https://commons.wikimedia.org/wiki/Special:FilePath/2022_Lexus_NX_350%2C_front_3.7.22.jpg"
  ]
},

{
  id: "2021-Toyota-Venza-XLE",
  year: 2021,
  make: "Toyota",
  model: "Venza",
  trim: "XLE",
  price: 30900,
  mileage: 26700,
  transmission: "CVT",
  fuel: "Hybrid",
  condition: "Pre-owned",
  body: "SUV",
  exterior: "Blizzard Pearl",
  interior: "Black",
  engine: "2.5L 4-Cylinder Hybrid",
  drivetrain: "AWD",
  vin: "DEMO-APEX-015",
  description: "Quiet, efficient, and exceptionally comfortable, this Venza XLE combines hybrid efficiency with upscale styling. Its thoughtfully designed cabin, smooth ride, and available all-wheel drive make it a great choice for everyday driving.",
  features: ["Hybrid powertrain", "Electronic on-demand AWD", "Panoramic glass roof", "Heated front seats", "Toyota Safety Sense", "Power liftgate"],
  images: [
    "https://commons.wikimedia.org/wiki/Special:FilePath/2021_Toyota_Venza_XLE%2C_front_4.1.21.jpg"
  ]
},

{
  id: "2023-Toyota-Sequoia-Capstone",
  year: 2023,
  make: "Toyota",
  model: "Sequoia",
  trim: "Capstone",
  price: 72900,
  mileage: 15600,
  transmission: "Automatic",
  fuel: "Hybrid",
  condition: "New",
  body: "SUV",
  exterior: "Wind Chill Pearl",
  interior: "Black and White",
  engine: "3.4L Twin-Turbo V6 Hybrid",
  drivetrain: "4WD",
  vin: "DEMO-APEX-016",
  description: "Bold, powerful, and exceptionally refined, this Sequoia Capstone combines hybrid performance with full-size SUV versatility. Its premium interior, spacious three-row cabin, and advanced technology make it an impressive choice for families seeking luxury and capability.",
  features: ["i-FORCE MAX hybrid powertrain", "Four-wheel drive", "Premium leather interior", "Panoramic moonroof", "JBL premium audio", "Head-up display"],
  images: [
    "https://commons.wikimedia.org/wiki/Special:FilePath/2023_Toyota_Sequoia.jpg"
  ]
},

{
  id: "2022-Ford-Maverick-Lariat",
  year: 2022,
  make: "Ford",
  model: "Maverick",
  trim: "Lariat",
  price: 28900,
  mileage: 21800,
  transmission: "Automatic",
  fuel: "Gasoline",
  condition: "Pre-owned",
  body: "Pickup Truck",
  exterior: "Shadow Black",
  interior: "Desert Brown",
  engine: "2.0L EcoBoost Turbocharged I4",
  drivetrain: "FWD",
  vin: "DEMO-APEX-017",
  description: "Compact, practical, and surprisingly capable, this Maverick Lariat offers pickup versatility in an easy-to-drive package. Its turbocharged engine, comfortable cabin, and useful truck bed make it a great option for everyday tasks and weekend projects.",
  features: ["EcoBoost turbocharged engine", " FLEXBED storage system", "Leather-trimmed seating", "SYNC 3 infotainment", "Apple CarPlay", "Rearview camera"],
  images: [
    "https://commons.wikimedia.org/wiki/Special:FilePath/2022_Ford_Maverick_Lariat_FWD_Ecoboost.jpg"
  ]
},

{
  // REVIEW: Verify the 2022 Ridgeline "Touring" trim before treating it as confirmed.
  id: "2022-Honda-Ridgeline-Touring",
  year: 2022,
  make: "Honda",
  model: "Ridgeline",
  trim: "Touring",
  price: 37900,
  mileage: 24700,
  transmission: "Automatic",
  fuel: "Gasoline",
  condition: "Pre-owned",
  body: "Pickup Truck",
  exterior: "Sonic Gray Pearl",
  interior: "Black",
  engine: "3.5L V6",
  drivetrain: "AWD",
  vin: "DEMO-APEX-018",
  description: "Comfortable, versatile, and practical, this Ridgeline Touring combines everyday driving comfort with useful pickup capability. Its smooth V6 engine, spacious cabin, and innovative truck bed storage make it a well-rounded choice.",
  features: ["i-VTM4 AWD system", "In-bed trunk storage", "Dual-action tailgate", "Leather-trimmed interior", "Truck-bed audio system", "Honda Sensing safety technology"],
  images: [
    "https://commons.wikimedia.org/wiki/Special:FilePath/2022_Honda_Ridgeline_Touring_in_Sonic_Gray_Pearl%2C_front_left%2C_2024-05-11.jpg"
  ]
},

{
  id: "2023-Honda-Accord",
  year: 2023,
  make: "Honda",
  model: "Accord",
  trim: "",
  price: 23900,
  mileage: 18000,
  transmission: "CVT",
  fuel: "Gasoline",
  condition: "New",
  body: "Sedan",
  exterior: "Not specified",
  interior: "Not specified",
  engine: "1.5L turbocharged 4-cylinder",
  drivetrain: "FWD",
  vin: "DEMO-APEX-019",
  description: "EPA-listed 2023 configuration. Demo price and mileage are fictional; factory trim and equipment are not confirmed.",
  features: [],
  images: [
    "https://images.unsplash.com/photo-1485291571150-772bcfc10da5?auto=format&fit=crop&w=1400&q=85"
  ],
  specSource: "https://www.fueleconomy.gov/ws/rest/vehicle/46363"
},

{
  id: "2023-Tesla-Model-3-RWD",
  year: 2023,
  make: "Tesla",
  model: "Model 3",
  trim: "RWD",
  price: 29900,
  mileage: 14000,
  transmission: "Single-Speed",
  fuel: "Electric",
  condition: "New",
  body: "Sedan",
  exterior: "Not specified",
  interior: "Not specified",
  engine: "Electric motor",
  drivetrain: "RWD",
  vin: "DEMO-APEX-020",
  description: "EPA-listed rear-wheel-drive electric configuration. Demo price and mileage are fictional; factory trim and equipment are not confirmed.",
  features: [],
  images: [
    "https://images.unsplash.com/photo-1771289083523-35928b27b03e?auto=format&fit=crop&w=1400&q=85"
  ],
  specSource: "https://www.fueleconomy.gov/ws/rest/vehicle/46206"
},

{
  id: "2023-Chevrolet-Bolt-EV",
  year: 2023,
  make: "Chevrolet",
  model: "Bolt EV",
  trim: "",
  price: 17900,
  mileage: 22000,
  transmission: "Single-Speed",
  fuel: "Electric",
  condition: "New",
  body: "Hatchback",
  exterior: "Not specified",
  interior: "Not specified",
  engine: "Electric motor",
  drivetrain: "FWD",
  vin: "DEMO-APEX-021",
  description: "EPA-listed front-wheel-drive electric configuration. Demo price and mileage are fictional; factory trim and equipment are not confirmed.",
  features: [],
  images: [
    "https://images.unsplash.com/photo-1615829386703-e2bb66a7cb7d?auto=format&fit=crop&w=1400&q=85"
  ],
  specSource: "https://www.fueleconomy.gov/ws/rest/vehicle/45751"
},

{
  id: "2023-Nissan-Leaf-SV",
  year: 2023,
  make: "Nissan",
  model: "LEAF",
  trim: "SV",
  price: 15900,
  mileage: 26000,
  transmission: "Single-Speed",
  fuel: "Electric",
  condition: "Pre-owned",
  body: "Hatchback",
  exterior: "Not specified",
  interior: "Not specified",
  engine: "Electric motor",
  drivetrain: "FWD",
  vin: "DEMO-APEX-022",
  description: "EPA-listed front-wheel-drive electric configuration. Demo price and mileage are fictional; factory equipment is not confirmed.",
  features: [],
  images: [
    "https://images.unsplash.com/photo-1763543007050-4dac73ffc67f?auto=format&fit=crop&w=1400&q=85"
  ],
  specSource: "https://www.fueleconomy.gov/ws/rest/vehicle/46017"
},

{
  id: "2023-Hyundai-Kona-Electric",
  year: 2023,
  make: "Hyundai",
  model: "Kona Electric",
  trim: "",
  price: 20900,
  mileage: 21000,
  transmission: "Single-Speed",
  fuel: "Electric",
  condition: "New",
  body: "SUV",
  exterior: "Not specified",
  interior: "Not specified",
  engine: "Electric motor",
  drivetrain: "FWD",
  vin: "DEMO-APEX-023",
  description: "EPA-listed front-wheel-drive electric configuration. Demo price and mileage are fictional; factory trim and equipment are not confirmed.",
  features: [],
  images: [
    "https://images.unsplash.com/photo-1694649686884-0d62d0dc47d1?auto=format&fit=crop&w=1400&q=85"
  ],
  specSource: "https://www.fueleconomy.gov/ws/rest/vehicle/46000"
},

{
  id: "2023-Volkswagen-Jetta-Manual",
  year: 2023,
  make: "Volkswagen",
  model: "Jetta",
  trim: "",
  price: 18900,
  mileage: 29000,
  transmission: "Manual",
  fuel: "Gasoline",
  condition: "Pre-owned",
  body: "Sedan",
  exterior: "Not specified",
  interior: "Not specified",
  engine: "1.5L turbocharged 4-cylinder",
  drivetrain: "FWD",
  vin: "DEMO-APEX-024",
  description: "EPA-listed manual-transmission configuration. Demo price and mileage are fictional; factory trim and equipment are not confirmed.",
  features: [],
  images: [
    "https://images.unsplash.com/photo-1615063029891-497bebd4f03c?auto=format&fit=crop&w=1400&q=85"
  ],
  specSource: "https://www.fueleconomy.gov/ws/rest/vehicle/45511"
},

{
  id: "2023-Nissan-Altima",
  year: 2023,
  make: "Nissan",
  model: "Altima",
  trim: "",
  price: 19900,
  mileage: 31000,
  transmission: "CVT",
  fuel: "Gasoline",
  condition: "Pre-owned",
  body: "Sedan",
  exterior: "Not specified",
  interior: "Not specified",
  engine: "2.5L 4-cylinder",
  drivetrain: "FWD",
  vin: "DEMO-APEX-025",
  description: "EPA-listed front-wheel-drive configuration. Demo price and mileage are fictional; factory trim and equipment are not confirmed.",
  features: [],
  images: [
    "https://images.unsplash.com/photo-1517676109075-9a94d44145d1?auto=format&fit=crop&w=1400&q=85"
  ],
  specSource: "https://www.fueleconomy.gov/ws/rest/vehicle/45944"
},

{
  id: "2023-Nissan-Rogue-AWD",
  year: 2023,
  make: "Nissan",
  model: "Rogue",
  trim: "",
  price: 22900,
  mileage: 19000,
  transmission: "CVT",
  fuel: "Gasoline",
  condition: "New",
  body: "SUV",
  exterior: "Not specified",
  interior: "Not specified",
  engine: "1.5L turbocharged 3-cylinder",
  drivetrain: "AWD",
  vin: "DEMO-APEX-026",
  description: "EPA-listed all-wheel-drive configuration. Demo price and mileage are fictional; factory trim and equipment are not confirmed.",
  features: [],
  images: [
    "https://images.unsplash.com/photo-1757922588932-cb0fa4dda952?auto=format&fit=crop&w=1400&q=85"
  ],
  specSource: "https://www.fueleconomy.gov/ws/rest/vehicle/45831"
},

{
  id: "2023-Honda-CR-V-AWD",
  year: 2023,
  make: "Honda",
  model: "CR-V",
  trim: "",
  price: 25900,
  mileage: 17000,
  transmission: "CVT",
  fuel: "Gasoline",
  condition: "New",
  body: "SUV",
  exterior: "Not specified",
  interior: "Not specified",
  engine: "1.5L turbocharged 4-cylinder",
  drivetrain: "AWD",
  vin: "DEMO-APEX-027",
  description: "EPA-listed all-wheel-drive configuration. Demo price and mileage are fictional; factory trim and equipment are not confirmed.",
  features: [],
  images: [
    "https://images.unsplash.com/photo-1606611013016-969c19ba27bb?auto=format&fit=crop&w=1400&q=85"
  ],
  specSource: "https://www.fueleconomy.gov/ws/rest/vehicle/45952"
},

{
  id: "2023-Chevrolet-Trailblazer-AWD",
  year: 2023,
  make: "Chevrolet",
  model: "Trailblazer",
  trim: "",
  price: 19900,
  mileage: 24000,
  transmission: "Automatic",
  fuel: "Gasoline",
  condition: "New",
  body: "SUV",
  exterior: "Not specified",
  interior: "Not specified",
  engine: "1.3L turbocharged 3-cylinder",
  drivetrain: "AWD",
  vin: "DEMO-APEX-028",
  description: "EPA-listed all-wheel-drive configuration. Demo price and mileage are fictional; factory trim and equipment are not confirmed.",
  features: [],
  images: [
    "https://images.unsplash.com/photo-1772155836202-1e6d2ae10239?auto=format&fit=crop&w=1400&q=85"
  ],
  specSource: "https://www.fueleconomy.gov/ws/rest/vehicle/45311"
},

{
  id: "2023-Hyundai-Tucson-Hybrid",
  year: 2023,
  make: "Hyundai",
  model: "Tucson Hybrid",
  trim: "",
  price: 26900,
  mileage: 18000,
  transmission: "Automatic",
  fuel: "Hybrid",
  condition: "New",
  body: "SUV",
  exterior: "Not specified",
  interior: "Not specified",
  engine: "1.6L turbocharged 4-cylinder hybrid",
  drivetrain: "AWD",
  vin: "DEMO-APEX-029",
  description: "EPA-listed all-wheel-drive hybrid configuration. Demo price and mileage are fictional; factory trim and equipment are not confirmed.",
  features: [],
  images: [
    "https://images.unsplash.com/photo-1653813893853-be3e6ecfe061?auto=format&fit=crop&w=1400&q=85"
  ],
  specSource: "https://www.fueleconomy.gov/ws/rest/vehicle/45686"
},

{
  id: "2023-Toyota-Prius",
  year: 2023,
  make: "Toyota",
  model: "Prius",
  trim: "",
  price: 23900,
  mileage: 13000,
  transmission: "CVT",
  fuel: "Hybrid",
  condition: "New",
  body: "Hatchback",
  exterior: "Not specified",
  interior: "Not specified",
  engine: "2.0L 4-cylinder hybrid",
  drivetrain: "FWD",
  vin: "DEMO-APEX-030",
  description: "EPA-listed front-wheel-drive hybrid configuration. Demo price and mileage are fictional; factory trim and equipment are not confirmed.",
  features: [],
  images: [
    "https://images.unsplash.com/photo-1471444928139-48c5bf5173f8?auto=format&fit=crop&w=1400&q=85"
  ],
  specSource: "https://www.fueleconomy.gov/ws/rest/vehicle/46359"
},

{
  id: "2023-Acura-Integra",
  year: 2023,
  make: "Acura",
  model: "Integra",
  trim: "",
  price: 24900,
  mileage: 16000,
  transmission: "CVT",
  fuel: "Gasoline",
  condition: "New",
  body: "Hatchback",
  exterior: "Not specified",
  interior: "Not specified",
  engine: "1.5L turbocharged 4-cylinder",
  drivetrain: "FWD",
  vin: "DEMO-APEX-031",
  description: "EPA-listed front-wheel-drive configuration. Demo price and mileage are fictional; factory trim and equipment are not confirmed.",
  features: [],
  images: [
    "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1400&q=85"
  ],
  specSource: "https://www.fueleconomy.gov/ws/rest/vehicle/45337"
},

{
  id: "2023-Chevrolet-Bolt-EUV",
  year: 2023,
  make: "Chevrolet",
  model: "Bolt EUV",
  trim: "",
  price: 19900,
  mileage: 17000,
  transmission: "Single-Speed",
  fuel: "Electric",
  condition: "New",
  body: "SUV",
  exterior: "Not specified",
  interior: "Not specified",
  engine: "Electric motor",
  drivetrain: "FWD",
  vin: "DEMO-APEX-032",
  description: "EPA-listed front-wheel-drive electric configuration. Demo price and mileage are fictional; factory trim and equipment are not confirmed.",
  features: [],
  images: [
    "https://images.unsplash.com/photo-1783684747614-daa6c19a12be?auto=format&fit=crop&w=1400&q=85"
  ],
  specSource: "https://www.fueleconomy.gov/ws/rest/vehicle/45750"
},

{
  id: "2023-Hyundai-Ioniq-6",
  year: 2023,
  make: "Hyundai",
  model: "Ioniq 6",
  trim: "Standard Range RWD",
  price: 29900,
  mileage: 12000,
  transmission: "Single-Speed",
  fuel: "Electric",
  condition: "New",
  body: "Sedan",
  exterior: "Not specified",
  interior: "Not specified",
  engine: "Electric motor",
  drivetrain: "RWD",
  vin: "DEMO-APEX-033",
  description: "EPA-listed standard-range, rear-wheel-drive electric configuration. Demo price and mileage are fictional; factory equipment is not confirmed.",
  features: [],
  images: [
    "https://images.unsplash.com/photo-1775259928422-779c18e32007?auto=format&fit=crop&w=1400&q=85"
  ],
  specSource: "https://www.fueleconomy.gov/ws/rest/vehicle/46624"
},

{
  id: "2023-Toyota-Corolla",
  year: 2023,
  make: "Toyota",
  model: "Corolla",
  trim: "",
  price: 18900,
  mileage: 25000,
  transmission: "CVT",
  fuel: "Gasoline",
  condition: "New",
  body: "Sedan",
  exterior: "Not specified",
  interior: "Not specified",
  engine: "2.0L 4-cylinder",
  drivetrain: "FWD",
  vin: "DEMO-APEX-034",
  description: "EPA-listed front-wheel-drive configuration. Demo price and mileage are fictional; factory trim and equipment are not confirmed.",
  features: [],
  images: [
    "https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=1400&q=85"
  ],
  specSource: "https://www.fueleconomy.gov/ws/rest/vehicle/45931"
},

{
  id: "2023-Ford-Mustang-GT-Manual",
  year: 2023,
  make: "Ford",
  model: "Mustang",
  trim: "",
  price: 29900,
  mileage: 11000,
  transmission: "Manual",
  fuel: "Gasoline",
  condition: "New",
  body: "Coupe",
  exterior: "Not specified",
  interior: "Not specified",
  engine: "5.0L V8",
  drivetrain: "RWD",
  vin: "DEMO-APEX-035",
  description: "EPA-listed rear-wheel-drive, 5.0L manual configuration. Demo price and mileage are fictional; factory trim and equipment are not confirmed.",
  features: [],
  images: [
    "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1400&q=85"
  ],
  specSource: "https://www.fueleconomy.gov/ws/rest/vehicle/46336"
},

{
  id: "2023-Kia-Soul",
  year: 2023,
  make: "Kia",
  model: "Soul",
  trim: "",
  price: 16900,
  mileage: 27000,
  transmission: "CVT",
  fuel: "Gasoline",
  condition: "Pre-owned",
  body: "Hatchback",
  exterior: "Not specified",
  interior: "Not specified",
  engine: "2.0L 4-cylinder",
  drivetrain: "FWD",
  vin: "DEMO-APEX-036",
  description: "EPA-listed front-wheel-drive configuration. Demo price and mileage are fictional; factory trim and equipment are not confirmed.",
  features: [],
  images: [
    "https://images.unsplash.com/photo-1567808291548-fc3ee04dbcf0?auto=format&fit=crop&w=1400&q=85"
  ],
  specSource: "https://www.fueleconomy.gov/ws/rest/vehicle/45302"
},

{
  id: "2023-Subaru-Forester-AWD",
  year: 2023,
  make: "Subaru",
  model: "Forester",
  trim: "",
  price: 23900,
  mileage: 23000,
  transmission: "CVT",
  fuel: "Gasoline",
  condition: "New",
  body: "SUV",
  exterior: "Not specified",
  interior: "Not specified",
  engine: "2.5L 4-cylinder",
  drivetrain: "AWD",
  vin: "DEMO-APEX-037",
  description: "EPA-listed all-wheel-drive configuration. Demo price and mileage are fictional; factory trim and equipment are not confirmed.",
  features: [],
  images: [
    "https://images.unsplash.com/photo-1692600681037-547f598a1b38?auto=format&fit=crop&w=1400&q=85"
  ],
  specSource: "https://www.fueleconomy.gov/ws/rest/vehicle/45838"
},

{
  id: "2022-Chevrolet-Blazer-RS",
  year: 2022,
  make: "Chevrolet",
  model: "Blazer",
  trim: "RS",
  price: 33900,
  mileage: 24300,
  transmission: "Automatic",
  fuel: "Gasoline",
  condition: "Pre-owned",
  body: "SUV",
  exterior: "Cherry Red Tintcoat",
  interior: "Jet Black",
  engine: "3.6L V6",
  drivetrain: "AWD",
  vin: "DEMO-APEX-038",
  description: "Bold, sporty, and comfortable, this Blazer RS combines aggressive styling with smooth V6 performance. Its spacious cabin, modern technology, and confident all-wheel-drive capability make it an excellent everyday SUV.",
  features: ["All-wheel drive", "3.6L V6 engine", "Heated front seats", "Wireless Apple CarPlay", "Bose premium audio", "Power liftgate"],
  images: [
    "https://images.unsplash.com/photo-1705624843697-4461f9dce482?auto=format&fit=crop&w=1400&q=85"
  ]
},

{
  id: "2022-Nissan-Frontier-PRO-4X",
  year: 2022,
  make: "Nissan",
  model: "Frontier",
  trim: "PRO-4X",
  price: 35900,
  mileage: 22100,
  transmission: "Automatic",
  fuel: "Gasoline",
  condition: "Pre-owned",
  body: "Pickup Truck",
  exterior: "Baja Storm",
  interior: "Charcoal",
  engine: "3.8L V6",
  drivetrain: "4WD",
  vin: "DEMO-APEX-039",
  description: "Rugged, capable, and ready for adventure, this Frontier PRO-4X combines strong V6 performance with off-road-focused equipment. Its durable design and comfortable interior make it equally useful for everyday driving and outdoor exploration.",
  features: ["Four-wheel drive", "Bilstein off-road shocks", "Electronic locking rear differential", "All-terrain tires", "Heated front seats", "Around View Monitor"],
  images: [
    "https://images.unsplash.com/photo-1758944966741-fc79410be873?auto=format&fit=crop&w=1400&q=85"
  ]
},

{
  id: "2022-Hyundai-Santa-Fe-Hybrid-Limited",
  year: 2022,
  make: "Hyundai",
  model: "Santa Fe Hybrid",
  trim: "Limited",
  price: 32900,
  mileage: 19800,
  transmission: "Automatic",
  fuel: "Hybrid",
  condition: "Pre-owned",
  body: "SUV",
  exterior: "Calypso Red",
  interior: "Black",
  engine: "1.6L Turbocharged Hybrid I4",
  drivetrain: "AWD",
  vin: "DEMO-APEX-040",
  description: "Efficient, refined, and comfortable, this Santa Fe Hybrid Limited combines turbocharged hybrid performance with a premium interior. Its advanced technology, spacious seating, and all-wheel-drive capability make it a practical choice for everyday travel.",
  features: ["Hybrid powertrain", "All-wheel drive", "Panoramic sunroof", "Heated and ventilated front seats", "Surround View Monitor", "Bose premium audio"],
  images: [
    "https://images.unsplash.com/photo-1598248691267-4a62dfdfd8a8?auto=format&fit=crop&w=1400&q=85"
  ]
}
];