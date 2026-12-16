import {
  ComparisonItem,
  DashboardData,
  DiseasePrediction,
  EducationalResource,
  FarmerCrop,
  FarmingActivity,
  NotificationItem,
  OrganicAlternative,
  Pesticide,
  RegionalAdvisory,
  User,
  WeatherData,
} from '../types';

const MOCK_STORAGE_KEY = 'krishirakshak_mock_state_v1';

interface MockNotification extends NotificationItem {
  user_id: number;
}

interface MockDisease extends DiseasePrediction {
  user_id: number | null;
}

interface MockState {
  activeUserId: number;
  users: User[];
  crops: FarmerCrop[];
  activities: FarmingActivity[];
  notifications: MockNotification[];
  diagnoses: MockDisease[];
  nextId: number;
}

export const MOCK_PESTICIDES: Pesticide[] = [
  {
    id: 1,
    brand_name: 'Chlorantraniliprole 18.5% SC (Coragen)',
    technical_name: 'Chlorantraniliprole 18.5% SC',
    chemical_family: 'Anthranilic diamide',
    category: 'Insecticide',
    registered_crops: 'Rice, Cotton, Sugarcane, Tomato, Cabbage, Chilli',
    target_pests: 'Stem Borer, Leaf Folder, American Bollworm, Diamond Back Moth, Fruit Borer',
    label_dosage: '60 ml per acre (150 ml/ha)',
    dilution_ratio: '0.3 ml to 0.4 ml per Litre of water',
    application_guidance:
      'Foliar spray at early vegetative stage upon egg hatch or initial pest sighting. Ensure uniform coverage with high volume knapsack sprayer.',
    safety_precautions:
      'Avoid spraying during peak bee foraging hours. Do not spray against the wind. Store locked away from food and animal feed.',
    ppe_required:
      'Chemical resistant gloves, goggles, face shield/mask, full-sleeve apron and rubber boots.',
    pre_harvest_interval_days: 14,
    toxicity_band: 'Green',
    environmental_hazard:
      'Relatively low toxicity to beneficial insects, but toxic to aquatic invertebrates if sprayed near water bodies.',
    source_reference: 'Central Insecticides Board & Registration Committee (CIBRC), Govt of India',
  },
  {
    id: 2,
    brand_name: 'Mancozeb 75% WP (Dithane M-45)',
    technical_name: 'Mancozeb 75% WP',
    chemical_family: 'Dithiocarbamate',
    category: 'Fungicide',
    registered_crops: 'Potato, Tomato, Wheat, Groundnut, Paddy, Apple, Grapes',
    target_pests: 'Late Blight, Early Blight, Brown Rust, Tikka Leaf Spot, Blast',
    label_dosage: '600-800 g per acre (1.5 - 2.0 kg/ha)',
    dilution_ratio: '2.0 g to 2.5 g per Litre of water',
    application_guidance:
      'Preventive foliar spray before onset of cloudy/humid conditions favoring fungal spore germination. Repeat at 7-10 days interval if infection persists.',
    safety_precautions:
      'Wash skin thoroughly with soap and water after application. Do not inhale dust or spray mist. Avoid contact with eyes.',
    ppe_required: 'N95 particulate respirator mask, rubber gloves, protective glasses, boots.',
    pre_harvest_interval_days: 7,
    toxicity_band: 'Blue',
    environmental_hazard: 'Toxic to fish and aquatic fauna. Do not contaminate irrigation drains or ponds.',
    source_reference: 'CIBRC & ICAR-Directorate of Plant Protection, Quarantine and Storage (DPPQS)',
  },
  {
    id: 3,
    brand_name: 'Imidacloprid 17.8% SL (Confidor)',
    technical_name: 'Imidacloprid 17.8% SL',
    chemical_family: 'Neonicotinoid',
    category: 'Insecticide',
    registered_crops: 'Cotton, Paddy, Chilli, Sugarcane, Mango, Okra',
    target_pests: 'Aphids, Jassids, Thrips, Brown Plant Hopper (BPH), Whitefly, Termites',
    label_dosage: '40-50 ml per acre',
    dilution_ratio: '0.25 ml to 0.3 ml per Litre of water',
    application_guidance:
      'Systemic foliar spray for sucking pests when pest population exceeds economic threshold level (ETL). Also used as seedling dip.',
    safety_precautions:
      'Strictly do NOT apply during crop flowering to prevent pollinator/honeybee poisoning. Never tank mix with strong alkaline chemicals.',
    ppe_required: 'Nitrile gloves, protective glasses, organic vapor face mask, full overalls.',
    pre_harvest_interval_days: 21,
    toxicity_band: 'Yellow',
    environmental_hazard: 'Highly toxic to bees and pollinators. Persistent in soil. High leaching potential.',
    source_reference: 'CIBRC & ICAR Integrated Pest Management Portal',
  },
  {
    id: 4,
    brand_name: 'Emamectin Benzoate 5% SG (Proclaim)',
    technical_name: 'Emamectin Benzoate 5% SG',
    chemical_family: 'Avermectin (Microbial origin)',
    category: 'Insecticide',
    registered_crops: 'Cotton, Tomato, Okra, Cabbage, Chilli, Gram',
    target_pests: 'Helicoverpa armigera (Bollworm/Fruit Borer), Diamond Back Moth, Pod Borer, Spodoptera',
    label_dosage: '80-100 g per acre',
    dilution_ratio: '0.5 g per Litre of water',
    application_guidance:
      'Spray during evening hours when caterpillars become active. Penetrates leaf tissues via translaminar action within hours.',
    safety_precautions: 'Keep livestock away from treated area for at least 3 days. Do not breathe spray cloud.',
    ppe_required: 'Protective face shield, rubber gloves, long trousers, protective boots.',
    pre_harvest_interval_days: 3,
    toxicity_band: 'Blue',
    environmental_hazard: 'Toxic to bees directly exposed to spray, moderate aquatic toxicity.',
    source_reference: 'CIBRC Approved Product Schedule',
  },
  {
    id: 5,
    brand_name: 'Azoxystrobin 18.2% + Difenoconazole 11.4% SC (Amistar Top)',
    technical_name: 'Azoxystrobin + Difenoconazole SC',
    chemical_family: 'Strobilurin + Triazole',
    category: 'Fungicide',
    registered_crops: 'Rice, Tomato, Chilli, Maize, Wheat',
    target_pests: 'Sheath Blight, Blast, Anthracnose, Powdery Mildew, Leaf Spot',
    label_dosage: '200 ml per acre',
    dilution_ratio: '1.0 ml per Litre of water',
    application_guidance:
      'Dual action systemic fungicide offering both preventive and curative control. Apply at the very first appearance of lesions.',
    safety_precautions:
      'Do not exceed recommended dose to avoid fungal resistance development. Alternate with multisite fungicides like Mancozeb or Copper.',
    ppe_required: 'Chemical goggles, nitrile gloves, full coverall, waterproof boots.',
    pre_harvest_interval_days: 10,
    toxicity_band: 'Blue',
    environmental_hazard: 'Very toxic to aquatic life with long-lasting effects. Keep away from water channels.',
    source_reference: 'CIBRC Registered Fungicide Matrix',
  },
  {
    id: 6,
    brand_name: 'Copper Oxychloride 50% WP (Blitox)',
    technical_name: 'Copper Oxychloride 50% WP',
    chemical_family: 'Inorganic Copper',
    category: 'Fungicide',
    registered_crops: 'Potato, Tomato, Citrus, Coffee, Tea, Cardamom, Grapes',
    target_pests: 'Bacterial Blight, Downy Mildew, Rust, Citrus Canker, Black Rot',
    label_dosage: '1.0 kg per acre',
    dilution_ratio: '2.5 g to 3.0 g per Litre of water',
    application_guidance:
      'Broad-spectrum contact bactericide and fungicide. Maintain thorough coverage on both upper and lower leaf surfaces.',
    safety_precautions:
      'Wear dust mask when opening packets and mixing. Avoid skin contact as copper salts can cause severe irritation.',
    ppe_required: 'Dust mask, rubber gloves, apron, protective goggles.',
    pre_harvest_interval_days: 5,
    toxicity_band: 'Blue',
    environmental_hazard: 'Can accumulate in topsoil with excessive continuous use. Toxic to aquatic organisms.',
    source_reference: 'ICAR-Central Potato Research Institute (CPRI) Guidelines',
  },
  {
    id: 7,
    brand_name: 'Thiamethoxam 25% WG (Actara)',
    technical_name: 'Thiamethoxam 25% WG',
    chemical_family: 'Neonicotinoid',
    category: 'Insecticide',
    registered_crops: 'Rice, Cotton, Mustard, Wheat, Tomato, Mango',
    target_pests: 'Stem Borer, Green Leaf Hopper, Whitefly, Mustard Aphid, Mosquito Bug',
    label_dosage: '40-80 g per acre',
    dilution_ratio: '0.3 g to 0.5 g per Litre of water',
    application_guidance: 'Fast acting broad-spectrum systemic insecticide. Rapidly taken up by plant roots and foliage.',
    safety_precautions: 'Prohibited near flowering beehives. Do not spray during windy conditions.',
    ppe_required: 'Nitrile gloves, face mask, eye protection.',
    pre_harvest_interval_days: 14,
    toxicity_band: 'Yellow',
    environmental_hazard: 'High threat to pollinating insect colonies. Regulated usage.',
    source_reference: 'CIBRC Pest Management Gazette',
  },
  {
    id: 8,
    brand_name: 'Pendimethalin 30% EC (Stomp)',
    technical_name: 'Pendimethalin 30% EC',
    chemical_family: 'Dinitroaniline',
    category: 'Herbicide',
    registered_crops: 'Cotton, Soybean, Groundnut, Wheat, Tomato, Chilli, Onion',
    target_pests: 'Annual Grasses, Broadleaf Weeds (Echinochloa, Amaranthus, Trianthema)',
    label_dosage: '1.0 to 1.3 Litres per acre',
    dilution_ratio: '5.0 ml per Litre of water (in 200 L spray volume)',
    application_guidance:
      'Pre-emergence soil surface spray within 48 hours of sowing or before transplanting. Soil must have adequate moisture for thin herbicide film formation.',
    safety_precautions: 'Do not disturb treated soil crust after spraying. Avoid drift onto germinating sensitive seedlings.',
    ppe_required: 'Nitrile gloves, protective goggles, particulate mask, rubber boots.',
    pre_harvest_interval_days: 45,
    toxicity_band: 'Blue',
    environmental_hazard: 'Toxic to fish and aquatic organisms. Do not contaminate irrigation canals.',
    source_reference: 'CIBRC Approved Herbicide Schedule',
  },
  {
    id: 9,
    brand_name: 'Bispyribac Sodium 10% SC (Nominee Gold)',
    technical_name: 'Bispyribac Sodium 10% SC',
    chemical_family: 'Pyrimidinylthiobenzoate',
    category: 'Herbicide',
    registered_crops: 'Rice (Paddy - Direct Seeded & Transplanted)',
    target_pests: 'Barnyard Grass (Echinochloa crus-galli), Sedges (Cyperus spp.), Broadleaf Paddy Weeds',
    label_dosage: '80 to 100 ml per acre',
    dilution_ratio: '0.5 ml per Litre of water',
    application_guidance:
      'Early post-emergence foliar spray at 15-20 days after transplanting/sowing when weeds are at 2-4 leaf stage. Drain standing water before spraying and re-flood after 48 hours.',
    safety_precautions: 'Use flat-fan nozzle only. Never tank-mix with organophosphate insecticides.',
    ppe_required: 'Chemical-resistant gloves, face mask, full-sleeve apron, boots.',
    pre_harvest_interval_days: 30,
    toxicity_band: 'Blue',
    environmental_hazard: 'Low mammalian toxicity; keep out of fish-rearing paddy bunds for 72 hours.',
    source_reference: 'ICAR-Directorate of Weed Research (DWR), Jabalpur & CIBRC',
  },
  {
    id: 10,
    brand_name: 'Carbendazim 12% + Mancozeb 63% WP (Saaf)',
    technical_name: 'Carbendazim + Mancozeb 75% WP',
    chemical_family: 'Benzimidazole + Dithiocarbamate',
    category: 'Fungicide',
    registered_crops: 'Potato, Tomato, Groundnut, Paddy, Chilli, Grapes',
    target_pests: 'Leaf Spot, Early Blight, Anthracnose, Blast, Collar Rot, Tikka Disease',
    label_dosage: '400-500 g per acre',
    dilution_ratio: '2.0 g per Litre of water',
    application_guidance:
      'Dual systemic and contact fungicide. Also effective as seed treatment @ 2 g/kg seed before sowing to prevent soil-borne damping off.',
    safety_precautions: 'Avoid inhalation of wettable powder dust while mixing. Do not mix with alkaline Bordeaux or lime sulphur.',
    ppe_required: 'Dust respirator mask, nitrile gloves, goggles, full-length clothing.',
    pre_harvest_interval_days: 10,
    toxicity_band: 'Green',
    environmental_hazard: 'Moderate aquatic toxicity; avoid spraying immediately prior to heavy monsoon runoff.',
    source_reference: 'CIBRC Fungicide Registration Dossier',
  },
];

