import { useEffect, useRef } from "react";
import {
  MotionConfig,
  motion,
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
  Mail,
  ShieldCheck,
  Sparkles,
  Wrench,
  Zap,
} from "lucide-react";
import {
  asset,
  BrandMarquee,
  ContactCard,
  CountUp,
  SiteFooter,
  SiteHeader,
} from "./SiteChrome";
import { featuredProjectIds, projects, sectorLabels } from "./projectsData";
import {
  partners,
  processSteps,
  serviceMarquee,
  services,
  serviceStats,
} from "./servicesData";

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

/* -------------------------------------------------------------------------- */
/*                                    Hero                                    */
/* -------------------------------------------------------------------------- */

function ServicesHero() {
  const reduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const watermarkY = useTransform(scrollYProgress, [0, 1], [0, 96]);

  const titleDelay = reduceMotion ? 0 : 0.12;

  return (
    <section id="top" ref={heroRef} className="tp-hero sp-hero">
      <div className="tp-hero-grid" aria-hidden="true" />
      <div className="tp-hero-orb tp-hero-orb--one" aria-hidden="true" />
      <div className="tp-hero-orb tp-hero-orb--two" aria-hidden="true" />

      <motion.div
        className="tp-hero-watermark"
        style={{ y: reduceMotion ? 0 : watermarkY }}
        aria-hidden="true"
      >
        SERVICES
      </motion.div>

      <div className="tp-container tp-hero-inner">
        <div className="tp-hero-copy">
          <motion.div
            className="tp-eyebrow tp-eyebrow--light"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
          >
            <span className="tp-pulse-dot" aria-hidden="true" />
            What we do · Since 2010
          </motion.div>

          <h1 className="tp-hero-title" aria-label="Services, end to end.">
            <span className="tp-title-mask">
              <motion.span
                className="tp-title-line"
                initial={{ y: "112%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.95, ease: easeOut, delay: titleDelay }}
              >
                Services.
              </motion.span>
            </span>
            <span className="tp-title-mask tp-title-mask--accent">
              <motion.span
                className="tp-title-line tp-title-line--serif"
                initial={{ y: "112%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.95, ease: easeOut, delay: titleDelay + 0.11 }}
              >
                end to end.
              </motion.span>
              <motion.span
                className="tp-title-spark"
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0, rotate: -60 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.7, ease: easeOut, delay: titleDelay + 0.55 }}
              >
                <Sparkles size={30} strokeWidth={1.5} />
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="tp-hero-lead"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: titleDelay + 0.35 }}
          >
            From the first site survey to the final load test, we design, supply,
            install and maintain the systems that keep Myanmar’s industry,
            infrastructure and communities running.
          </motion.p>

          <motion.div
            className="tp-hero-actions"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: titleDelay + 0.47 }}
          >
            <a href="#expertise" className="tp-btn tp-btn--lime">
              Explore services
              <ArrowDown size={17} aria-hidden="true" />
            </a>
            <a href="projects.html" className="tp-btn tp-btn--ghost-light">
              Success projects
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </motion.div>

          <motion.div
            className="tp-hero-note"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: titleDelay + 0.7 }}
          >
            <span className="tp-hero-avatars" aria-hidden="true">
              <img src={asset("optimized/power-hall.webp")} alt="" />
              <img src={asset("profile/solar-farm.jpg")} alt="" />
              <img src={asset("profile/control-room-hall.jpg")} alt="" />
            </span>
            <p>
              <strong>One accountable team.</strong>
              Trading · Engineering · Services
            </p>
          </motion.div>
        </div>

        <motion.div
          className="tp-hero-visual"
          style={{ y: reduceMotion ? 0 : visualY }}
        >
          <div className="sp-collage">
            <motion.figure
              className="sp-hero-card sp-hero-card--main"
              initial={{ opacity: 0, y: 54, rotate: -2.5 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 0.95, ease: easeOut, delay: 0.25 }}
            >
              <img
                src={asset("profile/engineer-controls.jpg")}
                alt="LPI engineer operating a generator control panel on site"
              />
              <span className="tp-hero-card-shade" aria-hidden="true" />
              <figcaption className="tp-hero-card-caption">
                <span className="tp-hero-card-index">01</span>
                <span>
                  <strong>On site, at the controls</strong>
                  <small>Commissioning & service</small>
                </span>
              </figcaption>
            </motion.figure>

            <motion.figure
              className="sp-hero-card sp-hero-card--side"
              initial={{ opacity: 0, y: 44, rotate: 3 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 0.95, ease: easeOut, delay: 0.42 }}
            >
              <img
                src={asset("optimized/power-hall.webp")}
                alt="A row of large generators inside a power plant hall"
              />
              <span className="tp-hero-card-shade" aria-hidden="true" />
              <figcaption className="tp-hero-card-caption tp-hero-card-caption--compact">
                <span className="tp-hero-card-index">02</span>
                <span>
                  <strong>MW-level plant halls</strong>
                  <small>Power generation</small>
                </span>
              </figcaption>
            </motion.figure>

            <motion.figure
              className="sp-hero-card sp-hero-card--round"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, ease: easeOut, delay: 0.6 }}
            >
              <img
                src={asset("profile/solar-farm.jpg")}
                alt="Ground-mounted solar array beside a hybrid micro-grid control building"
              />
            </motion.figure>

            <motion.div
              className="tp-orbit-badge sp-orbit-badge"
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.5, rotate: -30 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, ease: easeOut, delay: 0.72 }}
            >
              <svg className="tp-orbit-ring" viewBox="0 0 120 120">
                <defs>
                  <path
                    id="sp-orbit-path"
                    d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                  />
                </defs>
                <text>
                  <textPath href="#sp-orbit-path" startOffset="0">
                    END TO END · LINEAR POWER · SINCE 2010 ·
                  </textPath>
                </text>
              </svg>
              <Wrench size={24} strokeWidth={2.1} />
            </motion.div>

            <motion.div
              className="tp-float-chip tp-float-chip--team sp-chip sp-chip--turnkey"
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: easeOut, delay: 0.78 }}
            >
              <span className="tp-float-icon">
                <ShieldCheck size={18} aria-hidden="true" />
              </span>
              <span>
                <strong>Turn-key delivery</strong>
                <small>design · supply · support</small>
              </span>
            </motion.div>

            <motion.div
              className="tp-float-chip tp-float-chip--locations sp-chip sp-chip--proof"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easeOut, delay: 0.9 }}
            >
              <Zap size={16} aria-hidden="true" />
              <span>120+ projects delivered</span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <a href="#overview" className="tp-hero-scroll" aria-label="Scroll to explore our services">
        <span className="tp-hero-scroll-line" aria-hidden="true" />
        Scroll to explore
      </a>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                              Intro & proof stats                           */
