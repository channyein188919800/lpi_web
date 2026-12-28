import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type Variants,
} from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Mail,
  MapPin,
  Pause,
  Play,
  Sparkles,
  X,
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
import {
  projectMarquee,
  projects,
  projectStats,
  sectorLabels,
  sectors,
  type Project,
  type SectorId,
} from "./projectsData";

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

function readInitialState(): { sector: SectorId; projectId: string | null } {
  if (typeof window === "undefined") {
    return { sector: "all", projectId: null };
  }

  const params = new URLSearchParams(window.location.search);
  const sectorParam = params.get("sector");
  const projectParam = params.get("project");
  const project = projectParam
    ? projects.find((item) => item.id === projectParam)
    : undefined;
  const sector = sectors.some((item) => item.id === sectorParam)
    ? (sectorParam as SectorId)
    : "all";

  return { sector, projectId: project ? project.id : null };
}

/* -------------------------------------------------------------------------- */
/*                                    Hero                                    */
/* -------------------------------------------------------------------------- */

const HERO_SLIDE_MS = 5600;

const heroSlideMeta = [
  {
    projectId: "kanbauk-gas-power-plant",
    image: "profile/kanbauk-engine.jpg",
    position: "50% 48%",
    sector: "Gas power plant",
  },
  {
    projectId: "myeik-12mw-diesel-power-plant",
    image: "profile/genset-canopy-night.jpg",
    position: "50% 56%",
    sector: "Diesel power plant",
  },
  {
    projectId: "star-city-centralised-project",
    image: "profile/star-city-aerial.jpg",
    position: "50% 55%",
    sector: "Commercial & residential",
  },
  {
    projectId: "anankwin-hybrid-microgrid",
    image: "profile/solar-farm.jpg",
    position: "50% 54%",
    sector: "Solar & hybrid",
  },
];

const heroSlides = heroSlideMeta.flatMap((meta) => {
  const project = projects.find((item) => item.id === meta.projectId);
  return project
    ? [
        {
          ...meta,
          title: project.title,
          location: project.location,
          metric: project.metric,
          metricLabel: project.metricLabel,
        },
      ]
    : [];
});