export const MOCK_ORGANIC_ALTERNATIVES: OrganicAlternative[] = [
  {
    id: 1,
    name: 'Neem Oil 10,000 ppm (Azadirachtin)',
    category: 'Botanical Extract',
    target_pests: 'Aphids, Whiteflies, Thrips, Leafminers, Early Stage Caterpillars, Spider Mites',
    suitable_crops: 'All Vegetables, Pulses, Paddy, Cotton, Fruits, Spices',
    preparation_method:
      'Cold-pressed pure neem kernel oil standardized to 1% Azadirachtin. Emulsify 5 ml of neem oil with 1 ml of mild liquid soap or Khadi soap solution per litre of water to ensure smooth dispersion without oil separation.',
    application_method:
      'Foliar spray early in the morning (6-8 AM) or late afternoon (4-6 PM). Azadirachtin acts as an anti-feedant, repellent, and insect growth regulator (IGR). Apply every 7-10 days as a preventive barrier.',
    benefits:
      'Completely eco-friendly, zero toxic chemical residues, safe for earthworms and non-target beneficial predators like ladybugs and lacewings. No pre-harvest interval needed.',
    limitations:
      'Slow knockdown compared to synthetic poisons; acts within 48-72 hours by disrupting moulting and feeding. Requires reapplication after rainfall.',
    cost_level: 'Low',
    source_reference: 'National Centre of Organic and Natural Farming (NCNF) & ICAR-IIPR',
  },
  {
    id: 2,
    name: 'Jeevamrutha (Bio-Enhancer & Soil Inoculant)',
    category: 'Soil Health & Bio-Stimulant',
    target_pests: 'Soil-borne fungal pathogens (Fusarium, Rhizoctonia, Pythium), Root Rot, Seedling Damping-off',
    suitable_crops: 'All Agricultural and Horticultural Crops, Cereals, Pulses, Plantation Crops',
    preparation_method:
      'Mix 10 kg native cow dung, 10 litres cow urine, 2 kg jaggery, 2 kg gram/pulse flour (besan), and a handful of fertile virgin soil from a banyan tree or field bund into 200 litres of water in a shade barrel. Stir clockwise twice daily for 4-5 days to ferment.',
    application_method:
      'Apply 200 litres per acre through irrigation water, drip system, or soil drenching around plant root zone twice a month. Can also be filtered through muslin cloth and sprayed at 10% dilution on foliage.',
    benefits:
      'Multiplies billions of beneficial soil microorganisms, activates earthworm activity, converts insoluble minerals into plant-absorbable forms, suppresses soil pathogens.',
    limitations: 'Must be used within 7-10 days of fermentation. Labor required for batch preparation.',
    cost_level: 'Very Low',
    source_reference: 'National Centre for Organic Farming (NCOF) Technical Bulletin & Subhash Palekar Natural Farming',
  },
  {
    id: 3,
    name: 'Trichoderma viride 1.5% WP (Bio-Fungicide)',
    category: 'Bio-pesticide',
    target_pests: 'Root Rot, Collar Rot, Stem Rot, Wilt, Damping Off, Blight (Fusarium, Pythium, Sclerotium)',
    suitable_crops: 'Tomato, Potato, Chilli, Pulses, Cotton, Groundnut, Ginger, Turmeric',
    preparation_method:
      'Formulated antagonistic fungal spore culture (CFU 2x10^6 /g minimum). Mix 1 kg Trichoderma with 100 kg well-decomposed Farm Yard Manure (FYM), cover with wet gunny bag in shade for 7 days to enrich spores.',
    application_method:
      'Seed treatment (10 g/kg seed), seedling root dip (100 g in 10 L water), or broadcast the enriched FYM into soil before sowing or near plant bases during inter-cultivation.',
    benefits:
      'Parasitizes pathogenic fungi through mycoparasitism and secretion of chitinase enzymes. Stimulates root growth and induced systemic resistance (ISR). Permanent soil establishment.',
    limitations:
      'Do NOT apply chemical fungicides or copper-based sprays within 10 days before or after application. Sensitive to extreme soil dryness.',
    cost_level: 'Low',
    source_reference: 'ICAR-Indian Institute of Horticultural Research (IIHR), Bengaluru',
  },
  {
    id: 4,
    name: 'Beauveria bassiana 1.15% WP (Entomopathogenic Fungus)',
    category: 'Bio-pesticide',
    target_pests: 'Whiteflies, Mealybugs, Thrips, Stem Borer, Cutworms, Helicoverpa caterpillars, Weevils',
    suitable_crops: 'Cotton, Rice, Sugarcane, Tomato, Brinjal, Cabbage, Chilli, Papaya',
    preparation_method:
      'Mix 5 g of commercial Beauveria bassiana powder per litre of clean water. Add 0.5 ml of mild surfactant or milk to enhance spore stickiness on pest cuticle.',
    application_method:
      'Spray in high humidity or evening hours. Fungal spores attach to the insect cuticle, germinate, penetrate the insect body, and kill the host within 3 to 5 days, producing white muscardine symptom.',
    benefits:
      'Self-perpetuating in the field through secondary spore cycles. Target-specific with zero risk of chemical poisoning for farm workers.',
    limitations: 'Requires relative humidity above 70% and temperatures below 32°C for optimal spore germination.',
    cost_level: 'Low',
    source_reference: 'ICAR-National Bureau of Agricultural Insect Resources (NBAIR), Bengaluru',
  },
  {
    id: 5,
    name: 'Yellow & Blue Sticky Traps + Pheromone Traps',
    category: 'Physical & Cultural Control',
    target_pests:
      'Yellow Traps: Whiteflies, Aphids, Leafminers. Blue Traps: Thrips. Pheromone Traps: Fruit Borer, Fall Armyworm, Leaf Folder',
    suitable_crops: 'Tomato, Chilli, Cotton, Maize, Rice, Brinjal, Capsicum, Cucurbits',
    preparation_method:
      'Yellow and blue PVC / plastic sheets (15x30 cm) coated with non-drying entomological glue or castor oil. Funnel/Delta pheromone lures impregnated with species-specific female sex pheromone septa.',
    application_method:
      'Install 15-20 sticky traps per acre at 1 foot above crop canopy. Install 5-8 pheromone traps per acre for ETL monitoring and 12-15 traps for mass trapping of male moths.',
    benefits:
      '24/7 continuous pest catch without chemical input. Provides early warning alert for pest influx before severe crop damage occurs.',
    limitations:
      'Traps only flying adults; does not directly kill subterranean larvae or eggs. Sticky sheets need replacing when dust/insects cover 70% surface.',
    cost_level: 'Very Low',
    source_reference: 'ICAR Integrated Pest Management (IPM) Technical Handbook',
  },
  {
    id: 6,
    name: 'Dashaparni Kashayam (10-Leaf Botanical Decoction)',
    category: 'Botanical Extract',
    target_pests: 'Chewing and Sucking Pests, Leaf Folders, Caterpillars, Stem Borers, Fungal Mildews',
    suitable_crops: 'Rice, Wheat, Pulses, Vegetables, Cotton, Spices',
    preparation_method:
      'Crush 2 kg leaves each of Neem, Karanja, Custard apple, Papaya, Castor, Datura, Calotropis (Arka), Guava, Lantana, and Pomegranate. Ferment with 20 L cow urine and 2 kg cow dung in 200 L water for 30-40 days.',
    application_method:
      'Filter the liquid extract and spray at 2-3% dilution (200-300 ml in 10 L water) across foliage every 15 days.',
    benefits:
      'Combines diverse alkaloids (azadirachtin, pongamol, ricinine, calotropin) delivering potent anti-feedant and repellent action. Pests cannot develop resistance.',
    limitations: 'Preparation takes 30 days fermentation; needs planned batching.',
    cost_level: 'Very Low',
    source_reference: 'NCOF Organic Farming Package of Practices',
  },
  {
    id: 7,
    name: 'Panchagavya (Organic Growth Promoter & Immunity Booster)',
    category: 'Bio-Stimulant & Organic Defense',
    target_pests: 'Increases plant systemic immunity against bacterial and viral infections; repels piercing pests',
    suitable_crops: 'All Vegetables, Paddy, Banana, Mango, Spices, Flowers',
    preparation_method:
      'Combine five cow products: 5 kg cow dung, 3 litres cow urine, 2 litres cow milk, 2 litres cow curd, and 1 kg ghee. Add 3 litres tender coconut water, 1 kg jaggery, and 12 ripe bananas. Ferment for 21 days with daily stirring.',
    application_method: 'Foliar spray at 3% concentration (30 ml per litre of water) at vegetative, flowering, and fruit-set stages.',
    benefits:
      'Contains auxins, gibberellins, lactic acid bacteria, and actinomycetes. Dramatically improves chlorophyll content, fruit size, aroma, and shelf-life.',
    limitations: 'Must be strained carefully to avoid clogging spray nozzles. Odor during spraying.',
    cost_level: 'Low',
    source_reference: 'Tamil Nadu Agricultural University (TNAU) Organic Agronomy Division',
  },
  {
    id: 8,
    name: 'Pseudomonas fluorescens 1.0% WP (Bio-Bactericide)',
    category: 'Bio-pesticide',
    target_pests: 'Bacterial Leaf Blight, Rice Blast, Sheath Blight, Fusarium Wilt, Damping-off',
    suitable_crops: 'Rice (Paddy), Tomato, Chilli, Banana, Groundnut, Ragi, Pulses',
    preparation_method:
      'Standardized talc-based antagonistic rhizobacteria formulation (2x10^8 CFU/g). Mix 10 g/L water for foliar spraying or 1 kg with 50 kg well-rotted FYM/vermicompost for soil application.',
    application_method:
      'Seed treatment @ 10 g/kg seed, seedling root dip for 30 minutes before transplanting, or foliar spray during early morning/evening.',
    benefits:
      'Produces siderophores and antibiotics (phenazine, DAPG) that outcompete bacterial & fungal pathogens while solubilizing soil phosphorus.',
    limitations: 'Keep out of direct sunlight during storage; do not tank-mix with copper fungicides or antibiotics.',
    cost_level: 'Low',
    source_reference: 'ICAR-NBAIR & Tamil Nadu Agricultural University (TNAU)',
  },
  {
    id: 9,
    name: 'Agniastra (5-Ingredient Botanical Pest Repellent)',
    category: 'Botanical Extract',
    target_pests: 'Fruit Borer, Stem Borer, Leaf Roller, Mealybugs, Pod Borer, Large Caterpillars',
    suitable_crops: 'Tomato, Chilli, Cotton, Red Gram, Maize, Brinjal',
    preparation_method:
      'Boil 10 L native cow urine with 1 kg crushed tobacco leaves, 500 g crushed green chilli, 500 g crushed garlic, and 5 kg crushed neem leaves in a clay or steel vessel until volume reduces to half. Cool for 48 hours and filter.',
    application_method:
      'Dilute 2.5 to 3 L of filtered Agniastra in 100 L water (2.5-3%) and spray thoroughly over crop foliage during evening hours.',
    benefits:
      'Rapid knockdown against stubborn borers and large larvae without synthetic organophosphate residues. Made entirely from local farm inputs.',
    limitations: 'Strong pungent odor; wear eye protection and mask while boiling and spraying.',
    cost_level: 'Very Low',
    source_reference: 'Subhash Palekar Natural Farming (SPNF) & NCOF Technical Manual',
  },
];