/* -------------------------------------------------------------------------- */

function ServicesIntro() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="overview" className="sp-intro tp-section">
      <div className="tp-container">
        <div className="sp-intro-top">
          <motion.div
            className="tp-section-heading"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            <span className="tp-eyebrow">At a glance</span>
            <h2 className="tp-h2">
              Six disciplines.
              <br />
              <em>One standard.</em>
            </h2>
          </motion.div>

          <motion.div
            className="sp-intro-copy"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            <p className="tp-lead">
              Since 2010 we’ve grown from equipment trading into a full-service
              power and marine engineering company , three business areas working
              as one team.
            </p>
            <p>
              Our service department alone is 36 people strong, backed by sales,
              parts, accounts, purchasing and logistics. From a single standby
              generator to a 12MW power plant, the same people stay with the work
              from survey to handover , and long after.
            </p>
            <ul className="sp-areas" aria-label="Our three business areas">
              <li>
                <span>01</span> Trading
              </li>
              <li>
                <span>02</span> Engineering
              </li>
              <li>
                <span>03</span> Services
              </li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          className="tp-stats sp-stats"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {serviceStats.map(({ value, suffix, label, detail, icon: Icon }, index) => (
            <motion.article className="tp-stat" variants={fadeUp} key={label}>
              <div className="tp-stat-top">
                <span className="tp-stat-icon">
                  <Icon size={19} strokeWidth={1.9} aria-hidden="true" />
                </span>
                <span className="tp-stat-index">0{index + 1}</span>
              </div>
              <div className="tp-stat-value">
                <CountUp value={value} suffix={suffix} reduced={reduceMotion ?? false} />
              </div>
              <h3>{label}</h3>
              <p>{detail}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                 Expertise                                  */
/* -------------------------------------------------------------------------- */

const serviceLinks: Record<string, { label: string; href: string }> = {
  "power-generation": { label: "See power projects", href: "projects.html?sector=power" },
  solar: { label: "See solar projects", href: "projects.html?sector=solar" },
  controls: { label: "Talk to our controls team", href: "./#contact" },
  marine: { label: "Explore marine products", href: "./#products" },
  service: { label: "Talk to our service team", href: "./#contact" },
  trading: { label: "Explore products", href: "./#products" },
};

function ServicesExpertise() {
  return (
    <section id="expertise" className="sp-expertise tp-section">
      <div className="tp-container">
        <div className="sp-head">
          <motion.div
            className="tp-section-heading"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            <span className="tp-eyebrow">What we do</span>
            <h2 className="tp-h2">
              Built around
              <br />
              <em>your operation.</em>
            </h2>
          </motion.div>

          <motion.div
            className="sp-head-aside"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            <p>
              Six connected services , used on their own, or brought together as
              one turn-key package. Jump straight to what you need.
            </p>
            <nav className="sp-jump" aria-label="Jump to a service">
              {services.map((service, index) => (
                <a key={service.id} href={`#${service.id}`}>
                  <span>0{index + 1}</span>
                  {service.name}
                </a>
              ))}
            </nav>
          </motion.div>
        </div>

        <motion.div
          className="sp-grid"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            const link = serviceLinks[service.id] ?? {
              label: "Talk to our team",
              href: "./#contact",
            };

            return (
              <motion.article
                id={service.id}
                key={service.id}
                className={`sp-service${service.featured ? " sp-service--featured" : ""}`}
                variants={fadeUp}
              >
                <img
                  className="sp-service-img"
                  src={asset(service.image)}
                  alt={service.imageAlt}
                  loading="lazy"
                  style={{ objectPosition: service.imagePosition }}
                />
                <span className="sp-service-shade" aria-hidden="true" />

                <div className="sp-service-top">
                  <span className="sp-service-index">0{index + 1}</span>
                  <span className="sp-service-icon">
                    <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                </div>

                <div className="sp-service-body">
                  <span className="sp-service-kicker">{service.kicker}</span>
                  <h3>{service.name}</h3>
                  <p>{service.summary}</p>
                  <ul className="sp-service-scope" aria-label={`${service.name} scope`}>
                    {service.scope.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <a href={link.href} className="sp-service-link">
                    {link.label}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  Process                                   */
/* -------------------------------------------------------------------------- */

function ServicesProcess() {
  const reduceMotion = useReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 72%", "end 62%"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.4,
  });
  const lineScale = useTransform(smoothProgress, [0, 1], [0.04, 1]);

  return (
    <section id="process" className="sp-process tp-section">
      <div className="sp-process-glow" aria-hidden="true" />
      <div className="sp-process-grid" aria-hidden="true" />

      <div className="tp-container sp-process-inner">
        <div className="sp-process-copy">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            <span className="tp-eyebrow tp-eyebrow--lime">How we work</span>
            <h2 className="tp-h2 tp-h2--light">
              From brief
              <br />
              to <em>switch-on.</em>
            </h2>
            <p>
              No hand-offs between sales, design and site. One team owns the
              outcome from the first survey to the last service visit , so
              decisions are made quickly and nothing gets lost in translation.
            </p>
            <a href="./#contact" className="tp-btn tp-btn--lime">
              Start a project
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        <div className="sp-process-steps">
          <div className="sp-process-rail" aria-hidden="true">
            <motion.span
              style={{
                scaleY: reduceMotion ? 1 : lineScale,
              }}
            />
          </div>

          <ol ref={listRef} className="sp-steps">
            {processSteps.map(({ title, copy, icon: Icon }, index) => (
              <motion.li
                key={title}
                className="sp-step"
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, ease: easeOut, delay: index * 0.04 }}
              >
                <span className="sp-step-marker" aria-hidden="true">
                  <Icon size={19} strokeWidth={1.8} />
                </span>
                <div className="sp-step-body">
                  <span className="sp-step-index">Step 0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  Partners                                  */
/* -------------------------------------------------------------------------- */

function ServicesPartners() {
  return (
    <section id="brands" className="sp-partners tp-section">
      <div className="tp-container">
        <div className="sp-head">
          <motion.div
            className="tp-section-heading"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            <span className="tp-eyebrow">Equipment & brands</span>
            <h2 className="tp-h2">
              Trusted equipment.
              <br />
              <em>Global brands.</em>
            </h2>
          </motion.div>

          <motion.div
            className="sp-head-aside"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            <p>
              We supply, install and service equipment from manufacturers we know
              inside out , backed by genuine spare parts, authorised distribution
              and technical support.
            </p>
            <ul className="sp-partner-notes">
              <li>
                <ShieldCheck size={15} aria-hidden="true" />
                Mitsubishi MGS authorised distributor
              </li>
              <li>
                <ShieldCheck size={15} aria-hidden="true" />
                PRAMAC authorised distributor
              </li>
              <li>
                <ShieldCheck size={15} aria-hidden="true" />
                Brooker (Australia) outboard distributor
              </li>
            </ul>
          </motion.div>
        </div>

        <motion.ul
          className="sp-partner-grid"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {partners.map((partner) => (
            <motion.li key={partner.name} variants={fadeUp}>
              <img src={asset(partner.logo)} alt={`${partner.name} logo`} loading="lazy" />
              <span>{partner.name}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                              Featured projects                             */
/* -------------------------------------------------------------------------- */

const featuredProjects = featuredProjectIds
  .map((id) => projects.find((project) => project.id === id))
  .filter((project): project is (typeof projects)[number] => Boolean(project));

function ServicesFeatured() {
  return (
    <section id="work" className="sp-featured tp-section">
      <div className="tp-container">
        <div className="sp-featured-head">
          <motion.div
            className="tp-section-heading"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            <span className="tp-eyebrow">Recent work</span>
            <h2 className="tp-h2">
              Proof, not promises.
              <br />
              <em>See the projects.</em>
            </h2>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            <p>
              From a 10 × 2MW gas plant in Dawei to a village micro-grid and a
              city centralised power system , explore a selection of our 120+
              delivered projects.
            </p>
            <a href="projects.html" className="tp-btn tp-btn--green">
              View all projects
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        <motion.div
          className="sp-feature-grid"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {featuredProjects.map((project) => (
            <motion.a
              key={project.id}
              href={`projects.html?project=${project.id}`}
              className="sp-feature-card"
              variants={fadeUp}
            >
              <div className="sp-feature-media">
                <img
                  src={asset(project.image)}
                  alt={project.imageAlt}
                  loading="lazy"
                  style={{ objectPosition: project.imagePosition }}
                />
                <span className="sp-feature-tag">{sectorLabels[project.sector]}</span>
                <span className="sp-feature-open" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </div>
              <div className="sp-feature-body">
                <div className="sp-feature-meta">
                  <span>{project.metric}</span>
                  <span>{project.location}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                    CTA                                     */
/* -------------------------------------------------------------------------- */

function ServicesCta() {
  return (
    <section className="tp-cta-section">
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
            <span className="tp-eyebrow tp-eyebrow--lime">Let’s talk</span>
            <h2>
              Have a system in mind?
              <br />
              <em>Let’s engineer it.</em>
            </h2>
            <p>
              Tell us the load, the site and the constraints. We’ll come back with
              a practical scope , whether that’s a single generator, a service
              contract or a full turn-key plant.
            </p>
            <div className="tp-cta-actions">
              <a href="./#contact" className="tp-btn tp-btn--lime">
                Start a conversation
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a href="mailto:info@lpimyanmar.com" className="tp-btn tp-btn--ghost-light">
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

export default function ServicesPage() {
  useEffect(() => {
    const rawHash = window.location.hash.slice(1);
    if (!rawHash) return;

    let id = rawHash;
    try {
      id = decodeURIComponent(rawHash);
    } catch {
      /* keep the raw hash if it is not valid URI encoding */
    }

    // The sections are rendered on the client, so the browser's native hash
    // scroll can fire before the target exists. Re-run it once mounted.
    const timer = window.setTimeout(() => {
      const target = document.getElementById(id);
      if (!target) return;
      target.scrollIntoView({ behavior: "instant", block: "start" });
    }, 140);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="tp-page sp-page">
        <a href="#overview" className="tp-skip-link">
          Skip to content
        </a>
        <SiteHeader current="services" />
        <main>
          <ServicesHero />
          <BrandMarquee
            items={serviceMarquee}
            label="Our services: power generation, solar and hybrid, control and SCADA, marine engineering, service and maintenance, trading and equipment, turn-key delivery"
          />
          <ServicesIntro />
          <ServicesExpertise />
          <ServicesProcess />
          <ServicesPartners />
          <ServicesFeatured />
          <ServicesCta />
        </main>
        <SiteFooter current="services" />
      </div>
    </MotionConfig>
  );
}
