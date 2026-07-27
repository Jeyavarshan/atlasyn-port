import { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  Menu,
  X,
  ChevronRight,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Code2,
  Smartphone,
  ShoppingCart,
  Globe,
  Calendar,
  LayoutDashboard,
  CheckCircle2,
  Sparkles,
  Layers,
  Clock,
  ShieldCheck,
  Send,
  ArrowUp
} from "lucide-react";
import { motion, useInView, AnimatePresence } from "motion/react";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  {
    icon: LayoutDashboard,
    number: "01",
    title: "SaaS Products",
    description: "End-to-end SaaS application development — from MVP to scalable multi-tenant platforms with clean architecture.",
    tags: ["React", "Node.js", "PostgreSQL"],
    features: ["Multi-tenant Architecture", "Real-time Analytics", "Role-based Access"]
  },
  {
    icon: Globe,
    number: "02",
    title: "Landing Pages",
    description: "High-converting landing pages that communicate your value proposition with precision and drive measurable action.",
    tags: ["Next.js", "Tailwind", "Framer"],
    features: ["Sub-second Load Times", "Conversion Optimized", "SEO & OpenGraph Ready"]
  },
  {
    icon: ShoppingCart,
    number: "03",
    title: "E-commerce Sites",
    description: "Full-featured online stores with seamless checkout, inventory management, and conversion-focused UX.",
    tags: ["Shopify", "WooCommerce", "Stripe"],
    features: ["Instant Checkout Flow", "Inventory Sync", "Global Multi-currency"]
  },
  {
    icon: Calendar,
    number: "04",
    title: "Booking Systems",
    description: "Smart reservation and scheduling platforms for hotels, clinics, salons, and service businesses.",
    tags: ["Real-time", "Payments", "Notifications"],
    features: ["Automated Reminders", "Calendar Integrations", "Deposit Collection"]
  },
  {
    icon: Smartphone,
    number: "05",
    title: "Mobile Apps",
    description: "Cross-platform mobile applications that feel native on both iOS and Android with polished interactions.",
    tags: ["React Native", "Expo", "Firebase"],
    features: ["Offline Support", "Push Notifications", "Biometric Auth"]
  },
  {
    icon: Code2,
    number: "06",
    title: "Custom Web Platforms",
    description: "Tailored digital experiences for businesses — custom APIs, dashboards, delivery integrations, and brand storytelling.",
    tags: ["Branding", "CMS", "Custom APIs"],
    features: ["Headless Architecture", "Custom Workflows", "High-security Standards"]
  },
];

interface CaseStudy {
  client: string;
  duration: string;
  role: string;
  challenge: string;
  solution: string;
  results: string[];
  techStack: string[];
}

interface Project {
  number: string;
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
  year: string;
  caseStudy: CaseStudy;
}