export const MOCK_COMPARISONS: ComparisonItem[] = [
  {
    id: 'tomato-blight',
    crop: 'Tomato',
    pest_disease: 'Early & Late Blight (Alternaria / Phytophthora)',
    scenario: 'Foliar fungal and oomycete blight attacking foliage and stems during humid monsoon spells.',
    chemical: {
      title: 'Synthetic Fungicides (Mancozeb 75% WP + Cymoxanil)',
      cost: '₹800 - ₹1,200 per acre per application',
      effectiveness: 'High immediate knock-down (90-95% spore inhibition within 24 hours)',
      safety_precautions: 'Strict PPE: respirators, nitrile gloves, skin coverage. High inhalation risk.',
      environmental_considerations: 'Moderately toxic to aquatic invertebrates; chemical residue persists 7-14 days.',
      availability: 'Widely available at all rural retail agro-dealers',
      application_complexity: 'Moderate: requires accurate tank measuring and calibrated pressure nozzles',
      pre_harvest_interval: '7 to 14 days waiting period before picking',
      suitability: 'Best for emergency outbreak rescue when infection exceeds 20% leaf area',
    },
    organic: {
      title: 'Bio-Agents & Copper (Trichoderma viride + Copper Oxychloride)',
      cost: '₹350 - ₹500 per acre per application (60% lower cost)',
      effectiveness: 'Moderate to High preventive control (75-85% reduction if applied prophylactically)',
      safety_precautions: 'Minimal PPE: basic dust mask and gloves. Non-toxic to human operators.',
      environmental_considerations: 'Safe for soil organisms, earthworms, and pollinating bees. Zero toxic runoff.',
      availability: 'Available through KVKs, organic certifiers, and biological input manufacturers',
      application_complexity: 'Easy: can be mixed with organic compost or sprayed with standard backpack sprayer',
      pre_harvest_interval: 'Zero days (harvest safe immediately after drying)',
      suitability: 'Best for sustainable seasonal prevention and low-toxicity organic export crops',
    },
  },
  {
    id: 'cotton-bollworm',
    crop: 'Cotton',
    pest_disease: 'American Bollworm & Spodoptera Caterpillars',
    scenario: 'Larvae boring into squares, flowers, and developing bolls causing heavy yield loss.',
    chemical: {
      title: 'Chlorantraniliprole 18.5% SC / Emamectin Benzoate 5% SG',
      cost: '₹1,100 - ₹1,500 per acre per spray',
      effectiveness: 'Very High (rapid feeding cessation within 2 hours, 95% mortality)',
      safety_precautions: 'Full protective gear required. Keep livestock away from field for 3 days.',
      environmental_considerations: 'Toxic to aquatic life if drained; risks pest resistance over repeated cycles.',
      availability: 'High in all major cotton growing districts',
      application_complexity: 'Low to Moderate',
      pre_harvest_interval: '14 days',
      suitability: 'Effective for severe larval infestation exceeding Economic Threshold Level (ETL)',
    },
    organic: {
      title: 'Pheromone Traps + Bacillus thuringiensis (Bt) + Neem Oil',
      cost: '₹400 - ₹650 per acre (traps + bio-spray)',
      effectiveness: 'High preventive & early larval control (80-88% reduction in egg laying)',
      safety_precautions: 'Completely non-hazardous to operators and animals.',
      environmental_considerations: 'Preserves predatory spiders, Chrysoperla, and parasitic Trichogramma wasps.',
      availability: 'Moderately high via State Agriculture Departments and IPM centers',
      application_complexity: 'Requires routine monitoring: checking pheromone lures every 15-20 days',
      pre_harvest_interval: '0 days',
      suitability: 'Superior long-term ecological balance; prevents chemical resistance resurgence',
    },
  },
  {
    id: 'chilli-thrips',
    crop: 'Chilli',
    pest_disease: 'Thrips (Scirtothrips dorsalis) & Mites',
    scenario: 'Sucking pests rasping foliage, causing severe leaf curling and flower bud drop.',
    chemical: {
      title: 'Fipronil 5% SC / Spinetoram 11.7% SC',
      cost: '₹950 - ₹1,400 per acre',
      effectiveness: 'High contact and systemic eradication (88-92%)',
      safety_precautions: 'Prohibited near bee colonies. Face shield and chemical overalls required.',
      environmental_considerations: 'Detrimental to beneficial honeybees; can trigger mite resurgence.',
      availability: 'Readily available',
      application_complexity: 'Moderate',
      pre_harvest_interval: '10 to 15 days',
      suitability: 'Rapid knockdown for severe thrips flare-ups during hot dry spells',
    },
    organic: {
      title: 'Blue Sticky Traps + Beauveria bassiana + Dashaparni Kashayam',
      cost: '₹380 - ₹600 per acre',
      effectiveness: 'Good (75-82% population suppression through continuous fungal infection)',
      safety_precautions: 'Non-toxic, safe handling.',
      environmental_considerations: 'Zero toxic residue on green chillies. Safe for natural insect predators.',
      availability: 'Available through organic input producers & farm cooperatives',
      application_complexity: 'Requires installation of 30 blue traps per acre + evening spraying',
      pre_harvest_interval: '0 days',
      suitability: 'Ideal for clean chemical-free vegetable production and safe continuous harvesting',
    },
  },
  {
    id: 'rice-blast',
    crop: 'Rice (Paddy)',
    pest_disease: 'Blast (Magnaporthe oryzae) & Stem Borer',
    scenario: 'Spindle lesions on foliage and neck blast causing white ears at grain filling.',
    chemical: {
      title: 'Tricyclazole 75% WP + Cartap Hydrochloride 4G',
      cost: '₹900 - ₹1,350 per acre',
      effectiveness: 'Very High systemic preventative protection (92-96%)',
      safety_precautions: 'Chemical rubber gloves and eye protection. Do not apply near fish ponds.',
      environmental_considerations: 'Significant leaching potential in standing paddy water.',
      availability: 'Very high across all paddy belt dealers',
      application_complexity: 'Moderate: requires high water volume (200 L/acre)',
      pre_harvest_interval: '21 days',
      suitability: 'Recommended during sudden neck blast outbreaks in high-yielding varieties',
    },
    organic: {
      title: 'Pseudomonas fluorescens + Cow Urine Spray + Balanced Nitrogen',
      cost: '₹300 - ₹450 per acre',
      effectiveness: 'High (80-85% disease restriction via systemic induced resistance)',
      safety_precautions: 'Zero hazard to humans and cattle.',
      environmental_considerations: 'Enhances aquatic microbial diversity in paddy ecosystems.',
      availability: 'Widely supplied through Krishi Vigyan Kendras and RSKs',
      application_complexity: 'Low: easily mixed in water with organic cow urine',
      pre_harvest_interval: '0 days',
      suitability: 'Optimal for organic basmati and indigenous heritage rice varieties',
    },
  },
  {
    id: 'potato-late-blight',
    crop: 'Potato',
    pest_disease: 'Late Blight (Phytophthora infestans)',
    scenario: 'Rapidly spreading water-soaked foliar lesions during cool, foggy winter mornings.',
    chemical: {
      title: 'Cymoxanil 8% + Mancozeb 64% WP / Metalaxyl-M + Mancozeb',
      cost: '₹1,050 - ₹1,450 per acre per spray',
      effectiveness: 'Very High curative & antisporulant action (92-95%)',
      safety_precautions: 'Full coverall, particulate mask, chemical goggles and gloves required.',
      environmental_considerations: 'Toxic to aquatic organisms; avoid spraying before heavy rain.',
      availability: 'Widely stocked across potato belts (UP, Punjab, West Bengal)',
      application_complexity: 'Moderate: needs strict 7-day spray rotation to avoid resistance',
      pre_harvest_interval: '7 to 14 days',
      suitability: 'Necessary during sudden epiphytotic foggy outbreaks (>15% incidence)',
    },
    organic: {
      title: 'Copper Oxychloride 50% WP + Trichoderma-Enriched FYM',
      cost: '₹420 - ₹620 per acre',
      effectiveness: 'Good preventive barrier protection (78-84% when started before fog onset)',
      safety_precautions: 'Basic dust mask and gloves during powder mixing.',
      environmental_considerations: 'Permitted under NPOP/OMRI organic standards when copper limits respected.',
      availability: 'Readily available at agricultural cooperatives & KVKs',
      application_complexity: 'Easy: apply uniformly on upper and lower leaves every 7-10 days',
      pre_harvest_interval: '5 days',
      suitability: 'Ideal for preventive management in certified organic seed and table potato plots',
    },
  },
  {
    id: 'wheat-yellow-rust',
    crop: 'Wheat',
    pest_disease: 'Yellow (Stripe) Rust (Puccinia striiformis)',
    scenario: 'Linear yellow powdery pustules on flag leaves threatening grain filling in Rabi wheat.',
    chemical: {
      title: 'Propiconazole 25% EC (Tilt) / Tebuconazole 25.9% EC',
      cost: '₹650 - ₹900 per acre',
      effectiveness: 'Very High systemic eradication (94-97%)',
      safety_precautions: 'Wear nitrile gloves, organic vapor mask, and eye shield.',
      environmental_considerations: 'Moderate aquatic hazard; prevent drift into adjacent mustard or fodder crops.',
      availability: 'High across northern wheat-growing states',
      application_complexity: 'Low to Moderate',
      pre_harvest_interval: '20 to 25 days',
      suitability: 'Recommended if rust stripes appear on flag leaves across >10% plants',
    },
    organic: {
      title: 'Fermented Buttermilk Spray + Pseudomonas fluorescens + Resistant Cultivars',
      cost: '₹220 - ₹350 per acre',
      effectiveness: 'Moderate to Good preventive suppression (70-80% alongside resistant varieties)',
      safety_precautions: 'Completely food-safe and non-toxic.',
      environmental_considerations: 'Zero residue; enriches phyllosphere beneficial microflora.',
      availability: 'On-farm preparation + KVK bio-agent supply',
      application_complexity: 'Very Easy: filter sour buttermilk and spray at 5% dilution',
      pre_harvest_interval: '0 days',
      suitability: 'Best combined with resistant varieties (HD-2967, PBW-725) for low-input wheat',
    },
  },
];

