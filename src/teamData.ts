import {
  CircuitBoard,
  ClipboardCheck,
  DraftingCompass,
  Globe2,
  Layers,
  MapPin,
  ShieldCheck,
  Ship,
  Sun,
  Users,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type Leader = {
  id: string;
  name: string;
  role: string;
  cardCopy: string;
  bio: string[];
  focus: string[];
  image: string;
  imagePosition: string;
  basedAt: string;
};

export const leaders: Leader[] = [
  {
    id: "thaw-zin",
    name: "Thaw Zin",
    role: "Managing Director",
    cardCopy:
      "Leading LPI with a clear vision for Myanmar’s power infrastructure and the team behind it.",
    bio: [
      "Thaw Zin leads Linear Power International as Managing Director, with a vision for Myanmar’s power infrastructure development.",
      "Under his leadership, LPI brings together 60 team members across trading, engineering and services , supporting customers from its head office in Yangon, branches in Mandalay and Myeik, and its service centre.",
    ],
    focus: ["Corporate leadership", "Power infrastructure", "Strategic direction"],
    image: "team/thaw-zin.jpg",
    imagePosition: "50% 24%",
    basedAt: "LPI Head Office, Yangon",
  },
  {
    id: "sheet-maung",
    name: "Sheet Maung",
    role: "Director",
    cardCopy:
      "Power systems engineering and project management, from early planning through to delivery.",
    bio: [
      "Sheet Maung is a Director at Linear Power International, with expertise in power systems engineering and project management.",
      "His role connects technical engineering with the delivery of power projects , part of a team that has completed more than 120 projects for over 80 customers.",
    ],
    focus: ["Power systems", "Project management", "Technical delivery"],
    image: "team/sheet-maung.jpg",
    imagePosition: "50% 48%",
    basedAt: "LPI Head Office, Yangon",
  },
  {
    id: "aye-chan-myo",
    name: "Aye Chan Myo",
    role: "Director",
    cardCopy:
      "Marine engineering and international partnerships that connect LPI with global expertise.",
    bio: [
      "Aye Chan Myo is a Director at Linear Power International, specialising in marine engineering and international partnerships.",
      "His work sits within LPI’s marine engineering and trading services, where international equipment brands and local technical support come together for customers across Myanmar.",
    ],
    focus: ["Marine engineering", "International partnerships", "Equipment & trading"],
    image: "team/aye-chan-myo.jpg",
    imagePosition: "50% 28%",
    basedAt: "LPI Head Office, Yangon",
  },
];

export type Discipline = {
  id: string;
  title: string;
  shortTitle: string;
  icon: LucideIcon;
  description: string;
  tags: string[];
  image: string;
  imageAlt: string;
  imagePosition: string;
  caption: string;
};

export const disciplines: Discipline[] = [
  {
    id: "engineering",
    title: "Engineering & design",
    shortTitle: "Engineering",
    icon: DraftingCompass,
    description:
      "Mechanical, electrical and control expertise turned into practical systems for power plants, solar installations and marine applications.",
    tags: ["Power systems", "Solar & hybrid", "SCADA / HMI", "Marine engineering"],
    image: "pdf-assets/power-generation-replacement.png",
    imageAlt: "Industrial generator engineered for power generation projects",
    imagePosition: "50% 55%",
    caption: "Designing systems that hold up in the real world.",
  },
  {
    id: "delivery",
    title: "Projects & delivery",
    shortTitle: "Project delivery",
    icon: ClipboardCheck,
    description:
      "From site survey and civil works to installation and commissioning, our project teams keep every moving part aligned and every milestone clear.",
    tags: ["Project management", "Installation", "Commissioning", "Civil works"],
    image: "pdf-assets/solar-solutions-replacement.png",
    imageAlt: "Rooftop solar array delivered for an industrial building",
    imagePosition: "50% 55%",
    caption: "Turning plans into power, from first survey to switch-on.",
  },
  {
    id: "service",
    title: "Service & support",
    shortTitle: "Service",
    icon: Wrench,
    description:
      "Our engineers and certified technicians keep critical equipment performing with maintenance, troubleshooting, genuine spare parts and responsive support.",
    tags: ["Preventive maintenance", "Repairs", "Spare parts", "Technical support"],
    image: "lpi-engineering-team.png",
    imageAlt: "LPI technician servicing solar inverters on site",
    imagePosition: "52% 45%",
    caption: "Staying on site long after the equipment is switched on.",
  },
  {
    id: "trading",
    title: "Trading & partnerships",
    shortTitle: "Trading & partners",
    icon: Globe2,
    description:
      "We connect Myanmar’s industries with trusted global equipment and brands, backed by local knowledge and long-term relationships.",
    tags: ["Authorized distribution", "Equipment supply", "Global brands", "Local know-how"],
    image: "pdf-assets/marine-engineering-replacement.png",
    imageAlt: "Mercury marine outboard engines supplied through LPI’s partner network",
    imagePosition: "50% 50%",
    caption: "World-class brands, supported by a local team.",
  },
];

export const stats: {
  value: number;
  suffix?: string;
  label: string;
  detail: string;
  icon: LucideIcon;
}[] = [
  {
    value: 60,
    label: "Team members",
    detail: "Recorded in LPI’s 2023 company profile",
    icon: Users,
  },
  {
    value: 4,
    label: "Locations",
    detail: "Head office, branches and service centre",
    icon: MapPin,
  },
  {
    value: 3,
    label: "Business areas",
    detail: "Trading · Engineering · Services",
    icon: Layers,
  },
  {
    value: 2010,
    label: "Established",
    detail: "Building power solutions in Myanmar",
    icon: Zap,
  },
];

export const highlights = [
  { value: "80+", label: "Customers served" },
  { value: "120+", label: "Total projects delivered" },
];

export const locations = [
  {
    city: "Yangon",
    label: "Head Office",
    detail: "Mingalardon Garden City",
  },
  {
    city: "Mandalay",
    label: "Branch Office",
    detail: "Upper Myanmar support",
  },
  {
    city: "Myeik",
    label: "Branch Office",
    detail: "Coastal & marine support",
  },
  {
    city: "Yangon",
    label: "Service Centre",
    detail: "Technical service & parts",
  },
];

export const serviceWords = [
  { label: "Power Generation", icon: Zap },
  { label: "Solar Solutions", icon: Sun },
  { label: "Marine Engineering", icon: Ship },
  { label: "Control Systems", icon: CircuitBoard },
  { label: "Trading", icon: Globe2 },
  { label: "Engineering", icon: DraftingCompass },
  { label: "Services", icon: ShieldCheck },
];