const PROJECTS: Project[] = [
  {
    number: "01",
    title: "Y-Lync",
    category: "SaaS Product",
    description: "A project management SaaS with real-time collaboration, Kanban boards, and AI-assisted task prioritization for remote teams.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop&auto=format",
    tags: ["SaaS", "React", "WebSockets"],
    year: "2024",
    caseStudy: {
      client: "FlowDesk Technologies Inc.",
      duration: "3 Months",
      role: "Full-Stack Development & UI Architecture",
      challenge: "Remote teams struggled with scattered task updates, delayed feedback loops, and chaotic project visibility across multiple timezones.",
      solution: "Engineered a high-performance web platform featuring low-latency WebSocket collaboration, intuitive drag-and-drop Kanban boards, and smart AI task summaries.",
      results: [
        "45% improvement in team task completion rate",
        "10,000+ active daily users within 60 days of launch",
        "99.98% system uptime with auto-scaling backend infrastructure"
      ],
      techStack: ["React", "TypeScript", "Node.js", "WebSockets", "PostgreSQL", "Tailwind CSS"]
    }
  },
  {
    number: "02",
    title: "Vishakan's IAS Academy",
    category: "Restaurant Site",
    description: "A fine-dining restaurant's digital presence with an immersive menu experience, online reservations, and integrated ordering.",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=500&fit=crop&auto=format",
    tags: ["Restaurant", "Booking", "CMS"],
    year: "2024",
    caseStudy: {
      client: "Maison Culinaire Hospitality Group",
      duration: "6 Weeks",
      role: "UX Strategy & Web Development",
      challenge: "High reservation bounce rate on mobile devices and lack of real-time table management during peak dining hours.",
      solution: "Designed a mobile-first, high-converting digital storefront with interactive menu preview, automated SMS booking confirmations, and seamless POS integration.",
      results: [
        "3.2x increase in online table reservations",
        "65% reduction in reservation no-shows via automated SMS reminders",
        "Flawless mobile experience rated 4.9/5 by diners"
      ],
      techStack: ["Next.js", "Tailwind CSS", "Twilio API", "Stripe", "Framer Motion"]
    }
  },
  {
    number: "03",
    title: "Tanni Dabba",
    category: "E-commerce Platform",
    description: "A high-performance e-commerce platform for a fashion brand, featuring 3D product previews and hyper-fast checkout flow.",
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&h=500&fit=crop&auto=format",
    tags: ["E-commerce", "Shopify", "Stripe"],
    year: "2025",
    caseStudy: {
      client: "Vault Apparel Co.",
      duration: "2.5 Months",
      role: "E-commerce Architecture & Headless Frontend",
      challenge: "Slow checkout load times and poor product interaction led to high shopping cart abandonment on mobile devices.",
      solution: "Built a headless Shopify storefront with sub-second page loads, instant search filtering, 3D interactive fit modeling, and one-click Apple Pay checkout.",
      results: [
        "+40% increase in checkout conversion rate",
        "<800ms average page load speed worldwide",
        "+28% higher average order value (AOV)"
      ],
      techStack: ["Shopify Storefront API", "React", "Three.js", "Tailwind CSS", "Stripe"]
    }
  },
  {
    number: "04",
    title: "Red Fresh",
    category: "E-commerce Platform",
    description: "A high-performance e-commerce platform for a fashion brand, featuring 3D product previews and hyper-fast checkout flow.",
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&h=500&fit=crop&auto=format",
    tags: ["E-commerce", "Shopify", "Stripe"],
    year: "2025",
    caseStudy: {
      client: "Vault Apparel Co.",
      duration: "2.5 Months",
      role: "E-commerce Architecture & Headless Frontend",
      challenge: "Slow checkout load times and poor product interaction led to high shopping cart abandonment on mobile devices.",
      solution: "Built a headless Shopify storefront with sub-second page loads, instant search filtering, 3D interactive fit modeling, and one-click Apple Pay checkout.",
      results: [
        "+40% increase in checkout conversion rate",
        "<800ms average page load speed worldwide",
        "+28% higher average order value (AOV)"
      ],
      techStack: ["Shopify Storefront API", "React", "Three.js", "Tailwind CSS", "Stripe"]
    }
  },
  {
    number: "05",
    title: "Welsh Sports Association",
    category: "Booking System",
    description: "A hotel chain booking system handling 500+ rooms across 8 properties, with dynamic pricing and guest management dashboard.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop&auto=format",
    tags: ["Booking", "Payments", "Dashboard"],
    year: "2025",
    caseStudy: {
      client: "StayEase Hospitality Systems",
      duration: "4 Months",
      role: "Full-Stack System Architecture & Admin UX",
      challenge: "Legacy booking software caused double-booking conflicts and lacked dynamic seasonal pricing controls.",
      solution: "Created a unified multi-property management dashboard with real-time room availability sync, automated guest messaging, and dynamic yield pricing algorithms.",
      results: [
        "Zero double-booking incidents across all 8 properties",
        "+22% revenue growth through dynamic seasonal pricing",
        "90% reduced front-desk check-in processing time"
      ],
      techStack: ["React", "Node.js", "Express", "PostgreSQL", "Redis", "Chart.js"]
    }
  },
];

const TEAM = [
  {
    name: "Arjun Selvaraj",
    role: "Full-Stack Developer",
    bio: "Builds robust, scalable systems from database architecture to deployment pipelines. 5+ years across React, Node, and cloud infrastructure.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&auto=format&face",
    skills: ["React", "Node.js", "PostgreSQL", "AWS", "Docker"],
  },
  {
    name: "Priya Natarajan",
    role: "UI/UX Designer & Developer",
    bio: "Crafts digital experiences that balance visual precision with intuitive interaction. Expert at translating ideas into production-ready interfaces.",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b898?w=400&h=400&fit=crop&auto=format&face",
    skills: ["Figma", "React", "Tailwind", "Motion Design", "Branding"],
  },
];