export const MOCK_REGIONAL_ADVISORIES: RegionalAdvisory[] = [
  {
    id: 1,
    state: 'Karnataka',
    district: 'Bengaluru Rural',
    season: 'Kharif',
    crop: 'Ragi (Finger Millet)',
    recommendation:
      'Sow blast-resistant varieties like GPU-28 or ML-365. Treat seeds with Pseudomonas fluorescens @ 10 g/kg seed before sowing. Incorporate 5 tonnes of FYM per acre. For weed management, pass inter-cultivation blade harrow at 20 and 35 days after sowing.',
    pest_risks: 'Finger Millet Blast (Pyricularia grisea), Stem Borer, Aphids during dry spells.',
    govt_resources: 'Karnataka Raitha Samparka Kendra (RSK) & UAS Bengaluru Farmer Helpline 1800-425-3553',
  },
  {
    id: 2,
    state: 'Karnataka',
    district: 'Bengaluru Rural',
    season: 'Rabi',
    crop: 'Tomato',
    recommendation:
      'Erect nylon insect-proof net nurseries (40-mesh) to prevent early whitefly transmission of Tomato Leaf Curl Virus (ToLCV). Apply mulching sheets to conserve moisture. Spray Neem oil 10,000 ppm @ 2 ml/L preventively at 15-day intervals.',
    pest_risks: 'Early Blight (Alternaria solani), Fruit Borer (Helicoverpa armigera), Whitefly vector.',
    govt_resources: 'ICAR-IIHR Hessarghatta Tomato Advisory Service',
  },
  {
    id: 3,
    state: 'Maharashtra',
    district: 'Pune',
    season: 'Kharif',
    crop: 'Soybean',
    recommendation:
      'Inoculate seeds with Bradyrhizobium japonicum and PSB culture @ 250 g each per 10 kg seeds. Install 5 pheromone traps per acre for Spodoptera litura monitoring. Avoid water stagnation during continuous monsoon showers.',
    pest_risks: 'Girdle Beetle, Tobacco Caterpillar (Spodoptera), Yellow Mosaic Virus.',
    govt_resources: 'MahaAgri Farmer Advisory & KVK Narayangaon Portal',
  },
  {
    id: 4,
    state: 'Punjab',
    district: 'Ludhiana',
    season: 'Rabi',
    crop: 'Wheat',
    recommendation:
      'Adopt zero-tillage Happy Seeder technology to manage paddy stubble without burning. Monitor weekly for Yellow Rust (Puccinia striiformis) stripes on flag leaves. Apply light irrigation during the milking stage if temperatures rise abruptly.',
    pest_risks: 'Yellow Rust, Karnal Bunt, Pink Stem Borer.',
    govt_resources: 'Punjab Agricultural University (PAU) Kisan Mela Advisory',
  },
  {
    id: 5,
    state: 'Uttar Pradesh',
    district: 'Varanasi',
    season: 'Kharif',
    crop: 'Paddy (Rice)',
    recommendation:
      'Follow System of Rice Intensification (SRI) or Alternate Wetting and Drying (AWD) to economize water. Install bird perches for natural insect predation. Apply Trichoderma-enriched FYM at final puddling.',
    pest_risks: 'Bacterial Leaf Blight (BLB), Brown Plant Hopper (BPH), Stem Borer.',
    govt_resources: 'UP Krishi Vibhag & BHU Agricultural Advisory Wing',
  },
  {
    id: 6,
    state: 'Andhra Pradesh',
    district: 'Guntur',
    season: 'Kharif',
    crop: 'Chilli',
    recommendation:
      'Erect border crop of 2-3 rows of maize/sorghum to barrier against invasive thrips (Thrips parvispinus). Install 30 blue sticky traps per acre at 1 ft above canopy. Spray Lecanicillium lecanii bio-fungicide @ 5 g/L during humid evenings.',
    pest_risks: 'Black Thrips (Thrips parvispinus), Anthracnose/Die-back, Geminivirus.',
    govt_resources: 'ANGRAU Chilli Research Station, Lam, Guntur',
  },
  {
    id: 7,
    state: 'Tamil Nadu',
    district: 'Thanjavur',
    season: 'Zaid',
    crop: 'Black Gram (Urad) & Sesame',
    recommendation:
      'Utilize residual rice fallow moisture for short-duration ADT-5 or VBN-8 black gram. Give foliar spray of 2% DAP + 1% KCl at flowering and 15 days later to boost pod filling during summer heat.',
    pest_risks: 'Yellow Mosaic Virus (whitefly), Pod Borer, Powdery Mildew.',
    govt_resources: 'TNAU Tamil Nadu Rice Research Institute (TRRI), Aduthurai',
  },
  {
    id: 8,
    state: 'Gujarat',
    district: 'Anand',
    season: 'Zaid',
    crop: 'Summer Groundnut',
    recommendation:
      'Sow TAG-24 or GJG-31 after wheat harvest with seed treatment of Trichoderma viride @ 10 g/kg and Rhizobium culture. Apply gypsum @ 200 kg/acre at pegging stage for well-filled pods.',
    pest_risks: 'Tikka Leaf Spot, Thrips, Bud Necrosis Virus, White Grub.',
    govt_resources: 'Anand Agricultural University (AAU) & KVK Anand Helpline',
  },
  {
    id: 9,
    state: 'Karnataka',
    district: 'Mysuru',
    season: 'Kharif',
    crop: 'Banana & Turmeric',
    recommendation:
      'Dip banana suckers in Pseudomonas fluorescens solution (20 g/L) before planting. Mulch turmeric beds with green leaves @ 6 tonnes/acre and drench with Trichoderma-enriched FYM against rhizome rot.',
    pest_risks: 'Sigatoka Leaf Spot, Panama Wilt, Turmeric Rhizome Rot, Shoot Borer.',
    govt_resources: 'KVK Suttur, Mysuru & ICAR-IIHR Regional Station',
  },
];

export const MOCK_ARTICLES: EducationalResource[] = [
  {
    id: 1,
    title: "A Beginner's Guide to Certified Organic Farming in India",
    category: 'Organic Basics',
    read_time: '6 min read',
    summary:
      'Step-by-step roadmap to transitioning from chemical farming to Jaivik Bharat organic certification, soil restructuring, and market linkage.',
    content_markdown: `# A Beginner's Guide to Certified Organic Farming in India

### 1. Understanding the Organic Paradigm
Organic farming is not merely the absence of synthetic fertilizers and pesticides; it is a holistic production management system that promotes and enhances agro-ecosystem health, including biodiversity, biological cycles, and soil biological activity.

### 2. The Conversion Period
- **Annual crops (vegetables, grains):** 24 months conversion period before harvests can be certified organic.
- **Perennial crops (orchards, plantations):** 36 months conversion period.
- During conversion, crops can be marketed as 'In-Conversion' under the Participatory Guarantee System of India (PGS-India).

### 3. Core Organic Principles
1. **Soil Health First:** Feed the soil micro-biome using compost, green manuring (*Sesbania*, *Crotalaria*), and crop rotation with nitrogen-fixing pulses.
2. **Biodiversity as Pest Control:** Intercrop with marigold (*Tagetes*) to deter nematodes and attract beneficial predatory wasps.
3. **No Synthetic Inputs:** Zero synthetic urea, DAP, or chemical organophosphates.

### 4. Certification Pathways in India
- **PGS-India (Participatory Guarantee System):** Farmer-group based, low-cost certification administered by the Ministry of Agriculture.
- **NPOP (National Programme for Organic Production):** Third-party accredited certification essential for export markets, governed by APEDA.

### 5. Economic Advantages
- 20% to 40% reduction in cultivation input costs.
- 15% to 50% premium price realization through Farmer Producer Organizations (FPOs) and direct farm-to-table consumer models.`,
    author: 'Dr. Ramesh Patil, Organic Farming Specialist',
    tags: 'Certification, PGS-India, Conversion, Soil Health, NPOP',
    source_url: 'https://pgsindia-ncof.gov.in',
  },
  {
    id: 2,
    title: 'Mastering Fast Aerobic Composting & In-Situ Farm Waste Recycling',
    category: 'Composting',
    read_time: '5 min read',
    summary:
      'How to convert crop residues, straw, and cow manure into black gold organic compost in 45-60 days using optimal Carbon-to-Nitrogen ratios.',
    content_markdown: `# Mastering Fast Aerobic Composting

### Why Compost on Farm?
Burning crop stubble destroys soil organic carbon and releases greenhouse gases. Aerobic composting transforms agricultural residues into stable, nutrient-dense humus rich in beneficial microflora.

### The Science: C:N Ratio
Microbes require carbon for energy and nitrogen for protein synthesis. The ideal Carbon-to-Nitrogen ratio is **30:1**.
- **Brown Materials (Carbon Rich):** Dry straw, dried leaves, sawdust, rice husk, shredded stalks.
- **Green Materials (Nitrogen Rich):** Fresh cow dung, green grass clippings, leguminous residues, vegetable waste.

### The Layering Recipe (Heap Method)
1. **Base Layer (15 cm):** Coarse dry twigs or stalk material for aeration drainage.
2. **Brown Layer (20 cm):** Dry straw or shredded crop residue.
3. **Green Layer (10 cm):** Fresh cow dung slurry or legume foliage.
4. **Bio-Inoculant:** Sprinkle waste decomposer (WDC) or *Trichoderma* culture to accelerate lignocellulose breakdown.
5. Repeat layers up to 1.5 meters height.

### Temperature & Moisture Control
- Maintain moisture at **50-60%** (a handful squeezed should form a ball with no water dripping).
- Internal pile temperature should reach **55°C to 65°C** within 7 days, destroying weed seeds and plant pathogen spores.
- Turn the pile on Day 15, Day 30, and Day 45 to inject oxygen. Rich, dark, earth-scented compost will be ready by Day 60.`,
    author: 'KrishiRakshak Agronomy Research Team',
    tags: 'Composting, Soil Carbon, Waste Decomposer, Microbes',
    source_url: 'ICAR-Indian Institute of Soil Science (IISS), Bhopal',
  },
  {
    id: 3,
    title: 'Vermicomposting: Multiplying Earthworm Gold on Small Farms',
    category: 'Vermicomposting',
    read_time: '7 min read',
    summary:
      'Complete instructions on constructing low-cost vermicompost beds using Eisenia fetida earthworms to generate premium vermicast and vermiwash.',
    content_markdown: `# Vermicomposting: Multiplying Earthworm Gold

### Earthworm Species Selection
Use epigeic surface-dwelling earthworms rather than native deep-burrowing species:
- **Eisenia fetida (Red Wigglers):** High voracity, thrives across wide temperature ranges (15°C - 35°C), multiplies rapidly.
- **Eudrilus eugeniae (African Nightcrawler):** High biomass production, well suited for southern Indian tropical conditions.

### Setting Up a Low-Cost Bed
- **Dimensions:** 10 feet long, 3 feet wide, 2 feet high. Provide a shaded thatched roof to prevent direct sun and predatory birds.
- **Bedding:** Place 3 inches of coconut coir pith or chopped paddy straw at the base.
- **Pre-digested Feed:** Mix cow dung with crop waste and let it cool for 10-14 days. Never add fresh burning-hot dung directly to worms!
- **Stocking Rate:** Introduce 1 to 2 kg of earthworms per 100 kg of pre-digested organic matter.

### Moisture and Protection
- Sprinkle water every 2 days to maintain 60% moisture.
- Create an ant barrier water canal around the base of the vermicompost shed.

### Harvesting Vermicompost & Vermiwash
- Within 45 to 60 days, upper layers transform into loose, granular, tea-ground-like castings.
- Stop watering 3 days before harvesting so worms migrate downwards.
- Scrape top granular layers and sieve through a 3 mm screen.
- Collect liquid drainage (**Vermiwash**) from the bed tap. Dilute vermiwash 1:10 with water as a foliar spray to impart disease resistance and vegetative vigor.`,
    author: 'Dr. S. K. Narayana, Vermitechnologist',
    tags: 'Eisenia fetida, Vermicast, Vermiwash, Organic Fertilizer',
    source_url: 'Krishi Vigyan Kendra (KVK) Extension Notes',
  },
  {
    id: 4,
    title: 'Integrated Pest Management (IPM): The Golden Middle Path',
    category: 'IPM',
    read_time: '8 min read',
    summary:
      'How to combine cultural, biological, and minimum chemical safety thresholds (ETL) to protect crops while saving money and nature.',
    content_markdown: `# Integrated Pest Management (IPM): The Golden Middle Path

### What is IPM?
Integrated Pest Management is an ecosystem approach to crop production that combines different management strategies to grow healthy crops and minimize the use of pesticides.

### The IPM Pyramid
1. **Foundation: Cultural & Preventive Controls**
   - Clean field sanitation, removing crop residues and weed hosts.
   - Deep summer ploughing to expose pupae and nematodes to scorching sun.
   - Crop rotation with non-host species to break pest life cycles.
   - Trap crops: Planting castor on cotton borders to intercept *Spodoptera*, marigold in tomato fields to lure fruit borer and trap nematodes.

2. **Second Tier: Mechanical & Physical Controls**
   - Hand-picking egg masses and gregarious young caterpillars.
   - Installing bird perches (15-20 per acre) to attract insectivorous birds like Drongo and Indian Roller.
   - Pheromone traps and yellow/blue sticky cards for population tracking.

3. **Third Tier: Biological Controls**
   - Conserving native natural enemies: Spiders, Ladybird beetles, Chrysoperla, Syrphid flies.
   - Inundative releases of *Trichogramma chilonis* egg parasitoids (50,000 eggs/acre).
   - Bio-pesticides like *Bacillus thuringiensis* (Bt), *Beauveria bassiana*, and Neem kernel extracts.

4. **Last Resort: Judicious Chemical Application**
   - Spray synthetic pesticides ONLY when pest density breaches the **Economic Threshold Level (ETL)**.
   - Choose green-triangle targeted molecules over broad-spectrum cocktails.
   - Never exceed the recommended dilution ratio and observe the Pre-Harvest Interval (PHI).`,
    author: 'KrishiRakshak Entomology Division',
    tags: 'IPM, Economic Threshold Level, Trap Crops, Biological Control',
    source_url: 'ICAR-National Research Centre for Integrated Pest Management (NCIPM), New Delhi',
  },
  {
    id: 5,
    title: 'Soil Organic Matter: Restoring the Microbiome for Drought Resilience',
    category: 'Soil Health',
    read_time: '6 min read',
    summary:
      'Learn how elevating soil organic carbon from 0.4% to 1.0% doubles water retention capacity and cuts fertilizer requirements by half.',
    content_markdown: `# Soil Organic Matter: Restoring the Microbiome for Drought Resilience

### The Critical State of Indian Soils
Over 60% of arable land in India suffers from low Soil Organic Carbon (SOC < 0.5%). Intensive chemical fertilization without organic replenishment has burned through organic matter, resulting in hardpan formation, low water infiltration, and micronutrient deficiencies (Zinc, Boron, Iron).

### Benefits of Increasing Soil Organic Carbon
- **Massive Water Retention:** Every 1% increase in soil organic matter enables soil to hold approximately 20,000 gallons of additional water per acre, buffering crops against prolonged dry spells.
- **Cation Exchange Capacity (CEC):** Humus holds positively charged nutrient ions (K+, Ca++, Mg++, NH4+) preventing heavy fertilizer leaching into groundwater.
- **Mycorrhizal Networks:** Arbuscular Mycorrhizal Fungi (AMF) form symbiotic hyphal networks extending root absorption surfaces by up to 700%.

### Actionable Practices to Boost SOC
1. **Green Manuring:** Grow *Daincha* (*Sesbania aculeata*) or Sunnhemp (*Crotalaria juncea*) for 45 days and incorporate it into the soil before flowering. This adds 15-20 tonnes of green biomass and 60-80 kg Nitrogen per hectare.
2. **Mulching:** Keep soil covered year-round with crop residues or live cover crops to keep soil temperatures below 35°C, protecting delicate mycorrhizae.
3. **Reduced Tillage:** Minimize deep inversion ploughing to prevent carbon oxidation into atmospheric CO2.`,
    author: 'Prof. M. Venkataramana, Soil Scientist',
    tags: 'Soil Carbon, Green Manure, Mycorrhizae, Water Retention',
    source_url: 'ICAR-Indian Institute of Soil and Water Conservation (IISWC)',
  },
];

