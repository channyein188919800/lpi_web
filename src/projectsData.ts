import { Power, Sun, Users, Zap, type LucideIcon } from "lucide-react";

export const sectors = [
  { id: "all", label: "All projects" },
  { id: "power", label: "Power plants" },
  { id: "solar", label: "Solar & hybrid" },
  { id: "industrial", label: "Industrial" },
  { id: "commercial", label: "Commercial & residential" },
  { id: "infrastructure", label: "Infrastructure & aviation" },
] as const;

export type SectorId = (typeof sectors)[number]["id"];
export type ProjectSector = Exclude<SectorId, "all">;

export const sectorLabels: Record<ProjectSector, string> = {
  power: "Power plants",
  solar: "Solar & hybrid",
  industrial: "Industrial",
  commercial: "Commercial & residential",
  infrastructure: "Infrastructure & aviation",
};

export type Project = {
  id: string;
  title: string;
  sector: ProjectSector;
  location: string;
  customer?: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  metric: string;
  metricLabel: string;
  summary: string;
  description: string[];
  specs: { label: string; value: string }[];
  scope: string[];
};

export const projects: Project[] = [
  {
    id: "kanbauk-gas-power-plant",
    title: "Kanbauk Gas Power Plant",
    sector: "power",
    location: "Dawei Region, Tanintharyi",
    image: "profile/kanbauk-engine.jpg",
    imageAlt: "Gas engines lined up inside the Kanbauk power plant hall",
    imagePosition: "50% 54%",
    metric: "10 × 2 MW",
    metricLabel: "gas engines synchronized",
    summary:
      "Ten 2MW gas engines synchronized and distributing power to the Dawei region.",
    description: [
      "A milestone plant in Dawei Region, where ten 2MW gas engines were synchronized and put into distribution service for the local region.",
      "The project reflects LPI’s capability in gas power , bringing engines, controls, synchronisation and site delivery together as one system.",
    ],
    specs: [
      { label: "Engines", value: "10 × 2MW gas engines" },
      { label: "Scope", value: "Synchronisation & distribution" },
      { label: "Location", value: "Dawei Region, Tanintharyi" },
      { label: "Application", value: "Regional power distribution" },
    ],
    scope: [
      "Synchronisation of 10 × 2MW gas engines",
      "Power distribution to Dawei Region",
    ],
  },
  {
    id: "kyaw-gas-power-plant",
    title: "Kyaw Gas Power Plant",
    sector: "power",
    location: "Gan Gaw Region",
    image: "profile/site-overview.jpg",
    imageAlt: "Aerial view of the Kyaw gas power plant site and switchyard",
    imagePosition: "50% 52%",
    metric: "7 × 2 MW",
    metricLabel: "gas engines to the national grid",
    summary:
      "Seven 2MW gas engines synchronized, stepped up and connected back to the national grid.",
    description: [
      "At Kyaw Gas Power Plant in Gan Gaw Region, seven 2MW gas engines were synchronized, stepped up and returned to the national grid.",
      "The scope brought generation, step-up and grid connection together on one site.",
    ],
    specs: [
      { label: "Engines", value: "7 × 2MW gas engines" },
      { label: "Scope", value: "Synchronisation, step-up & grid return" },
      { label: "Location", value: "Gan Gaw Region" },
      { label: "Grid", value: "National grid" },
    ],
    scope: [
      "Synchronisation of 7 × 2MW gas engines",
      "Step-up and connection back to the national grid",
    ],
  },
  {
    id: "tanintharyi-division-power-plant",
    title: "Tanintharyi Division Power Plant",
    sector: "power",
    location: "Dawei City, Tanintharyi",
    image: "profile/genset-canopy-row.jpg",
    imageAlt: "Soundproof canopy generators installed at Tanintharyi Division Power Plant",
    imagePosition: "50% 55%",
    metric: "18 × 500 kVA",
    metricLabel: "soundproof canopy generators",
    summary:
      "Eighteen 500kVA PRAMAC (Volvo) generators in soundproof canopies, synchronized as a turn-key plant.",
    description: [
      "In Dawei City, eighteen 500kVA PRAMAC (Volvo) generators were supplied in soundproof canopies and synchronized as a turn-key power plant.",
      "The scope covered generator supply and synchronisation through to a complete turn-key plant.",
    ],
    specs: [
      { label: "Generators", value: "500kVA × 18 units" },
      { label: "Engine", value: "PRAMAC (Volvo)" },
      { label: "Configuration", value: "Soundproof canopy" },
      { label: "Scope", value: "Generator synchronizing · Turn-key" },
    ],
    scope: [
      "Supply of 18 × 500kVA soundproof canopy generators",
      "Generator synchronizing",
      "Turn-key project delivery",
    ],
  },
  {
    id: "myeik-12mw-diesel-power-plant",
    title: "Myeik 12MW Diesel Power Plant",
    sector: "power",
    location: "Myeik, Tanintharyi",
    image: "profile/myeik-pramac-genset.jpg",
    imageAlt: "PRAMAC diesel generator supplied for the Myeik 12MW power plant",
    imagePosition: "50% 50%",
    metric: "12 MW",
    metricLabel: "29 generators synchronized",
    summary:
      "Twenty-nine diesel generators synchronized and stepped up from 0.4kV to 11kV to supply Myeik City.",
    description: [
      "A 12MW diesel power plant for Myeik City, bringing together 29 diesel generators , including 500kVA PRAMAC and 500kVA Genpower units.",
      "The generators were synchronized and stepped up from 0.4kV to an 11kV line using automatic control systems and switchgear, as a turn-key project.",
    ],
    specs: [
      { label: "Capacity", value: "12MW diesel power plant" },
      { label: "Generators", value: "29 units (500kVA PRAMAC & 500kVA Genpower)" },
      { label: "Voltage", value: "0.4kV stepped up to 11kV" },
      { label: "Scope", value: "Synchronisation, switchgear & turn-key delivery" },
    ],
    scope: [
      "Synchronisation of 29 diesel generators",
      "Step-up from 0.4kV to 11kV",
      "Automatic control systems and switchgear",
      "Turn-key power supply to Myeik City",
    ],
  },
  {
    id: "thaketa-power-plant",
    title: "Thaketa Power Plant",
    sector: "power",
    location: "Thaketa, Yangon",
    image: "profile/thaketa-plant.jpg",
    imageAlt: "Thaketa Power Plant generator hall in Yangon",
    imagePosition: "50% 52%",
    metric: "9 × 1250 kVA",
    metricLabel: "generators synchronized",
    summary:
      "Nine 1250kVA Mitsubishi generators synchronized as a centralized power plant.",
    description: [
      "Nine 1250kVA Mitsubishi generators at Thaketa Power Plant were brought together with a generator synchronizing system.",
    ],
    specs: [
      { label: "Generators", value: "1250kVA × 9 units" },
      { label: "Engine", value: "MITSUBISHI" },
      { label: "Scope", value: "Generator synchronizing system" },
      { label: "Location", value: "Thaketa, Yangon" },
    ],
    scope: ["Generator synchronizing system for 9 × 1250kVA units"],
  },
  {
    id: "shwe-li-hydro-power-plant",
    title: "Shwe Li Hydro Power Plant",
    sector: "power",
    location: "Shwe Inn Myaing",
    image: "profile/shwe-li-hydro-aerial.jpg",
    imageAlt: "Aerial view of Shwe Li hydro power plant and its waterway",
    imagePosition: "50% 50%",
    metric: "2 × 1250 kVA",
    metricLabel: "hydro plant generators",
    summary:
      "Two 1250kVA Mitsubishi generators synchronized at the Shwe Li hydro power plant.",
    description: [
      "At Shwe Li Hydro Power Plant in Shwe Inn Myaing, two 1250kVA Mitsubishi generators were synchronized for the hydro station.",
    ],
    specs: [
      { label: "Generators", value: "1250kVA × 2 units" },
      { label: "Engine", value: "MITSUBISHI" },
      { label: "Scope", value: "Generator synchronizing" },
      { label: "Location", value: "Shwe Inn Myaing" },
    ],
    scope: ["Generator synchronizing for 2 × 1250kVA units"],
  },
  {
    id: "anankwin-hybrid-microgrid",
    title: "400kW Hybrid Micro-grid",
    sector: "solar",
    location: "Anankwin Village – KyarInn Seik Gyi",
    image: "profile/solar-farm.jpg",
    imageAlt: "Solar panel array at the Anankwin Village hybrid micro-grid",
    imagePosition: "50% 54%",
    metric: "400 kW",
    metricLabel: "hybrid micro-grid",
    summary:
      "A turn-key solar-diesel hybrid micro-grid synchronizing existing generators with new solar panels and a hybrid controller.",
    description: [
      "A 400kW hybrid micro-grid project at Anankwin Village – KyarInn Seik Gyi, combining existing diesel generation with new solar generation.",
      "LPI synchronized the existing 120kW and 200kW generators, installed solar panels and a hybrid controller, and completed testing and commissioning with a load bank.",
    ],
    specs: [
      { label: "Project", value: "400kW hybrid micro-grid" },
      { label: "Existing generation", value: "120kW + 200kW generators" },
      { label: "New build", value: "Solar panels · Hybrid controller" },
      { label: "Testing", value: "T&C with load bank" },
    ],
    scope: [
      "Synchronisation of existing 120kW and 200kW generators",
      "Solar panel installation",
      "Hybrid controller installation",
      "Testing & commissioning with load bank",
      "Turn-key project delivery",
    ],
  },
  {
    id: "thanlyin-glass-factory",
    title: "Thanlyin Glass Factory",
    sector: "industrial",
    location: "Thanlyin, Yangon",
    customer: "Myanmar Golden Eagle Co., Ltd.",
    image: "profile/thanlyin-generator-hall.jpg",
    imageAlt: "Mitsubishi generators installed in the Thanlyin Glass Factory engine room",
    imagePosition: "50% 55%",
    metric: "4 × 1800 kVA",
    metricLabel: "Mitsubishi generators",
    summary:
      "Four 1800kVA Mitsubishi generators with synchronisation, HV panels, SCADA and fuel system on a turn-key basis.",
    description: [
      "For Myanmar Golden Eagle Co., Ltd., LPI delivered a turn-key generator installation at Thanlyin Glass Factory.",
      "Four 1800kVA Mitsubishi generators were synchronized and installed alongside 11kV, 33kV and 3.3kV panel supply, a SCADA system and a fuel system.",
    ],
    specs: [
      { label: "Generators", value: "1800kVA × 4 units" },
      { label: "Engine", value: "MITSUBISHI" },
      { label: "Electrical", value: "11kV, 33kV & 3.3kV panel supply" },
      { label: "Controls", value: "SCADA system" },
    ],
    scope: [
      "Generator synchronizing & installation",
      "11kV, 33kV and 3.3kV panel supply",
      "SCADA system",
      "Fuel system",
      "Turn-key project delivery",
    ],
  },
  {
    id: "nestle-myanmar",
    title: "Nestlé Myanmar",
    sector: "industrial",
    location: "Myanmar",
    customer: "Nestlé Myanmar Co., Ltd.",
    image: "profile/nestle-genset.jpg",
    imageAlt: "Soundproof canopy generator installed at Nestlé Myanmar",
    imagePosition: "50% 50%",
    metric: "1000 kVA",
    metricLabel: "soundproof canopy genset",
    summary:
      "A 1000kVA soundproof-canopy Mitsubishi generator installed with fuel system and 110% load testing.",
    description: [
      "For Nestlé Myanmar Co., Ltd., LPI installed a 1000kVA Mitsubishi generator in a soundproof canopy.",
      "The scope covered generator installation, the fuel system and 110% load testing.",
    ],
    specs: [
      { label: "Generator", value: "1000kVA × 1 unit" },
      { label: "Engine", value: "MITSUBISHI" },
      { label: "Configuration", value: "Soundproof canopy" },
      { label: "Testing", value: "110% load tested" },
    ],
    scope: [
      "Generator installation",
      "Fuel system",
      "110% load testing",
    ],
  },
  {
    id: "acecook-myanmar-factory",
    title: "Acecook Myanmar Factory",
    sector: "industrial",
    location: "Myanmar",
    image: "profile/acecook-factory.jpg",
    imageAlt: "Acecook Myanmar factory building with generator installation",
    imagePosition: "50% 50%",
    metric: "1000 kVA",
    metricLabel: "soundproof canopy, 75 dBA",
    summary:
      "A 1000kVA Mitsubishi generator in a soundproof canopy rated at 75 dBA at one metre, installed with fuel system.",
    description: [
      "At Acecook Myanmar Factory, LPI installed a 1000kVA Mitsubishi generator in a soundproof canopy rated at 75 dBA at one metre.",
      "The installation included the generator and its fuel system.",
    ],
    specs: [
      { label: "Generator", value: "1000kVA × 1 unit" },
      { label: "Engine", value: "MITSUBISHI" },
      { label: "Canopy", value: "Soundproof canopy · 75 dBA @ 1m" },
      { label: "Scope", value: "Generator installation & fuel system" },
    ],
    scope: ["Generator installation", "Fuel system"],
  },
  {
    id: "myanmar-brewery-factory",
    title: "Myanmar Brewery Factory",
    sector: "industrial",
    location: "Myanmar",
    customer: "Chiyoda Public Works Co., Ltd.",
    image: "profile/brewery-gensets.jpg",
    imageAlt: "Generator being lifted into place at Myanmar Brewery Factory",
    imagePosition: "50% 50%",
    metric: "5 units",
    metricLabel: "1250 kVA + 500 kVA",
    summary:
      "Four 1250kVA and one 500kVA PRAMAC (Perkins) generators in soundproof canopies, installed with exhaust and fuel systems.",
    description: [
      "For Chiyoda Public Works Co., Ltd., LPI supplied and installed five PRAMAC (Perkins) generators at Myanmar Brewery Factory.",
      "The package comprised four 1250kVA units and one 500kVA unit, all in soundproof canopies, with exhaust and fuel systems.",
    ],
    specs: [
      { label: "Generators", value: "1250kVA × 4 + 500kVA × 1" },
      { label: "Engine", value: "PRAMAC (Perkins)" },
      { label: "Configuration", value: "Soundproof canopy" },
      { label: "Scope", value: "Installation · Exhaust & fuel system" },
    ],
    scope: [
      "Generator installation",
      "Exhaust system",
      "Fuel system",
    ],
  },
  {
    id: "sin-shwe-li-sugar-factory",
    title: "Sin Shwe Li Sugar Factory",
    sector: "industrial",
    location: "Myanmar",
    image: "profile/sugar-plant-aerial.jpg",
    imageAlt: "Aerial view of Sin Shwe Li Sugar Factory",
    imagePosition: "50% 50%",
    metric: "2 × 2250 kVA",
    metricLabel: "sugar factory generators",
    summary:
      "Two 2250kVA Mitsubishi generators synchronized and installed at Sin Shwe Li Sugar Factory.",
    description: [
      "At Sin Shwe Li Sugar Factory, two 2250kVA Mitsubishi generators were synchronized and installed.",
    ],
    specs: [
      { label: "Generators", value: "2250kVA × 2 units" },
      { label: "Engine", value: "MITSUBISHI" },
      { label: "Scope", value: "Generator synchronizing & installation" },
      { label: "Location", value: "Myanmar" },
    ],
    scope: ["Generator synchronizing", "Generator installation"],
  },
  {
    id: "star-city-centralised-project",
    title: "Star City Centralised Project",
    sector: "commercial",
    location: "Yangon",
    customer: "Yoma Land",
    image: "profile/star-city-gensets.jpg",
    imageAlt: "Mitsubishi generators installed for the Star City Centralised Project",
    imagePosition: "50% 50%",
    metric: "4 units",
    metricLabel: "centralised power, Star City",
    summary:
      "Four Mitsubishi generators synchronized with ComAp controllers, plus 11kV ATS, panels, cables and SCADA/HMI.",
    description: [
      "For Yoma Land’s Star City Centralised Project, LPI delivered four Mitsubishi generators with generator synchronisation using ComAp controllers.",
      "The turn-key scope included 11kV ATS and panel supply, cable installation, and a SCADA/HMI system for the power system.",
    ],
    specs: [
      { label: "Engine", value: "MITSUBISHI" },
      { label: "Total", value: "4 units" },
      { label: "Controls", value: "ComAp controller · SCADA / HMI" },
      { label: "Electrical", value: "11kV ATS, panel supply & cable installation" },
    ],
    scope: [
      "Generator synchronizing (ComAp controller)",
      "11kV ATS and panel supply",
      "Cable installation",
      "SCADA / HMI system for the power system",
      "Turn-key project delivery",
    ],
  },
  {
    id: "star-city-phase-2",
    title: "Star City Centralised Project , Phase 2",
    sector: "commercial",
    location: "Yangon",
    customer: "Yoma Land",
    image: "profile/star-city-phase2-gensets.jpg",
    imageAlt: "Generators installed for Phase 2 of the Star City Centralised Project",
    imagePosition: "50% 50%",
    metric: "4 units",
    metricLabel: "Mitsubishi / Perkins",
    summary:
      "Phase 2 added four Mitsubishi and Perkins generators with ComAp synchronisation, 11kV ATS and SCADA/HMI.",
    description: [
      "Phase 2 of Yoma Land’s Star City Centralised Project added four Mitsubishi and Perkins generators.",
      "LPI’s turn-key scope covered ComAp generator synchronisation, 11kV ATS and panel supply, cable installation, and SCADA/HMI for the power system.",
    ],
    specs: [
      { label: "Engine", value: "MITSUBISHI / PERKINS" },
      { label: "Total", value: "4 units" },
      { label: "Controls", value: "ComAp controller · SCADA / HMI" },
      { label: "Electrical", value: "11kV ATS, panel supply & cable installation" },
    ],
    scope: [
      "Generator synchronizing (ComAp controller)",
      "11kV ATS and panel supply",
      "Cable installation",
      "SCADA / HMI system for the power system",
      "Turn-key project delivery",
    ],
  },
  {
    id: "pun-hlaing-phase-1",
    title: "Pun Hlaing Project , Phase 1",
    sector: "commercial",
    location: "Yangon",
    customer: "Yoma Land",
    image: "profile/pun-hlaing-gensets.jpg",
    imageAlt: "Generators installed for Phase 1 of the Pun Hlaing Project",
    imagePosition: "50% 50%",
    metric: "4 units",
    metricLabel: "Mitsubishi / Perkins",
    summary:
      "Four Mitsubishi and Perkins generators synchronized with ComAp controllers, 11kV ATS panels, cables and SCADA/HMI.",
    description: [
      "For Yoma Land’s Pun Hlaing Project (Phase 1), LPI delivered four Mitsubishi and Perkins generators with ComAp generator synchronisation.",
      "The scope included 11kV ATS panel supply and cable installation, plus a SCADA/HMI system for the power system.",
    ],
    specs: [
      { label: "Engine", value: "MITSUBISHI / PERKINS" },
      { label: "Total", value: "4 units" },
      { label: "Controls", value: "ComAp controller · SCADA / HMI" },
      { label: "Electrical", value: "11kV ATS panel supply & cable installation" },
    ],
    scope: [
      "Generator synchronizing (ComAp controller)",
      "11kV ATS panel supply",
      "Cable installation",
      "SCADA / HMI system for the power system",
    ],
  },
  {
    id: "crystal-tower-residence",
    title: "Crystal Tower Residence",
    sector: "commercial",
    location: "Yangon",
    customer: "EPCM Myanmar Co., Ltd.",
    image: "profile/crystal-tower-gensets.jpg",
    imageAlt: "Generator control panels installed at Crystal Tower Residence",
    imagePosition: "50% 50%",
    metric: "8 units",
    metricLabel: "1000 kVA + 500 kVA",
    summary:
      "Three 1000kVA and five 500kVA PRAMAC (MTU/Volvo) generators with synchronisation, soundproof rooms, exhaust and fuel systems.",
    description: [
      "For EPCM Myanmar Co., Ltd. at Crystal Tower Residence, LPI delivered eight PRAMAC (MTU/Volvo) generators , three 1000kVA units and five 500kVA units.",
      "The scope covered generator synchronisation, soundproofing room installation, and exhaust and fuel systems.",
    ],
    specs: [
      { label: "Generators", value: "1000kVA × 3 + 500kVA × 5" },
      { label: "Engine", value: "PRAMAC (MTU / Volvo)" },
      { label: "Total", value: "8 units" },
      { label: "Scope", value: "Synchronising · Soundproofing · Exhaust & fuel" },
    ],
    scope: [
      "Generator synchronizing",
      "Soundproofing room installation",
      "Exhaust system",
      "Fuel system",
    ],
  },
  {
    id: "mandalay-international-airport",
    title: "Mandalay International Airport",
    sector: "infrastructure",
    location: "Mandalay",
    image: "profile/airport-aerial.jpg",
    imageAlt: "Aerial view of Mandalay International Airport terminal and grounds",
    imagePosition: "50% 56%",
    metric: "900 kVA",
    metricLabel: "synchronized with existing 3 × 800 kVA",
    summary:
      "A 900kVA Mitsubishi generator synchronized with three existing 800kVA units and integrated with SCADA at Mandalay International Airport.",
    description: [
      "At Mandalay International Airport, LPI installed a 900kVA Mitsubishi generator and synchronized it with three existing 800kVA units.",
      "The project also included a SCADA system.",
    ],
    specs: [
      { label: "Generator", value: "900kVA × 1 unit" },
      { label: "Engine", value: "MITSUBISHI" },
      { label: "Integration", value: "Existing 800kVA × 3 units" },
      { label: "Controls", value: "SCADA system" },
    ],
    scope: [
      "Generator synchronizing with existing 800kVA × 3 units",
      "SCADA system",
    ],
  },
  {
    id: "myanmar-circular-railway",
    title: "Myanmar Circular Railway Project",
    sector: "infrastructure",
    location: "Yangon",
    customer: "Kinden Corporation Myanmar Co., Ltd.",
    image: "profile/circular-railway-train.jpg",
    imageAlt: "Train at Mandalay station representing the Myanmar Circular Railway project",
    imagePosition: "50% 50%",
    metric: "7 units",
    metricLabel: "800 / 350 / 200 kVA",
    summary:
      "Seven Mitsubishi and PRAMAC (Volvo) generators for the Myanmar Circular Railway, with synchronisation, SUS, fuel system and alarm panel.",
    description: [
      "For Kinden Corporation Myanmar Co., Ltd., LPI supplied and installed seven generators for the Myanmar Circular Railway Project.",
      "The generator set comprised two 800kVA, two 350kVA and three 200kVA units from Mitsubishi and PRAMAC (Volvo), with synchronisation, SUS system, fuel system, alarm panel and installation.",
    ],
    specs: [
      { label: "Generators", value: "800kVA × 2, 350kVA × 2, 200kVA × 3" },
      { label: "Engine", value: "MITSUBISHI / PRAMAC (Volvo)" },
      { label: "Total", value: "7 units" },
      { label: "Scope", value: "Synchronising · SUS · Fuel · Alarm panel" },
    ],
    scope: [
      "Generator synchronizing",
      "SUS system",
      "Fuel system",
      "Alarm panel and installation",
    ],
  },
  {
    id: "hluttaw-mandalay",
    title: "Hluttaw, Mandalay",
    sector: "infrastructure",
    location: "Mandalay",
    customer: "Parliament House (Hluttaw Building), Mandalay Division",
    image: "profile/hluttaw-building.jpg",
    imageAlt: "Hluttaw building in Mandalay",
    imagePosition: "50% 52%",
    metric: "500 kVA",
    metricLabel: "soundproof canopy generator",
    summary:
      "A 500kVA PRAMAC (Volvo) generator in a soundproof canopy for the Parliament House (Hluttaw Building) in Mandalay.",
    description: [
      "For the Parliament House (Hluttaw Building) in Mandalay Division, LPI supplied a 500kVA PRAMAC (Volvo) generator in a soundproof canopy.",
    ],
    specs: [
      { label: "Generator", value: "500kVA × 1 unit" },
      { label: "Engine", value: "PRAMAC (Volvo)" },
      { label: "Configuration", value: "Soundproof canopy" },
      { label: "Total", value: "1 unit" },
    ],
    scope: ["500kVA soundproof canopy generator"],
  },
  {
    id: "dca-air-traffic-control",
    title: "DCA Air Traffic Control Centre",
    sector: "infrastructure",
    location: "Myanmar",
    customer: "Department of Civil Aviation",
    image: "profile/dca-control-tower.jpg",
    imageAlt: "Air traffic control tower for the Department of Civil Aviation",
    imagePosition: "50% 54%",
    metric: "2 units",
    metricLabel: "500 kVA + 100 kVA",
    summary:
      "Two PRAMAC (Volvo) generators , 500kVA and 100kVA , for the Department of Civil Aviation’s Air Traffic Control Centre.",
    description: [
      "For the Department of Civil Aviation’s Air Traffic Control Centre, LPI supplied two PRAMAC (Volvo) generators , a 500kVA unit and a 100kVA unit.",
    ],
    specs: [
      { label: "Generators", value: "500kVA × 1 + 100kVA × 1" },
      { label: "Engine", value: "PRAMAC (Volvo)" },
      { label: "Total", value: "2 units" },
      { label: "Customer", value: "Department of Civil Aviation" },
    ],
    scope: ["500kVA and 100kVA PRAMAC (Volvo) generators"],
  },
];

