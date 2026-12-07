import { useState, useEffect, useRef } from 'react';
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  Zap, Sun, Ship, Settings, Phone, Mail, MapPin, 
  ChevronDown, Menu, X, ArrowRight, Award, 
  Package, Truck, Wrench, Shield, Globe, Clock,
  Battery, CircuitBoard, Power, Building2, Star
} from 'lucide-react';

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const fadeInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.1 }
  }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } }
};

const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

// Counter animation component
function Counter({ end, duration = 2, suffix = '' }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let startTime: number;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

// Navbar
function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Team', href: '#team' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'glass-dark py-3 shadow-2xl' : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <motion.a
            href="#home"
            className="flex items-center gap-3"
            whileHover={{ scale: 1.02 }}
          >
            <img src={publicAsset('company-logo.png')} alt="Linear Power International logo" className="w-14 h-12 object-contain" />
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold text-white leading-tight tracking-wide">LINEAR POWER</h1>
              <p className="text-[10px] text-brand tracking-[0.25em] uppercase font-semibold">International Co., Ltd</p>
            </div>
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-gray-300 hover:text-white transition-colors duration-300 relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <a
              href="#contact"
              className="btn-primary px-6 py-2.5 rounded-full text-sm font-semibold text-white"
            >
              Get Quote
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-white p-2"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass-dark mt-3 mx-4 rounded-2xl overflow-hidden"
          >
            <div className="p-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-gray-300 hover:text-white transition-colors py-2"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                className="btn-primary block text-center px-6 py-3 rounded-full text-sm font-semibold text-white mt-4"
              >
                Get Quote
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

// Hero Section
function HeroSection() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 0.3], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={publicAsset('lpi-building.png')}
          alt="Power Generation"
          className="w-full h-full object-cover"
        />
        <div className="hero-overlay absolute inset-0" />
      </div>

      {/* Subtle vignette glow */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.55) 100%)' }} />

      {/* Content */}
      <motion.div style={{ y, opacity }} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="liquid-glass inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium text-white tracking-wider uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
              Powering Myanmar's Future
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] mb-6 text-white"
            style={{ fontFamily: 'var(--font-heading)', letterSpacing: '-0.02em' }}
          >
            Linear Power
            <br />
            <span className="gradient-text">International</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="text-base sm:text-lg text-gray-200/90 max-w-xl mb-10 leading-relaxed"
          >
            National-level power plants, heavy-industry equipment, and turn-key solutions
            for power generation, solar energy, and marine engineering.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#services"
              className="btn-primary px-8 py-4 rounded-full text-base font-semibold text-white flex items-center justify-center gap-2"
            >
              Explore Services <ArrowRight size={18} />
            </a>
            <a
              href="#projects"
              className="btn-glass px-8 py-4 rounded-full text-base font-semibold text-white flex items-center justify-center gap-2"
            >
              View Projects
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs text-white/60 tracking-widest">SCROLL</span>
          <ChevronDown size={20} className="text-white/70" />
        </motion.div>
      </motion.div>
    </section>
  );
}