const STATS = [
  { value: "12+", label: "Projects Delivered" },
  { value: "2", label: "Founders" },
  { value: "100%", label: "On-time Delivery" },
  { value: "8+", label: "Industries Served" },
];

function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function DotGrid() {
  return (
    <div
      className="absolute inset-0 pointer-events-none opacity-40"
      style={{
        backgroundImage: `radial-gradient(circle, rgba(79,114,255,0.2) 1px, transparent 1px)`,
        backgroundSize: "36px 36px",
        maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)",
      }}
    />
  );
}

function GlowOrb({ className }: { className?: string }) {
  return (
    <div
      className={`absolute rounded-full pointer-events-none blur-[120px] opacity-25 ${className}`}
    />
  );
}

function Logo({
  size = "md",
  layout = "horizontal",
  className = ""
}: {
  size?: "sm" | "md" | "lg";
  layout?: "horizontal" | "stacked";
  className?: string;
}) {
  const iconSizes = {
    sm: { width: 22, height: 20, text: "text-lg" },
    md: { width: 28, height: 26, text: "text-xl" },
    lg: { width: 38, height: 35, text: "text-3xl" },
  };

  const { width, height, text } = iconSizes[size] || iconSizes.md;

  return (
    <div
      className={`flex ${layout === "stacked" ? "flex-col items-center text-center gap-2" : "items-center gap-2.5"
        } select-none group ${className}`}
    >
      <div className="relative flex items-center justify-center flex-shrink-0">
        <svg
          width={width}
          height={height}
          viewBox="32 19 56 52"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="transition-transform duration-300 group-hover:scale-105"
        >
          {/* Inner Bright Green Triangle */}
          <polygon points="60,39 43,65 77,65" fill="#00DF00" />

          {/* Outer Arch 'A' Ribbon */}
          <path
            d="M 40,68 C 34,68 34,58 42,44 L 53,26 C 56,21 64,21 67,26 L 78,44 C 86,58 86,68 80,68 C 74,68 70,60 67,52 L 60,38 L 53,52 C 50,60 46,68 40,68 Z"
            fill="currentColor"
          />
        </svg>
      </div>
      <span
        className={`${text} font-bold tracking-tight text-foreground leading-none translate-y-[0.5px]`}
        style={{ fontFamily: "'Inter', 'Bricolage Grotesque', sans-serif", fontWeight: 700 }}
      >
        Atlasyn
      </span>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [activeProject, setActiveProject] = useState(0);
  const [caseStudyModal, setCaseStudyModal] = useState<Project | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", project: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ["services", "work", "about", "contact"];
      const scrollPos = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id) || document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const openCaseStudy = (project: Project) => {
    setCaseStudyModal(project);
    document.body.style.overflow = "hidden";
  };

  const closeCaseStudy = () => {
    setCaseStudyModal(null);
    document.body.style.overflow = "unset";
  };

  return (
    <div
      className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/30 selection:text-primary-foreground"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* NAVBAR */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${scrolled
          ? "bg-[#07070F]/90 border-white/10 shadow-xl shadow-black/50 backdrop-blur-xl py-3.5"
          : "bg-[#07070F]/70 border-white/5 backdrop-blur-md py-4"
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a
            href="#"
            className="group"
          >
            <Logo />
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8 bg-secondary/50 border border-white/5 px-6 py-2 rounded-full backdrop-blur-md">
            {NAV_LINKS.map((link) => {
              const sectionId = link.href.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <button
                  key={link.label}
                  onClick={() => scrollTo(link.href)}
                  className={`text-sm transition-all duration-200 relative py-1 ${isActive ? "text-foreground font-medium" : "text-muted-foreground hover:text-foreground"
                    }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-accent rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => scrollTo("#contact")}
              className="px-5 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded-md hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20 transition-all duration-200 flex items-center gap-1.5 active:scale-95"
            >
              Start a Project
              <ArrowUpRight size={15} />
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-muted-foreground hover:text-foreground rounded-lg bg-secondary border border-border"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#0F0F1A]/95 border-b border-border px-6 py-6 flex flex-col gap-4 backdrop-blur-2xl overflow-hidden"
            >
              {NAV_LINKS.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollTo(link.href)}
                  className="text-foreground text-left font-medium py-2 border-b border-white/5 flex items-center justify-between"
                >
                  {link.label}
                  <ChevronRight size={16} className="text-muted-foreground" />
                </button>
              ))}
              <button
                onClick={() => scrollTo("#contact")}
                className="w-full mt-2 px-4 py-3 bg-primary text-primary-foreground text-sm font-medium rounded-md flex items-center justify-center gap-2"
              >
                Start a Project
                <ArrowUpRight size={16} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* HERO */}
      <section id="hero" className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 overflow-hidden">
        <DotGrid />
        <GlowOrb className="w-[600px] h-[600px] bg-primary top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <GlowOrb className="w-[300px] h-[300px] bg-accent top-24 right-20" />

        <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-8"
          >
            <span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-accent text-xs font-medium tracking-widest uppercase backdrop-blur-md"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Available for new projects — 2025
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight mb-8 text-foreground"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
          >
            We build digital
            <br />
            products that{" "}
            <span
              className="relative inline-block"
              style={{ color: "transparent", WebkitTextStroke: "1.5px #4F72FF" }}
            >
              matter
            </span>
            <span className="text-accent">.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="text-muted-foreground text-lg md:text-xl max-w-2xl mb-10 leading-relaxed"
          >
            Atlasyn Solution is a two-person development studio building SaaS products,
            e-commerce platforms, booking systems, and digital experiences that clients trust and users love.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button
              onClick={() => scrollTo("#work")}
              className="group px-7 py-3.5 bg-primary text-primary-foreground font-medium rounded-md flex items-center justify-center gap-2 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25 transition-all duration-200"
            >
              View Our Work
              <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
            <button
              onClick={() => scrollTo("#contact")}
              className="px-7 py-3.5 border border-border bg-secondary/30 backdrop-blur-md text-foreground font-medium rounded-md flex items-center justify-center gap-2 hover:border-primary/50 hover:text-primary transition-all duration-200"
            >
              Let's Talk
              <ChevronRight size={16} />
            </button>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-px mt-20 border border-border rounded-xl overflow-hidden bg-border/50 shadow-2xl"
          >
            {STATS.map((stat) => (
              <div key={stat.label} className="bg-card/90 backdrop-blur-md px-6 py-6 group hover:bg-secondary/80 transition-colors">
                <div
                  className="text-3xl sm:text-4xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors"
                  style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                >
                  {stat.value}
                </div>
                <div
                  className="text-xs text-muted-foreground tracking-wider uppercase"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-28 relative scroll-mt-16 border-t border-border/50">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn className="mb-16">
            <div
              className="text-xs text-accent tracking-widest uppercase mb-3 font-semibold"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              // What we build
            </div>
            <h2
              className="text-4xl md:text-5xl font-bold text-foreground leading-tight"
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              Services built for
              <br />
              real outcomes
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, i) => {
              const Icon = service.icon;
              return (
                <FadeIn key={service.number} delay={i * 0.07}>
                  <div className="bg-card border border-border rounded-xl p-7 h-full flex flex-col justify-between group hover:border-primary/50 hover:bg-secondary/60 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5">
                    <div>
                      <div className="flex items-start justify-between mb-6">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                          <Icon size={22} className="text-primary group-hover:text-white transition-colors duration-300" />
                        </div>
                        <span
                          className="text-xs text-muted-foreground/60 font-mono"
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        >
                          {service.number}
                        </span>
                      </div>
                      <h3
                        className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors"
                        style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                      >
                        {service.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                        {service.description}
                      </p>
                    </div>

                    <div>
                      <div className="space-y-2 mb-6 border-t border-border/50 pt-4">
                        {service.features.map((feat) => (
                          <div key={feat} className="flex items-center gap-2 text-xs text-muted-foreground">
                            <CheckCircle2 size={13} className="text-accent flex-shrink-0" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {service.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 bg-muted/80 text-muted-foreground text-xs rounded-md border border-white/5"
                            style={{ fontFamily: "'JetBrains Mono', monospace" }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="py-28 relative scroll-mt-16 border-t border-border/50">
        <GlowOrb className="w-[500px] h-[500px] bg-accent bottom-0 left-0 opacity-10" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <FadeIn className="mb-16">
            <div
              className="text-xs text-accent tracking-widest uppercase mb-3 font-semibold"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              // Selected work
            </div>
            <h2
              className="text-4xl md:text-5xl font-bold text-foreground"
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              Projects that prove
              <br />
              the difference
            </h2>
          </FadeIn>

          {/* Project selector tabs */}
          <div className="flex gap-2 mb-10 border border-border rounded-xl p-1.5 bg-card/90 backdrop-blur-md w-full sm:w-fit overflow-x-auto">
            {PROJECTS.map((p, i) => (
              <button
                key={p.number}
                onClick={() => setActiveProject(i)}
                className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap flex items-center gap-2 ${activeProject === i
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                  }`}
              >
                <span className="font-mono text-xs opacity-75">{p.number}</span>
                {p.title}
              </button>
            ))}
          </div>

          {/* Active project display */}
          {PROJECTS.map((project, i) =>
            i !== activeProject ? null : (
              <motion.div
                key={project.number}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-0 border border-border rounded-2xl overflow-hidden bg-card/90 shadow-2xl"
              >
                <div className="lg:col-span-7 overflow-hidden relative group">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-80 lg:h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                    style={{ minHeight: 380 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60 lg:hidden" />
                </div>
                <div className="lg:col-span-5 p-8 lg:p-12 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-border">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span
                        className="text-xs text-accent font-semibold tracking-widest uppercase"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {project.number} / {String(PROJECTS.length).padStart(2, "0")}
                      </span>
                      <span
                        className="text-xs text-muted-foreground px-2.5 py-1 rounded bg-secondary border border-white/5"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {project.year}
                      </span>
                    </div>
                    <div
                      className="text-xs text-primary font-mono mb-2 uppercase tracking-wider font-semibold"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      {project.category}
                    </div>
                    <h3
                      className="text-3xl md:text-4xl font-bold text-foreground mb-4"
                      style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                    >
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-6 text-sm sm:text-base">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 border border-border text-muted-foreground text-xs rounded-full bg-secondary/40"
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-6 border-t border-border/60 flex items-center justify-between">
                    <button
                      onClick={() => openCaseStudy(project)}
                      className="flex items-center gap-2 text-sm text-primary hover:text-accent transition-colors font-semibold group"
                    >
                      View Case Study
                      <ExternalLink size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </button>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Sparkles size={12} className="text-accent" /> Featured
                    </span>
                  </div>
                </div>
              </motion.div>
            )
          )}
        </div>
      </section>

      {/* CASE STUDY MODAL */}
      <AnimatePresence>
        {caseStudyModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeCaseStudy}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl max-h-[90vh] bg-[#0F0F1A] border border-border rounded-2xl shadow-2xl overflow-y-auto z-10 flex flex-col"
            >
              {/* Modal Header */}
              <div className="sticky top-0 z-20 bg-[#0F0F1A]/90 backdrop-blur-md px-6 py-5 border-b border-border flex items-center justify-between">
                <div>
                  <span className="text-xs text-accent font-mono uppercase tracking-wider">{caseStudyModal.category} Case Study</span>
                  <h3 className="text-2xl font-bold text-foreground" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
                    {caseStudyModal.title}
                  </h3>
                </div>
                <button
                  onClick={closeCaseStudy}
                  className="p-2 rounded-lg bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 space-y-8">
                {/* Meta details bar */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-secondary/50 border border-white/5 text-sm">
                  <div>
                    <div className="text-xs text-muted-foreground font-mono uppercase">Client</div>
                    <div className="font-medium text-foreground">{caseStudyModal.caseStudy.client}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground font-mono uppercase">Timeline</div>
                    <div className="font-medium text-foreground">{caseStudyModal.caseStudy.duration}</div>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <div className="text-xs text-muted-foreground font-mono uppercase">Role</div>
                    <div className="font-medium text-foreground">{caseStudyModal.caseStudy.role}</div>
                  </div>
                </div>

                {/* Cover Image */}
                <div className="rounded-xl overflow-hidden h-64 sm:h-80 border border-border">
                  <img src={caseStudyModal.image} alt={caseStudyModal.title} className="w-full h-full object-cover" />
                </div>

                {/* Challenge & Solution */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-6 rounded-xl bg-secondary/30 border border-border">
                    <h4 className="text-base font-semibold text-foreground mb-2 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-red-400" />
                      The Challenge
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {caseStudyModal.caseStudy.challenge}
                    </p>
                  </div>
                  <div className="p-6 rounded-xl bg-secondary/30 border border-border">
                    <h4 className="text-base font-semibold text-foreground mb-2 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-accent" />
                      The Solution
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {caseStudyModal.caseStudy.solution}
                    </p>
                  </div>
                </div>

                {/* Key Results */}
                <div>
                  <h4 className="text-lg font-bold text-foreground mb-4" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
                    Impact & Results
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {caseStudyModal.caseStudy.results.map((res, idx) => (
                      <div key={idx} className="p-4 rounded-xl bg-primary/10 border border-primary/20">
                        <CheckCircle2 size={18} className="text-accent mb-2" />
                        <p className="text-xs sm:text-sm text-foreground font-medium">{res}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack */}
                <div>
                  <h4 className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-3">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {caseStudyModal.caseStudy.techStack.map((tech) => (
                      <span key={tech} className="px-3 py-1.5 rounded-lg bg-secondary text-foreground text-xs font-mono border border-white/5">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="sticky bottom-0 bg-[#0F0F1A] p-6 border-t border-border flex flex-col sm:flex-row gap-4 items-center justify-between">
                <span className="text-xs text-muted-foreground">Interested in building something similar?</span>
                <button
                  onClick={() => {
                    closeCaseStudy();
                    scrollTo("#contact");
                  }}
                  className="w-full sm:w-auto px-6 py-2.5 bg-primary text-primary-foreground font-medium rounded-md hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 text-sm"
                >
                  Request Similar Project
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ABOUT / TEAM */}
      <section id="about" className="py-28 border-t border-border/50 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn className="mb-6">
            <div
              className="text-xs text-accent tracking-widest uppercase mb-3 font-semibold"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              // The team
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <h2
                className="text-4xl md:text-5xl font-bold text-foreground leading-tight"
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
              >
                Two builders.
                <br />
                One focused studio.
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed lg:pt-2">
                Atlasyn Solution was founded on a simple belief: small, focused teams ship better products.
                We combine engineering depth with design precision — no middle layers, no handoff friction.
                You work directly with the people building your product.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
            {TEAM.map((member, i) => (
              <FadeIn key={member.name} delay={i * 0.15}>
                <div className="bg-card border border-border rounded-xl overflow-hidden group hover:border-primary/40 transition-all duration-300 shadow-lg hover:shadow-2xl">
                  <div className="h-64 bg-muted overflow-hidden relative">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-top opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                  </div>
                  <div className="p-8">
                    <div
                      className="text-xs text-accent mb-1.5 tracking-wider uppercase font-semibold"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      {member.role}
                    </div>
                    <h3
                      className="text-2xl font-semibold text-foreground mb-3"
                      style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                    >
                      {member.name}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                      {member.bio}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {member.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 bg-muted/80 text-muted-foreground text-xs rounded-md border border-white/5"
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Trust signal */}
          <FadeIn delay={0.3} className="mt-16">
            <div className="border border-border rounded-2xl bg-gradient-to-br from-card to-secondary/30 p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-2xl">
              <div>
                <h4
                  className="text-2xl font-semibold text-foreground mb-3 flex items-center gap-2"
                  style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                >
                  <ShieldCheck size={24} className="text-accent" />
                  Why work with us?
                </h4>
                <p className="text-muted-foreground text-sm sm:text-base max-w-xl leading-relaxed">
                  Direct communication, transparent timelines, and code you own completely.
                  No lock-in, no bloated agencies, no account managers between you and the work.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full lg:w-auto">
                {[
                  "Direct developer access",
                  "Clean, documented code",
                  "Post-launch support",
                  "Transparent milestone pricing"
                ].map((point) => (
                  <div key={point} className="flex items-center gap-3 text-sm text-foreground bg-secondary/50 px-4 py-3 rounded-lg border border-white/5">
                    <CheckCircle2 size={16} className="text-accent flex-shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-28 border-t border-border/50 relative overflow-hidden scroll-mt-16">
        <GlowOrb className="w-[400px] h-[400px] bg-primary top-0 right-0 opacity-15" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <FadeIn>
              <div
                className="text-xs text-accent tracking-widest uppercase mb-3 font-semibold"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                // Get in touch
              </div>
              <h2
                className="text-4xl md:text-5xl font-bold text-foreground leading-tight mb-6"
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
              >
                Ready to build
                <br />
                something great?
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-10 text-base sm:text-lg">
                Tell us what you're building. We'll respond within 24 hours with honest feedback
                and a clear path forward — no sales pressure, no vague proposals.
              </p>

              <div className="flex flex-col gap-6">
                <a
                  href="mailto:hello@atlasynsolution.com"
                  className="flex items-center gap-4 group p-3 -ml-3 rounded-xl hover:bg-secondary/40 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                    <Mail size={18} className="text-primary group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <div
                      className="text-xs text-muted-foreground mb-0.5 uppercase tracking-wider"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      Email
                    </div>
                    <span className="text-base text-foreground font-medium group-hover:text-primary transition-colors">
                      hello@atlasynsolution.com
                    </span>
                  </div>
                </a>
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-4 group p-3 -ml-3 rounded-xl hover:bg-secondary/40 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                    <Phone size={18} className="text-primary group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <div
                      className="text-xs text-muted-foreground mb-0.5 uppercase tracking-wider"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      Phone
                    </div>
                    <span className="text-base text-foreground font-medium group-hover:text-primary transition-colors">
                      +91 98765 43210
                    </span>
                  </div>
                </a>
                <div className="flex items-center gap-4 p-3 -ml-3">
                  <div className="w-12 h-12 rounded-xl bg-secondary border border-border flex items-center justify-center">
                    <MapPin size={18} className="text-muted-foreground" />
                  </div>
                  <div>
                    <div
                      className="text-xs text-muted-foreground mb-0.5 uppercase tracking-wider"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      Location
                    </div>
                    <span className="text-base text-foreground font-medium">Tamil Nadu, India — Remote Worldwide</span>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              {submitted ? (
                <div className="bg-card border border-accent/40 rounded-2xl p-10 flex flex-col items-center justify-center text-center min-h-[440px] shadow-2xl">
                  <div className="w-16 h-16 rounded-full bg-accent/15 flex items-center justify-center mb-6 border border-accent/30">
                    <CheckCircle2 size={32} className="text-accent" />
                  </div>
                  <h3
                    className="text-2xl font-bold text-foreground mb-3"
                    style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                  >
                    Message received!
                  </h3>
                  <p className="text-muted-foreground text-sm max-w-sm leading-relaxed mb-8">
                    Thanks for reaching out. We'll review your project details and get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", email: "", project: "", message: "" });
                    }}
                    className="px-6 py-2.5 rounded-md border border-border bg-secondary text-sm font-medium text-foreground hover:bg-secondary/80 transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="bg-card border border-border rounded-2xl p-8 sm:p-10 flex flex-col gap-6 shadow-2xl relative"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label
                        className="text-xs text-muted-foreground uppercase tracking-wider font-semibold"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Jane Smith"
                        className="bg-input-background border border-border rounded-lg px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label
                        className="text-xs text-muted-foreground uppercase tracking-wider font-semibold"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="jane@company.com"
                        className="bg-input-background border border-border rounded-lg px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label
                      className="text-xs text-muted-foreground uppercase tracking-wider font-semibold"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      Project Type
                    </label>
                    <select
                      value={formData.project}
                      onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                      className="bg-input-background border border-border rounded-lg px-4 py-3.5 text-sm text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    >
                      <option value="" className="bg-card text-muted-foreground">Select a service...</option>
                      <option value="SaaS Product" className="bg-card">SaaS Product</option>
                      <option value="Landing Page" className="bg-card">Landing Page</option>
                      <option value="E-commerce Site" className="bg-card">E-commerce Site</option>
                      <option value="Restaurant Site" className="bg-card">Restaurant Site</option>
                      <option value="Mobile App" className="bg-card">Mobile App</option>
                      <option value="Booking System" className="bg-card">Booking System</option>
                      <option value="Other" className="bg-card">Other / Custom</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label
                      className="text-xs text-muted-foreground uppercase tracking-wider font-semibold"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      Tell us about your project
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="What are you building? What problem does it solve? Any target timeline or budget in mind?"
                      className="bg-input-background border border-border rounded-lg px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-all duration-200 flex items-center justify-center gap-2 group shadow-lg shadow-primary/25 active:scale-[0.99]"
                  >
                    <span>Send Message</span>
                    <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  <p className="text-xs text-muted-foreground text-center">
                    We keep your info confidential. Response within 24 hours guaranteed.
                  </p>
                </form>
              )}
            </FadeIn>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border/60 py-12 bg-card/50">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <Logo />
          </div>

          <p
            className="text-xs text-muted-foreground text-center md:text-left"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            © 2025 Atlasyn Solution. Crafting digital products with precision.
          </p>

          <div className="flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="p-2 rounded-lg bg-secondary border border-border text-muted-foreground hover:text-foreground transition-colors"
              title="Back to top"
            >
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