export const projectStats: {
  value: number;
  suffix?: string;
  label: string;
  detail: string;
  icon: LucideIcon;
}[] = [
  {
    value: 120,
    suffix: "+",
    label: "Projects delivered",
    detail: "From single gensets to turn-key power plants",
    icon: Zap,
  },
  {
    value: 80,
    suffix: "+",
    label: "Customers served",
    detail: "Industry, infrastructure and communities",
    icon: Users,
  },
  {
    value: 12,
    suffix: " MW",
    label: "Myeik diesel plant",
    detail: "29 generators synchronized for Myeik City",
    icon: Power,
  },
  {
    value: 400,
    suffix: " kW",
    label: "Hybrid micro-grid",
    detail: "Solar, hybrid controller & existing gensets",
    icon: Sun,
  },
];

export const projectMarquee: { label: string; icon: LucideIcon }[] = [
  { label: "Gas Power Plants", icon: Zap },
  { label: "Diesel Power Plants", icon: Power },
  { label: "Hydro Power", icon: Zap },
  { label: "Solar & Hybrid", icon: Sun },
  { label: "Industrial & Manufacturing", icon: Power },
  { label: "Commercial & Residential", icon: Users },
  { label: "Infrastructure & Aviation", icon: Users },
];

export const featuredProjectIds = [
  "kanbauk-gas-power-plant",
  "star-city-centralised-project",
  "anankwin-hybrid-microgrid",
];
