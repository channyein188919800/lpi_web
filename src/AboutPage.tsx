import { useRef, type MouseEvent } from "react";
import {
  MotionConfig,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  CircuitBoard,
  Compass,
  Factory,
  Globe2,
  Layers,
  Mail,
  MapPin,
  Phone,
  Ship,
  Sparkles,
  Sun,
  Target,
  Users,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import {
  asset,
  BrandMarquee,
  ContactCard,
  CountUp,
  SiteFooter,
  SiteHeader,
} from "./SiteChrome";
import { leaders } from "./teamData";
import { partners } from "./servicesData";

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 34 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: easeOut },
  },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const viewport = { once: true, margin: "-80px" } as const;

/* -------------------------------------------------------------------------- */
/*                                    Data                                    */
/* -------------------------------------------------------------------------- */

const marqueeItems: { label: string; icon: LucideIcon }[] = [
  { label: "Trading", icon: Globe2 },
  { label: "Engineering", icon: Factory },
  { label: "Services", icon: Wrench },
  { label: "Power Generation", icon: Zap },
  { label: "Solar & Hybrid", icon: Sun },
  { label: "Control & SCADA", icon: CircuitBoard },
  { label: "Marine Engineering", icon: Ship },
  { label: "Since 2010", icon: Sparkles },
];

const numbers: {
  value: number;
  suffix?: string;
  raw?: string;
  label: string;
  detail: string;
  icon: LucideIcon;
}[] = [
  {
    value: 2010,
    raw: "2010",
    label: "Established",
    detail: "Registration No. 1951/2009-2010",
    icon: Zap,
  },
  {
    value: 60,
    label: "Team members",
    detail: "Active employees in the 2023 profile",
    icon: Users,
  },
  {
    value: 3,
    label: "Business areas",
    detail: "Trading · Engineering · Services",
    icon: Layers,
  },
  {
    value: 4,
    label: "Locations",
    detail: "Yangon, service centre, Mandalay & Myeik",
    icon: MapPin,
  },
  {
    value: 80,
    suffix: "+",
    label: "Customers served",
    detail: "Across industry and infrastructure",
    icon: Building2,
  },
  {
    value: 120,
    suffix: "+",
    label: "Projects delivered",
    detail: "From single generators to power plants",
    icon: Briefcase,
  },
];

const purpose: { title: string; copy: string; icon: LucideIcon }[] = [
  {
    title: "Mission",
    copy: "To be a top leading company in power systems and related business.",
    icon: Compass,
  },
  {
    title: "Vision",
    copy: "To provide excellent products and service to our customers by working with energy, passion & respect.",
    icon: Target,
  },
  {
    title: "Values",
    copy: "Keep focus on worldwide energy solution trend. A lifelong business partner.",
    icon: Sparkles,
  },
];

const journey: {
  marker: string;
  title: string;
  copy: string;
  image: string;
  alt: string;
  position?: string;
}[] = [
  {
    marker: "2010",
    title: "The foundation",
    copy: "Linear Power International is established in Myanmar under registration No. 1951/2009-2010, built around three connected areas: trading, engineering and services.",
    image: "optimized/2010-office.webp",
    alt: "Linear Power International's 2010 office with a generator displayed outside",
  },
  {
    marker: "Group",
    title: "Three businesses, one group",
    copy: "The company operates alongside partner companies PEMCO, an M&E contractor, and Logic Link Company , backed by registered capital of 3 billion Kyats.",
    image: "about/warehouse-service.jpg",
    alt: "LPI warehouse and service centre in South Dagon, Yangon",
  },
  {
    marker: "2023",
    title: "A 60-strong team",
    copy: "The 2023 company profile records 60 active employees across six functions , sales & marketing, service, system, account, purchasing & logistics and admin , and four locations across Myanmar.",
    image: "about/team-dinner.jpg",
    alt: "LPI team gathered at the company's annual dinner",
    position: "50% 45%",
  },
  {
    marker: "Today",
    title: "Proven in the field",
    copy: "More than 120 projects for over 80 customers: power plants, solar and hybrid systems, control and SCADA, and marine engineering across Myanmar.",
    image: "profile/power-hall.jpg",
    alt: "Generators lined up inside a finished power plant hall",
  },
];

