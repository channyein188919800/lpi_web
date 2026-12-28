import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import {
  ArrowUpRight,
  MapPin,
  Menu,
  Phone,
  X,
  type LucideIcon,
} from "lucide-react";

export type NavKey = "home" | "about" | "services" | "projects" | "team";

export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

const navLinks: { key: string; name: string; href: string }[] = [
  { key: "home", name: "Home", href: "./#home" },
  { key: "about", name: "About", href: "about.html" },
  { key: "services", name: "Services", href: "services.html" },
  { key: "projects", name: "Projects", href: "projects.html" },
  { key: "team", name: "Team", href: "team.html" },
  { key: "contact", name: "Contact", href: "./#contact" },
];

export function SiteHeader({ current = null }: { current?: NavKey | null }) {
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
    const onKey = (event: KeyboardEvent) => {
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
          {navLinks.map((link) => {
            const isCurrent = link.key === current;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`tp-nav-link${isCurrent ? " is-current" : ""}`}
                aria-current={isCurrent ? "page" : undefined}
              >
                {link.name}
              </a>
            );
          })}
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
          aria-controls="bp-mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="bp-mobile-menu"
            className="tp-mobile-menu"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            <nav aria-label="Mobile navigation">
              {navLinks.map((link, index) => {
                const isCurrent = link.key === current;
                return (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    className={isCurrent ? "is-current" : ""}
                    aria-current={isCurrent ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 + index * 0.04, duration: 0.3 }}
                  >
                    <span>0{index + 1}</span>
                    {link.name}
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </motion.a>
                );
              })}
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

export function SiteFooter({ current = null }: { current?: NavKey | null }) {
  const year = new Date().getFullYear();

  const exploreLinks = [
    { key: "home", name: "Home", href: "./#home" },
    { key: "about", name: "About us", href: "about.html" },
    { key: "services", name: "Services", href: "services.html" },
    { key: "projects", name: "Success projects", href: "projects.html" },
    { key: "team", name: "Meet the team", href: "team.html" },
    { key: "contact", name: "Contact", href: "./#contact" },
  ];

  const expertiseLinks = [
    { name: "Power generation", href: "services.html#power-generation" },
    { name: "Solar & hybrid", href: "services.html#solar" },
    { name: "Control systems", href: "services.html#controls" },
    { name: "Marine engineering", href: "services.html#marine" },
    { name: "Service & maintenance", href: "services.html#service" },
    { name: "Products", href: "./#products" },
  ];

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
              {exploreLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    aria-current={link.key === current ? "page" : undefined}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="tp-footer-col">
            <h3>Expertise</h3>
            <ul>
              {expertiseLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href}>{link.name}</a>
                </li>
              ))}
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

export function CountUp({
  value,
  suffix = "",
  reduced = false,
}: {
  value: number;
  suffix?: string;
  reduced?: boolean;
}) {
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

  return (
    <span ref={ref}>
      {display.toLocaleString("en-US")}
      {suffix ? <small className="tp-stat-suffix">{suffix}</small> : null}
    </span>
  );
}

export function BrandMarquee({
  items,
  label,
}: {
  items: { label: string; icon: LucideIcon }[];
  label: string;
}) {
  return (
    <section className="tp-marquee" aria-label={label}>
      <div className="tp-marquee-track" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div className="tp-marquee-group" key={copy}>
            {items.map(({ label: itemLabel, icon: Icon }) => (
              <span className="tp-marquee-item" key={`${copy}-${itemLabel}`}>
                <Icon size={17} strokeWidth={1.9} />
                {itemLabel}
                <span className="tp-marquee-star">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export function ContactCard() {
  return (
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
  );
}
