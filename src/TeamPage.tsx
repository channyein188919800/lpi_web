import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Mail,
  MapPin,
  Menu,
  Phone,
  Plus,
  Quote,
  Sparkles,
  Users,
  X,
  Zap,
} from "lucide-react";
import { SiteFooter, SiteHeader } from "./SiteChrome";
import {
  disciplines,
  highlights,
  leaders,
  locations,
  serviceWords,
  stats,
  type Leader,
} from "./teamData";

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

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

const navLinks = [
  { name: "Home", href: "./#home" },
  { name: "About", href: "about.html" },
  { name: "Services", href: "services.html" },
  { name: "Projects", href: "projects.html" },
  { name: "Team", href: "team.html", current: true },
  { name: "Contact", href: "./#contact" },
];

/* -------------------------------------------------------------------------- */
/*                                   Header                                   */
/* -------------------------------------------------------------------------- */

function TeamHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className={`tp-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="tp-container tp-header-inner">
        <a href="./#home" className="tp-brand" aria-label="Linear Power International — home">
          <img src={asset("company-logo.png")} alt="" className="tp-brand-logo" />
          <span className="tp-brand-text">
            <strong>LINEAR POWER</strong>
            <small>INTERNATIONAL CO., LTD</small>
          </span>
        </a>

        <nav className="tp-nav" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`tp-nav-link${link.current ? " is-current" : ""}`}
              aria-current={link.current ? "page" : undefined}
            >
              {link.name}
            </a>
          ))}
          <a href="./#contact" className="tp-nav-cta">
            Get a quote
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </nav>

        <button
          type="button"
          className={`tp-menu-toggle${menuOpen ? " is-open" : ""}`}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="tp-mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="tp-mobile-menu"
            className="tp-mobile-menu"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            <nav aria-label="Mobile navigation">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  className={link.current ? "is-current" : ""}
                  aria-current={link.current ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 + index * 0.04, duration: 0.3 }}
                >
                  <span>0{index + 1}</span>
                  {link.name}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </motion.a>
              ))}
            </nav>
            <a
              href="./#contact"
              className="tp-mobile-cta"
              onClick={() => setMenuOpen(false)}
            >
              Get a quote
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* -------------------------------------------------------------------------- */
/*                                    Hero                                    */
/* -------------------------------------------------------------------------- */

function Hero({ onOpenLeader }: { onOpenLeader: (index: number) => void }) {
  const reduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 70, damping: 18, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 70, damping: 18, mass: 0.6 });

  const mainX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const mainY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);
  const sideX = useTransform(smoothX, [-0.5, 0.5], [20, -20]);
  const sideY = useTransform(smoothY, [-0.5, 0.5], [12, -12]);
  const roundX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const roundY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const collageY = useTransform(scrollYProgress, [0, 1], [0, 70]);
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
      className="tp-hero"
      onMouseMove={handlePointerMove}
      onMouseLeave={resetPointer}
    >
      <div className="tp-hero-grid" aria-hidden="true" />
      <div className="tp-hero-orb tp-hero-orb--one" aria-hidden="true" />
      <div className="tp-hero-orb tp-hero-orb--two" aria-hidden="true" />

      <motion.div className="tp-hero-watermark" style={{ y: watermarkY }} aria-hidden="true">
        PEOPLE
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
            Our people · Since 2010
          </motion.div>

          <h1 className="tp-hero-title" aria-label="Meet the team">
            <span className="tp-title-mask">
              <motion.span
                className="tp-title-line"
                initial={{ y: "112%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.95, ease: easeOut, delay: titleDelay }}
              >
                Meet the
              </motion.span>
            </span>
            <span className="tp-title-mask tp-title-mask--accent">
              <motion.span
                className="tp-title-line tp-title-line--serif"
                initial={{ y: "112%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.95, ease: easeOut, delay: titleDelay + 0.11 }}
              >
                team.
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
            Engineers, planners and technicians — one team, built to turn ambitious
            energy ideas into reliable power across Myanmar.
          </motion.p>

          <motion.div
            className="tp-hero-actions"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: titleDelay + 0.47 }}
          >
            <a href="#leadership" className="tp-btn tp-btn--lime">
              Meet our leaders
              <ArrowDown size={17} aria-hidden="true" />
            </a>
            <a href="about.html" className="tp-btn tp-btn--ghost-light">
              Our story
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
              {leaders.map((leader) => (
                <img
                  key={leader.id}
                  src={asset(leader.image)}
                  alt=""
                  style={{ objectPosition: leader.imagePosition }}
                />
              ))}
            </span>
            <p>
              <strong>One connected team.</strong>
              Yangon · Mandalay · Myeik
            </p>
          </motion.div>
        </div>

        <motion.div className="tp-hero-visual" style={{ y: reduceMotion ? 0 : collageY }}>
          <div className="tp-hero-collage">
            <motion.button
              type="button"
              className="tp-hero-card tp-hero-card--main"
              style={reduceMotion ? undefined : { x: mainX, y: mainY }}
              initial={{ opacity: 0, y: 54, rotate: -2.5 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 0.95, ease: easeOut, delay: 0.25 }}
              onClick={() => onOpenLeader(0)}
              aria-label={`View ${leaders[0].name}'s profile`}
            >
              <img
                src={asset(leaders[0].image)}
                alt={`${leaders[0].name}, ${leaders[0].role}`}
                style={{ objectPosition: leaders[0].imagePosition }}
              />
              <span className="tp-hero-card-shade" aria-hidden="true" />
              <span className="tp-hero-card-caption">
                <span className="tp-hero-card-index">01</span>
                <span>
                  <strong>{leaders[0].name}</strong>
                  <small>{leaders[0].role}</small>
                </span>
              </span>
            </motion.button>

            <motion.button
              type="button"
              className="tp-hero-card tp-hero-card--side"
              style={reduceMotion ? undefined : { x: sideX, y: sideY }}
              initial={{ opacity: 0, y: 44, rotate: 3 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 0.95, ease: easeOut, delay: 0.42 }}
              onClick={() => onOpenLeader(1)}
              aria-label={`View ${leaders[1].name}'s profile`}
            >
              <img
                src={asset(leaders[1].image)}
                alt={`${leaders[1].name}, ${leaders[1].role}`}
                style={{ objectPosition: leaders[1].imagePosition }}
              />
              <span className="tp-hero-card-shade" aria-hidden="true" />
              <span className="tp-hero-card-caption tp-hero-card-caption--compact">
                <span className="tp-hero-card-index">02</span>
                <span>
                  <strong>{leaders[1].name}</strong>
                  <small>{leaders[1].role}</small>
                </span>
              </span>
            </motion.button>

            <motion.button
              type="button"
              className="tp-hero-card tp-hero-card--round"
              style={reduceMotion ? undefined : { x: roundX, y: roundY }}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, ease: easeOut, delay: 0.6 }}
              onClick={() => onOpenLeader(2)}
              aria-label={`View ${leaders[2].name}'s profile`}
            >
              <img
                src={asset(leaders[2].image)}
                alt={`${leaders[2].name}, ${leaders[2].role}`}
                style={{ objectPosition: leaders[2].imagePosition }}
              />
              <span className="tp-hero-round-label">
                <strong>{leaders[2].name}</strong>
                <small>{leaders[2].role}</small>
              </span>
            </motion.button>

            <motion.div
              className="tp-orbit-badge"
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.5, rotate: -30 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, ease: easeOut, delay: 0.72 }}
            >
              <svg className="tp-orbit-ring" viewBox="0 0 120 120">
                <defs>
                  <path
                    id="tp-orbit-path"
                    d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                  />
                </defs>
                <text>
                  <textPath href="#tp-orbit-path" startOffset="0">
                    OUR PEOPLE · LINEAR POWER · SINCE 2010 ·
                  </textPath>
                </text>
              </svg>
              <Zap size={24} strokeWidth={2.2} />
            </motion.div>

            <motion.div
              className="tp-float-chip tp-float-chip--team"
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: easeOut, delay: 0.78 }}
            >
              <span className="tp-float-icon">
                <Users size={18} aria-hidden="true" />
              </span>
              <span>
                <strong>60</strong>
                <small>team members</small>
              </span>
            </motion.div>

            <motion.div
              className="tp-float-chip tp-float-chip--locations"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easeOut, delay: 0.9 }}
            >
              <MapPin size={16} aria-hidden="true" />
              <span>4 locations across Myanmar</span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <a href="#story" className="tp-hero-scroll" aria-label="Scroll to discover our team">
        <span className="tp-hero-scroll-line" aria-hidden="true" />
        Scroll to discover
      </a>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                   Marquee                                  */
