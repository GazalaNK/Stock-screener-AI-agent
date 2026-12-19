import type {
  KarnatakaHub,
  KarnatakaStartup,
  MarketStage,
  QuarterlyPoint,
  StartupSector,
} from '../types/startup.ts';

interface SeedBlueprint {
  ticker: string;
  name: string;
  tagline: string;
  hub: KarnatakaHub;
  microHub: string;
  sector: StartupSector;
  subSector: string;
  stage: MarketStage;
  foundedYear: number;
  annualRevenueCr: number;
  revenueGrowthYoYPct: number;
  grossMarginPct: number;
  ebitdaMarginPct: number;
  evToSales: number;
  debtToEquity: number;
  cashReservesCr: number;
  ltvToCac: number;
  nrrPct: number;
  headcount: number;
  leadInvestors: string[];
  keyCatalyst: string;
  keyRisk: string;
  priceChange30dPct: number;
}

const FLAGSHIP_STARTUPS: SeedBlueprint[] = [
  {
    ticker: 'KVRX',
    name: 'Kaveri Silicon Labs',
    tagline: 'Low-power RISC-V edge AI inference chips for industrial cameras',
    hub: 'Bengaluru',
    microHub: 'Whitefield ITPB',
    sector: 'Semiconductor & Hardware',
    subSector: 'Edge AI SoC',
    stage: 'Pre-IPO Secondary',
    foundedYear: 2022,
    annualRevenueCr: 68.4,
    revenueGrowthYoYPct: 118,
    grossMarginPct: 64.5,
    ebitdaMarginPct: 16.2,
    evToSales: 8.4,
    debtToEquity: 0.14,
    cashReservesCr: 94.0,
    ltvToCac: 5.4,
    nrrPct: 132,
    headcount: 142,
    leadInvestors: ['Peak XV', 'Celesta Capital', 'Karnataka Semiconductor Fund'],
    keyCatalyst: 'Tape-out of 12nm vision SoC with 3 Tier-1 automotive OEMs',
    keyRisk: 'Foundry wafer allocation lead times exceeding 16 weeks',
    priceChange30dPct: 14.6,
  },
  {
    ticker: 'NARM',
    name: 'Narmada Grid Mobility',
    tagline: 'LFP thermal-managed battery packs and fast-swap stations for 3W fleets',
    hub: 'Tumakuru',
    microHub: 'Vasanthanarasapura EV Park',
    sector: 'EV & CleanTech',
    subSector: 'Battery Systems',
    stage: 'Listed SME',
    foundedYear: 2021,
    annualRevenueCr: 112.0,
    revenueGrowthYoYPct: 86,
    grossMarginPct: 33.8,
    ebitdaMarginPct: 14.5,
    evToSales: 4.1,
    debtToEquity: 0.38,
    cashReservesCr: 58.0,
    ltvToCac: 4.1,
    nrrPct: 121,
    headcount: 230,
    leadInvestors: ['Blume Ventures', 'SIDBI EV Fund'],
    keyCatalyst: 'BMTC feeder fleet contract covering 1,800 electric autos',
    keyRisk: 'Lithium carbonate import price volatility',
    priceChange30dPct: 9.2,
  },
  {
    ticker: 'SAHY',
    name: 'Sahyadri BioSystems',
    tagline: 'Precision fermentation enzymes for specialty coffee & spice processing',
    hub: 'Mysuru',
    microHub: 'Hebbal Industrial Estate',
    sector: 'BioTech & MedTech',
    subSector: 'Industrial BioTech',
    stage: 'Listed SME',
    foundedYear: 2021,
    annualRevenueCr: 44.5,
    revenueGrowthYoYPct: 64,
    grossMarginPct: 71.2,
    ebitdaMarginPct: 22.8,
    evToSales: 5.2,
    debtToEquity: 0.11,
    cashReservesCr: 39.5,
    ltvToCac: 4.8,
    nrrPct: 118,
    headcount: 96,
    leadInvestors: ['C-CAMP Bio', 'Ankur Capital'],
    keyCatalyst: 'EU food-grade export clearance boosting margins by 420 bps',
    keyRisk: 'Seasonal harvest cycle concentration in Q3',
    priceChange30dPct: 11.4,
  },
  {
    ticker: 'BHAR',
    name: 'Bharani Indic AI',
    tagline: 'Enterprise voice & document agents fluent in 14 Indian languages',
    hub: 'Bengaluru',
    microHub: 'Koramangala 4th Block',
    sector: 'AI & DeepTech',
    subSector: 'Vernacular Foundation Models',
    stage: 'Series A-B',
    foundedYear: 2023,
    annualRevenueCr: 39.2,
    revenueGrowthYoYPct: 165,
    grossMarginPct: 79.4,
    ebitdaMarginPct: 6.8,
    evToSales: 11.5,
    debtToEquity: 0.04,
    cashReservesCr: 82.0,
    ltvToCac: 6.1,
    nrrPct: 138,
    headcount: 88,
    leadInvestors: ['Lightspeed India', 'Elevation Capital'],
    keyCatalyst: 'Deployment across 4 private sector banks for rural collections',
    keyRisk: 'GPU inference cost compression from open-weight models',
    priceChange30dPct: 18.3,
  },
  {
    ticker: 'KARV',
    name: 'Karavali Marine Drones',
    tagline: 'Autonomous surface & aerial UAVs for coastal port inspection',
    hub: 'Mangaluru',
    microHub: 'Bejai Tech Corridor',
    sector: 'SpaceTech & Robotics',
    subSector: 'Autonomous Robotics',
    stage: 'Series A-B',
    foundedYear: 2022,
    annualRevenueCr: 28.6,
    revenueGrowthYoYPct: 94,
    grossMarginPct: 58.0,
    ebitdaMarginPct: 11.4,
    evToSales: 5.9,
    debtToEquity: 0.19,
    cashReservesCr: 34.0,
    ltvToCac: 4.5,
    nrrPct: 124,
    headcount: 74,
    leadInvestors: ['Speciale Invest', 'Pi Ventures'],
    keyCatalyst: 'New Mangalore Port & Indian Coast Guard multi-year AMC',
    keyRisk: 'DGCA airspace certification timelines for BVLOS',
    priceChange30dPct: 7.8,
  },
  {
    ticker: 'UDYM',
    name: 'UdyamLedger FinTech',
    tagline: 'Real-time GST invoice discounting & cash-flow underwriting for MSMEs',
    hub: 'Hubballi-Dharwad',
    microHub: 'Deshpande Sandbox',
    sector: 'FinTech & SaaS',
    subSector: 'MSME Credit Infra',
    stage: 'Listed SME',
    foundedYear: 2021,
    annualRevenueCr: 84.0,
    revenueGrowthYoYPct: 72,
    grossMarginPct: 82.5,
    ebitdaMarginPct: 26.4,
    evToSales: 4.6,
    debtToEquity: 0.25,
    cashReservesCr: 66.0,
    ltvToCac: 5.2,
    nrrPct: 127,
    headcount: 158,
    leadInvestors: ['3one4 Capital', 'Omidyar Network'],
    keyCatalyst: 'ONDC & OCEN protocol volume up 2.4x across Tier-2 Karnataka',
    keyRisk: 'RBI digital lending provisioning norm adjustments',
    priceChange30dPct: 12.1,
  },
  {
    ticker: 'BELG',
    name: 'Belagavi AeroForge',
    tagline: '5-axis CNC titanium actuation assemblies for smallsat launchers',
    hub: 'Belagavi',
    microHub: 'Udyambag Aerospace SEZ',
    sector: 'SpaceTech & Robotics',
    subSector: 'Aerospace Manufacturing',
    stage: 'Pre-IPO Secondary',
    foundedYear: 2022,
    annualRevenueCr: 76.5,
    revenueGrowthYoYPct: 81,
    grossMarginPct: 48.6,
    ebitdaMarginPct: 19.8,
    evToSales: 4.8,
    debtToEquity: 0.34,
    cashReservesCr: 45.0,
    ltvToCac: 4.9,
    nrrPct: 129,
    headcount: 185,
    leadInvestors: ['MountTech Growth', 'Bharat Forge Ventures'],
    keyCatalyst: '₹140 Cr export order book from European micro-launcher OEMs',
    keyRisk: 'Specialty aerospace alloy import customs bottlenecks',
    priceChange30dPct: 6.4,
  },
  {
    ticker: 'MANP',
    name: 'Manipal Clinix AI',
    tagline: 'Point-of-care retinal & cardiac triage diagnostics for rural clinics',
    hub: 'Udupi-Manipal',
    microHub: 'Manipal BioIncubator',
    sector: 'BioTech & MedTech',
    subSector: 'Clinical Diagnostics',
    stage: 'Series A-B',
    foundedYear: 2022,
    annualRevenueCr: 31.4,
    revenueGrowthYoYPct: 106,
    grossMarginPct: 74.0,
    ebitdaMarginPct: 8.5,
    evToSales: 6.3,
    debtToEquity: 0.08,
    cashReservesCr: 41.0,
    ltvToCac: 4.7,
    nrrPct: 123,
    headcount: 82,
    leadInvestors: ['HealthQuad', 'Chiratae Ventures'],
    keyCatalyst: 'Karnataka PHC state-wide screening rollout in 14 districts',
    keyRisk: 'CDSCO Class C device renewal cycles',
    priceChange30dPct: 10.5,
  },
  {
    ticker: 'MLND',
    name: 'Malnad AgriChain',
    tagline: 'IoT cold-chain crates & export provenance for arecanut and pepper',
    hub: 'Shivamogga',
    microHub: 'Sagara Agri Corridor',
    sector: 'AgriTech & Food',
    subSector: 'Post-Harvest Cold Chain',
    stage: 'Series A-B',
    foundedYear: 2022,
    annualRevenueCr: 52.8,
    revenueGrowthYoYPct: 58,
    grossMarginPct: 41.5,
    ebitdaMarginPct: 13.2,
    evToSales: 3.4,
    debtToEquity: 0.29,
    cashReservesCr: 28.0,
    ltvToCac: 3.9,
    nrrPct: 115,
    headcount: 118,
    leadInvestors: ['Omnivore', 'NABVENTURES'],
    keyCatalyst: 'Direct Middle East F&B procurement contracts cutting spoilage by 62%',
    keyRisk: 'Monsoon freight disruptions along Western Ghats routes',
    priceChange30dPct: 4.9,
  },
  {
    ticker: 'HSRQ',
    name: 'HSR QuantSec',
    tagline: 'Automated cloud runtime security & SOC2 continuous compliance SaaS',
    hub: 'Bengaluru',
    microHub: 'HSR Layout Sector 2',
    sector: 'FinTech & SaaS',
    subSector: 'DevSecOps SaaS',
    stage: 'Pre-IPO Secondary',
    foundedYear: 2021,
    annualRevenueCr: 95.0,
    revenueGrowthYoYPct: 91,
    grossMarginPct: 86.2,
    ebitdaMarginPct: 18.4,
    evToSales: 9.2,
    debtToEquity: 0.05,
    cashReservesCr: 112.0,
    ltvToCac: 6.4,
    nrrPct: 136,
    headcount: 164,
    leadInvestors: ['Accel India', 'Nexus Venture Partners'],
    keyCatalyst: 'US enterprise ARR crossed $8M with sub-5% annual logo churn',
    keyRisk: 'Intense pricing competition from global CNAPP incumbents',
    priceChange30dPct: 15.1,
  },
  {
    ticker: 'KALB',
    name: 'Kalyana Solar Microgrids',
    tagline: 'AI-balanced solar + storage microgrids for rural cold storage & mills',
    hub: 'Kalaburagi',
    microHub: 'Jewargi Road Industrial Zone',
    sector: 'EV & CleanTech',
    subSector: 'Distributed Solar',
    stage: 'Listed SME',
    foundedYear: 2021,
    annualRevenueCr: 61.2,
    revenueGrowthYoYPct: 67,
    grossMarginPct: 38.4,
    ebitdaMarginPct: 15.6,
    evToSales: 3.7,
    debtToEquity: 0.42,
    cashReservesCr: 31.0,
    ltvToCac: 3.8,
    nrrPct: 116,
    headcount: 135,
    leadInvestors: ['Avaana Capital', 'Sangam Ventures'],
    keyCatalyst: 'Kalyana Karnataka 450-village agricultural feeder electrification',
    keyRisk: 'DISCOM net-metering tariff policy revisions',
    priceChange30dPct: 8.1,
  },
  {
    ticker: 'DVNG',
    name: 'Davanagere LoomOS',
    tagline: 'Computer-vision defect detection & ERP for automated textile mills',
    hub: 'Davanagere',
    microHub: 'Harihar Tech Cluster',
    sector: 'Commerce & Logistics',
    subSector: 'Industrial SaaS',
    stage: 'Seed',
    foundedYear: 2023,
    annualRevenueCr: 14.8,
    revenueGrowthYoYPct: 132,
    grossMarginPct: 68.0,
    ebitdaMarginPct: 9.2,
    evToSales: 4.5,
    debtToEquity: 0.12,
    cashReservesCr: 18.5,
    ltvToCac: 4.4,
    nrrPct: 125,
    headcount: 46,
    leadInvestors: ['India Quotient', 'Campus Fund'],
    keyCatalyst: 'Adopted by 85 spinning & weaving units across Central Karnataka',
    keyRisk: 'Longer working-capital cycles among small textile buyers',
    priceChange30dPct: 13.4,
  },
  {
    ticker: 'ORRV',
    name: 'Bellandur Vault Pay',
    tagline: 'Programmable escrow & cross-border treasury rails for SaaS exporters',
    hub: 'Bengaluru',
    microHub: 'Outer Ring Road',
    sector: 'FinTech & SaaS',
    subSector: 'Cross-Border Treasury',
    stage: 'Series A-B',
    foundedYear: 2022,
    annualRevenueCr: 57.6,
    revenueGrowthYoYPct: 112,
    grossMarginPct: 81.0,
    ebitdaMarginPct: 11.8,
    evToSales: 7.4,
    debtToEquity: 0.06,
    cashReservesCr: 74.0,
    ltvToCac: 5.5,
    nrrPct: 131,
    headcount: 109,
    leadInvestors: ['Sequoia Surge', 'Beenext'],
    keyCatalyst: 'RBI PA-CB cross-border license approval unlocking 2.1x TPV',
    keyRisk: 'FX spread compression from Tier-1 private banks',
    priceChange30dPct: 11.9,
  },
  {
    ticker: 'INDR',
    name: 'Indiranagar Commerce Cloud',
    tagline: 'Quick-commerce dark-store inventory routing & demand forecasting',
    hub: 'Bengaluru',
    microHub: 'Indiranagar 100ft Road',
    sector: 'Commerce & Logistics',
    subSector: 'Retail Supply Chain',
    stage: 'Pre-IPO Secondary',
    foundedYear: 2021,
    annualRevenueCr: 134.0,
    revenueGrowthYoYPct: 48,
    grossMarginPct: 52.0,
    ebitdaMarginPct: -6.5,
    evToSales: 13.8,
    debtToEquity: 0.78,
    cashReservesCr: 42.0,
    ltvToCac: 2.3,
    nrrPct: 104,
    headcount: 310,
    leadInvestors: ['Tiger Global', 'Steadview'],
    keyCatalyst: 'Expansion into 18 Tier-2 cities across South India',
    keyRisk: 'High customer acquisition burn & elevated EV/Sales valuation multiple',
    priceChange30dPct: -8.7,
  },
  {
    ticker: 'YELH',
    name: 'Yelahanka Orbital',
    tagline: 'Hall-effect electric thrusters & flight computers for LEO constellations',
    hub: 'Bengaluru',
    microHub: 'Yelahanka Aerospace Park',
    sector: 'SpaceTech & Robotics',
    subSector: 'Satellite Propulsion',
    stage: 'Series A-B',
    foundedYear: 2022,
    annualRevenueCr: 33.0,
    revenueGrowthYoYPct: 124,
    grossMarginPct: 61.5,
    ebitdaMarginPct: 10.6,
    evToSales: 7.9,
    debtToEquity: 0.16,
    cashReservesCr: 61.0,
    ltvToCac: 5.0,
    nrrPct: 128,
    headcount: 92,
    leadInvestors: ['Kalaari Capital', 'IN-SPACe Seed'],
    keyCatalyst: 'Flight heritage achieved on PSLV-C61 payload with zero anomalies',
    keyRisk: 'Launch manifest delays impacting milestone revenue recognition',
    priceChange30dPct: 16.2,
  },
  {
    ticker: 'CHAM',
    name: 'Chamundi Photonics',
    tagline: 'Silicon photonics optical interconnects for AI data center racks',
    hub: 'Mysuru',
    microHub: 'SJCE-STEP Campus',
    sector: 'Semiconductor & Hardware',
    subSector: 'Optical Interconnects',
    stage: 'Series A-B',
    foundedYear: 2023,
    annualRevenueCr: 24.4,
    revenueGrowthYoYPct: 142,
    grossMarginPct: 66.8,
    ebitdaMarginPct: 12.1,
    evToSales: 6.8,
    debtToEquity: 0.09,
    cashReservesCr: 48.0,
    ltvToCac: 5.7,
    nrrPct: 134,
    headcount: 64,
    leadInvestors: ['WRVI Capital', 'Endiya Partners'],
    keyCatalyst: '800G transceiver qualification with two hyperscale colocation operators',
    keyRisk: 'Cleanroom packaging yield ramp risks',
    priceChange30dPct: 19.4,
  },
  {
    ticker: 'ELEC',
    name: 'Hosur Road Cobotics',
    tagline: 'Force-sensing collaborative welding arms for auto-ancillary SMEs',
    hub: 'Bengaluru',
    microHub: 'Electronic City Phase 1',
    sector: 'SpaceTech & Robotics',
    subSector: 'Industrial Cobots',
    stage: 'Listed SME',
    foundedYear: 2021,
    annualRevenueCr: 79.2,
    revenueGrowthYoYPct: 62,
    grossMarginPct: 49.4,
    ebitdaMarginPct: 17.9,
    evToSales: 4.3,
    debtToEquity: 0.22,
    cashReservesCr: 52.0,
    ltvToCac: 4.6,
    nrrPct: 122,
    headcount: 174,
    leadInvestors: ['Aavishkaar', 'TVS Ventures'],
    keyCatalyst: 'RaaS subscription fleet crossed 620 deployed robotic cells',
    keyRisk: 'Servo motor import dependency from Japan',
    priceChange30dPct: 8.8,
  },
  {
    ticker: 'PEEN',
    name: 'Peenya GaN Power',
    tagline: 'High-efficiency Gallium Nitride power modules for EV onboard chargers',
    hub: 'Bengaluru',
    microHub: 'Peenya Industrial Area',
    sector: 'EV & CleanTech',
    subSector: 'Power Electronics',
    stage: 'Series A-B',
    foundedYear: 2022,
    annualRevenueCr: 46.8,
    revenueGrowthYoYPct: 98,
    grossMarginPct: 54.2,
    ebitdaMarginPct: 13.7,
    evToSales: 5.5,
    debtToEquity: 0.18,
    cashReservesCr: 44.0,
    ltvToCac: 4.9,
    nrrPct: 126,
    headcount: 112,
    leadInvestors: ['Micelio Fund', 'Matrix India'],
    keyCatalyst: 'Design win in two-wheeler 3.3kW fast charger platform',
    keyRisk: 'Epitaxial wafer supply concentration',
    priceChange30dPct: 10.1,
  },
  {
    ticker: 'MANG',
    name: 'Netravati OceanBiotech',
    tagline: 'Marine microalgae omega-3 & biodegradable bioplastics extraction',
    hub: 'Mangaluru',
    microHub: 'Baikampady Industrial Area',
    sector: 'BioTech & MedTech',
    subSector: 'Marine BioTech',
    stage: 'Seed',
    foundedYear: 2023,
    annualRevenueCr: 16.5,
    revenueGrowthYoYPct: 114,
    grossMarginPct: 62.5,
    ebitdaMarginPct: -4.2,
    evToSales: 5.8,
    debtToEquity: 0.15,
    cashReservesCr: 22.0,
    ltvToCac: 3.7,
    nrrPct: 119,
    headcount: 48,
    leadInvestors: ['Rainmatter', 'Social Alpha'],
    keyCatalyst: 'Pilot off-take signed with European nutraceutical distributor',
    keyRisk: 'Photobioreactor scaling capex requirements',
    priceChange30dPct: 5.4,
  },
  {
    ticker: 'KORA',
    name: 'Koramangala HyperMart D2C',
    tagline: 'Discounted impulse beauty & fast-fashion aggregator with heavy ad spend',
    hub: 'Bengaluru',
    microHub: 'Koramangala 6th Block',
    sector: 'Commerce & Logistics',
    subSector: 'D2C Consumer Brand',
    stage: 'Series A-B',
    foundedYear: 2022,
    annualRevenueCr: 91.0,
    revenueGrowthYoYPct: 24,
    grossMarginPct: 44.0,
    ebitdaMarginPct: -18.5,
    evToSales: 10.4,
    debtToEquity: 0.95,
    cashReservesCr: 14.0,
    ltvToCac: 1.6,
    nrrPct: 89,
    headcount: 215,
    leadInvestors: ['Global Consumer Fund', 'Alpha Wave'],
    keyCatalyst: 'Offline kiosk rollout in 12 malls',
    keyRisk: 'Rapid cash burn (<10 mo runway) and deteriorating LTV/CAC',
    priceChange30dPct: -14.2,
  },
];