// About Section
function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark-light to-dark" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src={publicAsset('lpi-engineering-team.png')}
                alt="LPI engineer working on power control systems"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/80 to-transparent" />
            </div>
            
            {/* Floating badge */}
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-6 -right-6 glass rounded-2xl p-6"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand to-brand-dark flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">15+</div>
                  <div className="text-sm text-gray-400">Years Experience</div>
                </div>
              </div>
            </motion.div>

            {/* Decorative border */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-brand/30 rounded-tl-2xl" />
          </motion.div>

          {/* Content side */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <motion.div variants={fadeInUp} className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-brand" />
              <span className="text-brand font-medium tracking-wider uppercase text-sm">About Us</span>
            </motion.div>

            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
              Engineering Excellence in
              <span className="gradient-text"> Power Solutions</span>
            </motion.h2>

            <motion.p variants={fadeInUp} className="text-gray-300 text-lg leading-relaxed mb-6">
              Linear Power International Company Limited is a leading engineering company in Myanmar, 
              specializing in power generation, distribution, and industrial solutions. We build national-level 
              power plants and supply heavy industry equipment including diesel generators, gas generators, 
              and marine engines.
            </motion.p>

            <motion.p variants={fadeInUp} className="text-gray-400 leading-relaxed mb-8">
              As authorized distributor of Mitsubishi Heavy Industries (Engine & Turbo charger, Japan) and 
              Pramac Power Generation (Italy), we provide turn-key solutions for power generation businesses, 
              control systems, and marine engineering. Our team of BEs, MEs, MBAs, and certified technicians 
              deliver world-class service.
            </motion.p>

            <motion.div variants={fadeInUp} className="grid grid-cols-2 gap-4 mb-8">
              {[
                { icon: Shield, text: 'Authorized Distributor' },
                { icon: Globe, text: 'International Partners' },
                { icon: Wrench, text: 'Turn-Key Solutions' },
                { icon: Clock, text: '24/7 Support' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-brand/10 flex items-center justify-center flex-shrink-0">
                    <item.icon size={18} className="text-brand" />
                  </div>
                  <span className="text-sm text-gray-300">{item.text}</span>
                </div>
              ))}
            </motion.div>

            <motion.a
              variants={fadeInUp}
              href="#contact"
              className="btn-primary inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-white"
            >
              Learn More <ArrowRight size={18} />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Services Section
function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    {
      icon: Zap,
      title: 'Power Generation',
      description: 'MW-level power plants from 0 to 100%. Land clearing, foundations, civil works, plant layout, electrical & mechanical design, billing systems, remote monitoring, and IoT solutions.',
      image: publicAsset('pdf-assets/power-generation-replacement.png'),
      color: 'from-brand to-brand-dark',
    },
    {
      icon: Sun,
      title: 'Solar Solutions',
      description: 'Industrial solar power systems and hybrid solar-diesel power plants. Sustainable energy solutions for communities and industries across Myanmar.',
      image: publicAsset('pdf-assets/solar-solutions-replacement.png'),
      color: 'from-gray-500 to-gray-700',
    },
    {
      icon: Ship,
      title: 'Marine Engineering',
      description: 'Build & customize outboards, supply engines, provide services & spare parts for Mercury, Mercruiser & Yamaha marine engines.',
      image: publicAsset('pdf-assets/marine-engineering-replacement.png'),
      color: 'from-brand-dark to-brand-deep',
    },
    {
      icon: CircuitBoard,
      title: 'Control Solutions',
      description: 'SCADA/HMI centralized control systems, customized logic, remote monitoring via secure cloud. Complex hybrid power with multiple sources and mission-critical redundancy.',
      image: publicAsset('pdf-assets/control-solutions-replacement.png'),
      color: 'from-gray-600 to-gray-800',
    },
  ];

  return (
    <section id="services" className="py-24 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-dark" />
      <div className="absolute inset-0 particles-bg opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-brand" />
            <span className="text-brand font-medium tracking-wider uppercase text-sm">What We Do</span>
            <div className="h-px w-8 bg-brand" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Every new year brings new technologies & we carefully supply solutions to our customers 
            which are future-ready as well as backward compatible.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-8"
        >
          {services.map((service, i) => (
            <motion.div
              key={i}
              variants={scaleIn}
              className="card-hover group relative rounded-2xl overflow-hidden glass"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent" />
                
                {/* Icon badge */}
                <div className={`absolute top-4 right-4 w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center shadow-lg`}>
                  <service.icon className="w-7 h-7 text-white" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  {service.description}
                </p>
                <a href="#contact" className="inline-flex items-center gap-2 text-brand text-sm font-medium group/link">
                  Learn More
                  <ArrowRight size={14} className="transition-transform group-hover/link:translate-x-1" />
                </a>
              </div>

              {/* Hover glow effect */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Projects Section
function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    { title: '20MW Gas Power Plant', location: 'Dawei', description: 'Gas generators synchronized with SCADA/HMI control, supplying electricity to entire Dawei region.', category: 'Power Plant', image: publicAsset('pdf-assets/dawei-power-plant.png') },
    { title: '12MW Diesel Power Plant', location: 'Myeik', description: '29 units of diesel generators synchronized with automatic control systems supplying Myeik City.', category: 'Power Plant', image: publicAsset('pdf-assets/myeik-power-plant.png') },
    { title: '14MW Gas Power Plant', location: 'Gangaw', description: '7 units of 2MW gas engines synchronized and stepped up to national grid.', category: 'Power Plant', image: publicAsset('pdf-assets/gangaw-power-plant.png') },
    { title: 'Anankwin Hybrid Solar', location: 'Kayin State', description: '400KW solar-diesel hybrid power plant serving rural communities.', category: 'Solar', image: publicAsset('pdf-assets/anankwin-solar-replacement.png') },
    { title: 'Glass Factory SCADA', location: 'Thanlyin', description: 'SCADA/HMI system with 33KV & 11KV panels, synchronizing 4 units of 1820KVA generators.', category: 'Control', image: publicAsset('pdf-assets/glass-factory-scada-replacement.png') },
    { title: 'SMD Power Plant', location: 'HnitKayin', description: '8 units of 1.4MW diesel generators paralleling and stepping up to 33KV distribution.', category: 'Power Plant', image: publicAsset('pdf-assets/smd-power-plant-replacement.png') },
  ];

  return (
    <section id="projects" className="py-24 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark-medium to-dark" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-brand" />
            <span className="text-brand font-medium tracking-wider uppercase text-sm">Our Portfolio</span>
            <div className="h-px w-8 bg-brand" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-gray-400 text-lg">
            From MW-level power plants to hybrid solar systems, we deliver engineering excellence across Myanmar.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="card-hover group relative glass rounded-2xl overflow-hidden"
              onMouseMove={(event) => {
                const card = event.currentTarget;
                const rect = card.getBoundingClientRect();
                card.style.setProperty('--spotlight-x', `${event.clientX - rect.left}px`);
                card.style.setProperty('--spotlight-y', `${event.clientY - rect.top}px`);
              }}
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent" />
              </div>

              <div className="relative p-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/10 text-brand text-xs font-medium mb-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand" />
                  {project.category}
                </div>

                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-brand transition-colors">
                  {project.title}
                </h3>
                
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                  <MapPin size={14} />
                  {project.location}
                </div>

                <p className="text-gray-400 text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: 'radial-gradient(260px circle at var(--spotlight-x) var(--spotlight-y), rgba(0, 136, 55, 0.20), transparent 70%)',
                }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Partners Section
function PartnersSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const partners = [
    { name: 'Mitsubishi Heavy Industries', type: 'Engine & Turbo Charger', logo: publicAsset('partners/mitsubishi.png') },
    { name: 'Pramac', type: 'Power Generation, Italy', logo: publicAsset('partners/pramac.svg') },
    { name: 'Mercury Marine', type: 'Marine Engines', logo: publicAsset('partners/mercury-marine.jpg') },
    { name: 'Mercruiser', type: 'Marine Systems', logo: publicAsset('partners/mercruiser.png') },
    { name: 'Yamaha Marine', type: 'Outboard Engines', logo: publicAsset('partners/yamaha.svg') },
    { name: 'Siemens', type: 'Busway Systems', logo: publicAsset('partners/siemens.svg') },
    { name: 'Cummins', type: 'Diesel Generators', logo: publicAsset('partners/cummins.svg') },
    { name: 'Maximal', type: 'Forklift Systems', logo: publicAsset('partners/maximal.svg') },
  ];

  return (
    <section className="py-20 relative" ref={ref}>
      <div className="section-divider mb-20" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-12"
        >
          <h3 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            Our <span className="gradient-text">Partners</span>
          </h3>
          <p className="text-gray-400">Authorized distributor for world-leading brands</p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4"
        >
          {partners.map((partner, i) => (
            <motion.div
              key={i}
              variants={scaleIn}
              className="glass rounded-xl p-5 text-center card-hover group"
            >
              <div className="h-20 mb-4 rounded-lg bg-white flex items-center justify-center p-3">
                <img
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <h4 className="text-sm font-semibold text-white group-hover:text-brand transition-colors">
                {partner.name}
              </h4>
              <p className="text-xs text-gray-500 mt-1">{partner.type}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Team Section
function TeamSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const team = [
    { name: 'Thaw Zin', role: 'Managing Director', description: 'Leading LPI with vision for Myanmar\'s power infrastructure development.', photo: '/team/thaw-zin.jpg' },
    { name: 'Sheet Maung', role: 'Director', description: 'Expert in power systems engineering and project management.', photo: '/team/sheet-maung.jpg' },
    { name: 'Aye Chan Myo', role: 'Director', description: 'Specialist in marine engineering and international partnerships.', photo: '/team/aye-chan-myo.jpg' },
  ];

  return (
    <section id="team" className="py-24 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-dark to-dark-light" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-brand" />
            <span className="text-brand font-medium tracking-wider uppercase text-sm">Our Team</span>
            <div className="h-px w-8 bg-brand" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
            Meet Our <span className="gradient-text">Leadership</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Our team comprises BEs, MEs, MBAs, and locally & internationally certified technicians 
            dedicated to delivering world-class engineering solutions.
          </p>
        </motion.div>

        {/* Team Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto"
        >
          {team.map((member, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="card-hover group text-center"
            >
              <div className="relative mb-6 mx-auto w-40 h-40 rounded-full overflow-hidden ring-4 ring-brand/30 group-hover:ring-brand/60 transition-all duration-500">
                <img
                  src={member.photo}
                  alt={member.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-brand transition-colors">
                {member.name}
              </h3>
              <p className="text-brand text-sm font-medium mt-1">{member.role}</p>
              <p className="text-gray-400 text-sm mt-3">{member.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Clients Section
function ClientsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const clients = [
    'Nestle Myanmar', 'Novotel Yangon Max', 'Golden Empire Hotel',
    'Ace Cook Myanmar', 'ILBC International School', 'MOEP',
    'Shwe Li Hydro Power', 'Mandalay Airport', 'DCA'
  ];

  return (
    <section className="py-20 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-12"
        >
          <h3 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            Trusted by <span className="gradient-text">Industry Leaders</span>
          </h3>
          <p className="text-gray-400">We work with customers who prioritize quality and excellence</p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex flex-wrap justify-center gap-4"
        >
          {clients.map((client, i) => (
            <motion.div
              key={i}
              variants={scaleIn}
              className="glass rounded-xl px-6 py-3 card-hover"
            >
              <div className="flex items-center gap-2">
                <Star size={14} className="text-brand" />
                <span className="text-sm font-medium text-gray-300">{client}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Contact Section
function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-24 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-dark-light via-dark to-dark" />
      <div className="absolute inset-0 particles-bg opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-brand" />
            <span className="text-brand font-medium tracking-wider uppercase text-sm">Get In Touch</span>
            <div className="h-px w-8 bg-brand" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
            Contact <span className="gradient-text">Us</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Ready to power your project? Reach out to us for a consultation.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="space-y-6"
          >
            <motion.div variants={fadeInUp} className="glass rounded-2xl p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand to-brand-dark flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Main Office</h4>
                  <p className="text-gray-400 text-sm">
                    No 12, 2nd Street, Kan Kaw Yeik Thar 2,<br />
                    Zay Kabar Housing Complex, Mingalardon Garden City,<br />
                    Mingalardon Tsp, Yangon, Myanmar
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="glass rounded-2xl p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-500 to-gray-700 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Phone</h4>
                  <p className="text-gray-400 text-sm">
                    +959 730 300 73<br />
                    +959 260 644 063
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="glass rounded-2xl p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-600 to-gray-800 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Email</h4>
                  <p className="text-gray-400 text-sm">info@lpimyanmar.com</p>
                </div>
              </div>
            </motion.div>

            {/* Branch offices */}
            <motion.div variants={fadeInUp} className="grid grid-cols-2 gap-4">
              <div className="glass rounded-xl p-4 text-center">
                <Building2 size={24} className="text-brand mx-auto mb-2" />
                <h5 className="text-white font-semibold text-sm">Mandalay Branch</h5>
                <p className="text-gray-500 text-xs mt-1">09 444 043 793</p>
              </div>
              <div className="glass rounded-xl p-4 text-center">
                <Building2 size={24} className="text-white mx-auto mb-2" />
                <h5 className="text-white font-semibold text-sm">Myeik Branch</h5>
                <p className="text-gray-500 text-xs mt-1">09 769 754 262</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <div className="glass rounded-2xl p-8">
              <h3 className="text-xl font-bold text-white mb-6">Send us a message</h3>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-400 mb-1 block">Full Name</label>
                    <input
                      type="text"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-brand/50 focus:outline-none focus:ring-1 focus:ring-brand/50 transition-all"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-400 mb-1 block">Email</label>
                    <input
                      type="email"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-brand/50 focus:outline-none focus:ring-1 focus:ring-brand/50 transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Subject</label>
                  <input
                    type="text"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-brand/50 focus:outline-none focus:ring-1 focus:ring-brand/50 transition-all"
                    placeholder="How can we help?"
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Message</label>
                  <textarea
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-brand/50 focus:outline-none focus:ring-1 focus:ring-brand/50 transition-all resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>
                <button
                  type="submit"
                  className="btn-primary w-full px-8 py-4 rounded-xl text-base font-semibold text-white"
                >
                  Send Message
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="relative py-16 border-t border-white/5">
      <div className="absolute inset-0 bg-dark" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Company info */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img src={publicAsset('company-logo.png')} alt="Linear Power International logo" className="w-14 h-12 object-contain" />
              <div>
                <h3 className="text-lg font-bold text-white">Linear Power International</h3>
                <p className="text-xs text-brand tracking-widest">COMPANY LIMITED</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-md">
              Leading engineering company in Myanmar specializing in power generation, distribution,
              solar solutions, and marine engineering. Authorized distributor for Mitsubishi, Pramac,
              and other world-leading brands.
            </p>
            <p className="text-gray-500 text-xs mt-4 leading-relaxed">
              No 12, 2nd St, Kan Kaw Yeik Thar 2, Zay Kabar Housing Complex, Mingalardon Garden City,
              Mingalardon Tsp, Yangon, 11021, Myanmar.
            </p>
            <p className="text-gray-500 text-xs mt-2">
              Web: <a href="https://www.lpimyanmar.com" className="text-gray-300 hover:text-brand-light transition-colors">www.lpimyanmar.com</a>
              &nbsp;·&nbsp; Mail: <a href="mailto:info@lpimyanmar.com" className="text-gray-300 hover:text-brand-light transition-colors">info@lpimyanmar.com</a>
              &nbsp;·&nbsp; Phone: <span className="text-gray-300">+959 730 300 73</span>
            </p>
            <div className="flex gap-3 mt-6">
              {['facebook', 'linkedin', 'twitter'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-lg glass flex items-center justify-center text-gray-400 hover:text-brand-light hover:border-brand/30 transition-all"
                >
                  <Globe size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-3">
              {['Power Generation', 'Solar Solutions', 'Marine Engineering', 'Control Systems', 'Industrial Equipment'].map((service) => (
                <li key={service}>
                  <a href="#services" className="text-gray-400 text-sm hover:text-brand transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: 'About Us', href: '#about' },
                { name: 'Our Projects', href: '#projects' },
                { name: 'Our Team', href: '#team' },
                { name: 'Contact', href: '#contact' },
                { name: 'Company Profile (PDF)', href: 'https://www.lpimyanmar.com/Company%20Profile%202023%20final.pdf' },
              ].map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-gray-400 text-sm hover:text-brand transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="section-divider mb-8" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © 2024 Linear Power International Company Limited. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-500 text-sm hover:text-brand transition-colors">Privacy</a>
            <a href="#" className="text-gray-500 text-sm hover:text-brand transition-colors">Terms</a>
            <a href="#" className="text-gray-500 text-sm hover:text-brand transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Main App
export default function App() {
  return (
    <div className="bg-dark text-white overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <PartnersSection />
      <TeamSection />
      <ClientsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