const INITIAL_MOCK_STATE: MockState = {
  activeUserId: 1,
  nextId: 100,
  users: [
    {
      id: 1,
      full_name: 'Vignesh',
      email: 'farmer@krishirakshak.in',
      mobile: '+91 98765 43210',
      state: 'Karnataka',
      district: 'Bengaluru Rural',
      preferred_language: 'en',
    },
    {
      id: 2,
      full_name: 'Lakshmi Devi',
      email: 'lakshmi@krishirakshak.in',
      mobile: '+91 94480 11223',
      state: 'Karnataka',
      district: 'Mysuru',
      preferred_language: 'kn',
    },
    {
      id: 3,
      full_name: 'Rajeshwar Patel',
      email: 'rajeshwar@krishirakshak.in',
      mobile: '+91 98220 44556',
      state: 'Maharashtra',
      district: 'Pune',
      preferred_language: 'hi',
    },
  ],
  crops: [
    {
      id: 1,
      user_id: 1,
      crop_name: 'Tomato',
      variety: 'Arka Rakshak (IIHR F1 Hybrid)',
      farming_type: 'IPM',
      farm_area_acres: 1.5,
      sowing_date: '2026-09-15',
      stage: 'Flowering',
      notes: 'Drip irrigation installed. Mulched with silver-black polyethylene.',
    },
    {
      id: 2,
      user_id: 1,
      crop_name: 'Finger Millet (Ragi)',
      variety: 'ML-365',
      farming_type: 'Organic',
      farm_area_acres: 2.0,
      sowing_date: '2026-08-20',
      stage: 'Fruiting',
      notes: 'Treated with Jeevamrutha every 15 days. Zero synthetic chemicals.',
    },
    {
      id: 3,
      user_id: 1,
      crop_name: 'Chilli',
      variety: 'Byadagi Kaddi',
      farming_type: 'Conventional',
      farm_area_acres: 0.75,
      sowing_date: '2026-09-28',
      stage: 'Vegetative',
      notes: 'Monitoring closely for thrips and leaf curl symptoms.',
    },
    {
      id: 4,
      user_id: 2,
      crop_name: 'Rice (Paddy)',
      variety: 'Sona Masoori (Organic)',
      farming_type: 'Organic',
      farm_area_acres: 3.0,
      sowing_date: '2026-07-18',
      stage: 'Fruiting',
      notes: 'SRI method with Azolla bio-fertilizer and Pseudomonas seed treatment.',
    },
    {
      id: 5,
      user_id: 2,
      crop_name: 'Turmeric',
      variety: 'Prathibha',
      farming_type: 'Natural',
      farm_area_acres: 1.2,
      sowing_date: '2026-06-25',
      stage: 'Vegetative',
      notes: 'Mulched with dry paddy straw and drenched with Jeevamrutha.',
    },
    {
      id: 6,
      user_id: 3,
      crop_name: 'Soybean',
      variety: 'JS-335',
      farming_type: 'IPM',
      farm_area_acres: 4.0,
      sowing_date: '2026-07-05',
      stage: 'Harvesting',
      notes: 'Installed 5 pheromone traps per acre for Spodoptera surveillance.',
    },
    {
      id: 7,
      user_id: 3,
      crop_name: 'Cotton',
      variety: 'BG-II Hybrid',
      farming_type: 'IPM',
      farm_area_acres: 2.5,
      sowing_date: '2026-06-28',
      stage: 'Flowering',
      notes: 'Yellow sticky traps placed for whitefly monitoring.',
    },
  ],
  activities: [
    {
      id: 1,
      user_id: 1,
      crop_name: 'Tomato',
      activity_date: '2026-10-20',
      activity_type: 'Spraying',
      pest_disease: 'Early Blight Prevention',
      product_used: 'Neem Oil 10,000 ppm',
      quantity: '500 ml in 150 L water',
      is_organic: true,
      cost: 450,
      notes: 'Applied early morning. Good uniform leaf coverage.',
      follow_up_date: '2026-10-30',
      status: 'Completed',
    },
    {
      id: 2,
      user_id: 1,
      crop_name: 'Finger Millet (Ragi)',
      activity_date: '2026-10-15',
      activity_type: 'Organic Treatment',
      pest_disease: 'Soil Nutrient & Microbe Boost',
      product_used: 'Jeevamrutha',
      quantity: '200 L via flood channel',
      is_organic: true,
      cost: 120,
      notes: 'Fermented for 5 days. Vigorous plant vegetative response.',
      follow_up_date: '2026-10-31',
      status: 'Completed',
    },
    {
      id: 3,
      user_id: 1,
      crop_name: 'Chilli',
      activity_date: '2026-10-25',
      activity_type: 'Weeding',
      is_organic: true,
      cost: 600,
      notes: 'Manual shallow weeding between rows.',
      status: 'Completed',
    },
    {
      id: 4,
      user_id: 1,
      crop_name: 'Tomato',
      activity_date: '2026-10-30',
      activity_type: 'Spraying',
      pest_disease: 'Preventive Bio-Fungicide',
      product_used: 'Trichoderma viride',
      quantity: '1 kg in 200 L water',
      is_organic: true,
      cost: 300,
      notes: 'Scheduled preventive foliar wash before upcoming humid spell.',
      follow_up_date: '2026-12-22',
      status: 'Pending',
    },
    {
      id: 5,
      user_id: 1,
      crop_name: 'Chilli',
      activity_date: '2026-11-04',
      activity_type: 'Spraying',
      pest_disease: 'Fruit Borer (Helicoverpa) above ETL',
      product_used: 'Chlorantraniliprole 18.5% SC (Coragen)',
      quantity: '60 ml in 180 L water',
      is_organic: false,
      cost: 850,
      notes: 'Targeted evening spray with full PPE; 14-day PHI marked on plot board.',
      follow_up_date: '2026-12-24',
      status: 'Pending',
    },
    {
      id: 6,
      user_id: 2,
      crop_name: 'Rice (Paddy)',
      activity_date: '2026-10-12',
      activity_type: 'Organic Treatment',
      pest_disease: 'Blast Prevention',
      product_used: 'Pseudomonas fluorescens 1.0% WP',
      quantity: '2 kg in 200 L water',
      is_organic: true,
      cost: 360,
      notes: 'Preventive foliar spray at panicle initiation stage.',
      follow_up_date: '2026-12-23',
      status: 'Pending',
    },
    {
      id: 7,
      user_id: 2,
      crop_name: 'Turmeric',
      activity_date: '2026-10-02',
      activity_type: 'Organic Treatment',
      pest_disease: 'Rhizome Rot Protection',
      product_used: 'Trichoderma viride + Jeevamrutha',
      quantity: '200 L soil drench',
      is_organic: true,
      cost: 280,
      notes: 'Good soil moisture after light showers.',
      status: 'Completed',
    },
    {
      id: 8,
      user_id: 3,
      crop_name: 'Cotton',
      activity_date: '2026-10-18',
      activity_type: 'Spraying',
      pest_disease: 'Sucking Pests (Whitefly & Jassids)',
      product_used: 'Neem Oil 10,000 ppm',
      quantity: '600 ml in 150 L water',
      is_organic: true,
      cost: 520,
      notes: 'Sprayed late evening; sticky traps refreshed.',
      status: 'Completed',
    },
    {
      id: 9,
      user_id: 3,
      crop_name: 'Soybean',
      activity_date: '2026-10-10',
      activity_type: 'Spraying',
      pest_disease: 'Pod Borer Management',
      product_used: 'Emamectin Benzoate 5% SG (Proclaim)',
      quantity: '90 g in 180 L water',
      is_organic: false,
      cost: 720,
      notes: 'Applied once ETL breached 3 larvae/meter row.',
      follow_up_date: '2026-12-25',
      status: 'Pending',
    },
  ],
  notifications: [
    {
      id: 1,
      user_id: 1,
      title: 'Weather Spray Advisory',
      message:
        'Light precipitation expected in Bengaluru Rural within 48 hours. Postpone chemical foliar spraying until dry weather stabilizes.',
      category: 'Weather',
      is_read: false,
      created_at: '14-Dec',
    },
    {
      id: 2,
      user_id: 1,
      title: 'Activity Follow-Up Reminder',
      message: 'Your scheduled Trichoderma application for Tomato crop is due for follow-up inspection.',
      category: 'ActivityReminder',
      is_read: false,
      created_at: '15-Dec',
    },
    {
      id: 3,
      user_id: 1,
      title: 'Seasonal Pest Alert: Chilli Thrips',
      message:
        'Elevated thrips activity reported across southern Karnataka. Install blue sticky cards to track ETL threshold.',
      category: 'PestAlert',
      is_read: false,
      created_at: '16-Dec',
    },
    {
      id: 4,
      user_id: 2,
      title: 'Paddy Neck Blast Watch',
      message:
        'Cool morning dew in Mysuru favors leaf & neck blast. Inspect panicle nodes and maintain Pseudomonas spray.',
      category: 'PestAlert',
      is_read: false,
      created_at: '16-Dec',
    },
    {
      id: 5,
      user_id: 3,
      title: 'Optimal Spray Window in Pune',
      message: 'Calm winds (<8 km/h) expected tomorrow morning 6:30-9:00 AM for foliar bio-sprays.',
      category: 'Weather',
      is_read: false,
      created_at: '16-Dec',
    },
  ],
  diagnoses: [
    {
      id: 1,
      user_id: 1,
      crop_name: 'Tomato',
      disease_name: 'Tomato Early Blight',
      scientific_name: 'Alternaria solani (Fungus)',
      confidence: 0.94,
      severity: 'Moderate',
      symptoms:
        "Dark brown to black necrotic spots with characteristic concentric rings ('target-board' appearance) on older lower leaves.",
      causes: 'High humidity (>85%), warm temperatures (24-29°C), and prolonged leaf wetness.',
      chemical_treatment: 'Mancozeb 75% WP @ 2.5 g/L or Azoxystrobin + Difenoconazole SC @ 1.0 ml/L.',
      organic_treatment: 'Cold-pressed Neem Oil (10,000 ppm) @ 3 ml/L and Trichoderma harzianum @ 5 g/L.',
      preventive_measures: 'Mulch beds to prevent rain-splash; avoid overhead irrigation; 3-year crop rotation.',
      advisory_link: 'https://icar-iihr.res.in/early-blight-tomato',
      image_filename: 'demo_tomato_early_blight.jpg',
      is_demo_mode: true,
      created_at: '2026-12-12T10:15:00Z',
    },
    {
      id: 2,
      user_id: 1,
      crop_name: 'Chilli',
      disease_name: 'Chilli Leaf Curl & Murda Complex',
      scientific_name: 'Thrips & Mite Feeding + Geminivirus Complex',
      confidence: 0.9,
      severity: 'Moderate',
      symptoms: 'Upward boat-like curling of young leaves with elongated petioles and stunted shoot growth.',
      causes: 'Warm dry spells favoring Scirtothrips dorsalis and broad mite multiplication.',
      chemical_treatment: 'Fipronil 5% SC @ 2.0 ml/L or Spinetoram 11.7% SC @ 1.0 ml/L for severe thrips.',
      organic_treatment: 'Install 30 blue sticky traps/acre; spray Beauveria bassiana @ 5 g/L or Neem oil @ 3 ml/L.',
      preventive_measures: 'Grow 3 border rows of maize/bajra to block thrips drift.',
      advisory_link: 'https://angrau.ac.in/chilli-pest-management',
      image_filename: 'demo_chilli_leaf_curl.jpg',
      is_demo_mode: true,
      created_at: '2026-12-10T09:30:00Z',
    },
    {
      id: 3,
      user_id: 2,
      crop_name: 'Rice',
      disease_name: 'Rice Blast',
      scientific_name: 'Magnaporthe oryzae (Fungus)',
      confidence: 0.95,
      severity: 'Severe',
      symptoms: 'Spindle-shaped elliptical lesions with greyish-white centres and dark brown borders on leaves.',
      causes: 'Excessive nitrogen dose, cloudy weather with >90% humidity, and night dew.',
      chemical_treatment: 'Tricyclazole 75% WP @ 0.6 g/L at tillering and boot leaf stage.',
      organic_treatment: 'Foliar spray of Pseudomonas fluorescens @ 10 g/L and seed treatment with Trichoderma viride.',
      preventive_measures: 'Split nitrogen into 3-4 doses; sow blast-resistant varieties.',
      advisory_link: 'https://crri.icar.gov.in/blast-management',
      image_filename: 'demo_rice_blast.jpg',
      is_demo_mode: true,
      created_at: '2026-12-08T14:00:00Z',
    },
    {
      id: 4,
      user_id: null,
      crop_name: 'Potato',
      disease_name: 'Potato Late Blight',
      scientific_name: 'Phytophthora infestans (Oomycete)',
      confidence: 0.96,
      severity: 'Severe',
      symptoms: 'Irregular water-soaked brown lesions on leaf margins with white downy mold underneath.',
      causes: 'Cool, foggy weather (10-20°C) with relative humidity above 90%.',
      chemical_treatment: 'Cymoxanil 8% + Mancozeb 64% WP @ 2.5 g/L or Dimethomorph 50% WP @ 1.0 g/L.',
      organic_treatment: 'Copper Oxychloride 50% WP @ 2.5 g/L and Trichoderma-enriched soil compost.',
      preventive_measures: 'Use certified seed tubers; proper earthing-up; dehaulm 10 days before harvest.',
      advisory_link: 'https://cpri.icar.gov.in/late-blight',
      image_filename: 'demo_potato_late_blight.jpg',
      is_demo_mode: true,
      created_at: '2026-12-05T11:20:00Z',
    },
  ],
};

