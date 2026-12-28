import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { SiteFooter, SiteHeader } from "./SiteChrome";

const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

const categories = {
  generator: {
    title: "Generators",
    eyebrow: "Power Generation",
    description:
      "Reliable diesel and gas generator solutions for commercial, industrial, and utility applications.",
    products: [
      {
        name: "Industrial Generators",
        description: "Heavy-duty power systems engineered for continuous and standby operation.",
        image: "Generator.jpg",
      },
      {
        name: "Power Plant Solutions",
        description: "Complete MW-level power plant engineering, installation, controls, and support.",
        image: "optimized/power-generation.webp",
      },
      {
        name: "Replacement & Modernization",
        description: "Generator replacement, upgrades, and performance improvement for existing sites.",
        image: "pdf-assets/smd-power-plant-replacement.png",
      },
    ],
  },
  outboard: {
    title: "Outboard Engines",
    eyebrow: "Marine Engineering",
    description:
      "Marine engines and equipment with installation, servicing, spare parts, and technical support.",
    products: [
      {
        name: "Yamaha Marine",
        description: "Trusted outboard solutions for commercial and recreational marine applications.",
        image: "partners/yamaha.svg",
      },
      {
        name: "Mercury Marine",
        description: "High-performance marine engines supported by local technical expertise.",
        image: "partners/mercury-marine.jpg",
      },
      {
        name: "Marine Engineering",
        description: "Survey, installation, repair, maintenance, and replacement of marine systems.",
        image: "optimized/marine-engineering.webp",
      },
    ],
  },
  forklift: {
    title: "Forklifts",
    eyebrow: "Material Handling",
    description:
      "Industrial forklift solutions designed to improve material movement, safety, and productivity.",
    products: [
      {
        name: "Electric Forklifts",
        description: "Efficient indoor and warehouse handling solutions with low operating noise.",
        image: "partners/maximal.svg",
      },
      {
        name: "Diesel Forklifts",
        description: "Rugged forklifts for demanding outdoor and heavy-load applications.",
        image: "partners/maximal.svg",
      },
      {
        name: "Forklift Service",
        description: "Parts supply, inspection, maintenance, and reliable after-sales support.",
        image: "optimized/engineering-team.webp",
      },
    ],
  },
  controller: {
    title: "Controllers",
    eyebrow: "Control Solutions",
    description:
      "SCADA, HMI, PLC, centralized monitoring, and customized control systems for industrial facilities.",
    products: [
      {
        name: "SCADA & HMI",
        description: "Operator interfaces and real-time visualization for power and industrial systems.",
        image: "optimized/control-solutions.webp",
      },
      {
        name: "Remote Monitoring",
        description: "Secure monitoring and reporting for distributed power and utility equipment.",
        image: "pdf-assets/glass-factory-scada-replacement.png",
      },
      {
        name: "Customized Automation",
        description: "Tailored control logic, panels, integration, and lifecycle support.",
        image: "pdf-assets/control-solutions.jpg",
      },
    ],
  },
  solar: {
    title: "Solar Solutions",
    eyebrow: "Renewable Energy",
    description:
      "Industrial solar and hybrid energy solutions for sustainable, reliable power generation.",
    products: [
      {
        name: "Solar Power Systems",
        description: "Grid-tied and off-grid systems designed around your site and operating requirements.",
        image: "optimized/solar-solutions.webp",
      },
      {
        name: "Hybrid Solar-Diesel",
        description: "Integrated solar and diesel solutions that reduce fuel use and improve reliability.",
        image: "pdf-assets/anankwin-solar-replacement.png",
      },
      {
        name: "Solar Engineering",
        description: "Design, supply, installation, commissioning, monitoring, and maintenance.",
        image: "pdf-assets/anankwin-solar.jpg",
      },
    ],
  },
} as const;

export default function ProductCategoryPage() {
  const { category } = useParams();
  const categoryData = category ? categories[category as keyof typeof categories] : undefined;

  if (!categoryData) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-dark px-4 text-center">
        <div>
          <h1 className="mb-4 text-3xl font-bold text-white">Category not found</h1>
          <Link to="/" className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-white">
            <ArrowLeft size={18} /> Back to Home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <div className="tp-page home-page min-h-screen">
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden py-20 sm:py-28">
          <div className="absolute inset-0 bg-gradient-to-br from-brand/10 via-transparent to-brand/5" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="mb-4 block text-sm font-semibold uppercase tracking-[0.2em] text-brand">
                {categoryData.eyebrow}
              </span>
              <h1 className="mb-6 text-4xl font-bold text-white sm:text-5xl md:text-6xl">
                {categoryData.title}
              </h1>
              <p className="max-w-2xl text-lg leading-relaxed text-gray-300">{categoryData.description}</p>
            </div>
          </div>
        </section>

        <section className="pb-20 sm:pb-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 md:grid-cols-3">
              {categoryData.products.map((product) => (
                <article key={product.name} className="group overflow-hidden rounded-2xl border border-white/10 bg-dark-light">
                  <div className="h-64 overflow-hidden bg-white">
                    <img
                      src={publicAsset(product.image)}
                      alt={product.name}
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="mb-3 text-xl font-bold text-white">{product.name}</h3>
                    <p className="leading-relaxed text-gray-400">{product.description}</p>
                    <a href="./#contact" className="mt-5 inline-flex items-center gap-2 font-semibold text-brand hover:text-brand-light">
                      Ask for Details <ArrowRight size={16} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