function ProjectsHero({
  onOpenProject,
}: {
  onOpenProject: (id: string, trigger?: HTMLElement | null) => void;
}) {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const stageX = useSpring(pointerX, { stiffness: 60, damping: 20, mass: 0.7 });
  const stageY = useSpring(pointerY, { stiffness: 60, damping: 20, mass: 0.7 });

  const running = !reduceMotion && !paused;
  const activeSlide = heroSlides[active];

  useEffect(() => {
    if (!running) return;

    const timer = window.setTimeout(() => {
      setActive((current) => (current + 1) % heroSlides.length);
    }, HERO_SLIDE_MS);

    return () => window.clearTimeout(timer);
  }, [active, running]);

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (reduceMotion || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(-x * 24);
    pointerY.set(-y * 16);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const togglePaused = () => {
    if (paused) setCycle((value) => value + 1);
    setPaused((value) => !value);
  };

  const baseDelay = reduceMotion ? 0 : 0.52;

  return (
    <section
      id="top"
      className="pj-cine"
      aria-labelledby="pj-hero-title"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <motion.div
        className="pjc-stage"
        style={{ x: stageX, y: stageY }}
        aria-hidden="true"
      >
        {heroSlides.map((slide, index) => (
          <div
            key={slide.projectId}
            className={`pjc-slide${index === active ? " is-active" : ""}`}
          >
            <img
              src={asset(slide.image)}
              alt=""
              style={slide.position ? { objectPosition: slide.position } : undefined}
              draggable={false}
            />
          </div>
        ))}
        <div className="pjc-veil" />
        <div className="pjc-grain" />
      </motion.div>

      {!reduceMotion && !revealed ? (
        <motion.div
          className="pjc-curtain"
          aria-hidden="true"
          initial={{ y: "0%" }}
          animate={{ y: "-101%" }}
          transition={{ duration: 1.05, ease: easeOut, delay: 0.08 }}
          onAnimationComplete={() => setRevealed(true)}
        />
      ) : null}

      <div className="tp-container pjc-inner">
        <div className="pjc-top">
          <motion.div
            className="tp-eyebrow tp-eyebrow--light"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: baseDelay - 0.08 }}
          >
            <span className="tp-pulse-dot" aria-hidden="true" />
            Our track record · 120+ projects
          </motion.div>
          <motion.span
            className="pjc-top-meta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: baseDelay }}
          >
            Since 2010 — Yangon, Myanmar
          </motion.span>
        </div>

        <div className="pjc-main">
          <div className="pjc-copy">
            <h1 id="pj-hero-title" className="pjc-title" aria-label="Success projects.">
              <span className="pjc-title-mask">
                <motion.span
                  className="pjc-title-line"
                  initial={{ y: "112%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.95, ease: easeOut, delay: baseDelay }}
                >
                  Success
                </motion.span>
              </span>
              <span className="pjc-title-mask pjc-title-mask--accent">
                <motion.span
                  className="pjc-title-line pjc-title-line--serif"
                  initial={{ y: "112%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.95,
                    ease: easeOut,
                    delay: baseDelay + 0.11,
                  }}
                >
                  projects.
                </motion.span>
                <motion.span
                  className="pjc-spark"
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0, rotate: -60 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{
                    duration: 0.7,
                    ease: easeOut,
                    delay: baseDelay + 0.55,
                  }}
                >
                  <Sparkles size={30} strokeWidth={1.5} />
                </motion.span>
              </span>
            </h1>

            <motion.p
              className="pjc-lead"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: baseDelay + 0.35 }}
            >
              Power plants, factories, residences and airports — a closer look at
              the systems we’ve engineered, installed and kept running across
              Myanmar.
            </motion.p>

            <motion.div
              className="pjc-actions"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: baseDelay + 0.47 }}
            >
              <a href="#gallery" className="tp-btn tp-btn--lime">
                Browse projects
                <ArrowDown size={17} aria-hidden="true" />
              </a>
              <a href="services.html" className="tp-btn tp-btn--ghost-light">
                Explore services
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          <motion.aside
            className="pjc-proof"
            aria-label="Track record in numbers"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOut, delay: baseDelay + 0.5 }}
          >
            <div className="pjc-proof-row">
              <strong>
                120<em>+</em>
              </strong>
              <span>projects delivered</span>
            </div>
            <div className="pjc-proof-row">
              <strong>
                80<em>+</em>
              </strong>
              <span>customers served</span>
            </div>
            <div className="pjc-proof-row">
              <strong>4</strong>
              <span>locations nationwide</span>
            </div>
          </motion.aside>
        </div>

        <motion.div
          className="pjc-reel"
          role="region"
          aria-label="Featured project showcase"
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: easeOut, delay: baseDelay + 0.55 }}
        >
          <div className="pjc-reel-status">
            <span className="pjc-reel-count" aria-hidden="true">
              <strong>0{active + 1}</strong>
              <span>/ 0{heroSlides.length}</span>
            </span>
            <span className="pjc-reel-track" aria-hidden="true">
              <span
                key={`${active}-${cycle}`}
                className={`pjc-reel-progress${paused ? " is-paused" : ""}${
                  reduceMotion ? " is-static" : ""
                }`}
              />
            </span>
            {!reduceMotion ? (
              <button
                type="button"
                className="pjc-reel-pause"
                onClick={togglePaused}
                aria-label={
                  paused
                    ? "Resume featured projects slideshow"
                    : "Pause featured projects slideshow"
                }
                aria-pressed={paused}
              >
                {paused ? (
                  <Play size={14} aria-hidden="true" />
                ) : (
                  <Pause size={14} aria-hidden="true" />
                )}
              </button>
            ) : null}
          </div>

          <div className="pjc-reel-info-wrap">
            <div className="pjc-reel-info" aria-live={paused ? "polite" : "off"}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeSlide.projectId}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8, transition: { duration: 0.22 } }}
                  transition={{ duration: 0.36, ease: easeOut }}
                >
                  <span className="pjc-reel-tag">
                    {activeSlide.sector} · {activeSlide.location}
                  </span>
                  <p className="pjc-reel-title">{activeSlide.title}</p>
                  <p className="pjc-reel-metric">
                    <strong>{activeSlide.metric}</strong>
                    {activeSlide.metricLabel}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              type="button"
              className="pjc-open"
              onClick={(event) =>
                onOpenProject(activeSlide.projectId, event.currentTarget)
              }
            >
              View project
              <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="pjc-tabs" role="group" aria-label="Featured projects">
            {heroSlides.map((slide, index) => (
              <button
                key={slide.projectId}
                type="button"
                className={`pjc-tab${index === active ? " is-active" : ""}`}
                onClick={() => setActive(index)}
                aria-label={`Show ${slide.title}`}
                aria-pressed={index === active}
                title={slide.title}
              >
                <span className="pjc-tab-thumb">
                  <img
                    src={asset(slide.image)}
                    alt=""
                    style={
                      slide.position ? { objectPosition: slide.position } : undefined
                    }
                    draggable={false}
                  />
                  <span className="pjc-tab-num" aria-hidden="true">
                    0{index + 1}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                              Intro & proof stats                           */
/* -------------------------------------------------------------------------- */

function ProjectsIntro() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="overview" className="pj-intro tp-section">
      <div className="tp-container">
        <div className="pj-intro-top">
          <motion.div
            className="tp-section-heading"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            <span className="tp-eyebrow">Track record</span>
            <h2 className="tp-h2">
              What we’ve built.
              <br />
              <em>Where it matters.</em>
            </h2>
          </motion.div>

          <motion.div
            className="pj-intro-copy"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            <p className="tp-lead">
              More than 120 projects since 2010 — from 2MW gas engines feeding the
              grid to a 400kW village micro-grid and critical standby power for
              airports, factories and homes.
            </p>
            <p>
              Every project starts with a specific problem: an unreliable grid
              connection, a plant that can’t stop, a community beyond the network.
              Here is a selection of 20 projects that show the range of what we
              do — filter by sector, then open any project for the full scope and
              specifications.
            </p>
          </motion.div>
        </div>

        <motion.div
          className="tp-stats pj-stats"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {projectStats.map(({ value, suffix, label, detail, icon: Icon }, index) => (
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
/*                              Project drawer                                */
/* -------------------------------------------------------------------------- */

function ProjectDrawer({
  project,
  index,
  onClose,
  onNavigate,
}: {
  project: Project;
  index: number;
  onClose: () => void;
  onNavigate: (id: string) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const total = projects.length;
  const prev = projects[(index - 1 + total) % total];
  const next = projects[(index + 1) % total];

  useEffect(() => {
    if (drawerRef.current) drawerRef.current.scrollTop = 0;
  }, [project.id]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key === "Tab") {
        const root = drawerRef.current;
        if (!root) return;
        const focusables = Array.from(
          root.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((element) => element.offsetParent !== null);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;

        if (event.shiftKey) {
          if (active === first || !root.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKey);
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 120);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(focusTimer);
    };
  }, [onClose]);

  return (
    <div className="tp-drawer-root pj-drawer-root">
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
        ref={drawerRef}
        className="tp-drawer pj-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pj-drawer-title"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 280, damping: 33, mass: 0.85 }}
      >
        <div className="tp-drawer-hero">
          <AnimatePresence initial={false}>
            <motion.img
              key={project.id}
              src={asset(project.image)}
              alt={project.imageAlt}
              style={{ objectPosition: project.imagePosition }}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
            />
          </AnimatePresence>
          <div className="tp-drawer-shade" aria-hidden="true" />

          <div className="tp-drawer-topbar">
            <span className="tp-drawer-count">
              {String(index + 1).padStart(2, "0")} <small>/ {total}</small>
            </span>
            <button
              type="button"
              ref={closeRef}
              className="tp-drawer-close"
              onClick={onClose}
              aria-label="Close project details"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <div className="tp-drawer-title">
            <span>{sectorLabels[project.sector]}</span>
            <h2 id="pj-drawer-title">{project.title}</h2>
          </div>
        </div>

        <div className="tp-drawer-body">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
            >
              <p className="tp-drawer-based">
                <MapPin size={15} aria-hidden="true" />
                {project.location}
              </p>

              {project.customer ? (
                <p className="pj-drawer-client">
                  <span>Client</span>
                  {project.customer}
                </p>
              ) : null}

              <div className="pj-drawer-metric">
                <Zap size={16} aria-hidden="true" />
                <strong>{project.metric}</strong>
                <span>{project.metricLabel}</span>
              </div>

              {project.description.map((paragraph) => (
                <p className="tp-drawer-paragraph" key={paragraph}>
                  {paragraph}
                </p>
              ))}

              <div className="pj-specs" aria-label="Project specifications">
                {project.specs.map((spec) => (
                  <div className="pj-spec" key={spec.label}>
                    <small>{spec.label}</small>
                    <strong>{spec.value}</strong>
                  </div>
                ))}
              </div>

              <div className="tp-drawer-focus pj-drawer-scope">
                <h3>Scope of work</h3>
                <ul>
                  {project.scope.map((item) => (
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
              <small>Planning something similar?</small>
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
            <button type="button" onClick={() => onNavigate(prev.id)}>
              <ArrowLeft size={17} aria-hidden="true" />
              <span>
                <small>Previous</small>
                <strong className="pj-drawer-nav-title">{prev.title}</strong>
              </span>
            </button>
            <button
              type="button"
              className="is-next"
              onClick={() => onNavigate(next.id)}
            >
              <span>
                <small>Next</small>
                <strong className="pj-drawer-nav-title">{next.title}</strong>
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
/*                                    CTA                                     */
/* -------------------------------------------------------------------------- */

function ProjectsCta() {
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
              Saw something familiar?
              <br />
              <em>Let’s build yours.</em>
            </h2>
            <p>
              Whether it’s a standby generator, a synchronised plant or a hybrid
              micro-grid, tell us what you need and we’ll shape the right scope
              around it.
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

export default function ProjectsPage() {
  const [initial] = useState(readInitialState);
  const [sector, setSector] = useState<SectorId>(initial.sector);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(
    initial.projectId,
  );
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const restoreTimer = useRef<number | null>(null);

  useEffect(() => {
    const rawHash = window.location.hash.slice(1);
    if (!rawHash) return;

    let id = rawHash;
    try {
      id = decodeURIComponent(rawHash);
    } catch {
      /* keep the raw hash if it is not valid URI encoding */
    }

    const timer = window.setTimeout(() => {
      const target = document.getElementById(id);
      if (!target) return;
      target.scrollIntoView({ behavior: "instant", block: "start" });
    }, 140);

    return () => window.clearTimeout(timer);
  }, []);

  const counts = useMemo(() => {
    const base: Record<SectorId, number> = {
      all: projects.length,
      power: 0,
      solar: 0,
      industrial: 0,
      commercial: 0,
      infrastructure: 0,
    };
    projects.forEach((project) => {
      base[project.sector] += 1;
    });
    return base;
  }, []);

  const filtered = useMemo(
    () =>
      sector === "all"
        ? projects
        : projects.filter((project) => project.sector === sector),
    [sector],
  );

  const activeProject = activeProjectId
    ? projects.find((project) => project.id === activeProjectId) ?? null
    : null;
  const activeIndex = activeProject ? projects.indexOf(activeProject) : -1;

  const updateUrl = useCallback((nextSector: SectorId, nextProject: string | null) => {
    try {
      const url = new URL(window.location.href);
      if (nextSector === "all") url.searchParams.delete("sector");
      else url.searchParams.set("sector", nextSector);
      if (nextProject) url.searchParams.set("project", nextProject);
      else url.searchParams.delete("project");
      window.history.replaceState(null, "", url.toString());
    } catch {
      /* URL syncing is a progressive enhancement */
    }
  }, []);

  const handleSectorChange = useCallback(
    (nextSector: SectorId) => {
      setSector(nextSector);
      updateUrl(nextSector, null);
    },
    [updateUrl],
  );

  const openProject = useCallback(
    (id: string, trigger?: HTMLElement | null) => {
      if (trigger) lastTriggerRef.current = trigger;
      setActiveProjectId(id);
      updateUrl(sector, id);
    },
    [sector, updateUrl],
  );

  const closeProject = useCallback(() => {
    setActiveProjectId(null);
    updateUrl(sector, null);

    if (restoreTimer.current) window.clearTimeout(restoreTimer.current);
    restoreTimer.current = window.setTimeout(() => {
      lastTriggerRef.current?.focus({ preventScroll: true });
      restoreTimer.current = null;
    }, 80);
  }, [sector, updateUrl]);

  const navigateProject = useCallback(
    (id: string) => {
      setActiveProjectId(id);
      updateUrl(sector, id);
    },
    [sector, updateUrl],
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="tp-page pj-page">
        <a href="#overview" className="tp-skip-link">
          Skip to content
        </a>
        <SiteHeader current="projects" />
        <main>
          <ProjectsHero onOpenProject={openProject} />
          <BrandMarquee
            items={projectMarquee}
            label="Our project sectors: gas power plants, diesel power plants, hydro power, solar and hybrid, industrial and manufacturing, commercial and residential, infrastructure and aviation"
          />
          <ProjectsIntro />

          <section id="gallery" className="pj-gallery tp-section" aria-labelledby="pj-gallery-title">
            <div className="tp-container">
              <div className="pj-gallery-head">
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "-80px" }}
                >
                  <span className="tp-eyebrow">Selected projects</span>
                  <h2 id="pj-gallery-title" className="tp-h2 pj-gallery-title">
                    Explore the work.
                    <br />
                    <em>Open any project.</em>
                  </h2>
                </motion.div>
                <motion.p
                  className="pj-gallery-note"
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "-80px" }}
                >
                  Twenty projects from our company profile, spanning six sectors.
                  Use the filters to narrow the list, then open any project for the
                  full scope and specifications.
                </motion.p>
              </div>

              <div className="pj-filter-row">
                <div className="pj-filters" role="group" aria-label="Filter projects by sector">
                  {sectors.map((item) => {
                    const isActive = item.id === sector;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className={`pj-filter${isActive ? " is-active" : ""}`}
                        aria-pressed={isActive}
                        onClick={() => handleSectorChange(item.id)}
                      >
                        {isActive ? (
                          <motion.span
                            layoutId="pj-filter-pill"
                            className="pj-filter-pill"
                            transition={{ type: "spring", bounce: 0.18, duration: 0.55 }}
                          />
                        ) : null}
                        <span className="pj-filter-label">{item.label}</span>
                        <span className="pj-filter-count">{counts[item.id]}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="pj-result" role="status" aria-live="polite">
                  Showing <strong>{filtered.length}</strong> of {projects.length} projects
                </p>
              </div>

              <motion.div layout className="pj-grid">
                <AnimatePresence mode="popLayout" initial={false}>
                  {filtered.map((project, index) => {
                    const globalIndex = projects.indexOf(project);
                    const isWide = sector === "all" && index === 0;

                    return (
                      <motion.article
                        layout
                        key={project.id}
                        className={`pj-card${isWide ? " pj-card--wide" : ""}`}
                        initial={{ opacity: 0, y: 24, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -12, scale: 0.97 }}
                        transition={{
                          duration: 0.42,
                          ease: easeOut,
                          layout: { duration: 0.45, ease: easeOut },
                        }}
                      >
                        <button
                          type="button"
                          className="pj-card-btn"
                          onClick={(event) => openProject(project.id, event.currentTarget)}
                          aria-label={`View project details: ${project.title}`}
                        >
                          <span className="pj-card-media">
                            <img
                              src={asset(project.image)}
                              alt={project.imageAlt}
                              loading="lazy"
                              style={{ objectPosition: project.imagePosition }}
                            />
                            <span className="pj-card-sector">{sectorLabels[project.sector]}</span>
                            <span className="pj-card-number">
                              {String(globalIndex + 1).padStart(2, "0")}
                            </span>
                            <span className="pj-card-metric">
                              <strong>{project.metric}</strong>
                              <small>{project.metricLabel}</small>
                            </span>
                          </span>
                          <span className="pj-card-body">
                            <span className="pj-card-loc">
                              <MapPin size={13} aria-hidden="true" />
                              {project.location}
                            </span>
                            <span className="pj-card-title-row">
                              <strong>{project.title}</strong>
                              <span className="pj-card-open" aria-hidden="true">
                                <ArrowUpRight size={18} />
                              </span>
                            </span>
                            <span className="pj-card-summary">{project.summary}</span>
                          </span>
                        </button>
                      </motion.article>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            </div>
          </section>

          <ProjectsCta />
        </main>
        <SiteFooter current="projects" />

        <AnimatePresence>
          {activeProject ? (
            <ProjectDrawer
              key="project-drawer"
              project={activeProject}
              index={activeIndex}
              onClose={closeProject}
              onNavigate={navigateProject}
            />
          ) : null}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