const DISEASE_KB: Record<string, Array<Omit<DiseasePrediction, 'id' | 'crop_name' | 'is_demo_mode'>>> = {
  tomato: [
    {
      disease_name: 'Tomato Early Blight',
      scientific_name: 'Alternaria solani (Fungus)',
      severity: 'Moderate',
      confidence: 0.94,
      symptoms:
        "Dark brown to black necrotic spots with characteristic concentric rings ('target-board' appearance) on older leaves first.",
      causes: 'High humidity (>85%), warm temperatures (24-29°C), and prolonged leaf wetness.',
      chemical_treatment: 'Mancozeb 75% WP @ 2.5 g/L or Azoxystrobin 18.2% + Difenoconazole 11.4% SC @ 1.0 ml/L.',
      organic_treatment: 'Cold-pressed Neem Oil (10,000 ppm) @ 3 ml/L and Trichoderma harzianum @ 5 g/L.',
      preventive_measures: 'Mulch beds to prevent rain-splash; avoid overhead irrigation; 3-year crop rotation.',
      advisory_link: 'https://icar-iihr.res.in/early-blight-tomato',
    },
    {
      disease_name: 'Tomato Late Blight',
      scientific_name: 'Phytophthora infestans (Oomycete)',
      severity: 'Severe',
      confidence: 0.91,
      symptoms: 'Water-soaked dark lesions on leaf tips and margins with white fuzzy mildew underneath.',
      causes: 'Cool, humid, overcast weather (15-22°C, RH >90%).',
      chemical_treatment: 'Cymoxanil 8% + Mancozeb 64% WP @ 2.5 g/L.',
      organic_treatment: 'Copper Oxychloride 50% WP @ 2.5 g/L and Pseudomonas fluorescens @ 10 g/L root drench.',
      preventive_measures: 'Wide plant spacing for aeration; destroy volunteer host plants.',
      advisory_link: 'https://icar-iihr.res.in/tomato-late-blight',
    },
  ],
  rice: [
    {
      disease_name: 'Rice Blast',
      scientific_name: 'Magnaporthe oryzae (Fungus)',
      severity: 'Severe',
      confidence: 0.95,
      symptoms: 'Spindle-shaped elliptical lesions with greyish-white centres and dark brown borders on leaves.',
      causes: 'Excessive nitrogen fertilizer, cloudy skies with >90% humidity, and night dew.',
      chemical_treatment: 'Tricyclazole 75% WP @ 0.6 g/L or Isoprothiolane 40% EC @ 1.5 ml/L.',
      organic_treatment: 'Pseudomonas fluorescens @ 10 g/L foliar spray and Trichoderma viride seed treatment.',
      preventive_measures: 'Split nitrogen into 3-4 doses; sow blast-resistant varieties.',
      advisory_link: 'https://crri.icar.gov.in/blast-management',
    },
  ],
  chilli: [
    {
      disease_name: 'Chilli Anthracnose & Die-Back',
      scientific_name: 'Colletotrichum capsici (Fungus)',
      severity: 'High',
      confidence: 0.93,
      symptoms: 'Circular sunken dark spots on ripening pods with black concentric rings and twig die-back.',
      causes: 'Warm humid conditions (28-30°C, RH >80%) during ripening.',
      chemical_treatment: 'Azoxystrobin + Difenoconazole SC @ 1.0 ml/L or Mancozeb 75% WP @ 2.5 g/L.',
      organic_treatment: 'Panchagavya @ 30 ml/L or Trichoderma viride @ 5 g/L; prune dried twigs.',
      preventive_measures: 'Trichoderma seed treatment @ 10 g/kg; avoid overhead sprinklers.',
      advisory_link: 'https://angrau.ac.in/chilli-anthracnose',
    },
  ],
  potato: [
    {
      disease_name: 'Potato Late Blight',
      scientific_name: 'Phytophthora infestans (Oomycete)',
      severity: 'Severe',
      confidence: 0.96,
      symptoms: 'Irregular water-soaked brown lesions on leaf edges with white downy mold underneath.',
      causes: 'Cold, foggy, moist weather (10-20°C, RH >90%).',
      chemical_treatment: 'Cymoxanil 8% + Mancozeb 64% WP @ 2.5 g/L or Dimethomorph 50% WP @ 1.0 g/L.',
      organic_treatment: 'Copper Oxychloride 50% WP @ 2.5 g/L and Trichoderma-enriched compost.',
      preventive_measures: 'Use certified seed tubers; proper earthing-up; dehaulm 10 days before harvest.',
      advisory_link: 'https://cpri.icar.gov.in/late-blight',
    },
  ],
  cotton: [
    {
      disease_name: 'Cotton Bacterial Blight (Angular Leaf Spot)',
      scientific_name: 'Xanthomonas citri pv. malvacearum',
      severity: 'Moderate',
      confidence: 0.91,
      symptoms: 'Angular, water-soaked leaf spots bound by veins that turn dark brown to black.',
      causes: 'Warm, humid rainy weather (28-32°C, RH >80%) splashing bacteria across plants.',
      chemical_treatment: 'Copper Oxychloride 50% WP @ 2.5 g/L foliar spray.',
      organic_treatment: '10% cow urine spray or Pseudomonas fluorescens @ 10 g/L.',
      preventive_measures: 'Burn cotton stubble after harvest; maintain recommended spacing.',
      advisory_link: 'https://cicr.icar.gov.in/cotton-blight',
    },
  ],
  wheat: [
    {
      disease_name: 'Wheat Yellow (Stripe) Rust',
      scientific_name: 'Puccinia striiformis f. sp. tritici',
      severity: 'High',
      confidence: 0.94,
      symptoms: 'Bright yellow powdery pustules arranged in narrow linear stripes along leaf veins.',
      causes: 'Cool, humid weather (10-18°C) with prolonged cloudiness and morning dew.',
      chemical_treatment: 'Propiconazole 25% EC @ 1.0 ml/L foliar spray upon spotting stripes.',
      organic_treatment: 'Fermented buttermilk @ 50 ml/L or Pseudomonas fluorescens @ 10 g/L.',
      preventive_measures: 'Sow rust-resistant varieties (HD-2967, PBW-725).',
      advisory_link: 'https://iiwbr.icar.gov.in/wheat-rust',
    },
  ],
};