const capabilities: {
  icon: LucideIcon;
  kicker: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
  href: string;
  position?: string;
}[] = [
  {
    icon: Zap,
    kicker: "MW-level plants & generator systems",
    title: "Power generation",
    summary:
      "Gas and diesel power plants, generator synchronisation, turn-key construction and 11kV ATS and panel supply.",
    image: "profile/power-hall.jpg",
    alt: "A row of large generators inside a power plant hall",
    href: "services.html#power-generation",
    position: "50% 56%",
  },
  {
    icon: Sun,
    kicker: "Clean generation, added to the mix",
    title: "Solar & hybrid",
    summary:
      "Industrial solar arrays and hybrid solar-diesel systems , panels, hybrid controllers, synchronisation and load-bank testing.",
    image: "profile/solar-farm.jpg",
    alt: "Ground-mounted solar array beside a hybrid micro-grid control building",
    href: "services.html#solar",
    position: "50% 52%",
  },
  {
    icon: CircuitBoard,
    kicker: "One view of every power source",
    title: "Control & SCADA",
    summary:
      "ComAp smart controls, SCADA/HMI, centralised monitoring, protection and secure remote access.",
    image: "profile/control-room-hall.jpg",
    alt: "Switchgear and control panels inside a monitored control room",
    href: "services.html#controls",
  },
  {
    icon: Ship,
    kicker: "Outboards, engines, service & parts",
    title: "Marine engineering",
    summary:
      "Brooker outboard distribution, Mercury, Mercruiser and Yamaha engine support, servicing, genuine parts and technical support.",
    image: "profile/marine-products.jpg",
    alt: "Brooker marine outboards and the LPI marine showroom",
    href: "services.html#marine",
  },
];

const leaderNotes: Record<string, string> = {
  "thaw-zin":
    "Service engineering and power generation background: over 10 years as a Myanmar Railways locomotive engineer, 15+ years with a Caterpillar dealership, and 3 years in Volvo's management team.",
  "sheet-maung":
    "12 years in sales and marketing at a Caterpillar dealership and heavy-equipment engineering company; leads LPI's sales and marketing.",
  "aye-chan-myo":
    "More than 6 years of executive management experience in supply chain and logistics; handles import matters and logistics at LPI.",
};

const locations: {
  city: string;
  label: string;
  address: string;
  phone: string;
  tel: string;
  image: string;
  alt: string;
  position: string;
}[] = [
  {
    city: "Yangon",
    label: "Head Office",
    address:
      "No 12, 2nd Street, Kan Kaw Yeik Thar 2, Zay Kabar Housing Complex, Mingalardon Garden City, Mingalardon Tsp, Yangon",
    phone: "+959 730 300 73",
    tel: "+95973030073",
    image: "about/zay-kabar-office.png",
    alt: "LPI's Zay Kabar head office building",
    position: "50% 50%",
  },
  {
    city: "Yangon",
    label: "Warehouse & Service",
    address:
      "Zone 2 (Extension) 144/(458-459), Corner of Sin Phyu Shin St & Tine Tar Min Gyi St., South Dagon Tsp, Yangon",
    phone: "+959 429 917 774",
    tel: "+959429917774",
    image: "about/warehouse-service.jpg",
    alt: "LPI's red warehouse and service centre building in South Dagon",
    position: "50% 55%",
  },
  {
    city: "Mandalay",
    label: "Branch",
    address:
      "No (ZaZa-1/37), Room (3), Ngu Shwe War St, Bet 59 x 60 St, Kan Thar Yar Qtr, Chan Mya Thar Si Tsp",
    phone: "+959 259 101 414",
    tel: "+959259101414",
    image: "about/mandalay-branch.jpg",
    alt: "LPI Mandalay branch storefront with a generator on display",
    position: "50% 30%",
  },
  {
    city: "Myeik",
    label: "Branch",
    address: "No 26, Strand Road, Dawei Su Wrd, Myeik",
    phone: "+959 777 795 809",
    tel: "+959777795809",
    image: "about/myeik-branch.jpg",
    alt: "LPI Myeik branch building",
    position: "50% 38%",
  },
];