/* -------------------------------------------------------------------------- */

function Marquee() {
  return (
    <section
      className="tp-marquee"
      aria-label="Our disciplines: power generation, solar solutions, marine engineering, control systems, trading, engineering and services"
    >
      <div className="tp-marquee-track" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div className="tp-marquee-group" key={copy}>
            {serviceWords.map(({ label, icon: Icon }) => (
              <span className="tp-marquee-item" key={`${copy}-${label}`}>
                <Icon size={17} strokeWidth={1.9} />
                {label}
                <span className="tp-marquee-star">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                    Counter                                 */
/* -------------------------------------------------------------------------- */

function Counter({ value, reduced }: { value: number; reduced: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(reduced ? value : 0);

  useEffect(() => {
    if (reduced) {
      setDisplay(value);
      return;
    }
    if (!inView) return;
    let frame = 0;
    let start: number | undefined;
    const duration = 1500;

    const tick = (timestamp: number) => {
      if (start === undefined) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduced, value]);

  return <span ref={ref}>{display.toLocaleString("en-US")}</span>;
}

/* -------------------------------------------------------------------------- */
/*                                 Story / Stats                              */
/* -------------------------------------------------------------------------- */

function StorySection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="story" className="tp-story tp-section">
      <div className="tp-container">
        <div className="tp-story-top">
          <motion.div
            className="tp-section-heading"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            <span className="tp-eyebrow">Who we are</span>
            <h2 className="tp-h2">
              One team.
              <br />
              <em>Every discipline.</em>
            </h2>
          </motion.div>

          <motion.div
            className="tp-story-copy"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.12 }}
          >
            <p className="tp-lead">
              Since 2010, LPI has brought together engineers, project managers,
              technicians and business teams around one shared purpose: practical
              energy solutions that work in the real world.
            </p>
            <p>
              Our 2023 company profile records 60 team members across four office
              and service locations — one connected team supporting customers
              nationwide, from first conversation to long-term service.
            </p>
          </motion.div>
        </div>

        <motion.div
          className="tp-stats"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {stats.map(({ value, label, detail, icon: Icon }, index) => (
            <motion.article className="tp-stat" variants={fadeUp} key={label}>
              <div className="tp-stat-top">
                <span className="tp-stat-icon">
                  <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="tp-stat-index">0{index + 1}</span>
              </div>
              <div className="tp-stat-value">
                <Counter value={value} reduced={Boolean(reduceMotion)} />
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
/*                                 Leadership                                 */
/* -------------------------------------------------------------------------- */

function LeadershipSection({ onOpenLeader }: { onOpenLeader: (index: number) => void }) {
  return (
    <section id="leadership" className="tp-leaders tp-section">
      <div className="tp-container">
        <div className="tp-leaders-head">
          <motion.div
            className="tp-section-heading"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            <span className="tp-eyebrow">Leadership</span>
            <h2 className="tp-h2">
              The people behind
              <br />
              <em>the power.</em>
            </h2>
          </motion.div>

          <motion.div
            className="tp-leaders-aside"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            <p>
              Different disciplines, one shared standard. Meet the three leaders
              guiding LPI’s work — and the wider team behind every project.
            </p>
            <span className="tp-select-hint">
              <Sparkles size={15} aria-hidden="true" />
              Select a portrait to read each profile
            </span>
          </motion.div>
        </div>

        <motion.div
          className="tp-leader-grid"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {leaders.map((leader, index) => (
            <motion.article
              className={`tp-leader tp-leader--${index + 1}`}
              variants={fadeUp}
              key={leader.id}
            >
              <button
                type="button"
                className="tp-leader-card"
                onClick={() => onOpenLeader(index)}
                aria-haspopup="dialog"
                aria-label={`Read ${leader.name}'s profile, ${leader.role}`}
              >
                <span className="tp-leader-photo">
                  <img
                    src={asset(leader.image)}
                    alt={`${leader.name}, ${leader.role} at Linear Power International`}
                    loading="lazy"
                    style={{ objectPosition: leader.imagePosition }}
                  />
                  <span className="tp-leader-badge">0{index + 1}</span>
                  <span className="tp-leader-open" aria-hidden="true">
                    <ArrowUpRight size={20} />
                  </span>
                  <span className="tp-leader-line" aria-hidden="true" />
                </span>

                <span className="tp-leader-meta">
                  <span className="tp-leader-heading-row">
                    <span>
                      <span className="tp-leader-name">{leader.name}</span>
                      <span className="tp-leader-role">{leader.role}</span>
                    </span>
                    <span className="tp-leader-plus" aria-hidden="true">
                      <Plus size={18} />
                    </span>
                  </span>
                  <span className="tp-leader-copy">{leader.cardCopy}</span>
                  <span className="tp-leader-link">
                    Read profile
                    <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </span>
              </button>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                 Disciplines                                */
/* -------------------------------------------------------------------------- */

function DisciplinesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = disciplines[activeIndex];
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (index + 1) % disciplines.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (index - 1 + disciplines.length) % disciplines.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = disciplines.length - 1;
    }
    if (nextIndex === null) return;
    event.preventDefault();
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section id="disciplines" className="tp-disciplines tp-section">
      <div className="tp-disciplines-glow" aria-hidden="true" />
      <div className="tp-disciplines-rings" aria-hidden="true" />

      <div className="tp-container">
        <div className="tp-disc-head">
          <motion.div
            className="tp-section-heading"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            <span className="tp-eyebrow tp-eyebrow--lime">What we do together</span>
            <h2 className="tp-h2 tp-h2--light">
              One team.
              <br />
              <em>Many disciplines.</em>
            </h2>
          </motion.div>

          <motion.p
            className="tp-disc-intro"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            A power project takes more than equipment. Our trading, engineering and
            service teams work as one — sharing knowledge, solving problems and
            staying accountable from first survey to final switch-on.
          </motion.p>
        </div>

        <div className="tp-disc-grid">
          <motion.div
            className="tp-disc-list"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            {disciplines.map((discipline, index) => {
              const Icon = discipline.icon;
              const isActive = index === activeIndex;
              return (
                <motion.div
                  className={`tp-disc-item${isActive ? " is-active" : ""}`}
                  variants={fadeUp}
                  key={discipline.id}
                >
                  <button
                    type="button"
                    id={`tp-disc-tab-${discipline.id}`}
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    className="tp-disc-trigger"
                    aria-expanded={isActive}
                    aria-controls={`tp-disc-panel-${discipline.id}`}
                    onClick={() => setActiveIndex(index)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                  >
                    <span className="tp-disc-number">0{index + 1}</span>
                    <span className="tp-disc-icon">
                      <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="tp-disc-name">{discipline.title}</span>
                    <span className="tp-disc-toggle" aria-hidden="true">
                      <ChevronDown size={18} />
                    </span>
                  </button>

                  <div
                    id={`tp-disc-panel-${discipline.id}`}
                    className="tp-disc-body"
                    role="region"
                    aria-labelledby={`tp-disc-tab-${discipline.id}`}
                    aria-hidden={!isActive}
                  >
                    <div>
                      <p>{discipline.description}</p>
                      <ul className="tp-disc-tags" aria-label={`${discipline.title} capabilities`}>
                        {discipline.tags.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div
            className="tp-disc-visual"
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: easeOut, delay: 0.1 }}
          >
            <div className="tp-disc-frame">
              <AnimatePresence initial={false}>
                <motion.div
                  className="tp-disc-slide"
                  key={active.id}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                >
                  <img
                    src={asset(active.image)}
                    alt={active.imageAlt}
                    style={{ objectPosition: active.imagePosition }}
                  />
                  <div className="tp-disc-shade" aria-hidden="true" />
                </motion.div>
              </AnimatePresence>

              <div className="tp-disc-counter" aria-live="polite">
                <strong>0{activeIndex + 1}</strong>
                <span>/ 0{disciplines.length}</span>
              </div>

              <div className="tp-disc-caption" aria-live="polite">
                <span>{active.title}</span>
                <h3>{active.caption}</h3>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.figure
          className="tp-quote"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          <Quote className="tp-quote-mark" size={38} strokeWidth={1.4} aria-hidden="true" />
          <blockquote>
            “To provide excellent products and service to our customers by working
            with <em>energy</em>, <em>passion</em> &amp; <em>respect</em>.”
          </blockquote>
          <figcaption>
            <span aria-hidden="true" />
            Our vision · Linear Power International
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                    Life                                    */
/* -------------------------------------------------------------------------- */

function LifeSection() {
  return (
    <section id="life" className="tp-life tp-section">
      <div className="tp-container">
        <div className="tp-life-head">
          <motion.div
            className="tp-section-heading"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            <span className="tp-eyebrow">Life at LPI</span>
            <h2 className="tp-h2">
              Where the work
              <br />
              <em>comes alive.</em>
            </h2>
          </motion.div>

          <motion.p
            className="tp-life-intro"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            From our Yangon head office to project sites across the country, here is
            a glimpse of the places, projects and people behind LPI.
          </motion.p>
        </div>

        <motion.div
          className="tp-bento"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          <motion.figure className="tp-bento-item tp-bento-field" variants={fadeUp}>
            <img
              src={asset("optimized/engineering-team.webp")}
              alt="LPI engineer servicing solar inverters and control panels on site"
              loading="lazy"
            />
            <figcaption>
              <span className="tp-bento-kicker">In the field</span>
              <h3>Engineers who stay close to the work.</h3>
              <p>Commissioning, maintenance and technical service across Myanmar.</p>
            </figcaption>
          </motion.figure>

          <motion.figure className="tp-bento-item tp-bento-home" variants={fadeUp}>
            <img
              src={asset("optimized/lpi-building.webp")}
              alt="Linear Power International head office building in Yangon"
              loading="lazy"
            />
            <figcaption>
              <span className="tp-bento-kicker">Home base</span>
              <h3>Our Yangon head office.</h3>
            </figcaption>
          </motion.figure>

          <motion.div className="tp-bento-item tp-bento-numbers" variants={fadeUp}>
            <span className="tp-bento-kicker">Trusted to deliver</span>
            <div className="tp-bento-highlights">
              {highlights.map((item) => (
                <div key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
            <p>A track record measured in real projects, real sites and real results.</p>
          </motion.div>

          <motion.figure className="tp-bento-item tp-bento-history" variants={fadeUp}>
            <img
              src={asset("optimized/2010-office.webp")}
              alt="Linear Power International's first office in 2010"
              loading="lazy"
            />
            <figcaption>
              <span className="tp-bento-kicker">Since 2010</span>
              <h3>Where it began.</h3>
            </figcaption>
          </motion.figure>

          <motion.div className="tp-bento-item tp-bento-places" variants={fadeUp}>
            <div className="tp-places-head">
              <div>
                <span className="tp-bento-kicker tp-bento-kicker--dark">Our footprint</span>
                <h3>Four locations. One team.</h3>
              </div>
              <span className="tp-places-icon" aria-hidden="true">
                <MapPin size={20} />
              </span>
            </div>
            <div className="tp-places-grid">
              {locations.map((location, index) => (
                <div className="tp-place" key={`${location.label}-${location.city}`}>
                  <span className="tp-place-number">0{index + 1}</span>
                  <strong>{location.city}</strong>
                  <span>{location.label}</span>
                  <small>{location.detail}</small>
                </div>
              ))}
            </div>
            <a href="./#contact" className="tp-text-link">
              Talk to our team
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </motion.div>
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
    <section id="connect" className="tp-cta-section">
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
              Have a challenge?
              <br />
              <em>Put our team on it.</em>
            </h2>
            <p>
              Tell us what you’re planning. We’ll connect you with the right people
              from our engineering, trading or service teams.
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

          <div className="tp-cta-card">
            <div className="tp-cta-card-head">
              <span className="tp-cta-card-dot" aria-hidden="true" />
              <span>Reach the team</span>
            </div>
            <ul>
              <li>
                <span className="tp-cta-card-icon">
                  <Phone size={17} aria-hidden="true" />
                </span>
                <div>
                  <small>Call us</small>
                  <a href="tel:+95973030073">+959 730 300 73</a>
                  <a href="tel:+959260644063">+959 260 644 063</a>
                </div>
              </li>
              <li>
                <span className="tp-cta-card-icon">
                  <MapPin size={17} aria-hidden="true" />
                </span>
                <div>
                  <small>Head office</small>
                  <p>Mingalardon Garden City, Yangon, Myanmar</p>
                </div>
              </li>
            </ul>
            <div className="tp-cta-card-foot">
              <span>Yangon</span>
              <span>Mandalay</span>
              <span>Myeik</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                   Footer                                   */
/* -------------------------------------------------------------------------- */

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="tp-footer">
      <div className="tp-container">
        <div className="tp-footer-grid">
          <div className="tp-footer-brand">
            <a href="./#home" className="tp-brand tp-brand--footer" aria-label="Linear Power International — home">
              <img src={asset("company-logo.png")} alt="" className="tp-brand-logo" />
              <span className="tp-brand-text">
                <strong>LINEAR POWER</strong>
                <small>INTERNATIONAL CO., LTD</small>
              </span>
            </a>
            <p>
              Engineering practical power, solar, marine and control solutions for
              Myanmar — backed by a team that stays with the work.
            </p>
            <address>
              No 12, 2nd Street, Kan Kaw Yeik Thar 2, Zay Kabar Housing Complex,
              Mingalardon Garden City, Mingalardon Tsp, Yangon, Myanmar.
            </address>
          </div>

          <div className="tp-footer-col">
            <h3>Explore</h3>
            <ul>
              <li><a href="./#home">Home</a></li>
              <li><a href="about.html">About us</a></li>
              <li><a href="services.html">Services</a></li>
              <li><a href="projects.html">Success projects</a></li>
              <li><a href="team.html" aria-current="page">Meet the team</a></li>
              <li><a href="./#contact">Contact</a></li>
            </ul>
          </div>

          <div className="tp-footer-col">
            <h3>Expertise</h3>
            <ul>
              <li><a href="services.html#power-generation">Power generation</a></li>
              <li><a href="services.html#solar">Solar &amp; hybrid</a></li>
              <li><a href="services.html#marine">Marine engineering</a></li>
              <li><a href="services.html#controls">Control systems</a></li>
              <li><a href="./#products">Products</a></li>
            </ul>
          </div>

          <div className="tp-footer-col">
            <h3>Get in touch</h3>
            <ul>
              <li><a href="tel:+95973030073">+959 730 300 73</a></li>
              <li><a href="tel:+959260644063">+959 260 644 063</a></li>
              <li><a href="mailto:info@lpimyanmar.com">info@lpimyanmar.com</a></li>
              <li>
                <a
                  href="https://www.lpimyanmar.com/Company%20Profile%202023%20final.pdf"
                  target="_blank"
                  rel="noreferrer"
                >
                  Company profile (PDF)
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="tp-footer-bottom">
          <p>© {year} Linear Power International Company Limited. All rights reserved.</p>
          <p>Powering Myanmar since 2010.</p>
        </div>
      </div>
    </footer>
  );
}

/* -------------------------------------------------------------------------- */
/*                               Profile drawer                               */
/* -------------------------------------------------------------------------- */

function LeaderDrawer({
  leaderIndex,
  onClose,
  onNavigate,
}: {
  leaderIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}) {
  const leader: Leader = leaders[leaderIndex];
  const closeRef = useRef<HTMLButtonElement>(null);
  const total = leaders.length;
  const prevIndex = (leaderIndex - 1 + total) % total;
  const nextIndex = (leaderIndex + 1) % total;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 120);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(focusTimer);
    };
  }, [leaderIndex, onClose]);

  return (
    <div className="tp-drawer-root">
      <motion.div
        className="tp-drawer-backdrop"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        aria-hidden="true"
      />
      <motion.aside
        className="tp-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tp-drawer-name"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 280, damping: 33, mass: 0.85 }}
      >
        <div className="tp-drawer-hero">
          <AnimatePresence initial={false}>
            <motion.img
              key={leader.id}
              src={asset(leader.image)}
              alt={`${leader.name}, ${leader.role} at Linear Power International`}
              style={{ objectPosition: leader.imagePosition }}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
            />
          </AnimatePresence>
          <div className="tp-drawer-shade" aria-hidden="true" />

          <div className="tp-drawer-topbar">
            <span className="tp-drawer-count">
              0{leaderIndex + 1} <small>/ 0{total}</small>
            </span>
            <button
              type="button"
              ref={closeRef}
              className="tp-drawer-close"
              onClick={onClose}
              aria-label="Close profile"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <div className="tp-drawer-title">
            <span>{leader.role}</span>
            <h2 id="tp-drawer-name">{leader.name}</h2>
          </div>
        </div>

        <div className="tp-drawer-body">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={leader.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
            >
              <p className="tp-drawer-based">
                <MapPin size={15} aria-hidden="true" />
                {leader.basedAt}
              </p>

              {leader.bio.map((paragraph) => (
                <p className="tp-drawer-paragraph" key={paragraph}>
                  {paragraph}
                </p>
              ))}

              <div className="tp-drawer-focus">
                <h3>Areas of focus</h3>
                <ul>
                  {leader.focus.map((item) => (
                    <li key={item}>
                      <Check size={13} strokeWidth={2.4} aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="tp-drawer-contact">
            <div>
              <small>Connect with the team</small>
              <a href="mailto:info@lpimyanmar.com">
                info@lpimyanmar.com
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
            <a href="./#contact" className="tp-btn tp-btn--green" onClick={onClose}>
              Start a conversation
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>

          <div className="tp-drawer-nav">
            <button type="button" onClick={() => onNavigate(prevIndex)}>
              <ArrowLeft size={17} aria-hidden="true" />
              <span>
                <small>Previous</small>
                {leaders[prevIndex].name}
              </span>
            </button>
            <button
              type="button"
              className="is-next"
              onClick={() => onNavigate(nextIndex)}
            >
              <span>
                <small>Next</small>
                {leaders[nextIndex].name}
              </span>
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.aside>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                   Page                                     */
/* -------------------------------------------------------------------------- */

export default function TeamPage() {
  const [activeLeader, setActiveLeader] = useState<number | null>(null);

  const openLeader = useCallback((index: number) => setActiveLeader(index), []);
  const closeLeader = useCallback(() => setActiveLeader(null), []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="tp-page">
        <a href="#story" className="tp-skip-link">
          Skip to content
        </a>
        <SiteHeader current="team" />
        <main>
          <Hero onOpenLeader={openLeader} />
          <Marquee />
          <StorySection />
          <LeadershipSection onOpenLeader={openLeader} />
          <DisciplinesSection />
          <LifeSection />
          <CtaSection />
        </main>
        <SiteFooter current="team" />

        <AnimatePresence>
          {activeLeader !== null && (
            <LeaderDrawer
              key="leader-drawer"
              leaderIndex={activeLeader}
              onClose={closeLeader}
              onNavigate={setActiveLeader}
            />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