const DISTRICT_COORDS: Record<string, { lat: number; lon: number; state: string; temp: number; hum: number; wind: number }> = {
  'bengaluru rural': { lat: 13.2846, lon: 77.7126, state: 'Karnataka', temp: 25.8, hum: 64, wind: 7.4 },
  'bengaluru urban': { lat: 12.9716, lon: 77.5946, state: 'Karnataka', temp: 26.2, hum: 62, wind: 8.1 },
  mysuru: { lat: 12.2958, lon: 76.6394, state: 'Karnataka', temp: 26.9, hum: 66, wind: 6.8 },
  belagavi: { lat: 15.8497, lon: 74.4977, state: 'Karnataka', temp: 27.4, hum: 58, wind: 9.2 },
  pune: { lat: 18.5204, lon: 73.8567, state: 'Maharashtra', temp: 28.1, hum: 52, wind: 7.9 },
  nashik: { lat: 19.9975, lon: 73.7898, state: 'Maharashtra', temp: 27.5, hum: 49, wind: 8.5 },
  nagpur: { lat: 21.1458, lon: 79.0882, state: 'Maharashtra', temp: 29.3, hum: 44, wind: 6.5 },
  ludhiana: { lat: 30.901, lon: 75.8573, state: 'Punjab', temp: 18.4, hum: 68, wind: 5.9 },
  amritsar: { lat: 31.634, lon: 74.8723, state: 'Punjab', temp: 17.8, hum: 71, wind: 6.2 },
  varanasi: { lat: 25.3176, lon: 82.9739, state: 'Uttar Pradesh', temp: 21.6, hum: 63, wind: 5.4 },
  lucknow: { lat: 26.8467, lon: 80.9462, state: 'Uttar Pradesh', temp: 21.1, hum: 65, wind: 6.0 },
  guntur: { lat: 16.3067, lon: 80.4365, state: 'Andhra Pradesh', temp: 29.8, hum: 69, wind: 9.6 },
  jaipur: { lat: 26.9124, lon: 75.7873, state: 'Rajasthan', temp: 22.9, hum: 41, wind: 7.2 },
  ahmedabad: { lat: 23.0225, lon: 72.5714, state: 'Gujarat', temp: 27.6, hum: 45, wind: 8.0 },
  bhopal: { lat: 23.2599, lon: 77.4126, state: 'Madhya Pradesh', temp: 24.4, hum: 54, wind: 6.7 },
  chennai: { lat: 13.0827, lon: 80.2707, state: 'Tamil Nadu', temp: 29.4, hum: 76, wind: 11.4 },
  hyderabad: { lat: 17.385, lon: 78.4867, state: 'Telangana', temp: 27.8, hum: 55, wind: 7.8 },
  patna: { lat: 25.5941, lon: 85.1376, state: 'Bihar', temp: 22.0, hum: 67, wind: 5.6 },
  kolkata: { lat: 22.5726, lon: 88.3639, state: 'West Bengal', temp: 25.5, hum: 72, wind: 6.4 },
};

const WMO_CODES: Record<number, string> = {
  0: 'Clear Sky',
  1: 'Mainly Clear',
  2: 'Partly Cloudy',
  3: 'Overcast',
  45: 'Foggy',
  51: 'Light Drizzle',
  61: 'Slight Rain',
  63: 'Moderate Rain',
  80: 'Slight Rain Showers',
  95: 'Thunderstorm',
};

function loadState(): MockState {
  try {
    const raw = localStorage.getItem(MOCK_STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as MockState;
    }
  } catch {
    // ignore storage access issues
  }
  return structuredClone(INITIAL_MOCK_STATE);
}