/* -------------------------------------------------------------------------- */
/*                                    Hero                                    */
/* -------------------------------------------------------------------------- */

function Hero() {
  const reduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 70, damping: 18, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 70, damping: 18, mass: 0.6 });

  const mainX = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const mainY = useTransform(smoothY, [-0.5, 0.5], [-9, 9]);
  const sideX = useTransform(smoothX, [-0.5, 0.5], [18, -18]);
  const sideY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const roundX = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);
  const roundY = useTransform(smoothY, [-0.5, 0.5], [7, -7]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const collageY = useTransform(scrollYProgress, [0, 1], [0, 86]);
  const watermarkY = useTransform(scrollYProgress, [0, 1], [0, 130]);

  const handlePointerMove = (event: MouseEvent<HTMLElement>) => {
    if (reduceMotion) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const titleDelay = reduceMotion ? 0 : 0.12;

  return (
    <section
      id="top"
      ref={heroRef}
      className="tp-hero ab-hero"
      onMouseMove={handlePointerMove}
      onMouseLeave={resetPointer}
    >
      <div className="tp-hero-grid" aria-hidden="true" />
      <div className="tp-hero-orb tp-hero-orb--one" aria-hidden="true" />
      <div className="tp-hero-orb tp-hero-orb--two" aria-hidden="true" />

      <motion.div
        className="tp-hero-watermark"
        style={reduceMotion ? undefined : { y: watermarkY }}
        aria-hidden="true"
      >
        ABOUT
      </motion.div>

      <div className="tp-container tp-hero-inner">
        <motion.div
          className="tp-hero-copy"
          style={reduceMotion ? undefined : { y: copyY }}
        >
          <motion.div
            className="tp-eyebrow tp-eyebrow--light"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
          >
            <span className="tp-pulse-dot" aria-hidden="true" />
            About us · Since 2010
          </motion.div>

          <h1
            className="tp-hero-title ab-hero-title"
            aria-label="Powering Myanmar's energy future"
          >
            <span className="tp-title-mask">
              <motion.span
                className="tp-title-line"
                initial={{ y: "112%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.95, ease: easeOut, delay: titleDelay }}
              >
                Powering
              </motion.span>
            </span>
            <span className="tp-title-mask">
              <motion.span
                className="tp-title-line"
                initial={{ y: "112%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.95,
                  ease: easeOut,
                  delay: titleDelay + 0.1,
                }}
              >
                Myanmar&rsquo;s
              </motion.span>
            </span>
            <span className="tp-title-mask tp-title-mask--accent ab-hero-title-accent">
              <motion.span
                className="tp-title-line tp-title-line--serif"
                initial={{ y: "112%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.95,
                  ease: easeOut,
                  delay: titleDelay + 0.2,
                }}
              >
                energy future.
              </motion.span>
              <motion.span
                className="tp-title-spark"
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0, rotate: -60 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{
                  duration: 0.7,
                  ease: easeOut,
                  delay: titleDelay + 0.62,
                }}
              >
                <Sparkles size={28} strokeWidth={1.5} />
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="tp-hero-lead"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: titleDelay + 0.35 }}
          >
            Since 2010, Linear Power International has brought trading,
            engineering and services together , delivering power generation,
            solar, marine and control solutions from Yangon to Mandalay and
            Myeik.
          </motion.p>

          <motion.div
            className="tp-hero-actions"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: titleDelay + 0.47 }}
          >
            <a href="#story" className="tp-btn tp-btn--lime">
              Our story
              <ArrowDown size={17} aria-hidden="true" />
            </a>
            <a href="services.html" className="tp-btn tp-btn--ghost-light">
              What we do
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </motion.div>

          <motion.div
            className="tp-hero-note"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: titleDelay + 0.6 }}
          >
            <div className="tp-hero-avatars" aria-hidden="true">
              {leaders.map((leader) => (
                <img
                  key={leader.id}
                  src={asset(leader.image)}
                  alt=""
                  style={{ objectPosition: leader.imagePosition }}
                />
              ))}
            </div>
            <p>
              <strong>60 team members · 4 locations</strong>
              Trading · Engineering · Services
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          className="tp-hero-visual"
          style={reduceMotion ? undefined : { y: collageY }}
        >
          <div className="tp-hero-collage ab-hero-collage">
            <motion.figure
              className="tp-hero-card ab-hero-card ab-hero-card--main"
              style={
                reduceMotion
                  ? undefined
                  : { x: mainX, y: mainY }
              }
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: easeOut, delay: 0.24 }}
            >
              <img
                src={asset("optimized/lpi-building.webp")}
                alt="Linear Power International head office building in Yangon"
                decoding="async"
              />
              <span className="tp-hero-card-shade" aria-hidden="true" />
              <figcaption className="tp-hero-card-caption">
                <span className="tp-hero-card-index">01</span>
                <div>
                  <strong>Head office, Yangon</strong>
                  <small>Yangon, Myanmar</small>
                </div>
              </figcaption>
            </motion.figure>

            <motion.figure
              className="tp-hero-card ab-hero-card ab-hero-card--side"
              style={
                reduceMotion
                  ? undefined
                  : { x: sideX, y: sideY }
              }
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: easeOut, delay: 0.38 }}
            >
              <img
                src={asset("profile/team-plant.jpg")}
                alt="LPI engineers and technicians at a power plant site"
                decoding="async"
              />
              <span className="tp-hero-card-shade" aria-hidden="true" />
              <figcaption className="tp-hero-card-caption tp-hero-card-caption--compact">
                <span className="tp-hero-card-index">02</span>
                <div>
                  <strong>On site</strong>
                  <small>Engineering &amp; commissioning</small>
                </div>
              </figcaption>
            </motion.figure>

            <motion.figure
              className="tp-hero-card ab-hero-card ab-hero-card--round"
              style={
                reduceMotion
                  ? undefined
                  : { x: roundX, y: roundY }
              }
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: easeOut, delay: 0.54 }}
            >
              <img
                src={asset("profile/engineer-controls.jpg")}
                alt="LPI engineer commissioning a generator control panel"
                decoding="async"
              />
              <span className="ab-hero-round-label">
                <strong>On the tools</strong>
                <small>Service &amp; commissioning</small>
              </span>
            </motion.figure>

            <motion.div
              className="tp-orbit-badge ab-orbit-badge"
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.5, rotate: -30 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, ease: easeOut, delay: 0.72 }}
            >
              <svg className="tp-orbit-ring" viewBox="0 0 120 120">
                <defs>
                  <path
                    id="ab-orbit-path"
                    d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                  />
                </defs>
                <text>
                  <textPath href="#ab-orbit-path" startOffset="0">
                    EST. 2010 • LINEAR POWER • SINCE 2010 •
                  </textPath>
                </text>
              </svg>
              <Zap size={24} strokeWidth={2.2} />
            </motion.div>

            <motion.div
              className="tp-float-chip tp-float-chip--team ab-hero-chip"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easeOut, delay: 0.82 }}
            >
              <span className="tp-float-icon" aria-hidden="true">
                <Users size={18} />
              </span>
              <span>
                <strong>60</strong>
                <small>team members · 2023 profile</small>
              </span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <a href="#story" className="tp-hero-scroll ab-hero-scroll">
        Scroll to explore
        <span className="tp-hero-scroll-line" aria-hidden="true" />
      </a>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                   Story                                    */
