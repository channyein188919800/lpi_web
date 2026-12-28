import {
  ArrowRight,
  CircuitBoard,
  Globe,
  Shield,
  Ship,
  Sun,
  Zap,
} from "lucide-react";
import { SiteFooter, SiteHeader } from "./SiteChrome";

const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

const capabilities = [
  {
    icon: Zap,
    title: "Power Generation",
    description:
      "Power plant engineering, generator systems, installation, and ongoing support.",
  },
  {
    icon: Sun,
    title: "Solar Solutions",
    description:
      "Industrial solar and hybrid solar-diesel power solutions for communities and businesses.",
  },
  {
    icon: Ship,
    title: "Marine Engineering",
    description:
      "Marine engines, outboards, spare parts, servicing, and technical support.",
  },
  {
    icon: CircuitBoard,
    title: "Control Systems",
    description:
      "SCADA/HMI, centralized controls, customized logic, and remote monitoring.",
  },
];

const purpose = [
  {
    icon: Globe,
    title: "Our Mission",
    description:
      "To be a top leading company in power systems and related business.",
  },
  {
    icon: Zap,
    title: "Our Vision",
    description:
      "To provide excellent products and service to our customers by working with energy, passion & respect.",
  },
  {
    icon: Shield,
    title: "Our Values",
    description:
      "Keep focus on worldwide energy solution trend. A lifelong business partner.",
  },
];

const companyNumbers = [
  { value: "2010", label: "Established" },
  { value: "60", label: "Team members", detail: "Active employees in the 2023 profile" },
  { value: "3", label: "Business areas", detail: "Trading · Engineering · Services" },
  { value: "4", label: "Office and service locations", detail: "Head office, branches, and service center" },
];

const companyHighlights = [
  { value: "80+", label: "Customers" },
  { value: "120+", label: "Total Projects" },
];

export default function AboutPage() {
  return (
    <div className="tp-page min-h-screen bg-dark text-ink">
      <SiteHeader current="about" />
      <main>
        <section className="relative flex min-h-[420px] items-center overflow-hidden sm:min-h-[500px]">
          <img
            src={publicAsset("optimized/lpi-building.webp")}
            alt="Linear Power International office building"
            className="absolute inset-0 h-full w-full object-cover"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/55 to-ink/10" />
          <div className="relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <span className="mb-5 block text-sm font-semibold uppercase tracking-[0.2em] text-brand-light">
              Our Story
            </span>
            <h1 className="about-page-hero-title mb-6 max-w-3xl text-4xl font-bold sm:text-5xl md:text-6xl">
              Powering Myanmar’s{" "}
              <span className="text-brand-light">energy future</span>
            </h1>
            <p className="about-page-hero-copy max-w-2xl text-lg leading-relaxed">
              Established in 2010, Linear Power International has grown from
              its roots in trading, engineering, and services into a partner
              for power and industrial solutions across Myanmar.
            </p>
          </div>
        </section>

        <section className="bg-dark-light py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div className="relative">
                <img
                  src={publicAsset("optimized/2010-office.webp")}
                  alt="Linear Power International's 2010 office with a generator displayed outside"
                  className="aspect-[4/3] w-full rounded-3xl object-cover shadow-xl"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute -bottom-5 right-5 rounded-2xl border border-brand/15 bg-white px-5 py-4 shadow-lg sm:right-8">
                  <span className="block text-2xl font-bold text-brand">2010</span>
                  <span className="text-sm font-medium text-muted">
                    Established in Myanmar
                  </span>
                </div>
              </div>
              <div className="pt-2 lg:py-8">
                <span className="mb-3 block text-sm font-semibold uppercase tracking-wider text-brand">
                  Our History
                </span>
                <h2 className="mb-6 text-3xl font-bold sm:text-4xl">
                  Built on engineering, service, and trust
                </h2>
                <div className="space-y-4 leading-relaxed text-muted">
                  <p>
                    Linear Power International’s company profile records 2010
                    as the year the company was established in Myanmar. From
                    the beginning, its work has been shaped by three connected
                    areas: trading, engineering, and services.
                  </p>
                  <p>
                    That foundation has grown into support for customers
                    working with power generation, solar energy, marine
                    equipment, and control systems. LPI brings equipment and
                    technical expertise together to help customers find
                    practical solutions for their needs.
                  </p>
                  <p>
                    The 2023 company profile reflects that growth, recording a
                    team of 60 employees and four office and service locations.
                    These milestones represent the people and local presence
                    behind LPI’s work across Myanmar.
                  </p>
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  {["Trading", "Engineering", "Services"].map((area) => (
                    <span
                      key={area}
                      className="rounded-full border border-brand/20 bg-brand/5 px-4 py-2 text-sm font-semibold text-brand-dark"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <span className="mb-3 block text-sm font-semibold uppercase tracking-wider text-brand">
                What Guides Us
              </span>
              <h2 className="text-3xl font-bold sm:text-4xl">
                Mission, vision &amp; values
              </h2>
            </div>
            <div className="grid justify-items-center gap-5 md:grid-cols-3">
              {purpose.map(({ icon: Icon, title, description }) => (
                <article
                  key={title}
                  className="glass purpose-card flex aspect-square w-full max-w-[340px] flex-col items-center justify-center rounded-full p-8 text-center"
                >
                  <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <h3 className="mb-3 text-xl font-bold text-ink">{title}</h3>
                  <p className="leading-relaxed text-muted">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-brand/5 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <span className="mb-3 block text-sm font-semibold uppercase tracking-wider text-brand">
                Our Company
              </span>
              <h2 className="text-3xl font-bold sm:text-4xl">
                Linear Power <span className="text-brand">in Numbers</span>
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {companyNumbers.map(({ value, label, detail }) => (
                <div
                  key={label}
                  className="p-5 text-center sm:p-7"
                >
                  <div className="mb-2 text-4xl font-bold text-brand sm:text-5xl">
                    {value}
                  </div>
                  <h3 className="font-semibold text-ink">{label}</h3>
                  {detail && (
                    <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                      {detail}
                    </p>
                  )}
                </div>
              ))}
            </div>
            <div className="mx-auto grid max-w-2xl grid-cols-2 gap-4">
              {companyHighlights.map(({ value, label }, index) => (
                <div
                  key={label}
                  className={`p-5 text-center sm:p-7 ${
                    index === 0 ? "-translate-x-5" : "translate-x-5"
                  }`}
                >
                  <div className="mb-2 text-4xl font-bold text-brand sm:text-5xl">
                    {value}
                  </div>
                  <h3 className="font-semibold text-ink">{label}</h3>
                </div>
              ))}
            </div>
            
          </div>
        </section>

        

        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="mb-5 text-3xl font-bold sm:text-4xl">
              Let’s discuss your project
            </h2>
            <p className="mb-8 text-lg text-muted">
              Talk to our team about power generation, solar, control systems,
              or marine engineering.
            </p>
            <a
              href="./#contact"
              className="btn-primary inline-flex items-center gap-2 rounded-full px-8 py-4 font-semibold text-white"
            >
              Contact Our Team <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <SiteFooter current="about" />
    </div>
  );
}