function saveState(state: MockState) {
  try {
    localStorage.setItem(MOCK_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota issues
  }
}

function analyzeSprayingCondition(temp: number, humidity: number, wind: number, rain: number) {
  const alerts: string[] = [];
  let status: 'Optimal' | 'Moderate' | 'Unsuitable' = 'Optimal';
  let badge_color: 'emerald' | 'amber' | 'rose' = 'emerald';

  if (rain > 0.5) {
    status = 'Unsuitable';
    badge_color = 'rose';
    alerts.push('Rain predicted: Foliar sprays will be washed off, leading to pesticide waste and runoff.');
  }
  if (wind > 15) {
    status = 'Unsuitable';
    badge_color = 'rose';
    alerts.push(`High wind speed (${wind} km/h): Dangerous drift hazard. Spray droplets will drift off-target.`);
  } else if (wind > 10) {
    if (status !== 'Unsuitable') {
      status = 'Moderate';
      badge_color = 'amber';
    }
    alerts.push(`Moderate wind speed (${wind} km/h): Use low-drift nozzles and maintain lower boom height.`);
  }
  if (temp > 35) {
    if (status !== 'Unsuitable') {
      status = 'Moderate';
      badge_color = 'amber';
    }
    alerts.push(`High temperature (${temp}°C): High risk of rapid droplet evaporation and leaf scorch.`);
  }
  if (humidity > 85 && rain <= 0.5) {
    alerts.push('High humidity: Ideal for bio-pesticides like Trichoderma and Beauveria.');
  }
  if (alerts.length === 0) {
    alerts.push('Favorable conditions: Calm wind, moderate temperature, and dry canopy provide optimal spraying efficacy.');
  }
  return { status, badge_color, alerts };
}

export async function getMockWeather(district: string = 'Bengaluru Rural'): Promise<WeatherData> {
  const key = district.trim().toLowerCase();
  const info = DISTRICT_COORDS[key] || DISTRICT_COORDS['bengaluru rural'];

  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${info.lat}&longitude=${info.lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max&timezone=auto`;
    const resp = await fetch(url);
    if (resp.ok) {
      const data = await resp.json();
      const cur = data.current || {};
      const daily = data.daily || {};
      const temp = cur.temperature_2m ?? info.temp;
      const humidity = cur.relative_humidity_2m ?? info.hum;
      const wind = cur.wind_speed_10m ?? info.wind;
      const rain = cur.precipitation ?? 0;
      const condition = WMO_CODES[cur.weather_code ?? 1] || 'Partly Cloudy';
      const times: string[] = (daily.time || []).slice(0, 5);
      return {
        district,
        state: info.state,
        coordinates: { latitude: info.lat, longitude: info.lon },
        source: 'Open-Meteo High-Resolution Meteorological Model (Live)',
        updated_at: new Date().toLocaleString(),
        current: { temperature: temp, humidity, wind_speed: wind, precipitation: rain, condition },
        spraying_advisory: analyzeSprayingCondition(temp, humidity, wind, rain),
        forecast: times.map((d, i) => ({
          date: d,
          temp_max: daily.temperature_2m_max?.[i] ?? info.temp + 2,
          temp_min: daily.temperature_2m_min?.[i] ?? info.temp - 7,
          precipitation_sum: daily.precipitation_sum?.[i] ?? 0,
          wind_max: daily.wind_speed_10m_max?.[i] ?? info.wind + 1,
          condition: WMO_CODES[daily.weather_code?.[i] ?? 1] || 'Partly Cloudy',
        })),
      };
    }
  } catch {
    // Offline fallback below
  }

  const today = new Date();
  const forecast = Array.from({ length: 5 }, (_, i) => {
    const dt = new Date(today);
    dt.setDate(today.getDate() + i);
    return {
      date: dt.toISOString().split('T')[0],
      temp_max: Number((info.temp + 2 + i * 0.4).toFixed(1)),
      temp_min: Number((info.temp - 7 + i * 0.2).toFixed(1)),
      precipitation_sum: i === 2 ? 1.4 : 0.0,
      wind_max: Number((info.wind + 1.5 + i * 0.5).toFixed(1)),
      condition: i === 2 ? 'Slight Rain' : i % 2 === 0 ? 'Clear Sky' : 'Partly Cloudy',
    };
  });

  return {
    district,
    state: info.state,
    coordinates: { latitude: info.lat, longitude: info.lon },
    source: 'KrishiRakshak Regional Meteorological Baseline (Demo Snapshot)',
    updated_at: new Date().toLocaleString(),
    current: {
      temperature: info.temp,
      humidity: info.hum,
      wind_speed: info.wind,
      precipitation: 0,
      condition: 'Partly Cloudy',
    },
    spraying_advisory: analyzeSprayingCondition(info.temp, info.hum, info.wind, 0),
    forecast,
  };
}

export const mockStore = {
  getActiveUser(): User {
    const state = loadState();
    return state.users.find((u) => u.id === state.activeUserId) || state.users[0];
  },

  getProfiles(): User[] {
    return loadState().users;
  },

  login(email: string) {
    const state = loadState();
    const user = state.users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase()) || state.users[0];
    state.activeUserId = user.id;
    saveState(state);
    return { access_token: `mock-token-${user.id}`, token_type: 'bearer', user };
  },

  register(data: any) {
    const state = loadState();
    const newId = state.nextId++;
    const newUser: User = {
      id: newId,
      full_name: (data.full_name || 'Farmer').trim(),
      email: (data.email || `farmer${newId}@krishirakshak.in`).trim().toLowerCase(),
      mobile: data.mobile || '+91 98000 00000',
      state: data.state || 'Karnataka',
      district: data.district || 'Bengaluru Rural',
      preferred_language: data.preferred_language || 'en',
    };
    state.users.push(newUser);
    state.activeUserId = newId;
    saveState(state);
    return { access_token: `mock-token-${newId}`, token_type: 'bearer', user: newUser };
  },

  updateProfile(data: Partial<User>): User {
    const state = loadState();
    const idx = state.users.findIndex((u) => u.id === state.activeUserId);
    if (idx !== -1) {
      state.users[idx] = { ...state.users[idx], ...data };
      saveState(state);
      return state.users[idx];
    }
    return state.users[0];
  },

  createProfile(data: any) {
    const state = loadState();
    const newId = state.nextId++;
    const newUser: User = {
      id: newId,
      full_name: (data.full_name || 'New Farmer').trim(),
      email: data.email || `farmer_${newId}@krishirakshak.in`,
      mobile: data.mobile || '',
      state: data.state || 'Karnataka',
      district: data.district || 'Bengaluru Rural',
      preferred_language: data.preferred_language || 'en',
    };
    state.users.push(newUser);
    state.crops.push({
      id: state.nextId++,
      user_id: newId,
      crop_name: 'Tomato',
      variety: 'Arka Rakshak',
      farming_type: 'IPM',
      farm_area_acres: 1.0,
      stage: 'Vegetative',
      notes: 'Newly created profile plot',
    });
    state.activeUserId = newId;
    saveState(state);
    return { access_token: `mock-token-${newId}`, token_type: 'bearer', user: newUser };
  },

  switchProfile(id: number) {
    const state = loadState();
    const user = state.users.find((u) => u.id === id) || state.users[0];
    state.activeUserId = user.id;
    saveState(state);
    return { access_token: `mock-token-${user.id}`, token_type: 'bearer', user };
  },

  getCrops(): FarmerCrop[] {
    const state = loadState();
    return state.crops.filter((c) => c.user_id === state.activeUserId);
  },

  addCrop(data: any): FarmerCrop {
    const state = loadState();
    const crop: FarmerCrop = {
      id: state.nextId++,
      user_id: state.activeUserId,
      crop_name: data.crop_name,
      variety: data.variety,
      farming_type: data.farming_type || 'IPM',
      farm_area_acres: Number(data.farm_area_acres) || 1.0,
      sowing_date: data.sowing_date,
      stage: data.stage || 'Vegetative',
      notes: data.notes,
    };
    state.crops.push(crop);
    saveState(state);
    return crop;
  },

  deleteCrop(id: number) {
    const state = loadState();
    state.crops = state.crops.filter((c) => c.id !== id);
    saveState(state);
    return { status: 'success' };
  },

  getActivities(crop?: string, isOrganic?: boolean): FarmingActivity[] {
    const state = loadState();
    let list = state.activities.filter((a) => a.user_id === state.activeUserId);
    if (crop && crop.trim()) {
      const q = crop.trim().toLowerCase();
      list = list.filter((a) => a.crop_name.toLowerCase().includes(q));
    }
    if (isOrganic !== undefined) {
      list = list.filter((a) => a.is_organic === isOrganic);
    }
    return list.sort((a, b) => b.activity_date.localeCompare(a.activity_date));
  },

  logActivity(data: any): FarmingActivity {
    const state = loadState();
    const act: FarmingActivity = {
      id: state.nextId++,
      user_id: state.activeUserId,
      crop_name: data.crop_name,
      activity_date: data.activity_date,
      activity_type: data.activity_type,
      pest_disease: data.pest_disease,
      product_used: data.product_used,
      quantity: data.quantity,
      is_organic: Boolean(data.is_organic),
      cost: Number(data.cost) || 0,
      notes: data.notes,
      follow_up_date: data.follow_up_date,
      status: data.status || 'Completed',
    };
    state.activities.unshift(act);
    saveState(state);
    return act;
  },

  deleteActivity(id: number) {
    const state = loadState();
    state.activities = state.activities.filter((a) => a.id !== id);
    saveState(state);
    return { status: 'success' };
  },

  getNotifications(): NotificationItem[] {
    const state = loadState();
    return state.notifications.filter((n) => n.user_id === state.activeUserId);
  },

  markNotificationRead(id: number) {
    const state = loadState();
    const target = state.notifications.find((n) => n.id === id);
    if (target) target.is_read = true;
    saveState(state);
    return { status: 'success', id };
  },

  markAllNotificationsRead() {
    const state = loadState();
    state.notifications.forEach((n) => {
      if (n.user_id === state.activeUserId) n.is_read = true;
    });
    saveState(state);
    return { status: 'success' };
  },

  getDiseaseHistory(): DiseasePrediction[] {
    const state = loadState();
    return state.diagnoses.filter((d) => d.user_id === state.activeUserId || d.user_id === null);
  },

  analyzeDisease(cropName: string, file: File): DiseasePrediction {
    const state = loadState();
    const key = cropName.trim().toLowerCase();
    const candidates = DISEASE_KB[key] || DISEASE_KB.tomato;
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    const prediction: MockDisease = {
      id: state.nextId++,
      user_id: state.activeUserId,
      crop_name: cropName,
      ...chosen,
      image_filename: file.name,
      is_demo_mode: true,
      created_at: new Date().toISOString(),
    };
    state.diagnoses.unshift(prediction);
    saveState(state);
    return prediction;
  },

  getPesticides(params: Record<string, string> = {}): Pesticide[] {
    let list = MOCK_PESTICIDES;
    if (params.crop) {
      const q = params.crop.toLowerCase();
      list = list.filter((p) => p.registered_crops.toLowerCase().includes(q));
    }
    if (params.category) {
      const q = params.category.toLowerCase();
      list = list.filter((p) => p.category.toLowerCase().includes(q));
    }
    if (params.toxicity) {
      const q = params.toxicity.toLowerCase();
      list = list.filter((p) => p.toxicity_band.toLowerCase().includes(q));
    }
    if (params.search) {
      const q = params.search.toLowerCase();
      list = list.filter(
        (p) =>
          p.brand_name.toLowerCase().includes(q) ||
          p.technical_name.toLowerCase().includes(q) ||
          p.target_pests.toLowerCase().includes(q) ||
          p.registered_crops.toLowerCase().includes(q)
      );
    }
    return list;
  },

  getOrganicAlternatives(params: Record<string, string> = {}): OrganicAlternative[] {
    let list = MOCK_ORGANIC_ALTERNATIVES;
    if (params.category) {
      const q = params.category.toLowerCase();
      list = list.filter((o) => o.category.toLowerCase().includes(q));
    }
    if (params.search) {
      const q = params.search.toLowerCase();
      list = list.filter(
        (o) =>
          o.name.toLowerCase().includes(q) ||
          o.category.toLowerCase().includes(q) ||
          o.target_pests.toLowerCase().includes(q) ||
          o.suitable_crops.toLowerCase().includes(q)
      );
    }
    return list;
  },

  getComparisons(crop?: string, pest?: string): ComparisonItem[] {
    let list = MOCK_COMPARISONS;
    if (crop && crop.trim()) {
      const q = crop.trim().toLowerCase();
      list = list.filter((c) => c.crop.toLowerCase().includes(q));
    }
    if (pest && pest.trim()) {
      const q = pest.trim().toLowerCase();
      list = list.filter((c) => c.pest_disease.toLowerCase().includes(q));
    }
    return list;
  },

  getRegionalAdvisories(params: Record<string, string> = {}): RegionalAdvisory[] {
    let list = MOCK_REGIONAL_ADVISORIES;
    if (params.state) {
      const q = params.state.toLowerCase();
      list = list.filter((r) => r.state.toLowerCase().includes(q));
    }
    if (params.season) {
      const q = params.season.toLowerCase();
      list = list.filter((r) => r.season.toLowerCase().includes(q));
    }
    return list;
  },

  getArticles(category?: string, search?: string): EducationalResource[] {
    let list = MOCK_ARTICLES;
    if (category && category !== 'All') {
      const q = category.toLowerCase();
      list = list.filter((a) => a.category.toLowerCase().includes(q));
    }
    if (search && search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.summary.toLowerCase().includes(q) ||
          a.tags.toLowerCase().includes(q)
      );
    }
    return list;
  },

  askAssistant(message: string, sessionId: string = 'default-session', language: string = 'en') {
    const q = message.toLowerCase();
    let response = '';
    const sources: string[] = [];

    if (q.includes('jeevamrut') || q.includes('ಜೀವಾಮೃತ') || q.includes('जीवामृत')) {
      sources.push('National Centre of Organic and Natural Farming (NCOF) Guidelines');
      response =
        language === 'kn'
          ? '**ಜೀವಾಮೃತ ತಯಾರಿಕೆ:** 200 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ 10 ಕೆಜಿ ದೇಶಿ ಹಸುವಿನ ಸಗಣಿ, 10 ಲೀಟರ್ ಗಂಜಲ, 2 ಕೆಜಿ ಬೆಲ್ಲ, 2 ಕೆಜಿ ಕಡಲೆ ಹಿಟ್ಟು ಮತ್ತು ಒಂದು ಹಿಡಿ ಫಲವತ್ತಾದ ಮಣ್ಣನ್ನು ಬೆರೆಸಿ 4-5 ದಿನ ಹುದುಗಿಸಿ.'
          : language === 'hi'
          ? '**जीवामृत बनाने की विधि:** 200 लीटर पानी में 10 किग्रा देसी गाय का गोबर, 10 लीटर गोमूत्र, 2 किग्रा गुड़, 2 किग्रा बेसन और एक मुट्ठी खेत की मिट्टी मिलाकर 4-5 दिन छाया में किण्वित करें।'
          : '**Jeevamrutha Preparation (1 Acre / 200 L):**\nMix 10 kg desi cow dung, 10 L cow urine, 2 kg jaggery, 2 kg pulse flour, and a handful of fertile bund soil in 200 L water. Stir clockwise twice daily for 4-5 days and drench soil every 14 days.';
    } else if (q.includes('neem') || q.includes('ಬೇವು') || q.includes('नीम')) {
      sources.push('ICAR-IARI Bio-Pesticide Division');
      response =
        '**Neem Oil 10,000 ppm Advisory:** Mix 3-5 ml Neem Oil + 1 ml mild liquid soap per Litre of water. Spray early morning (6-8 AM) or evening (4:30-6:30 PM). Zero Pre-Harvest Interval (PHI = 0 days).';
    } else if (q.includes('blight') || q.includes('ಅಂಗಮಾರಿ') || q.includes('झुलसा')) {
      sources.push('ICAR-IIHR Tomato Disease Advisory', 'CIBRC Approved Product Gazette');
      response =
        '**Blight Management:**\n- *Organic:* Cold-pressed Neem Oil @ 3 ml/L or Trichoderma viride @ 5 g/L.\n- *Chemical:* Mancozeb 75% WP @ 2.5 g/L (7-day PHI) or Azoxystrobin + Difenoconazole @ 1.0 ml/L.';
    } else if (q.includes('safety') || q.includes('ppe') || q.includes('ಸುರಕ್ಷತ') || q.includes('सुरक्षा')) {
      sources.push('CIBRC Operator Safety Standards');
      response =
        '**Pesticide Safety Protocol:** Wear nitrile gloves, N95/vapor mask, goggles, and full-sleeve coverall. Never spray against wind. Triple-rinse and puncture empty containers.';
    } else {
      const matched = MOCK_PESTICIDES.find(
        (p) =>
          p.brand_name.toLowerCase().includes(q) ||
          p.registered_crops.toLowerCase().includes(q) ||
          p.target_pests.toLowerCase().includes(q)
      );
      if (matched) {
        sources.push(matched.source_reference);
        response = `**${matched.brand_name}** (${matched.category})\n- **Label Dosage:** ${matched.label_dosage} (Dilution: ${matched.dilution_ratio})\n- **Pre-Harvest Interval (PHI):** ${matched.pre_harvest_interval_days} days\n- **Toxicity Band:** ${matched.toxicity_band} Triangle`;
      } else {
        sources.push('KrishiRakshak Agricultural Knowledge Base (ICAR / NCOF)');
        response =
          `Regarding *"${message}"*: Assess pest density against Economic Threshold Levels (ETL) first. Prioritize organic agents like *Trichoderma viride*, *Beauveria bassiana*, and Neem Oil 10,000 ppm. If chemical spraying is needed, pick Green or Blue triangle CIBRC-approved labels and strictly observe the Pre-Harvest Interval (PHI).`;
      }
    }

    return {
      response,
      session_id: sessionId,
      language,
      sources,
      suggested_questions: [
        'How can I prepare Jeevamrutha at home?',
        'What is the recommended pesticide dosage for Tomato Early Blight?',
        'What safety precautions should I take when spraying insecticides?',
      ],
    };
  },

  async getDashboard(): Promise<DashboardData> {
    const farmer = this.getActiveUser();
    const crops = this.getCrops();
    const activities = this.getActivities();
    const notifications = this.getNotifications().filter((n) => !n.is_read);
    const diagnoses = this.getDiseaseHistory().slice(0, 3);
    const weather = await getMockWeather(farmer.district);

    const totalArea = crops.reduce((sum, c) => sum + c.farm_area_acres, 0);
    const organicCount = activities.filter((a) => a.is_organic).length;
    const chemicalCount = activities.filter((a) => !a.is_organic).length;
    const totalCost = activities.reduce((sum, a) => sum + a.cost, 0);

    return {
      farmer,
      stats: {
        total_crops: crops.length,
        total_acres: Number(totalArea.toFixed(2)),
        total_activities: activities.length,
        organic_treatments: organicCount,
        chemical_treatments: chemicalCount,
        total_expenditure: Number(totalCost.toFixed(2)),
        unread_alerts: notifications.length,
      },
      crops,
      recent_activities: activities.slice(0, 5),
      reminders: activities
        .filter((a) => a.follow_up_date && a.status === 'Pending')
        .map((a) => ({
          id: a.id,
          crop: a.crop_name,
          treatment: a.product_used || a.activity_type,
          date: a.follow_up_date || '',
          status: a.status,
        })),
      recent_diagnoses: diagnoses.map((d) => ({
        id: d.id,
        crop_name: d.crop_name,
        disease_name: d.disease_name,
        confidence: d.confidence,
        severity: d.severity,
        created_at: d.created_at ? new Date(d.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : 'Recent',
      })),
      notifications,
      weather: {
        district: weather.district,
        state: weather.state,
        current: weather.current,
        spraying_advisory: weather.spraying_advisory,
      },
    };
  },
};
