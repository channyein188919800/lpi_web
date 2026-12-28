import {
  CircuitBoard,
  ClipboardList,
  DraftingCompass,
  Forklift,
  MapPin,
  ShieldCheck,
  Ship,
  Sun,
  Truck,
  Users,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  id: string;
  name: string;
  kicker: string;
  summary: string;
  scope: string[];
  image: string;
  imageAlt: string;
  imagePosition: string;
  icon: LucideIcon;
  featured?: boolean;
};

export const serviceMarquee: { label: string; icon: LucideIcon }[] = [
  { label: "Power Generation", icon: Zap },
  { label: "Solar & Hybrid", icon: Sun },
  { label: "Control & SCADA", icon: CircuitBoard },
  { label: "Marine Engineering", icon: Ship },
  { label: "Service & Maintenance", icon: Wrench },
  { label: "Trading & Equipment", icon: Forklift },
  { label: "Turn-key Delivery", icon: ShieldCheck },
];

export const serviceStats: {
  value: number;
  suffix?: string;
  label: string;
  detail: string;
  icon: LucideIcon;
}[] = [
  {
    value: 36,
    label: "Service team members",
    detail: "Service Department in LPI’s 2023 company profile",
    icon: Wrench,
  },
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
    detail: "Across industry, infrastructure and communities",
    icon: Users,
  },
  {
    value: 4,
    label: "Locations",
    detail: "Yangon · Mandalay · Myeik · Service centre",
    icon: MapPin,
  },
];

export const services: Service[] = [
  {
    id: "power-generation",
    name: "Power generation",
    kicker: "MW-level plants & generator systems",
    summary:
      "From a single standby generator to an MW-level power plant, we engineer the whole system — civil works, plant layout, electrical and mechanical design, synchronisation, 11kV ATS and panel supply.",
    scope: [
      "Gas & diesel power plants",
      "Generator synchronisation",
      "Civil works & plant layout",
      "11kV ATS & panel supply",
      "Turn-key delivery",
    ],
    image: "profile/power-hall.jpg",
    imageAlt: "A row of large generators inside a power plant hall",
    imagePosition: "50% 56%",
    icon: Zap,
    featured: true,
  },
  {
    id: "solar",
    name: "Solar & hybrid",
    kicker: "Clean generation, added to the mix",
    summary:
      "Industrial solar and hybrid solar-diesel plants that add clean generation to existing diesel assets. We handle panel installation, hybrid controllers, synchronisation and load-bank commissioning.",
    scope: [
      "Industrial solar",
      "Hybrid solar-diesel",
      "Solar panel installation",
      "Hybrid controller integration",
      "Load-bank testing",
    ],
    image: "profile/solar-farm.jpg",
    imageAlt: "Ground-mounted solar array beside a hybrid micro-grid control building",
    imagePosition: "50% 52%",
    icon: Sun,
  },
  {
    id: "controls",
    name: "Control & SCADA",
    kicker: "One view of every power source",
    summary:
      "SCADA/HMI systems that bring generators, switchgear and multiple power sources under one view — with customised logic, centralised monitoring, protection and secure remote access.",
    scope: [
      "SCADA / HMI systems",
      "Centralised control & monitoring",
      "Main control & protection",
      "Remote monitoring & IoT",
      "Custom logic & redundancy",
    ],
    image: "profile/control-room-hall.jpg",
    imageAlt: "Switchgear and control panels inside a monitored control room",
    imagePosition: "50% 50%",
    icon: CircuitBoard,
  },
  {
    id: "marine",
    name: "Marine engineering",
    kicker: "Outboards, engines, service & parts",
    summary:
      "Authorised Brooker outboard distribution, marine engine supply and custom outboard builds, backed by servicing, genuine spare parts and technical support for Mercury, Mercruiser and Yamaha engines.",
    scope: [
      "Brooker outboards (Australia)",
      "Mercury · Mercruiser · Yamaha",
      "Engine supply & custom builds",
      "Servicing & genuine parts",
      "Showroom & technical support",
    ],
    image: "profile/marine-products.jpg",
    imageAlt: "Brooker marine outboards, boats and the LPI marine showroom",
    imagePosition: "50% 50%",
    icon: Ship,
  },
  {
    id: "service",
    name: "Service & maintenance",
    kicker: "Keeping critical power online",
    summary:
      "A 36-person service department keeps equipment running with preventive maintenance, troubleshooting, fuel and exhaust systems, soundproofing and service contracts — backed by genuine spare parts.",
    scope: [
      "Preventive maintenance",
      "Repairs & troubleshooting",
      "Genuine spare parts",
      "Fuel, exhaust & soundproofing",
      "Service contracts",
    ],
    image: "profile/engineer-controls.jpg",
    imageAlt: "LPI engineer operating a Mitsubishi generator control panel on site",
    imagePosition: "50% 42%",
    icon: Wrench,
  },
  {
    id: "trading",
    name: "Trading & equipment",
    kicker: "The right equipment, matched to the job",
    summary:
      "Equipment supply from global manufacturers, matched to the job — generators, marine engines, controllers, solar equipment and Maximal forklifts and warehouse equipment.",
    scope: [
      "Generators & power equipment",
      "Marine engines & parts",
      "Controllers & solar equipment",
      "Maximal forklifts",
      "Warehouse equipment",
    ],
    image: "profile/workshop.jpg",
    imageAlt: "Forklifts and crated generators inside LPI’s service centre and warehouse",
    imagePosition: "50% 52%",
    icon: Forklift,
  },
];

export const processSteps: {
  title: string;
  copy: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Listen & survey",
    copy: "We start with the site, the load and the way you operate — so the solution fits the real requirement, not a catalogue.",
    icon: ClipboardList,
  },
  {
    title: "Design & engineer",
    copy: "Mechanical, electrical and control design come together into one practical system, with future needs and backward compatibility in mind.",
    icon: DraftingCompass,
  },
  {
    title: "Supply & build",
    copy: "Trusted equipment from global manufacturers, matched with civil works, fuel systems, panels and the logistics to bring it together.",
    icon: Truck,
  },
  {
    title: "Install & commission",
    copy: "Our engineers and technicians handle installation, synchronisation, load-bank testing and switch-on, with safety and uptime built in.",
    icon: Wrench,
  },
  {
    title: "Support & maintain",
    copy: "Service contracts, genuine spare parts, troubleshooting and long-term technical support keep the system performing after handover.",
    icon: ShieldCheck,
  },
];

export const partners: { name: string; logo: string }[] = [
  { name: "Mitsubishi Heavy Industries", logo: "partners/mitsubishi.png" },
  { name: "Pramac", logo: "partners/pramac.svg" },
  { name: "ComAp", logo: "partners/comap.png" },
  { name: "Siemens", logo: "partners/siemens.svg" },
  { name: "Cummins", logo: "partners/cummins.svg" },
  { name: "Mercury Marine", logo: "partners/mercury-marine.jpg" },
  { name: "Yamaha Marine", logo: "partners/yamaha.svg" },
  { name: "Maximal", logo: "partners/maximal.svg" },
];