/* -------------------------------------------------------------------------- */

function StorySection() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const mainY = useTransform(scrollYProgress, [0, 1], [26, -26]);
  const subY = useTransform(scrollYProgress, [0, 1], [-22, 22]);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="tp-section ab-story"
      aria-labelledby="ab-story-title"
    >
      <div className="tp-container">
        <div className="ab-section-head">
          <motion.div
            className="tp-section-heading"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <span className="tp-eyebrow">Our story</span>
            <h2 id="ab-story-title" className="tp-h2">
              Trading roots.
              <br />
              <em>Engineering depth.</em>
            </h2>
          </motion.div>

          <motion.div
            className="ab-section-aside"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <p className="tp-lead">
              One company, three connected ways to help Myanmar&rsquo;s
              industries keep the lights on.
            </p>
            <p>
              Established in 2010, Linear Power International brings trading,
              engineering and services together under one roof , supported by
              partner companies PEMCO and Logic Link Company.
            </p>
          </motion.div>
        </div>

        <div className="ab-story-grid">
          <div className="ab-story-collage">
            <motion.figure
              className="ab-story-media ab-story-media--main"
              style={reduceMotion ? undefined : { y: mainY }}
              initial={{ opacity: 0, x: -36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={viewport}
              transition={{ duration: 0.85, ease: easeOut }}
            >
              <img
                src={asset("about/yangon-showroom.jpg")}
                alt="LPI's Yangon showroom and office, with marine displays and vehicles outside"
                loading="lazy"
                decoding="async"
              />
            </motion.figure>

            <motion.figure
              className="ab-story-media ab-story-media--sub"
              style={reduceMotion ? undefined : { y: subY }}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={viewport}
              transition={{ duration: 0.85, ease: easeOut, delay: 0.14 }}
            >
              <img
                src={asset("optimized/2010-office.webp")}
                alt="Linear Power International's 2010 office with a generator displayed outside"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="ab-story-caption">
                The 2010 office
              </figcaption>
            </motion.figure>

            <motion.div
              className="ab-story-badge"
              initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={viewport}
              transition={{ duration: 0.6, ease: easeOut, delay: 0.25 }}
            >
              <span>Since</span>
              <strong>2010</strong>
            </motion.div>
          </div>

          <motion.div
            className="ab-story-copy"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <p>
              Linear Power International Co., Ltd is a Myanmar company working
              across three connected areas , trading, engineering and
              services. Registered in 2010 under No. 1951/2009-2010, we support
              customers with power generation, solar and hybrid systems,
              control and SCADA, and marine engineering.
            </p>
            <p>
              The company profile records registered capital of 3 billion
              Kyats, partner companies PEMCO (M&amp;E contractor) and Logic
              Link Company, and a team of 60 active employees across sales
              &amp; marketing, service, system, account, purchasing &amp;
              logistics and admin.
            </p>
            <p>
              Day to day, that means practical engineering , from a single
              soundproof generator to a 20 MW power plant, a solar-hybrid
              micro-grid or a marine engine , backed by service and spare
              parts that keep systems running long after handover.
            </p>

            <ul className="ab-tags" aria-label="Business areas">
              {["Trading", "Engineering", "Services"].map((area) => (
                <li key={area}>
                  <Sparkles size={13} aria-hidden="true" />
                  {area}
                </li>
              ))}
            </ul>

            <a href="projects.html" className="tp-text-link">
              See our success projects
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  Numbers                                   */
/* -------------------------------------------------------------------------- */

function NumbersSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="ab-numbers"
      aria-label="Linear Power International at a glance"
    >
      <div className="tp-container">
        <motion.div
          className="ab-numbers-head"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <span className="tp-eyebrow">At a glance</span>
          <p>
            Figures recorded in LPI&rsquo;s 2023 company profile and project
            records.
          </p>
        </motion.div>

        <motion.div
          className="ab-numbers-grid"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {numbers.map(({ value, suffix, raw, label, detail, icon: Icon }) => (
            <motion.article
              className="ab-number"
              variants={fadeUp}
              key={label}
            >
              <span className="ab-number-icon" aria-hidden="true">
                <Icon size={17} />
              </span>
              <div className="ab-number-value">
                {raw ? (
                  raw
                ) : (
                  <CountUp
                    value={value}
                    suffix={suffix}
                    reduced={reduceMotion ?? false}
                  />
                )}
              </div>
              <h3 className="ab-number-label">{label}</h3>
              <p className="ab-number-detail">{detail}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  Purpose                                   */
/* -------------------------------------------------------------------------- */

function PurposeSection() {
  return (
    <section
      id="purpose"
      className="ab-purpose"
      aria-labelledby="ab-purpose-title"
    >
      <div className="ab-purpose-watermark" aria-hidden="true">
        PURPOSE
      </div>
      <div className="tp-container">
        <div className="ab-purpose-head">
          <motion.div
            className="tp-section-heading"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <span className="tp-eyebrow tp-eyebrow--lime">What guides us</span>
            <h2 id="ab-purpose-title" className="tp-h2 tp-h2--light">
              Clear purpose.
              <br />
              <em>Long-term partnership.</em>
            </h2>
          </motion.div>

          <motion.p
            className="ab-purpose-intro"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            Everything we do is measured against three simple statements , who
            we want to be, how we serve customers, and the mindset that keeps
            us relevant as Myanmar&rsquo;s energy needs evolve.
          </motion.p>
        </div>

        <motion.div
          className="ab-purpose-grid"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {purpose.map(({ title, copy, icon: Icon }, index) => (
            <motion.article
              className="ab-purpose-card"
              variants={fadeUp}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.35, ease: easeOut }}
              key={title}
            >
              <div className="ab-purpose-top">
                <span className="ab-purpose-index">0{index + 1}</span>
                <span className="ab-purpose-icon" aria-hidden="true">
                  <Icon size={22} />
                </span>
              </div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  Journey                                   */
/* -------------------------------------------------------------------------- */

function JourneySection() {
  const reduceMotion = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 78%", "end 62%"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.5,
  });
  const progress = reduceMotion ? scrollYProgress : smoothProgress;

  return (
    <section
      id="journey"
      className="tp-section ab-journey"
      aria-labelledby="ab-journey-title"
    >
      <div className="tp-container">
        <div className="ab-section-head">
          <motion.div
            className="tp-section-heading"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <span className="tp-eyebrow">Our journey</span>
            <h2 id="ab-journey-title" className="tp-h2">
              Built step by step.
              <br />
              <em>Rooted in Myanmar.</em>
            </h2>
          </motion.div>

          <motion.p
            className="ab-section-aside ab-journey-intro"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            From a new company in 2010 to a national team of 60, these are the
            chapters that shaped Linear Power International.
          </motion.p>
        </div>

        <div className="ab-timeline" ref={timelineRef}>
          <div className="ab-timeline-rail" aria-hidden="true">
            <motion.span
              className="ab-timeline-progress"
              style={{ scaleY: progress }}
            />
          </div>

          {journey.map((item, index) => (
            <motion.article
              className="ab-timeline-item"
              key={item.title}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.75,
                ease: easeOut,
                delay: 0.04 * index,
              }}
            >
              <span className="ab-timeline-node" aria-hidden="true" />
              <div className="ab-timeline-card">
                <figure className="ab-timeline-media">
                  <img
                    src={asset(item.image)}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: item.position ?? "50% 50%" }}
                  />
                </figure>
                <div className="ab-timeline-copy">
                  <span className="ab-timeline-year">{item.marker}</span>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                 Expertise                                  */
/* -------------------------------------------------------------------------- */

function ExpertiseSection() {
  return (
    <section
      id="expertise"
      className="tp-section ab-expertise"
      aria-labelledby="ab-expertise-title"
    >
      <div className="tp-container">
        <div className="ab-section-head">
          <motion.div
            className="tp-section-heading"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <span className="tp-eyebrow">What we do</span>
            <h2 id="ab-expertise-title" className="tp-h2">
              Four disciplines.
              <br />
              <em>One accountable team.</em>
            </h2>
          </motion.div>

          <motion.div
            className="ab-section-aside"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <p>
              From a single standby generator to a complete power plant, we
              bring equipment, engineering and service together , supported by
              a 36-person service department.
            </p>
            <a href="services.html" className="tp-text-link">
              Explore all services
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        <motion.div
          className="ab-cap-grid"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {capabilities.map(
            (
              { icon: Icon, kicker, title, summary, image, alt, href, position },
              index,
            ) => (
              <motion.article className="ab-cap" variants={fadeUp} key={title}>
                <a href={href} className="ab-cap-link">
                  <div className="ab-cap-media">
                    <img
                      src={asset(image)}
                      alt={alt}
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: position ?? "50% 50%" }}
                    />
                    <span className="ab-cap-index">0{index + 1}</span>
                    <span className="ab-cap-icon" aria-hidden="true">
                      <Icon size={21} />
                    </span>
                  </div>
                  <div className="ab-cap-body">
                    <span className="ab-cap-kicker">{kicker}</span>
                    <h3>{title}</h3>
                    <p>{summary}</p>
                    <span className="ab-cap-more">
                      Learn more
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </span>
                  </div>
                </a>
              </motion.article>
            ),
          )}
        </motion.div>

        <motion.div
          className="ab-expertise-foot"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <p>
            <strong>Service &amp; maintenance</strong> keeps critical equipment
            running with preventive maintenance, troubleshooting, genuine spare
            parts and service contracts. <strong>Trading &amp; equipment</strong>{" "}
            brings global brands to projects across Myanmar.
          </p>
          <a href="services.html#service" className="tp-text-link">
            Service &amp; maintenance
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                 Locations                                  */
/* -------------------------------------------------------------------------- */

function LocationsSection() {
  return (
    <section
      id="locations"
      className="tp-section ab-locations"
      aria-labelledby="ab-locations-title"
    >
      <div className="tp-container">
        <div className="ab-section-head">
          <motion.div
            className="tp-section-heading"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <span className="tp-eyebrow">Where we are</span>
            <h2 id="ab-locations-title" className="tp-h2">
              Four locations.
              <br />
              <em>One team.</em>
            </h2>
          </motion.div>

          <motion.div
            className="ab-section-aside"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <p>
              A head office in Yangon, a warehouse and service centre in South
              Dagon, and branches in Mandalay and Myeik keep us close to
              customers across Myanmar.
            </p>
          </motion.div>
        </div>

        <motion.div
          className="ab-loc-grid"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {locations.map((loc, index) => (
            <motion.article
              className="ab-loc"
              key={`${loc.city}-${loc.label}`}
              variants={fadeUp}
            >
              <figure className="ab-loc-media">
                <img
                  src={asset(loc.image)}
                  alt={loc.alt}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: loc.position }}
                />
                <figcaption className="ab-loc-tag">
                  <MapPin size={12} aria-hidden="true" />
                  0{index + 1}
                </figcaption>
              </figure>
              <div className="ab-loc-body">
                <span className="ab-loc-kicker">{loc.label}</span>
                <h3>{loc.city}</h3>
                <address>{loc.address}</address>
                <a href={`tel:${loc.tel}`} className="ab-loc-phone">
                  <Phone size={14} aria-hidden="true" />
                  {loc.phone}
                </a>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <motion.p
          className="ab-loc-note"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          Need directions or a site visit?
          <a href="./#contact">
            Get in touch
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </motion.p>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                   People                                   */
/* -------------------------------------------------------------------------- */

function PeopleSection() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const insetY = useTransform(scrollYProgress, [0, 1], [26, -26]);

  return (
    <section
      id="people"
      ref={sectionRef}
      className="ab-people"
      aria-labelledby="ab-people-title"
    >
      <div className="ab-people-bg" aria-hidden="true">
        <motion.img
          src={asset("about/team-group.jpg")}
          alt=""
          loading="lazy"
          decoding="async"
          style={reduceMotion ? undefined : { y: bgY, scale: 1.1 }}
        />
      </div>
      <div className="ab-people-shade" aria-hidden="true" />

      <div className="tp-container ab-people-inner">
        <motion.div
          className="ab-people-copy"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <span className="tp-eyebrow tp-eyebrow--lime">Life at LPI</span>
          <h2 id="ab-people-title" className="tp-h2 tp-h2--light">
            60 people.
            <br />
            <em>One team.</em>
          </h2>
          <p>
            Engineers, technicians, sales and support staff , the people behind
            the projects. From the annual dinner to sites across the country,
            the team stays close to the work and to each other.
          </p>
          <div className="ab-people-actions">
            <a href="team.html" className="tp-btn tp-btn--lime">
              Meet the team
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href="projects.html" className="tp-btn tp-btn--ghost-light">
              Success projects
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="ab-people-inset-wrap"
          style={reduceMotion ? undefined : { y: insetY }}
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: easeOut }}
        >
          <figure className="ab-people-inset">
            <img
              src={asset("about/team-dinner.jpg")}
              alt="Linear Power International team at the company's annual dinner"
              loading="lazy"
              decoding="async"
            />
            <figcaption>Annual dinner · One team, on and off site</figcaption>
          </figure>
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                    CTA                                     */
/* -------------------------------------------------------------------------- */

function CtaSection() {
  return (
    <section id="connect" className="tp-cta-section ab-cta-section">
      <div className="tp-container">
        <motion.div
          className="tp-cta"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.85, ease: easeOut }}
        >
          <div className="tp-cta-glow" aria-hidden="true" />
          <div className="tp-cta-rings" aria-hidden="true" />

          <div className="tp-cta-copy">
            <span className="tp-eyebrow tp-eyebrow--lime">Let&rsquo;s talk</span>
            <h2>
              Have a project in mind?
              <br />
              <em>Let&rsquo;s power it together.</em>
            </h2>
            <p>
              Tell us what you&rsquo;re planning , a generator, a hybrid solar
              system, a control upgrade or a full plant. Our trading,
              engineering and service teams will help you take the next step.
            </p>
            <div className="tp-cta-actions">
              <a href="./#contact" className="tp-btn tp-btn--lime">
                Start a conversation
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a
                href="mailto:info@lpimyanmar.com"
                className="tp-btn tp-btn--ghost-light"
              >
                <Mail size={16} aria-hidden="true" />
                info@lpimyanmar.com
              </a>
            </div>
          </div>

          <ContactCard />
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                    Page                                    */
/* -------------------------------------------------------------------------- */

export default function AboutPage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="tp-page ab-page">
        <a href="#story" className="tp-skip-link">
          Skip to content
        </a>
        <SiteHeader current="about" />
        <main>
          <Hero />
          <BrandMarquee
            items={marqueeItems}
            label="What Linear Power International does"
          />
          <StorySection />
          <NumbersSection />
          <PurposeSection />
          <JourneySection />
          <ExpertiseSection />
          <LocationsSection />
          <PeopleSection />
          <CtaSection />
        </main>
        <SiteFooter current="about" />
      </div>
    </MotionConfig>
  );
}