// Deterministic PRNG so all 100 startups have stable, reproducible fundamentals
function createRng(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function roundTo(val: number, decimals: number): number {
  const factor = Math.pow(10, decimals);
  return Math.round(val * factor) / factor;
}

const HUB_CONFIG: Record<
  KarnatakaHub,
  { microHubs: string[]; weight: number }
> = {
  Bengaluru: {
    microHubs: [
      'HSR Layout',
      'Koramangala',
      'Whitefield',
      'Indiranagar',
      'Electronic City',
      'Hebbal',
      'Jayanagar',
      'Yelahanka',
      'Malleshwaram',
    ],
    weight: 42,
  },
  Mysuru: {
    microHubs: ['Hebbal Industrial', 'Vijayanagar', 'SJCE Tech Park', 'Hootagalli'],
    weight: 12,
  },
  Mangaluru: {
    microHubs: ['Bejai', 'Derebail IT Park', 'Baikampady', 'Kankanady'],
    weight: 10,
  },
  'Hubballi-Dharwad': {
    microHubs: ['Deshpande Sandbox', 'Gokul Road', 'IIT Dharwad Park', 'Unkal'],
    weight: 10,
  },
  Belagavi: {
    microHubs: ['Udyambag SEZ', 'Tilakwadi', 'Macche Industrial'],
    weight: 7,
  },
  'Udupi-Manipal': {
    microHubs: ['Manipal BioPark', 'End Point Road', 'Shivally'],
    weight: 6,
  },
  Tumakuru: {
    microHubs: ['Vasanthanarasapura', 'Batawadi', 'Kyathasandra'],
    weight: 5,
  },
  Shivamogga: {
    microHubs: ['Machenahalli', 'Sagara Road', 'Vinoba Nagar'],
    weight: 3,
  },
  Kalaburagi: {
    microHubs: ['Jewargi Road', 'Sedam Road', 'Nandur Kesaratgi'],
    weight: 3,
  },
  Davanagere: {
    microHubs: ['Harihar Tech Cluster', 'Vidyanagar', 'Karur Industrial'],
    weight: 2,
  },
};

const SECTOR_CONFIG: Record<
  StartupSector,
  {
    subSectors: string[];
    grossMarginRange: [number, number];
    evSalesRange: [number, number];
    growthRange: [number, number];
    investors: string[][];
    catalysts: string[];
    risks: string[];
  }
> = {
  'AI & DeepTech': {
    subSectors: ['Agentic Workflows', 'Edge Vision', 'Indic Voice AI', 'Synthetic Data', 'Code Intelligence'],
    grossMarginRange: [68, 86],
    evSalesRange: [4.2, 14.5],
    growthRange: [45, 185],
    investors: [
      ['Peak XV', 'Accion Venture'],
      ['Lightspeed India', 'Speciale Invest'],
      ['Elevation Capital', 'Pi Ventures'],
      ['Nexus Venture Partners', 'Stellaris'],
    ],
    catalysts: [
      'Enterprise multi-year SaaS contracts signed with 4 NIFTY 50 accounts',
      'Proprietary Kannada & multilingual inference latency cut by 52%',
      'SOC2 Type II + ISO 27001 certification unlocking US mid-market pipeline',
      'Self-serve developer API usage expanding 3.1x YoY',
    ],
    risks: [
      'Hyperscaler foundation model commoditization compressing pricing power',
      'Long enterprise procurement cycles stretching DSO beyond 90 days',
      'High senior ML engineering attrition in Bengaluru corridor',
    ],
  },
  'FinTech & SaaS': {
    subSectors: ['MSME Treasury', 'ONDC Credit', 'RegTech', 'B2B Payments', 'Vertical ERP'],
    grossMarginRange: [72, 88],
    evSalesRange: [3.2, 11.2],
    growthRange: [35, 135],
    investors: [
      ['3one4 Capital', 'Beenext'],
      ['Matrix Partners India', 'Quona Capital'],
      ['Accel India', 'Prime Venture Partners'],
      ['Blume Ventures', 'Kalaari Capital'],
    ],
    catalysts: [
      'Account Aggregator & OCEN rail integration lifting loan origination 2.2x',
      'Net revenue retention holding above 125% across mid-market cohorts',
      'Launch of automated GST reconciliation module boosting ARPU by 28%',
      'Positive operating cash flow achieved two quarters ahead of guidance',
    ],
    risks: [
      'Regulatory shifts in RBI digital lending and FLDG caps',
      'Rising NPAs in unsecured Tier-3 merchant cohorts',
      'Customer acquisition cost inflation in competitive SME SaaS',
    ],
  },
  'EV & CleanTech': {
    subSectors: ['LFP Battery Packs', '2W Powertrain', 'Solar Microgrids', 'Green Hydrogen', 'Smart Charging'],
    grossMarginRange: [28, 52],
    evSalesRange: [2.4, 7.8],
    growthRange: [40, 145],
    investors: [
      ['Micelio Fund', 'Avaana Capital'],
      ['Blume Ventures', 'SIDBI CleanTech'],
      ['Omnivore', 'Climake'],
      ['Chiratae Ventures', 'Bharat Innovation Fund'],
    ],
    catalysts: [
      'PLI-linked local cell assembly reducing BOM cost by 14%',
      'State transport & last-mile delivery fleet order book covering 18 months',
      'AIS-156 Phase 2 thermal safety certification across full pack lineup',
      'Expanding fast-swap network across Mysuru-Bengaluru-Tumakuru corridor',
    ],
    risks: [
      'Raw cell & rare-earth magnet supply chain exposure',
      'Subsidy policy changes affecting 2W/3W fleet purchase velocity',
      'Working capital intensity from hardware inventory cycles',
    ],
  },
  'SpaceTech & Robotics': {
    subSectors: ['CubeSat Subsystems', 'Warehouse AMRs', 'Agri Drones', 'Defense Autonomy', 'Precision Cobots'],
    grossMarginRange: [44, 66],
    evSalesRange: [3.8, 12.0],
    growthRange: [38, 150],
    investors: [
      ['Speciale Invest', 'MountTech Growth'],
      ['Pi Ventures', 'Kalaari Capital'],
      ['IN-SPACe Fund', '3one4 Capital'],
      ['Endiya Partners', 'Aavishkaar'],
    ],
    catalysts: [
      'IDEX defense & ISRO commercial payload contracts locked in',
      'Robotics-as-a-Service model driving 80% recurring gross margin',
      'DGCA Type Certification approved for autonomous agricultural fleet',
      'Export shipments commenced to Southeast Asian logistics hubs',
    ],
    risks: [
      'Lumpy government & defense milestone billing schedules',
      'Component import tariffs on high-precision actuators and optics',
      'Field service overhead across dispersed industrial deployments',
    ],
  },
  'Semiconductor & Hardware': {
    subSectors: ['RISC-V SoCs', 'Power ICs', 'Industrial IoT', 'Optical Modules', 'MEMS Sensors'],
    grossMarginRange: [48, 70],
    evSalesRange: [3.6, 11.4],
    growthRange: [42, 140],
    investors: [
      ['Celesta Capital', 'WRVI Capital'],
      ['Endiya Partners', 'Speciale Invest'],
      ['Karnataka Semi Fund', 'Peak XV'],
      ['Intel Capital', 'Exfinity Venture'],
    ],
    catalysts: [
      'India Semiconductor Mission DLI grant approval funding next tape-out',
      'Design win across 2 global consumer electronics ODMs',
      'Yield optimization on 22nm FDSOI pushing gross margin past 62%',
      'Smart meter IC shipment backlog exceeding 1.5M units',
    ],
    risks: [
      'Extended silicon validation and customer qualification cycles',
      'Foundry capacity allocation and packaging bottlenecks',
      'High upfront R&D mask-set capitalization needs',
    ],
  },
  'BioTech & MedTech': {
    subSectors: ['Point-of-Care Diagnostics', 'Genomics', 'Synthetic Biology', 'Remote Telemetry', 'Surgical Tools'],
    grossMarginRange: [56, 78],
    evSalesRange: [3.5, 10.2],
    growthRange: [30, 120],
    investors: [
      ['HealthQuad', 'C-CAMP Bio'],
      ['Ankur Capital', 'Chiratae Ventures'],
      ['Endiya Partners', 'Social Alpha'],
      ['Fireside Ventures', '3one4 Capital'],
    ],
    catalysts: [
      'CDSCO & CE-mark clearance enabling hospital chain procurement',
      'Consumable cartridge attach rate driving recurring diagnostic revenue',
      'Partnership with Manipal & Narayana Health clinical networks',
      'Patented bio-enzyme process lowering fermentation batch time by 35%',
    ],
    risks: [
      'Prolonged hospital procurement and reimbursement timelines',
      'Regulatory audit delays for Class C diagnostic devices',
      'Cold-chain reagent stability in tropical rural deployments',
    ],
  },
  'AgriTech & Food': {
    subSectors: ['Export Traceability', 'Cold-Chain IoT', 'Bio-Inputs', 'Precision Irrigation', 'Specialty Coffee Tech'],
    grossMarginRange: [32, 58],
    evSalesRange: [2.1, 6.4],
    growthRange: [28, 105],
    investors: [
      ['Omnivore', 'Ankur Capital'],
      ['NABVENTURES', 'Sangam Ventures'],
      ['Rainmatter', 'Aavishkaar'],
      ['Unitus Ventures', '3one4 Capital'],
    ],
    catalysts: [
      'EUDR compliance traceability platform onboarded 42,000 Malnad coffee growers',
      'Direct-to-export spice & millet processing plant operating at 84% capacity',
      'Bio-stimulant trials showed 19% yield lift across Davanagere maize belts',
      'Working capital turnover improved to 6.2x via FPO digital settlements',
    ],
    risks: [
      'Erratic monsoon patterns affecting seasonal agri-input demand',
      'Commodity price swings compressing farm-gate trading spreads',
      'Last-mile farmer adoption friction in non-irrigated districts',
    ],
  },
  'Commerce & Logistics': {
    subSectors: ['EV Last-Mile', 'B2B Industrial Market', 'D2C Heritage Brands', 'Port Freight Tech', 'Cold Warehouse'],
    grossMarginRange: [26, 56],
    evSalesRange: [1.8, 12.5],
    growthRange: [18, 115],
    investors: [
      ['India Quotient', 'Fireside Ventures'],
      ['Elevation Capital', 'A91 Partners'],
      ['Nexus Venture Partners', 'Matrix Partners India'],
      ['Stellaris', 'Lightbox'],
    ],
    catalysts: [
      'Hub-to-spoke EV linehaul fleet cut per-parcel cost by 23%',
      'Private-label B2B industrial catalog reached 41% gross margin',
      'Repeat D2C cohort retention surpassed 48% at 12 months',
      'Automated Mangalore-Bengaluru freight matching doubled truck utilization',
    ],
    risks: [
      'Aggressive discounting by well-funded horizontal quick-commerce rivals',
      'Driver & rider churn raising fulfillment SLA penalties',
      'High marketing CAC in crowded consumer categories',
    ],
  },
};

const GENERATED_NAME_PARTS: Array<{ name: string; ticker: string; sector: StartupSector; hub: KarnatakaHub; tagline: string }> = [
  { name: 'Vijayanagar Compute', ticker: 'VJCM', sector: 'AI & DeepTech', hub: 'Bengaluru', tagline: 'Distributed inference orchestration for regional fintech workloads' },
  { name: 'Tungabhadra CleanPower', ticker: 'TUNG', sector: 'EV & CleanTech', hub: 'Hubballi-Dharwad', tagline: 'Smart bidirectional solar inverters for commercial cold rooms' },
  { name: 'Mysore Silks & Looms AI', ticker: 'MSLM', sector: 'Commerce & Logistics', hub: 'Mysuru', tagline: 'B2B textile procurement & automated quality grading marketplace' },
  { name: 'Deccan Silicon Foundry', ticker: 'DCSL', sector: 'Semiconductor & Hardware', hub: 'Bengaluru', tagline: 'Analog mixed-signal IP cores for automotive BMS controllers' },
  { name: 'Ghat Robotics', ticker: 'GHAT', sector: 'SpaceTech & Robotics', hub: 'Belagavi', tagline: 'Autonomous steep-terrain inspection rovers for hydro & tunnel assets' },
  { name: 'Kaveri AgriSense', ticker: 'KVAG', sector: 'AgriTech & Food', hub: 'Mysuru', tagline: 'Satellite + soil-probe precision irrigation for sugarcane & paddy' },
  { name: 'Coastal MedDevices', ticker: 'CSTM', sector: 'BioTech & MedTech', hub: 'Udupi-Manipal', tagline: 'Portable low-radiation orthopedic fluoroscopy units' },
  { name: 'Namma Treasury Cloud', ticker: 'NMTC', sector: 'FinTech & SaaS', hub: 'Bengaluru', tagline: 'Automated cash-sweep and vendor payout treasury for D2C CFOs' },
  { name: 'Sharavathi HydroGen', ticker: 'SHRG', sector: 'EV & CleanTech', hub: 'Shivamogga', tagline: 'Modular PEM green hydrogen skids for specialty chemical plants' },
  { name: 'Dharwad MindWorks', ticker: 'DHMW', sector: 'AI & DeepTech', hub: 'Hubballi-Dharwad', tagline: 'Vision-language QA agents for pharmaceutical blister packaging' },
  { name: 'Kundapura SpiceChain', ticker: 'KDSP', sector: 'AgriTech & Food', hub: 'Udupi-Manipal', tagline: 'Blockchain & moisture-sensor export grading for coastal spices' },
  { name: 'Whitefield DevMesh', ticker: 'WFDM', sector: 'FinTech & SaaS', hub: 'Bengaluru', tagline: 'API observability & FinOps cost attribution platform' },
  { name: 'Kolar EV Drivetrains', ticker: 'KLRV', sector: 'EV & CleanTech', hub: 'Tumakuru', tagline: 'Rare-earth-free synchronous reluctance motors for e-LCVs' },
  { name: 'Netravati PortTech', ticker: 'NTVP', sector: 'Commerce & Logistics', hub: 'Mangaluru', tagline: 'AI customs clearance and container drayage scheduler' },
  { name: 'Coorg BioRoast', ticker: 'CRGB', sector: 'AgriTech & Food', hub: 'Mysuru', tagline: 'Zero-emission electric coffee roasters & direct estate export SaaS' },
  { name: 'Hampi Space Optics', ticker: 'HMPO', sector: 'SpaceTech & Robotics', hub: 'Bengaluru', tagline: 'Radiation-hardened star trackers and multispectral Earth cameras' },
  { name: 'Electronic City MEMS', ticker: 'ELCM', sector: 'Semiconductor & Hardware', hub: 'Bengaluru', tagline: 'Acoustic & vibration MEMS sensors for predictive factory maintenance' },
  { name: 'Gulbarga PulseNet', ticker: 'GLBP', sector: 'AgriTech & Food', hub: 'Kalaburagi', tagline: 'AI dal-mill grading and direct institutional grain procurement' },
  { name: 'Anekal BioMaterials', ticker: 'ANKB', sector: 'BioTech & MedTech', hub: 'Bengaluru', tagline: 'Collagen & chitosan wound-care dressings from biowaste' },
  { name: 'Jayanagar FinShield', ticker: 'JYFS', sector: 'FinTech & SaaS', hub: 'Bengaluru', tagline: 'Real-time UPI mule-account & deepfake KYC fraud prevention' },
  { name: 'Gokak Precision Forge', ticker: 'GKPF', sector: 'SpaceTech & Robotics', hub: 'Belagavi', tagline: 'Robotic deburring and turbine blade metrology systems' },
  { name: 'Udupi Genomica', ticker: 'UDPG', sector: 'BioTech & MedTech', hub: 'Udupi-Manipal', tagline: 'Rapid pharmacogenomic panels for oncology dosing' },
  { name: 'Hebbal CloudScale', ticker: 'HBCS', sector: 'AI & DeepTech', hub: 'Bengaluru', tagline: 'Kubernetes GPU fractionalization & spot orchestration software' },
  { name: 'Mangaluru BlueGrid', ticker: 'MGBG', sector: 'EV & CleanTech', hub: 'Mangaluru', tagline: 'Electric harbor tug conversion kits & shore-power microgrids' },
  { name: 'Tumakuru SteelFlow', ticker: 'TMSF', sector: 'Commerce & Logistics', hub: 'Tumakuru', tagline: 'B2B structural steel fabrication & JIT delivery marketplace' },
  { name: 'Koramangala PayFlow', ticker: 'KMPF', sector: 'FinTech & SaaS', hub: 'Bengaluru', tagline: 'Embedded B2B BNPL & automated ledger reconciliation' },
  { name: 'Malleshwaram BioCompute', ticker: 'MLBC', sector: 'BioTech & MedTech', hub: 'Bengaluru', tagline: 'Generative protein folding pipeline for tropical disease targets' },
  { name: 'Hubballi AgroDrones', ticker: 'HBAD', sector: 'SpaceTech & Robotics', hub: 'Hubballi-Dharwad', tagline: 'Swarm precision spraying & crop stress mapping UAVs' },
  { name: 'Bannerghatta GreenPack', ticker: 'BGGP', sector: 'EV & CleanTech', hub: 'Bengaluru', tagline: 'Mycelium & bagasse cold-chain thermal packaging liners' },
  { name: 'Vijayanagar FinOps', ticker: 'VJFO', sector: 'FinTech & SaaS', hub: 'Mysuru', tagline: 'Automated TReDS invoice bidding and vendor working-capital SaaS' },
  { name: 'Yelahanka Avionics', ticker: 'YLAV', sector: 'Semiconductor & Hardware', hub: 'Bengaluru', tagline: 'Ruggedized FPGA flight-control boards for tactical UAVs' },
  { name: 'Belagavi Foundry AI', ticker: 'BGFA', sector: 'AI & DeepTech', hub: 'Belagavi', tagline: 'Thermal vision & metallurgy defect prediction for iron foundries' },
  { name: 'Manipal NeuroPulse', ticker: 'MPNP', sector: 'BioTech & MedTech', hub: 'Udupi-Manipal', tagline: 'Wearable EEG seizure monitoring & neuro-rehab telemetry' },
  { name: 'HSR DataWeave', ticker: 'HSDW', sector: 'AI & DeepTech', hub: 'Bengaluru', tagline: 'Zero-ETL lakehouse governance & PII redaction proxy' },
  { name: 'Davanagere NutriMill', ticker: 'DVNM', sector: 'AgriTech & Food', hub: 'Davanagere', tagline: 'High-protein extruded millet & pulse ingredients for FMCG' },
  { name: 'Whitefield ChipVerify', ticker: 'WFCV', sector: 'Semiconductor & Hardware', hub: 'Bengaluru', tagline: 'AI formal RTL verification accelerator for ASIC teams' },
  { name: 'Mangaluru FinPort', ticker: 'MGFP', sector: 'FinTech & SaaS', hub: 'Mangaluru', tagline: 'Marine cargo micro-insurance & electronic bill-of-lading platform' },
  { name: 'Shivamogga BioChar', ticker: 'SMBC', sector: 'EV & CleanTech', hub: 'Shivamogga', tagline: 'Arecanut husk pyrolysis into verified carbon removal & soil carbon' },
  { name: 'Indiranagar Agentic', ticker: 'INAG', sector: 'AI & DeepTech', hub: 'Bengaluru', tagline: 'Autonomous QA browser & API regression testing agents' },
  { name: 'Electronic City ChargeNet', ticker: 'ECCN', sector: 'EV & CleanTech', hub: 'Bengaluru', tagline: 'OCPP fleet depot load-balancing & dynamic utility bidding' },
  { name: 'Mysuru MedRobotics', ticker: 'MYMR', sector: 'SpaceTech & Robotics', hub: 'Mysuru', tagline: 'Compact laparoscopic suturing assistants for Tier-2 hospitals' },
  { name: 'Hubballi RetailOS', ticker: 'HBRO', sector: 'Commerce & Logistics', hub: 'Hubballi-Dharwad', tagline: 'Kirana & regional supermarket replenishment + ONDC bridge' },
  { name: 'Kalaburagi SunCold', ticker: 'KBSC', sector: 'AgriTech & Food', hub: 'Kalaburagi', tagline: 'Off-grid phase-change solar cold rooms for horticulture FPOs' },
  { name: 'Sarjapur CodeGuard', ticker: 'SJCG', sector: 'FinTech & SaaS', hub: 'Bengaluru', tagline: 'SBOM vulnerability remediation & automated supply-chain security' },
  { name: 'Peenya SmartActuator', ticker: 'PNSA', sector: 'Semiconductor & Hardware', hub: 'Bengaluru', tagline: 'BLDC servo controllers and encoders for textile & packaging machinery' },
  { name: 'Kanakapura BioFerment', ticker: 'KNBF', sector: 'BioTech & MedTech', hub: 'Bengaluru', tagline: 'Recombinant dairy & collagen proteins without livestock' },
  { name: 'Mangaluru EdgeCloud', ticker: 'MGEC', sector: 'AI & DeepTech', hub: 'Mangaluru', tagline: 'Subsea-cable edge CDN & low-latency inference nodes' },
  { name: 'Belagavi EV Axles', ticker: 'BGEA', sector: 'EV & CleanTech', hub: 'Belagavi', tagline: 'Integrated e-axle gearboxes for heavy electric buses & tractors' },
  { name: 'HSR TalentGraph', ticker: 'HSTG', sector: 'FinTech & SaaS', hub: 'Bengaluru', tagline: 'Automated global contractor payroll & EOR compliance in 40 countries' },
  { name: 'Mysuru QuantumSense', ticker: 'MYQS', sector: 'Semiconductor & Hardware', hub: 'Mysuru', tagline: 'Diamond NV-center magnetometers for underground utility mapping' },
  { name: 'Tumakuru WareBot', ticker: 'TMWB', sector: 'SpaceTech & Robotics', hub: 'Tumakuru', tagline: 'Pallet-moving autonomous forklifts for 3PL manufacturing hubs' },
  { name: 'Koramangala FleetPulse', ticker: 'KMFP', sector: 'Commerce & Logistics', hub: 'Bengaluru', tagline: 'EV telematics, driver scoring & predictive battery health SaaS' },
  { name: 'Hubballi CreditBridge', ticker: 'HBCB', sector: 'FinTech & SaaS', hub: 'Hubballi-Dharwad', tagline: 'Dairy & rural co-op cash-flow underwriting infrastructure' },
  { name: 'Udupi AquaSense', ticker: 'UDAS', sector: 'AgriTech & Food', hub: 'Udupi-Manipal', tagline: 'Automated dissolved-oxygen & biomass AI for coastal aquaculture' },
  { name: 'Whitefield SynthVision', ticker: 'WFSV', sector: 'AI & DeepTech', hub: 'Bengaluru', tagline: 'Photorealistic synthetic training pipelines for autonomous driving' },
  { name: 'Hebbal BioAssay', ticker: 'HBBA', sector: 'BioTech & MedTech', hub: 'Bengaluru', tagline: 'Microfluidic sepsis biomarker panels delivering results in 12 minutes' },
  { name: 'Bidadi GridStore', ticker: 'BDGS', sector: 'EV & CleanTech', hub: 'Bengaluru', tagline: 'Second-life EV battery containers for factory peak-shaving' },
  { name: 'Mangaluru ShipYard AI', ticker: 'MGSY', sector: 'SpaceTech & Robotics', hub: 'Mangaluru', tagline: 'Autonomous hull-cleaning & ultrasonic thickness inspection bots' },
  { name: 'Bellandur LegalMind', ticker: 'BLLM', sector: 'AI & DeepTech', hub: 'Bengaluru', tagline: 'Contract redlining & Indian statutory compliance co-pilot' },
  { name: 'Mysuru CleanWater', ticker: 'MYCW', sector: 'EV & CleanTech', hub: 'Mysuru', tagline: 'Zero-liquid-discharge membrane sensors for pharma & dye units' },
  { name: 'Koramangala QuickBox', ticker: 'KMQB', sector: 'Commerce & Logistics', hub: 'Bengaluru', tagline: '15-minute B2B spare-parts fulfillment for auto workshops' },
  { name: 'Hubballi MedLink', ticker: 'HBML', sector: 'BioTech & MedTech', hub: 'Hubballi-Dharwad', tagline: 'Hub-and-spoke tele-ICU monitoring for North Karnataka hospitals' },
  { name: 'Whitefield SiliconTest', ticker: 'WFST', sector: 'Semiconductor & Hardware', hub: 'Bengaluru', tagline: 'High-speed probe cards and ATE test boards for 5G RF chips' },
  { name: 'Jayanagar TaxPilot', ticker: 'JYTP', sector: 'FinTech & SaaS', hub: 'Bengaluru', tagline: 'Automated TDS, transfer pricing & CFO board reporting suite' },
  { name: 'Belagavi HydroTech', ticker: 'BGHT', sector: 'AgriTech & Food', hub: 'Belagavi', tagline: 'Automated fertigation & climate-controlled polyhouse kits' },
  { name: 'Electronic City CobotX', ticker: 'ECCX', sector: 'SpaceTech & Robotics', hub: 'Bengaluru', tagline: 'Vision-guided bin picking arms for electronics assembly lines' },
  { name: 'Mysuru CyberVault', ticker: 'MYCV', sector: 'FinTech & SaaS', hub: 'Mysuru', tagline: 'Zero-trust OT/ICS network segmentation for smart factories' },
  { name: 'Tumakuru VoltCharge', ticker: 'TMVC', sector: 'EV & CleanTech', hub: 'Tumakuru', tagline: 'Liquid-cooled 240kW highway DC fast chargers for e-buses' },
  { name: 'Mangaluru BioPack', ticker: 'MGBP', sector: 'AgriTech & Food', hub: 'Mangaluru', tagline: 'Seaweed-derived edible films & compostable food sachets' },
  { name: 'HSR VoiceOS', ticker: 'HSVO', sector: 'AI & DeepTech', hub: 'Bengaluru', tagline: 'Sub-250ms emotion-aware voice bots for healthcare scheduling' },
  { name: 'Malleshwaram Ortho3D', ticker: 'MLO3', sector: 'BioTech & MedTech', hub: 'Bengaluru', tagline: 'Patient-specific 3D-printed PEEK cranial & spinal implants' },
  { name: 'Hubballi LoomGrid', ticker: 'HBLG', sector: 'Commerce & Logistics', hub: 'Hubballi-Dharwad', tagline: 'Demand-driven yarn financing & fabric dispatch platform' },
  { name: 'Whitefield EdgeRadar', ticker: 'WFER', sector: 'Semiconductor & Hardware', hub: 'Bengaluru', tagline: '77GHz mmWave radar modules for ADAS & smart traffic junctions' },
  { name: 'Indiranagar WealthOS', ticker: 'INWO', sector: 'FinTech & SaaS', hub: 'Bengaluru', tagline: 'RIA portfolio analytics & automated tax-loss harvesting engine' },
  { name: 'Shivamogga MalnadBio', ticker: 'SMMB', sector: 'BioTech & MedTech', hub: 'Shivamogga', tagline: 'Botanical standardized extracts for metabolic wellness' },
  { name: 'Yelahanka Stratosphere', ticker: 'YLST', sector: 'SpaceTech & Robotics', hub: 'Bengaluru', tagline: 'High-altitude pseudo-satellite solar wings for telecom relay' },
  { name: 'Kalaburagi AgroPulse', ticker: 'KBAP', sector: 'Commerce & Logistics', hub: 'Kalaburagi', tagline: 'Warehouse receipt financing & commodity logistics network' },
  { name: 'Koramangala PromptOps', ticker: 'KMPO', sector: 'AI & DeepTech', hub: 'Bengaluru', tagline: 'Enterprise LLM evals, guardrail proxy & hallucination telemetry' },
  { name: 'Peenya LaserFab', ticker: 'PNLF', sector: 'Semiconductor & Hardware', hub: 'Bengaluru', tagline: 'Precision fiber-laser micromachining systems for EV busbars' },
  { name: 'Mysuru GreenCommute', ticker: 'MYGC', sector: 'Commerce & Logistics', hub: 'Mysuru', tagline: 'Corporate EV shuttle routing & carbon-credit ledger SaaS' },
];

function buildQuarterlyHistory(
  annualRevenueCr: number,
  growthYoYPct: number,
  ebitdaMarginPct: number,
  rng: () => number
): QuarterlyPoint[] {
  const quarters = ['Q1 FY25', 'Q2 FY25', 'Q3 FY25', 'Q4 FY25', 'Q1 FY26', 'Q2 FY26'];
  // Latest 4 quarters sum roughly to annualRevenueCr
  const qGrowth = Math.pow(1 + growthYoYPct / 100, 0.25);
  const baseQ = annualRevenueCr / (Math.pow(qGrowth, 2) + Math.pow(qGrowth, 3) + Math.pow(qGrowth, 4) + Math.pow(qGrowth, 5));
  return quarters.map((quarter, idx) => {
    const jitter = 0.96 + rng() * 0.08;
    const rev = roundTo(baseQ * Math.pow(qGrowth, idx) * jitter, 2);
    const marginTrend = ebitdaMarginPct - (5 - idx) * 1.1 + (rng() - 0.5) * 1.8;
    return {
      quarter,
      revenueCr: Math.max(0.5, rev),
      ebitdaMarginPct: roundTo(marginTrend, 1),
    };
  });
}

function finalizeStartup(index: number, bp: SeedBlueprint, rng: () => number): KarnatakaStartup {
  const id = `KRN-${String(index + 1).padStart(3, '0')}`;
  const valuationCr = roundTo(bp.annualRevenueCr * bp.evToSales, 1);
  const netMarginPct = bp.ebitdaMarginPct - (bp.ebitdaMarginPct > 0 ? 4.2 : 2.5);
  const netProfitCr = roundTo((bp.annualRevenueCr * netMarginPct) / 100, 2);
  const peRatio = netProfitCr > 0.5 ? roundTo(valuationCr / netProfitCr, 1) : null;

  const monthlyBurnCr =
    netProfitCr >= 0 ? 0 : roundTo(Math.abs(netProfitCr) / 12, 2);
  const runwayMonths =
    monthlyBurnCr === 0
      ? 99
      : Math.min(96, Math.max(4, Math.round(bp.cashReservesCr / monthlyBurnCr)));

  // Roe estimate scaled sensibly from net profitability & equity base
  const impliedEquity = Math.max(8, valuationCr * 0.28);
  const roePct = roundTo((netProfitCr / impliedEquity) * 100, 1);

  // Share price (INR) calibrated nicely between ₹45 and ₹2,400 based on stage & valuation
  const baseShareMultiplier =
    bp.stage === 'Listed SME'
      ? 3.2
      : bp.stage === 'Pre-IPO Secondary'
      ? 4.5
      : bp.stage === 'Series A-B'
      ? 2.8
      : 1.9;
  const sharePriceInr = roundTo(
    Math.max(42, Math.min(2650, valuationCr * baseShareMultiplier * (0.7 + rng() * 0.5))),
    1
  );

  return {
    id,
    ticker: bp.ticker,
    name: bp.name,
    tagline: bp.tagline,
    hub: bp.hub,
    microHub: bp.microHub,
    sector: bp.sector,
    subSector: bp.subSector,
    stage: bp.stage,
    foundedYear: bp.foundedYear,
    sharePriceInr,
    priceChange30dPct: roundTo(bp.priceChange30dPct, 1),
    valuationCr,
    annualRevenueCr: roundTo(bp.annualRevenueCr, 1),
    revenueGrowthYoYPct: Math.round(bp.revenueGrowthYoYPct),
    grossMarginPct: roundTo(bp.grossMarginPct, 1),
    ebitdaMarginPct: roundTo(bp.ebitdaMarginPct, 1),
    netProfitCr,
    evToSales: roundTo(bp.evToSales, 1),
    peRatio,
    debtToEquity: roundTo(bp.debtToEquity, 2),
    roePct,
    cashReservesCr: roundTo(bp.cashReservesCr, 1),
    monthlyBurnCr,
    runwayMonths,
    ltvToCac: roundTo(bp.ltvToCac, 1),
    nrrPct: Math.round(bp.nrrPct),
    headcount: bp.headcount,
    leadInvestors: bp.leadInvestors,
    keyCatalyst: bp.keyCatalyst,
    keyRisk: bp.keyRisk,
    quarterlyHistory: buildQuarterlyHistory(
      bp.annualRevenueCr,
      bp.revenueGrowthYoYPct,
      bp.ebitdaMarginPct,
      rng
    ),
  };
}

function buildAll100Startups(): KarnatakaStartup[] {
  const rng = createRng(20261219);
  const results: KarnatakaStartup[] = [];

  for (let i = 0; i < FLAGSHIP_STARTUPS.length; i++) {
    results.push(finalizeStartup(i, FLAGSHIP_STARTUPS[i], rng));
  }

  const stages: MarketStage[] = ['Listed SME', 'Pre-IPO Secondary', 'Series A-B', 'Seed'];

  for (let i = 0; i < GENERATED_NAME_PARTS.length; i++) {
    const item = GENERATED_NAME_PARTS[i];
    const sCfg = SECTOR_CONFIG[item.sector];
    const hCfg = HUB_CONFIG[item.hub];

    // Pick stage with realistic distribution
    const stageRoll = rng();
    const stage: MarketStage =
      stageRoll < 0.24
        ? stages[0]
        : stageRoll < 0.44
        ? stages[1]
        : stageRoll < 0.80
        ? stages[2]
        : stages[3];

    const foundedYear =
      stage === 'Listed SME'
        ? 2021 + Math.floor(rng() * 2)
        : stage === 'Pre-IPO Secondary'
        ? 2021 + Math.floor(rng() * 3)
        : stage === 'Series A-B'
        ? 2022 + Math.floor(rng() * 3)
        : 2023 + Math.floor(rng() * 3);

    const revBase =
      stage === 'Listed SME'
        ? 45 + rng() * 95
        : stage === 'Pre-IPO Secondary'
        ? 55 + rng() * 110
        : stage === 'Series A-B'
        ? 18 + rng() * 48
        : 6 + rng() * 16;

    // Create distinct quality archetypes: strong compounders, steady growers, high-burn risky plays
    const archetypeRoll = rng();
    let growth =
      sCfg.growthRange[0] +
      rng() * (sCfg.growthRange[1] - sCfg.growthRange[0]);
    let grossMargin =
      sCfg.grossMarginRange[0] +
      rng() * (sCfg.grossMarginRange[1] - sCfg.grossMarginRange[0]);
    let ebitdaMargin: number;
    let evToSales =
      sCfg.evSalesRange[0] +
      rng() * (sCfg.evSalesRange[1] - sCfg.evSalesRange[0]);
    let debtToEquity = 0.04 + rng() * 0.45;
    let ltvToCac = 3.0 + rng() * 3.4;
    let nrrPct = 108 + rng() * 28;
    let cashMultiplier = 0.65 + rng() * 1.1;
    let priceChange = -4 + rng() * 22;

    if (archetypeRoll < 0.28) {
      // High-quality GARP / profitable compounder
      growth = Math.max(growth, 62);
      ebitdaMargin = 12 + rng() * 15;
      evToSales = Math.min(evToSales, 6.8);
      debtToEquity = 0.03 + rng() * 0.22;
      ltvToCac = 4.2 + rng() * 2.5;
      nrrPct = 120 + rng() * 18;
      cashMultiplier = 0.85 + rng() * 0.9;
      priceChange = 5 + rng() * 16;
    } else if (archetypeRoll > 0.82) {
      // High-burn or stretched valuation caution play
      growth = Math.min(growth, 42);
      ebitdaMargin = -22 + rng() * 14;
      evToSales = Math.max(evToSales, 8.8);
      debtToEquity = 0.52 + rng() * 0.65;
      ltvToCac = 1.4 + rng() * 1.3;
      nrrPct = 88 + rng() * 16;
      cashMultiplier = 0.22 + rng() * 0.3;
      priceChange = -16 + rng() * 11;
    } else {
      // Balanced scaling startup
      ebitdaMargin = -6 + rng() * 20;
    }

    const subSector =
      sCfg.subSectors[Math.floor(rng() * sCfg.subSectors.length)];
    const microHub =
      hCfg.microHubs[Math.floor(rng() * hCfg.microHubs.length)];
    const leadInvestors =
      sCfg.investors[Math.floor(rng() * sCfg.investors.length)];
    const keyCatalyst =
      sCfg.catalysts[Math.floor(rng() * sCfg.catalysts.length)];
    const keyRisk = sCfg.risks[Math.floor(rng() * sCfg.risks.length)];
    const headcount = Math.max(
      24,
      Math.round(revBase * (item.sector === 'AI & DeepTech' ? 1.8 : 2.6) + 18)
    );

    const bp: SeedBlueprint = {
      ticker: item.ticker,
      name: item.name,
      tagline: item.tagline,
      hub: item.hub,
      microHub,
      sector: item.sector,
      subSector,
      stage,
      foundedYear,
      annualRevenueCr: revBase,
      revenueGrowthYoYPct: growth,
      grossMarginPct: grossMargin,
      ebitdaMarginPct: ebitdaMargin,
      evToSales,
      debtToEquity,
      cashReservesCr: Math.max(9.5, revBase * cashMultiplier),
      ltvToCac,
      nrrPct,
      headcount,
      leadInvestors,
      keyCatalyst,
      keyRisk,
      priceChange30dPct: priceChange,
    };

    results.push(finalizeStartup(FLAGSHIP_STARTUPS.length + i, bp, rng));
  }

  return results;
}

export const KARNATAKA_STARTUPS: KarnatakaStartup[] = buildAll100Startups();

export const ALL_KARNATAKA_HUBS: KarnatakaHub[] = [
  'Bengaluru',
  'Mysuru',
  'Mangaluru',
  'Hubballi-Dharwad',
  'Belagavi',
  'Udupi-Manipal',
  'Tumakuru',
  'Shivamogga',
  'Kalaburagi',
  'Davanagere',
];

export const ALL_STARTUP_SECTORS: StartupSector[] = [
  'AI & DeepTech',
  'FinTech & SaaS',
  'EV & CleanTech',
  'SpaceTech & Robotics',
  'Semiconductor & Hardware',
  'BioTech & MedTech',
  'AgriTech & Food',
  'Commerce & Logistics',
];

export const ALL_MARKET_STAGES: MarketStage[] = [
  'Listed SME',
  'Pre-IPO Secondary',
  'Series A-B',
  'Seed',
];
