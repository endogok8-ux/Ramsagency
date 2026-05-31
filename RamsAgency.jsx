/**
 * ============================================================
 * RAMS AGENCY — Premium Corporate Digital Agency Template
 * ============================================================
 * Version: 1.0.0
 * Built with: React, Tailwind CSS, Lucide Icons
 * Target: ThemeForest / commercial resale
 *
 * STRUCTURE:
 *  1.  Design Tokens & Global Styles
 *  2.  Utility Components
 *  3.  Layout — Navbar & Footer
 *  4.  Home Page
 *  5.  About Page
 *  6.  Services Page + Detail
 *  7.  Portfolio Page + Detail
 *  8.  Blog Page + Detail
 *  9.  Contact Page
 * 10.  Pricing Page
 * 11.  Legal Pages
 * 12.  404 Page
 * 13.  App Router
 * ============================================================
 */

import { useState, useEffect, useRef, useCallback } from "react";
import {
  ArrowRight, ArrowUpRight, ChevronDown, ChevronLeft,
  Menu, X, Sun, Moon, Check, Star, Quote, Play,
  Code2, Palette, BarChart3, Megaphone, Globe, Cpu,
  Lightbulb, Zap, Shield, Users, Clock, Award,
  Mail, Phone, MapPin, Send, Search,
  Linkedin, Twitter, Github, Youtube,
  FileText, BookOpen, Calendar, User,
  TrendingUp, Target, Eye, Layers, Puzzle, Rocket,
  ExternalLink, Building2, Briefcase,
  LifeBuoy, Lock, FileCheck, ChevronRight,
  MousePointer2, Sparkles, LineChart, Pen
} from "lucide-react";

/* ============================================================
   RESPONSIVE HOOK
   ============================================================ */

const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  useEffect(() => {
    const fn = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return isMobile;
};

/* ============================================================
   1. DESIGN TOKENS & GLOBAL STYLES
   ============================================================ */

const injectStyles = () => `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Geist+Mono:wght@400;500&display=swap');

  :root {
    --font-display: 'Plus Jakarta Sans', sans-serif;
    --font-body: 'Plus Jakarta Sans', sans-serif;
    --font-mono: 'Geist Mono', monospace;

    /* Light */
    --bg-primary:       #F8F9FB;
    --bg-secondary:     #FFFFFF;
    --bg-tertiary:      #F1F3F8;
    --bg-card:          #FFFFFF;
    --text-primary:     #0B0F1A;
    --text-secondary:   #3D4663;
    --text-muted:       #8892AA;
    --border-color:     #E3E8F0;
    --border-light:     #EDF0F7;
    --accent:           #1547E8;
    --accent-mid:       #2A5BF5;
    --accent-light:     #EEF2FE;
    --accent-hover:     #0F3CC4;
    --slate:            #475569;
    --indigo:           #6366F1;
    --indigo-light:     #EEF2FF;
    --surface-raised:   #FFFFFF;
    --shadow-xs: 0 1px 2px rgba(11,15,26,0.04);
    --shadow-sm: 0 1px 4px rgba(11,15,26,0.06), 0 1px 2px rgba(11,15,26,0.04);
    --shadow-md: 0 4px 16px rgba(11,15,26,0.08), 0 2px 6px rgba(11,15,26,0.04);
    --shadow-lg: 0 12px 40px rgba(11,15,26,0.10), 0 4px 16px rgba(11,15,26,0.05);
    --shadow-xl: 0 24px 64px rgba(11,15,26,0.12), 0 8px 24px rgba(11,15,26,0.06);
  }

  [data-theme="dark"] {
    --bg-primary:       #070B14;
    --bg-secondary:     #0C1120;
    --bg-tertiary:      #101728;
    --bg-card:          #0E1525;
    --text-primary:     #EBF0FF;
    --text-secondary:   #8D9BC0;
    --text-muted:       #4D5A7A;
    --border-color:     #1A2540;
    --border-light:     #141D33;
    --accent:           #4D78FF;
    --accent-mid:       #5B83FF;
    --accent-light:     #0D1A3A;
    --accent-hover:     #6B90FF;
    --slate:            #94A3B8;
    --indigo:           #818CF8;
    --indigo-light:     #1E1B4B;
    --surface-raised:   #0E1525;
    --shadow-sm: 0 1px 4px rgba(0,0,0,0.25), 0 1px 2px rgba(0,0,0,0.15);
    --shadow-md: 0 4px 16px rgba(0,0,0,0.35), 0 2px 6px rgba(0,0,0,0.20);
    --shadow-lg: 0 12px 40px rgba(0,0,0,0.45), 0 4px 16px rgba(0,0,0,0.25);
    --shadow-xl: 0 24px 64px rgba(0,0,0,0.55), 0 8px 24px rgba(0,0,0,0.30);
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }

  body {
    font-family: var(--font-display);
    background: var(--bg-primary);
    color: var(--text-primary);
    transition: background 0.35s ease, color 0.35s ease;
    line-height: 1.7;
    font-size: 16px;
  }

  h1,h2,h3,h4,h5,h6 {
    font-family: var(--font-display);
    line-height: 1.15;
    letter-spacing: -0.025em;
    color: var(--text-primary);
  }

  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: var(--bg-primary); }
  ::-webkit-scrollbar-thumb { background: var(--border-color); border-radius: 4px; }

  /* ── Animations ── */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes slideRight {
    from { opacity: 0; transform: translateX(28px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes scaleIn {
    from { opacity: 0; transform: scale(0.96); }
    to   { opacity: 1; transform: scale(1); }
  }
  @keyframes float {
    0%,100% { transform: translateY(0); }
    50%      { transform: translateY(-10px); }
  }
  @keyframes marquee {
    from { transform: translateX(0); }
    to   { transform: translateX(-50%); }
  }
  @keyframes spin-slow {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  @keyframes pulse-dot {
    0%,100% { opacity: 1; }
    50%     { opacity: 0.4; }
  }
  @keyframes line-grow {
    from { transform: scaleX(0); }
    to   { transform: scaleX(1); }
  }
  @keyframes counter-up {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .animate-fade-up   { animation: fadeUp 0.65s ease both; }
  .animate-fade-in   { animation: fadeIn 0.5s ease both; }
  .animate-scale-in  { animation: scaleIn 0.45s ease both; }
  .animate-float     { animation: float 5s ease-in-out infinite; }
  .animate-spin-slow { animation: spin-slow 22s linear infinite; }
  .animate-counter   { animation: counter-up 0.6s ease both; }

  .delay-100 { animation-delay: 0.10s; }
  .delay-200 { animation-delay: 0.20s; }
  .delay-300 { animation-delay: 0.30s; }
  .delay-400 { animation-delay: 0.40s; }
  .delay-500 { animation-delay: 0.50s; }
  .delay-600 { animation-delay: 0.60s; }
  .delay-700 { animation-delay: 0.70s; }
  .delay-800 { animation-delay: 0.80s; }

  /* ── Typography helpers ── */
  .display-xl {
    font-family: var(--font-display);
    font-weight: 800;
    font-size: clamp(2.8rem, 6vw, 5rem);
    letter-spacing: -0.035em;
    line-height: 1.06;
  }
  .display-lg {
    font-family: var(--font-display);
    font-weight: 800;
    font-size: clamp(2rem, 4vw, 3.2rem);
    letter-spacing: -0.03em;
    line-height: 1.1;
  }
  .display-md {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: clamp(1.4rem, 2.5vw, 1.9rem);
    letter-spacing: -0.02em;
  }
  .label-sm {
    font-family: var(--font-display);
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.10em;
    text-transform: uppercase;
    color: var(--accent);
  }

  /* ── Layout ── */
  .container {
    max-width: 1240px;
    margin: 0 auto;
    padding: 0 2rem;
  }
  .section-pad { padding: 7rem 2rem; }
  .section-pad-sm { padding: 5rem 2rem; }

  /* ── Cards ── */
  .card {
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: 20px;
    box-shadow: var(--shadow-sm);
    transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
  }
  .card:hover {
    transform: translateY(-3px);
    box-shadow: var(--shadow-lg);
    border-color: var(--accent);
  }

  /* ── Divider line ── */
  .h-divider {
    height: 1px;
    background: var(--border-color);
    margin: 0;
  }

  /* ── Form inputs ── */
  .field {
    width: 100%;
    padding: 0.8rem 1.1rem;
    background: var(--bg-tertiary);
    border: 1.5px solid var(--border-color);
    border-radius: 12px;
    color: var(--text-primary);
    font-family: var(--font-body);
    font-size: 0.92rem;
    transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
    outline: none;
    appearance: none;
  }
  .field:focus {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px rgba(21,71,232,0.10);
    background: var(--bg-secondary);
  }
  .field::placeholder { color: var(--text-muted); }

  /* ── Sticky nav ── */
  .nav-scrolled {
    background: var(--bg-secondary) !important;
    box-shadow: var(--shadow-md) !important;
    border-bottom: 1px solid var(--border-color);
  }

  /* ── Prose ── */
  .prose p { margin-bottom: 1.3em; color: var(--text-secondary); line-height: 1.8; }
  .prose h2 { margin: 2.2em 0 0.8em; font-size: 1.5rem; color: var(--text-primary); }
  .prose h3 { margin: 1.8em 0 0.6em; font-size: 1.15rem; color: var(--text-primary); }
  .prose ul { margin: 1em 0 1em 1.4em; }
  .prose li { margin-bottom: 0.45em; color: var(--text-secondary); }
  .prose blockquote {
    border-left: 3px solid var(--accent);
    padding: 1rem 1.5rem;
    margin: 2rem 0;
    background: var(--accent-light);
    border-radius: 0 10px 10px 0;
    font-style: italic;
    color: var(--text-secondary);
  }

  /* ── Tag chips ── */
  .chip {
    display: inline-flex; align-items: center;
    padding: 0.25rem 0.8rem;
    border-radius: 999px;
    font-size: 0.73rem;
    font-weight: 600;
    background: var(--bg-tertiary);
    color: var(--text-secondary);
    border: 1px solid var(--border-color);
    transition: all 0.18s;
    cursor: pointer;
    letter-spacing: 0.02em;
  }
  .chip.active, .chip:hover {
    background: var(--accent);
    color: #fff;
    border-color: var(--accent);
  }

  /* ── Accordion ── */
  .accordion-body {
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.38s cubic-bezier(0.4,0,0.2,1);
  }
  .accordion-body.open { max-height: 320px; }

  /* ── Mobile nav drawer ── */
  .drawer-overlay {
    position: fixed; inset: 0; background: rgba(7,11,20,0.55);
    backdrop-filter: blur(6px); z-index: 40;
    animation: fadeIn 0.2s ease;
  }

  /* ── Marquee ── */
  .marquee-track {
    display: flex;
    width: max-content;
    animation: marquee 28s linear infinite;
  }
  .marquee-track:hover { animation-play-state: paused; }

  /* ── Stat number ── */
  .stat-num {
    font-family: var(--font-display);
    font-weight: 800;
    font-size: clamp(2.4rem, 5vw, 3.8rem);
    line-height: 1;
    letter-spacing: -0.04em;
    color: var(--text-primary);
  }

  /* ── Browser mockup ── */
  .browser {
    border-radius: 14px;
    overflow: hidden;
    border: 1px solid var(--border-color);
    box-shadow: var(--shadow-xl);
    background: var(--bg-secondary);
  }
  .browser-bar {
    padding: 10px 16px;
    background: var(--bg-tertiary);
    border-bottom: 1px solid var(--border-color);
    display: flex; align-items: center; gap: 7px;
  }
  .browser-dot {
    width: 10px; height: 10px;
    border-radius: 50%;
  }
  .browser-url {
    flex: 1;
    background: var(--bg-secondary);
    border: 1px solid var(--border-color);
    border-radius: 6px;
    padding: 3px 10px;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--text-muted);
    margin: 0 8px;
  }

  /* ── Blog image placeholder ── */
  .blog-thumb {
    width: 100%;
    aspect-ratio: 16/9;
    border-radius: 14px 14px 0 0;
    overflow: hidden;
    position: relative;
    background: var(--bg-tertiary);
  }

  /* ── Focus ring ── */
  *:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
    border-radius: 4px;
  }

  /* ── Gradient text ── */
  .gradient-text {
    background: linear-gradient(130deg, var(--accent) 0%, var(--indigo) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  /* ── Noise grain overlay ── */
  .grain::after {
    content: '';
    position: absolute; inset: 0; pointer-events: none;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.025'/%3E%3C/svg%3E");
    border-radius: inherit;
    z-index: 1;
  }

  /* ── Section rule ── */
  .rule {
    display: inline-flex; align-items: center; gap: 10px;
    margin-bottom: 1.2rem;
  }
  .rule-line {
    width: 24px; height: 2px;
    background: var(--accent);
    border-radius: 2px;
  }

  /* ── Timeline ── */
  .timeline-spine {
    position: absolute; left: 22px; top: 0; bottom: 0;
    width: 1.5px; background: var(--border-color);
  }

  /* ── Responsive helpers (Tailwind-compatible) ── */
  @media (max-width: 768px) {
    .hide-mobile { display: none !important; }
    .section-pad { padding: 4rem 1.25rem; }
    .section-pad-sm { padding: 3rem 1.25rem; }
    .container { padding: 0 1.25rem; }
    .display-xl {
      font-size: clamp(2rem, 9vw, 2.8rem);
    }
    .display-lg {
      font-size: clamp(1.6rem, 7vw, 2.2rem);
    }
    .display-md {
      font-size: clamp(1.25rem, 5vw, 1.6rem);
    }
    .accordion-body.open { max-height: 480px; }
    .card:hover { transform: none; }
  }
  @media (min-width: 769px) {
    .show-mobile { display: none !important; }
  }
`;

/* ============================================================
   2. UTILITY COMPONENTS
   ============================================================ */

const Btn = ({ variant = "primary", size = "md", children, onClick, icon, fullWidth, className = "" }) => {
  const base = {
    display: "inline-flex", alignItems: "center", justifyContent: "center",
    gap: 8, fontFamily: "var(--font-display)", fontWeight: 600,
    borderRadius: 12, border: "1.5px solid transparent",
    cursor: "pointer", userSelect: "none", transition: "all 0.2s ease",
    textDecoration: "none", whiteSpace: "nowrap",
    ...(fullWidth ? { width: "100%" } : {}),
  };
  const sizes = {
    sm: { padding: "0.45rem 1rem",  fontSize: "0.82rem" },
    md: { padding: "0.65rem 1.35rem", fontSize: "0.88rem" },
    lg: { padding: "0.85rem 1.85rem", fontSize: "0.95rem" },
    xl: { padding: "1.05rem 2.2rem",  fontSize: "1.05rem" },
  };
  const variants = {
    primary:   { background: "var(--accent)", color: "#fff", borderColor: "var(--accent)", boxShadow: "0 2px 12px rgba(21,71,232,0.25)" },
    secondary: { background: "var(--bg-secondary)", color: "var(--text-primary)", borderColor: "var(--border-color)" },
    ghost:     { background: "transparent", color: "var(--text-secondary)", borderColor: "transparent" },
    outline:   { background: "transparent", color: "var(--accent)", borderColor: "var(--accent)" },
  };
  const [hovered, setHovered] = useState(false);
  const hoverOverride = hovered ? (
    variant === "primary" ? { background: "var(--accent-hover)", borderColor: "var(--accent-hover)" } :
    variant === "secondary" ? { borderColor: "var(--accent)", color: "var(--accent)" } :
    variant === "outline" ? { background: "var(--accent-light)" } :
    { color: "var(--text-primary)" }
  ) : {};

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ ...base, ...sizes[size], ...variants[variant], ...hoverOverride }}
      className={className}
    >
      {children}
      {icon && <span style={{ display: "flex", flexShrink: 0 }}>{icon}</span>}
    </button>
  );
};

const RuleLabel = ({ children }) => (
  <div className="rule">
    <span className="rule-line" />
    <span className="label-sm">{children}</span>
  </div>
);

const SectionHead = ({ label, title, subtitle, center }) => (
  <div style={{ marginBottom: "3.5rem", ...(center ? { textAlign: "center" } : {}) }}>
    {label && <RuleLabel>{label}</RuleLabel>}
    <h2 className="display-lg" style={{ color: "var(--text-primary)", marginBottom: "1rem" }}>{title}</h2>
    {subtitle && (
      <p style={{ fontSize: "1.08rem", color: "var(--text-secondary)", lineHeight: 1.75,
        maxWidth: center ? "52ch" : "60ch", margin: center ? "0 auto" : undefined }}>
        {subtitle}
      </p>
    )}
  </div>
);

const Badge = ({ children, color = "blue" }) => {
  const map = {
    blue:   { bg: "var(--accent-light)",   color: "var(--accent)"  },
    indigo: { bg: "var(--indigo-light)",   color: "var(--indigo)"  },
    green:  { bg: "#ECFDF5", color: "#059669" },
    orange: { bg: "#FFF7ED", color: "#C2410C" },
    slate:  { bg: "var(--bg-tertiary)", color: "var(--text-secondary)" },
  };
  const s = map[color] || map.blue;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center",
      padding: "0.2rem 0.7rem", borderRadius: 999,
      fontSize: "0.72rem", fontWeight: 700,
      background: s.bg, color: s.color,
      letterSpacing: "0.04em", fontFamily: "var(--font-display)",
    }}>
      {children}
    </span>
  );
};

/* Thin horizontal separator with optional label */
const Divider = ({ label }) => (
  <div style={{ display: "flex", alignItems: "center", gap: "1rem", margin: "1.5rem 0" }}>
    <div style={{ flex: 1, height: 1, background: "var(--border-color)" }} />
    {label && <span style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" }}>{label}</span>}
    <div style={{ flex: 1, height: 1, background: "var(--border-color)" }} />
  </div>
);

/* Inline metric pill */
const MetricPill = ({ value, label }) => (
  <div style={{
    display: "inline-flex", alignItems: "center", gap: 8,
    padding: "0.45rem 0.9rem",
    background: "var(--bg-secondary)", border: "1px solid var(--border-color)",
    borderRadius: 10, boxShadow: "var(--shadow-xs)",
  }}>
    <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "0.95rem", color: "var(--accent)" }}>{value}</span>
    <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: 500 }}>{label}</span>
  </div>
);

/* ============================================================
   3. NAVBAR
   ============================================================ */

const NAV_LINKS = [
  { label: "Services", page: "services", dropdown: [
    { label: "Web Development",      icon: <Code2 size={15} />,       desc: "Full-stack apps & platforms"    },
    { label: "UI/UX Design",         icon: <Palette size={15} />,     desc: "Systems built for conversion"   },
    { label: "Growth & Analytics",   icon: <BarChart3 size={15} />,   desc: "Data-driven performance"        },
    { label: "Technology Consulting",icon: <Cpu size={15} />,         desc: "Architecture & strategy"        },
  ]},
  { label: "Portfolio", page: "portfolio" },
  { label: "About",     page: "about"     },
  { label: "Blog",      page: "blog"      },
  { label: "Pricing",   page: "pricing"   },
];

const Navbar = ({ navigate, currentPage, darkMode, toggleDark }) => {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDrop, setOpenDrop]     = useState(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <header
        className={scrolled ? "nav-scrolled" : ""}
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
          transition: "all 0.3s ease",
          background: scrolled ? "var(--bg-secondary)" : "transparent",
        }}
      >
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 2rem" }}>
          <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 70 }}>
            {/* Logo */}
            <button onClick={() => navigate("home")}
              style={{ display: "flex", alignItems: "center", gap: 10, background: "none", border: "none", cursor: "pointer" }}>
              <div style={{
                width: 34, height: 34, borderRadius: 9,
                background: "var(--accent)",
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 4px 14px rgba(21,71,232,0.30)",
              }}>
                <span style={{ color: "#fff", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "0.92rem", letterSpacing: "-0.02em" }}>R</span>
              </div>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.15rem", letterSpacing: "-0.025em", color: "var(--text-primary)" }}>
                Rams<span style={{ color: "var(--accent)" }}>.</span>
              </span>
            </button>

            {/* Desktop Nav */}
            <div style={{ display: "flex", alignItems: "center", gap: 2 }} className="hide-mobile">
              {NAV_LINKS.map(item => (
                <div key={item.page} style={{ position: "relative" }}
                  onMouseEnter={() => item.dropdown && setOpenDrop(item.page)}
                  onMouseLeave={() => setOpenDrop(null)}>
                  <button
                    onClick={() => { if (!item.dropdown) navigate(item.page); }}
                    style={{
                      background: "none", border: "none", cursor: "pointer",
                      padding: "0.5rem 0.9rem",
                      display: "flex", alignItems: "center", gap: 4,
                      fontFamily: "var(--font-body)", fontWeight: 500, fontSize: "0.88rem",
                      color: currentPage === item.page ? "var(--accent)" : "var(--text-secondary)",
                      borderRadius: 8, transition: "color 0.2s",
                    }}
                  >
                    {item.label}
                    {item.dropdown && (
                      <ChevronDown size={12} style={{ transition: "transform 0.2s", transform: openDrop === item.page ? "rotate(180deg)" : "none" }} />
                    )}
                  </button>

                  {item.dropdown && openDrop === item.page && (
                    <div style={{
                      position: "absolute", top: "calc(100% + 10px)", left: "50%", transform: "translateX(-50%)",
                      background: "var(--bg-secondary)", border: "1px solid var(--border-color)",
                      borderRadius: 16, boxShadow: "var(--shadow-xl)", padding: "0.7rem",
                      minWidth: 272, zIndex: 60, animation: "scaleIn 0.18s ease",
                    }}>
                      {item.dropdown.map(d => (
                        <button key={d.label}
                          onClick={() => { navigate(item.page); setOpenDrop(null); }}
                          style={{
                            display: "flex", alignItems: "flex-start", gap: 11,
                            width: "100%", padding: "0.7rem 0.9rem",
                            background: "none", border: "none", cursor: "pointer",
                            borderRadius: 10, transition: "background 0.15s", textAlign: "left",
                          }}
                          onMouseEnter={e => e.currentTarget.style.background = "var(--bg-tertiary)"}
                          onMouseLeave={e => e.currentTarget.style.background = "none"}
                        >
                          <div style={{ color: "var(--accent)", marginTop: 2 }}>{d.icon}</div>
                          <div>
                            <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "0.85rem", color: "var(--text-primary)" }}>{d.label}</div>
                            <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: 2 }}>{d.desc}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Actions */}
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <button onClick={toggleDark}
                style={{
                  background: "var(--bg-tertiary)", border: "1px solid var(--border-color)",
                  borderRadius: 9, padding: "0.42rem", cursor: "pointer",
                  color: "var(--text-secondary)", display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "all 0.2s",
                }}>
                {darkMode ? <Sun size={16} /> : <Moon size={16} />}
              </button>
              <Btn variant="secondary" size="sm" className="hide-mobile" onClick={() => navigate("contact")}>
                Contact
              </Btn>
              <Btn variant="primary" size="sm" icon={<ArrowRight size={13} />} className="hide-mobile" onClick={() => navigate("contact")}>
                Get started
              </Btn>
              <button className="show-mobile"
                onClick={() => setMobileOpen(true)}
                style={{ background: "var(--bg-tertiary)", border: "1px solid var(--border-color)", borderRadius: 9, padding: "0.42rem", cursor: "pointer", color: "var(--text-primary)", display: "flex" }}>
                <Menu size={20} />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <>
          <div className="drawer-overlay" onClick={() => setMobileOpen(false)} />
          <div style={{
            position: "fixed", top: 0, right: 0, bottom: 0, width: "min(340px, 92vw)",
            background: "var(--bg-secondary)", zIndex: 60, padding: "1.5rem",
            borderLeft: "1px solid var(--border-color)", animation: "slideRight 0.28s ease",
            overflowY: "auto",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.05rem" }}>Menu</span>
              <button onClick={() => setMobileOpen(false)}
                style={{ background: "var(--bg-tertiary)", border: "1px solid var(--border-color)", borderRadius: 8, padding: "0.4rem", cursor: "pointer", color: "var(--text-primary)", display: "flex" }}>
                <X size={17} />
              </button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
              {["home","services","portfolio","about","blog","pricing","contact"].map(p => (
                <button key={p}
                  onClick={() => { navigate(p); setMobileOpen(false); }}
                  style={{
                    background: currentPage === p ? "var(--accent-light)" : "none",
                    border: "none", cursor: "pointer", textAlign: "left",
                    padding: "0.8rem 1rem", borderRadius: 10,
                    fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "0.92rem",
                    color: currentPage === p ? "var(--accent)" : "var(--text-primary)",
                    textTransform: "capitalize", transition: "all 0.15s",
                  }}>
                  {p}
                </button>
              ))}
            </div>
            <div style={{ marginTop: "2rem", display: "flex", flexDirection: "column", gap: 10 }}>
              <Btn variant="secondary" fullWidth onClick={() => { navigate("contact"); setMobileOpen(false); }}>Contact Us</Btn>
              <Btn variant="primary" fullWidth icon={<ArrowRight size={13} />} onClick={() => { navigate("contact"); setMobileOpen(false); }}>Get Started</Btn>
            </div>
          </div>
        </>
      )}
    </>
  );
};

/* ============================================================
   FOOTER
   ============================================================ */

const FOOTER_COLS = {
  Services:  ["Web Development", "UI/UX Design", "Growth & Analytics", "Branding", "Tech Consulting", "Product Strategy"],
  Company:   ["About Rams", "Portfolio", "Blog", "Careers", "Press Kit"],
  Resources: ["Case Studies", "Documentation", "Changelog", "Newsletter"],
  Legal:     ["Privacy Policy", "Terms of Service", "Cookie Policy", "Security"],
};

const Footer = ({ navigate }) => {
  const isMobile = useIsMobile();
  return (
  <footer style={{ background: "var(--bg-secondary)", borderTop: "1px solid var(--border-color)" }}>
    <div style={{ maxWidth: 1240, margin: "0 auto", padding: isMobile ? "3rem 1.25rem 2rem" : "4.5rem 2rem 2.5rem" }}>
      <div style={{
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr 1fr" : "1.8fr 1fr 1fr 1fr 1fr",
        gap: isMobile ? "2rem" : "3rem",
        marginBottom: "3rem",
      }}>
        {/* Brand */}
        <div style={{ gridColumn: isMobile ? "1 / -1" : undefined }}>
          <button onClick={() => navigate("home")}
            style={{ display: "flex", alignItems: "center", gap: 10, background: "none", border: "none", cursor: "pointer", marginBottom: "1.2rem" }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: "#fff", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "0.88rem" }}>R</span>
            </div>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.1rem", letterSpacing: "-0.025em", color: "var(--text-primary)" }}>
              Rams<span style={{ color: "var(--accent)" }}>.</span>
            </span>
          </button>
          <p style={{ color: "var(--text-muted)", fontSize: "0.86rem", lineHeight: 1.75, maxWidth: "28ch", marginBottom: "1.5rem" }}>
            Strategic digital execution for ambitious companies.
          </p>
          <div style={{ display: "flex", gap: 7 }}>
            {[Twitter, Linkedin, Github, Youtube].map((Icon, i) => (
              <a key={i} href="#"
                style={{ width: 32, height: 32, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", background: "var(--bg-tertiary)", border: "1px solid var(--border-color)", color: "var(--text-muted)", transition: "all 0.2s", textDecoration: "none" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.color = "var(--accent)"; e.currentTarget.style.background = "var(--accent-light)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border-color)"; e.currentTarget.style.color = "var(--text-muted)"; e.currentTarget.style.background = "var(--bg-tertiary)"; }}>
                <Icon size={13} />
              </a>
            ))}
          </div>
        </div>

        {Object.entries(FOOTER_COLS).map(([col, links]) => (
          <div key={col}>
            <h4 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.8rem", color: "var(--text-primary)", marginBottom: "1rem", letterSpacing: "0.04em", textTransform: "uppercase" }}>{col}</h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
              {links.map(link => (
                <li key={link}>
                  <a href="#"
                    onClick={e => {
                      e.preventDefault();
                      if (link === "Privacy Policy") navigate("privacy");
                      if (link === "Terms of Service") navigate("terms");
                    }}
                    style={{ color: "var(--text-muted)", fontSize: "0.84rem", textDecoration: "none", transition: "color 0.18s" }}
                    onMouseEnter={e => e.currentTarget.style.color = "var(--text-primary)"}
                    onMouseLeave={e => e.currentTarget.style.color = "var(--text-muted)"}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div style={{ borderTop: "1px solid var(--border-light)", paddingTop: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
        <p style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>© 2025 Rams Agency. All rights reserved.</p>
        <div style={{ display: "flex", gap: "1.5rem" }}>
          {["Privacy", "Terms", "Cookies"].map(l => (
            <a key={l} href="#"
              style={{ color: "var(--text-muted)", fontSize: "0.8rem", textDecoration: "none" }}
              onMouseEnter={e => e.currentTarget.style.color = "var(--text-primary)"}
              onMouseLeave={e => e.currentTarget.style.color = "var(--text-muted)"}>
              {l}
            </a>
          ))}
        </div>
      </div>
    </div>
  </footer>
  );
};

/* ============================================================
   4. HOME PAGE DATA
   ============================================================ */

const CLIENT_LOGOS = [
  { name: "Veritas Corp",    abbr: "VC" },
  { name: "Meridian Labs",   abbr: "ML" },
  { name: "Arcturus Inc",    abbr: "AI" },
  { name: "Quanta Systems",  abbr: "QS" },
  { name: "Nova Ventures",   abbr: "NV" },
  { name: "Prism Digital",   abbr: "PD" },
  { name: "Helios Group",    abbr: "HG" },
  { name: "Crest Capital",   abbr: "CC" },
];

const SERVICES_HOME = [
  { icon: <Code2 size={20} />,      title: "Web Development",      desc: "Scalable web applications built to your exact spec. Clean architecture, tested code, deployed right.", color: "#1547E8" },
  { icon: <Palette size={20} />,    title: "UI/UX Design",          desc: "Design systems that earn trust on first impression. Product design grounded in research and iteration.", color: "#6366F1" },
  { icon: <BarChart3 size={20} />,  title: "Growth & Analytics",    desc: "Search, performance, and conversion strategy backed by data — not assumptions.", color: "#059669" },
  { icon: <Megaphone size={20} />,  title: "Digital Marketing",     desc: "Brand-building campaigns across every meaningful channel, tracked to actual revenue.", color: "#D97706" },
  { icon: <Globe size={20} />,      title: "Brand Identity",        desc: "Market positioning and visual identity that carve out territory competitors can't easily copy.", color: "#DC2626" },
  { icon: <Cpu size={20} />,        title: "Tech Consulting",       desc: "Architectural guidance and technology decisions that compound over time instead of creating debt.", color: "#0891B2" },
];

const PROJECTS_HOME = [
  { id: 1, title: "Finova",       category: "FinTech Dashboard",    industry: "Financial Services",  desc: "End-to-end analytics platform with real-time data visualization and AI-powered reporting for institutional clients.", color: "#1547E8", stat: "+214%", statLabel: "portfolio returns" },
  { id: 2, title: "MediConnect",  category: "Healthcare SaaS",      industry: "Health & Wellness",   desc: "Telemedicine scheduling and patient management platform serving 40+ clinic networks with zero downtime in 18 months.", color: "#059669", stat: "40+",    statLabel: "clinics onboarded" },
  { id: 3, title: "ShopPulse",    category: "E-commerce Platform",  industry: "Retail",              desc: "High-performance commerce platform with personalized recommendations. Conversion up 34% in the first 60 days post-launch.", color: "#D97706", stat: "34%",    statLabel: "conversion lift" },
  { id: 4, title: "BuildTrack",   category: "Mobile Application",   industry: "Construction",        desc: "Real-time project management for construction teams. From RFI tracking to document control — in one place.", color: "#7C3AED", stat: "12K+",   statLabel: "daily active users" },
];

const TESTIMONIALS = [
  { name: "Sarah Mitchell",  role: "CTO, Finova Corp",       rating: 5, text: "Rams delivered an exceptionally polished platform that exceeded every technical specification. Their engineering rigor and communication were outstanding throughout.", avatar: "SM", color: "#1547E8" },
  { name: "James Okafor",    role: "CEO, MediConnect",        rating: 5, text: "Working with Rams was transformative. They challenged our assumptions in exactly the right ways. The final product is something we're genuinely proud to demo to enterprise clients.", avatar: "JO", color: "#059669" },
  { name: "Elena Vasquez",   role: "Head of Product, ShopPulse", rating: 5, text: "Their design sensibility and technical execution in one team is rare. We launched two weeks ahead of schedule and conversion beat our projections by 34%.", avatar: "EV", color: "#6366F1" },
  { name: "Thomas Brennan",  role: "Founder, LegalFlow",     rating: 5, text: "From the first discovery session I knew this team was different. They think like product owners, not just vendors. The results speak for themselves.", avatar: "TB", color: "#D97706" },
];

const PROCESS = [
  { n: "01", title: "Discovery & Diagnosis",    desc: "Stakeholder interviews, competitive audits, and technical reviews to map the real problem — not just the stated one.",                icon: <Eye size={18} /> },
  { n: "02", title: "Strategy & Architecture",  desc: "A detailed project blueprint: tech stack, timeline, KPIs, and risk mitigation. Everything decided before a line of code is written.", icon: <Target size={18} /> },
  { n: "03", title: "Design System",            desc: "A cohesive system of tokens, components, and patterns built to scale. Consistent at any size.",                                       icon: <Layers size={18} /> },
  { n: "04", title: "Engineering",              desc: "Agile sprints with weekly demos. Reviewed, tested, documented code committed on a shared timeline.",                                  icon: <Code2 size={18} /> },
  { n: "05", title: "QA & Performance",         desc: "Cross-browser testing, load testing, and Lighthouse audits. We target 90+ across all four Core Web Vitals metrics.",                icon: <FileCheck size={18} /> },
  { n: "06", title: "Launch & Iteration",       desc: "Structured rollout with rollback plans. Post-launch monitoring, A/B testing, and a growth roadmap for what comes next.",             icon: <Rocket size={18} /> },
];

const FAQS = [
  { q: "What does a typical engagement look like?",  a: "Every project begins with a paid discovery sprint — usually one week. This produces a detailed brief, timeline, and fixed-price proposal before any development work starts." },
  { q: "How does your pricing structure work?",      a: "Fixed-scope projects are priced as a flat fee, structured 50% at kickoff and 50% at delivery. Monthly retainers are billed in advance and cover ongoing design, development, or growth work." },
  { q: "Do you work with early-stage startups?",     a: "Yes. We offer lean engagement models — MVP sprints and phased builds — that respect seed-stage budgets while producing production-quality outcomes." },
  { q: "What is your core technology stack?",        a: "React / Next.js, TypeScript, Node.js, Python, PostgreSQL, and AWS or Vercel for infrastructure. We're stack-agnostic and can work within your existing environment." },
  { q: "What support do you offer after launch?",    a: "Every project includes a 30-day post-launch support window at no additional cost. SLA-backed maintenance retainers are available for ongoing monitoring, updates, and iteration." },
  { q: "How do you handle NDAs and intellectual property?", a: "We sign NDAs before any sensitive project conversations. All IP is transferred to the client upon final payment with no licensing restrictions attached." },
];

/* ============================================================
   HOME PAGE
   ============================================================ */

const HomePage = ({ navigate }) => {
  const [openFaq, setOpenFaq] = useState(null);
  const isMobile = useIsMobile();

  return (
    <div>

      {/* ── HERO ─────────────────────────────────────────── */}
      <section style={{ position: "relative", overflow: "hidden", paddingTop: isMobile ? "7rem" : "10rem", paddingBottom: isMobile ? "4rem" : "7rem", background: "var(--bg-primary)" }}>
        {/* Ambient background rings */}
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: -300, right: -250, width: 800, height: 800, borderRadius: "50%", background: "radial-gradient(circle, rgba(21,71,232,0.07) 0%, transparent 65%)", filter: "blur(1px)" }} />
          <div style={{ position: "absolute", bottom: -100, left: -150, width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,0.05) 0%, transparent 70%)" }} />
        </div>

        <div style={{ maxWidth: 1240, margin: "0 auto", padding: isMobile ? "0 1.25rem" : "0 2rem", position: "relative", zIndex: 1 }}>
          <div style={{ maxWidth: 820 }}>
            {/* Status pill */}
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "0.35rem 0.9rem", borderRadius: 999, background: "var(--accent-light)", border: "1px solid rgba(21,71,232,0.18)", marginBottom: "2rem" }}
              className="animate-fade-up">
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--accent)", animation: "pulse-dot 1.8s ease-in-out infinite" }} />
              <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--accent)", fontFamily: "var(--font-display)", letterSpacing: "0.04em" }}>Now accepting projects for Q3 2025</span>
            </div>

            <h1 className="display-xl animate-fade-up delay-100" style={{ color: "var(--text-primary)", marginBottom: "1.75rem" }}>
              Digital products<br />
              <span className="gradient-text">built to last.</span>
            </h1>

            <p style={{ fontSize: "1.15rem", color: "var(--text-secondary)", lineHeight: 1.75, maxWidth: "54ch", marginBottom: "2.5rem" }}
              className="animate-fade-up delay-200">
              Rams is a strategic digital agency. We design, build, and grow web products for companies that care about the details — from Series A startups to enterprise teams rebuilding from the ground up.
            </p>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }} className="animate-fade-up delay-300">
              <Btn variant="primary" size="lg" icon={<ArrowRight size={15} />} onClick={() => navigate("contact")}>
                Start a project
              </Btn>
              <Btn variant="secondary" size="lg" onClick={() => navigate("portfolio")}>
                View our work
              </Btn>
            </div>

            {/* Trust metrics row */}
            <div style={{ display: "flex", gap: 28, marginTop: "3.5rem", flexWrap: "wrap" }}
              className="animate-fade-up delay-400">
              {[["50+", "Projects shipped"], ["$24M+", "Revenue generated"], ["98%", "Client retention"], ["4.9", "Average rating"]].map(([v, l]) => (
                <div key={l}>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.4rem", color: "var(--text-primary)", letterSpacing: "-0.03em" }}>{v}</div>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: 500, marginTop: 2 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUSTED BY (Marquee) ─────────────────────────── */}
      <section style={{ borderTop: "1px solid var(--border-color)", borderBottom: "1px solid var(--border-color)", padding: "1.5rem 0", background: "var(--bg-secondary)", overflow: "hidden" }}>
        <div style={{ overflow: "hidden", display: "flex", alignItems: "center", gap: "3rem" }}>
          <span style={{ padding: "0 2rem", whiteSpace: "nowrap", fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-muted)", flexShrink: 0 }}>
            Trusted by
          </span>
          <div style={{ overflow: "hidden", flex: 1 }}>
            <div className="marquee-track" style={{ gap: "3rem" }}>
              {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 9, flexShrink: 0 }}>
                  <div style={{ width: 28, height: 28, borderRadius: 7, background: "var(--bg-tertiary)", border: "1px solid var(--border-color)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "0.65rem", color: "var(--text-secondary)" }}>{logo.abbr}</span>
                  </div>
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "0.88rem", color: "var(--text-secondary)", whiteSpace: "nowrap" }}>{logo.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── EDITORIAL: WHAT WE DO ─────────────────────────── */}
      <section style={{ padding: isMobile ? "4rem 1.25rem" : "8rem 2rem", background: "var(--bg-primary)" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1.6fr", gap: isMobile ? "2rem" : "5rem", alignItems: "start" }}>
            {/* Left: sticky label column */}
            <div style={{ position: isMobile ? "static" : "sticky", top: "8rem" }}>
              <RuleLabel>What we do</RuleLabel>
              <h2 className="display-lg" style={{ marginBottom: "1.5rem" }}>
                Six disciplines.<br />One unified team.
              </h2>
              <p style={{ fontSize: "1.02rem", color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "2rem" }}>
                Most agencies specialize in one thing and hand off the rest. We keep strategy, design, and engineering in a single team — so nothing gets lost in translation between phases.
              </p>
              <Btn variant="outline" size="md" icon={<ArrowRight size={14} />} onClick={() => navigate("services")}>
                Explore all services
              </Btn>
            </div>

            {/* Right: service list */}
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {SERVICES_HOME.map((svc, i) => (
                <div key={svc.title}
                  style={{
                    display: "flex", alignItems: "flex-start", gap: 20,
                    padding: "1.6rem 0",
                    borderBottom: i < SERVICES_HOME.length - 1 ? "1px solid var(--border-color)" : "none",
                    cursor: "pointer", transition: "all 0.2s",
                  }}
                  onClick={() => navigate("services")}
                  onMouseEnter={e => { e.currentTarget.style.paddingLeft = "8px"; }}
                  onMouseLeave={e => { e.currentTarget.style.paddingLeft = "0"; }}
                >
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: svc.color + "12", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                    <span style={{ color: svc.color }}>{svc.icon}</span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                      <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.05rem", color: "var(--text-primary)" }}>{svc.title}</h3>
                      <ArrowUpRight size={15} style={{ color: "var(--text-muted)", flexShrink: 0 }} />
                    </div>
                    <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)", lineHeight: 1.7 }}>{svc.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURED WORK ─────────────────────────────────── */}
      <section style={{ padding: isMobile ? "0 1.25rem 4rem" : "0 2rem 8rem", background: "var(--bg-primary)" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "3rem" }}>
            <div>
              <RuleLabel>Featured work</RuleLabel>
              <h2 className="display-lg">Selected projects.</h2>
            </div>
            <Btn variant="secondary" size="md" icon={<ArrowRight size={13} />} onClick={() => navigate("portfolio")}
              className="hide-mobile">
              Full portfolio
            </Btn>
          </div>

          {/* Featured projects in editorial layout */}
          <div style={{ display: "flex", flexDirection: "column", gap: isMobile ? "1.5rem" : "3rem" }}>
            {PROJECTS_HOME.map((proj, i) => (
              <div key={proj.id}
                className="card"
                style={{ overflow: "hidden", cursor: "pointer", padding: 0 }}
                onClick={() => navigate("portfolio-detail")}
              >
                <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : (i % 2 === 0 ? "1.2fr 1fr" : "1fr 1.2fr"), minHeight: isMobile ? "auto" : 280 }}>
                  {/* Mockup panel */}
                  <div style={{
                    order: isMobile ? 1 : (i % 2 === 0 ? 1 : 2),
                    background: `linear-gradient(135deg, ${proj.color}18 0%, ${proj.color}08 100%)`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    padding: isMobile ? "1.5rem" : "2.5rem", position: "relative", overflow: "hidden",
                    borderRight: (!isMobile && i % 2 === 0) ? "1px solid var(--border-color)" : "none",
                    borderLeft: (!isMobile && i % 2 !== 0) ? "1px solid var(--border-color)" : "none",
                    borderBottom: isMobile ? "1px solid var(--border-color)" : "none",
                  }}>
                    {/* Browser mockup */}
                    <div className="browser" style={{ width: "100%", maxWidth: 460 }}>
                      <div className="browser-bar">
                        <span className="browser-dot" style={{ background: "#FF5F57" }} />
                        <span className="browser-dot" style={{ background: "#FFBC2E" }} />
                        <span className="browser-dot" style={{ background: "#28C840" }} />
                        <span className="browser-url">{proj.title.toLowerCase()}.app</span>
                      </div>
                      <div style={{ padding: "1.5rem", background: "var(--bg-tertiary)", minHeight: 140, position: "relative", overflow: "hidden" }}>
                        {/* Abstract UI lines */}
                        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                          <div style={{ height: 12, borderRadius: 6, background: proj.color + "30", width: "55%" }} />
                          <div style={{ height: 8, borderRadius: 4, background: "var(--border-color)", width: "80%" }} />
                          <div style={{ height: 8, borderRadius: 4, background: "var(--border-color)", width: "65%" }} />
                          <div style={{ marginTop: 16, display: "flex", gap: 8 }}>
                            {[1,2,3].map(n => (
                              <div key={n} style={{ flex: 1, height: 60, borderRadius: 8, background: n === 1 ? proj.color + "22" : "var(--border-color)" + "60", border: "1px solid " + (n === 1 ? proj.color + "30" : "var(--border-color)") }} />
                            ))}
                          </div>
                        </div>
                        <div style={{ position: "absolute", bottom: 12, right: 12 }}>
                          <MetricPill value={proj.stat} label={proj.statLabel} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content panel */}
                  <div style={{
                    order: isMobile ? 2 : (i % 2 === 0 ? 2 : 1),
                    padding: isMobile ? "1.5rem" : "2.5rem 2rem",
                    display: "flex", flexDirection: "column", justifyContent: "center",
                  }}>
                    <div style={{ display: "flex", gap: 8, marginBottom: "1.2rem" }}>
                      <Badge color="blue">{proj.category}</Badge>
                      <Badge color="slate">{proj.industry}</Badge>
                    </div>
                    <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: isMobile ? "1.3rem" : "1.6rem", letterSpacing: "-0.025em", color: "var(--text-primary)", marginBottom: "0.85rem" }}>{proj.title}</h3>
                    <p style={{ fontSize: "0.92rem", color: "var(--text-secondary)", lineHeight: 1.75, marginBottom: "1.75rem" }}>{proj.desc}</p>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--accent)", fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "0.85rem" }}>
                      Read case study <ArrowRight size={14} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ───────────────────────────────────────── */}
      <section style={{ padding: isMobile ? "4rem 1.25rem" : "8rem 2rem", background: "var(--bg-secondary)", borderTop: "1px solid var(--border-color)", borderBottom: "1px solid var(--border-color)" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 2fr", gap: isMobile ? "2rem" : "5rem", alignItems: "start" }}>
            <div style={{ position: isMobile ? "static" : "sticky", top: "8rem" }}>
              <RuleLabel>How we work</RuleLabel>
              <h2 className="display-lg" style={{ marginBottom: "1.25rem" }}>
                A process that removes surprises.
              </h2>
              <p style={{ fontSize: "1rem", color: "var(--text-secondary)", lineHeight: 1.8 }}>
                Six stages. Clear ownership at each. Nothing handed off until the previous stage is fully resolved.
              </p>
            </div>

            {/*
              ── ALIGNMENT SYSTEM ─────────────────────────────────
              .timeline-spine CSS: position:absolute; left:22px
              Icon column: width 44px, icon flex-centered → icon
              center lands at exactly 44/2 = 22px = spine x ✓
              Content paddingLeft 10px → number starts at 54px
              (15px from icon glow boundary at ~39px, satisfies
              the 12–16px spec). Number fixed-width 36px +
              marginRight 20px → all headings start at 110px.
              ─────────────────────────────────────────────────── */}
            <div style={{ position: "relative" }}>
              <div className="timeline-spine" />
              {PROCESS.map((step, i) => (
                <div key={step.n} style={{
                  position: "relative",
                  display: "flex",
                  alignItems: "flex-start",
                  paddingBottom: i < PROCESS.length - 1 ? "2.5rem" : 0,
                }}>
                  {/* ── Icon column: 44px wide, icon centered at x=22 = spine */}
                  <div style={{
                    width: 44,
                    flexShrink: 0,
                    display: "flex",
                    justifyContent: "center",
                    paddingTop: 2,
                    position: "relative",
                    zIndex: 1,
                  }}>
                    <div style={{
                      width: 22, height: 22, borderRadius: "50%",
                      background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center",
                      boxShadow: "0 0 0 4px var(--bg-secondary), 0 0 0 6px var(--accent)",
                    }}>
                      <span style={{ color: "#fff" }}>{step.icon}</span>
                    </div>
                  </div>
                  {/* ── Content: 10px gap → ~15px clearance from icon glow ring */}
                  <div style={{ flex: 1, paddingLeft: "10px" }}>
                    <div style={{ display: "flex", alignItems: "center", marginBottom: 6 }}>
                      {/* Step number — fixed 36px so every heading starts at same x */}
                      <span style={{
                        fontFamily: "var(--font-mono)", fontSize: "0.72rem",
                        color: "var(--text-muted)", fontWeight: 500,
                        width: 36, flexShrink: 0,
                        marginRight: 20,
                      }}>{step.n}</span>
                      <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.05rem", color: "var(--text-primary)" }}>{step.title}</h3>
                    </div>
                    <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.75 }}>{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── STATISTICS ────────────────────────────────────── */}
      <section style={{ padding: isMobile ? "3rem 1.25rem" : "7rem 2rem", background: "var(--bg-primary)" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : "repeat(4, 1fr)", gap: "2rem", textAlign: "center" }}>
            {[
              { num: "50+",   label: "Products shipped",       sub: "Across 14 industries" },
              { num: "127%",  label: "Average traffic growth",  sub: "Within 6 months of launch" },
              { num: "$24M+", label: "Client revenue driven",   sub: "Attributable to our work" },
              { num: "98%",   label: "Client retention rate",   sub: "Year-over-year average" },
            ].map(s => (
              <div key={s.label} style={{ padding: "2rem 1rem" }}>
                <div className="stat-num" style={{ marginBottom: "0.5rem" }}>{s.num}</div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.95rem", color: "var(--text-primary)", marginBottom: "0.35rem" }}>{s.label}</div>
                <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────── */}
      <section style={{ padding: isMobile ? "4rem 1.25rem" : "8rem 2rem", background: "var(--bg-secondary)", borderTop: "1px solid var(--border-color)" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto" }}>
          <SectionHead label="Client voices" title="Straight from the people we work with." center
            subtitle="We let our clients describe what it's actually like to work with us." />
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)", gap: "1.5rem" }}>
            {TESTIMONIALS.map((t, i) => (
              <div key={t.name} className="card" style={{ padding: "2rem" }}>
                <div style={{ display: "flex", gap: 3, marginBottom: "1.2rem" }}>
                  {[...Array(t.rating)].map((_, k) => (
                    <Star key={k} size={14} fill="var(--accent)" color="var(--accent)" />
                  ))}
                </div>
                <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "1.5rem", fontStyle: "italic" }}>
                  "{t.text}"
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 40, height: 40, borderRadius: "50%", background: t.color + "20", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, border: "1.5px solid " + t.color + "30" }}>
                    <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "0.78rem", color: t.color }}>{t.avatar}</span>
                  </div>
                  <div>
                    <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.9rem", color: "var(--text-primary)" }}>{t.name}</div>
                    <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────── */}
      <section style={{ padding: isMobile ? "4rem 1.25rem" : "8rem 2rem", background: "var(--bg-primary)" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1.6fr", gap: isMobile ? "2rem" : "5rem", alignItems: "start" }}>
            <div>
              <RuleLabel>Frequently asked</RuleLabel>
              <h2 className="display-lg" style={{ marginBottom: "1.25rem" }}>
                Questions we get every week.
              </h2>
              <p style={{ fontSize: "1rem", color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "2rem" }}>
                If you don't find what you're looking for, book a free 20-minute call and ask us directly.
              </p>
              <Btn variant="outline" size="md" icon={<ArrowRight size={14} />} onClick={() => navigate("contact")}>
                Book a call
              </Btn>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              {FAQS.map((faq, i) => (
                <div key={i} style={{ borderBottom: "1px solid var(--border-color)" }}>
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    style={{
                      display: "flex", justifyContent: "space-between", alignItems: "center",
                      width: "100%", padding: "1.3rem 0", background: "none", border: "none",
                      cursor: "pointer", textAlign: "left", gap: 12,
                    }}>
                    <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "0.95rem", color: "var(--text-primary)" }}>{faq.q}</span>
                    <ChevronDown size={16} style={{ color: "var(--text-muted)", flexShrink: 0, transition: "transform 0.3s", transform: openFaq === i ? "rotate(180deg)" : "none" }} />
                  </button>
                  <div className={`accordion-body ${openFaq === i ? "open" : ""}`}>
                    <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.8, paddingBottom: "1.25rem" }}>{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────────────── */}
      <section style={{ padding: isMobile ? "4rem 1.25rem" : "8rem 2rem", background: "var(--bg-secondary)", borderTop: "1px solid var(--border-color)" }}>
        <div style={{ maxWidth: 860, margin: "0 auto", textAlign: "center" }}>
          <RuleLabel>Start something</RuleLabel>
          <h2 className="display-lg" style={{ marginBottom: "1.25rem" }}>
            Ready to build something worth using?
          </h2>
          <p style={{ fontSize: "1.08rem", color: "var(--text-secondary)", lineHeight: 1.8, maxWidth: "52ch", margin: "0 auto 2.5rem" }}>
            We take on a limited number of projects each quarter to keep quality high. Tell us about yours and we'll let you know if we're a fit.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Btn variant="primary" size="lg" icon={<ArrowRight size={15} />} onClick={() => navigate("contact")}>
              Start the conversation
            </Btn>
            <Btn variant="secondary" size="lg" onClick={() => navigate("portfolio")}>
              Browse portfolio
            </Btn>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================
   5. ABOUT PAGE
   ============================================================ */

const TEAM = [
  { name: "Marcus Reid",     role: "Founder & CEO",               initials: "MR", color: "#1547E8", bio: "15 years across product strategy, venture, and engineering. Previously led product at two Series B SaaS companies." },
  { name: "Priya Nair",      role: "Design Director",             initials: "PN", color: "#6366F1", bio: "Ex-Figma, ex-Shopify. Leads our design practice with a systems-first philosophy and obsessive attention to craft." },
  { name: "Daniel Cho",      role: "Head of Engineering",         initials: "DC", color: "#059669", bio: "Full-stack architect. Former Google. Runs our engineering team across front-end, back-end, and infrastructure." },
  { name: "Layla Torres",    role: "Strategy & Client Services",  initials: "LT", color: "#D97706", bio: "Former management consultant. Translates client goals into scopes that engineering and design can execute without ambiguity." },
  { name: "Ben Adeyemi",     role: "Lead Engineer",               initials: "BA", color: "#DC2626", bio: "React, Next.js, and TypeScript specialist. Open-source contributor and Lighthouse score fanatic." },
  { name: "Chloe Whitmore",  role: "Senior Product Designer",     initials: "CW", color: "#0891B2", bio: "Human-centered design research and UI execution. Previously worked in fintech and healthcare product teams." },
];

const AboutPage = ({ navigate }) => {
  const isMobile = useIsMobile();
  return (
  <div style={{ paddingTop: "6rem" }}>

    {/* Header */}
    <section style={{ padding: isMobile ? "4rem 1.25rem 3rem" : "7rem 2rem 5rem", background: "var(--bg-primary)" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto" }}>
        <div style={{ maxWidth: 700 }}>
          <RuleLabel>About Rams</RuleLabel>
          <h1 className="display-xl" style={{ marginBottom: "1.5rem" }}>
            We build for the<br />long run.
          </h1>
          <p style={{ fontSize: "1.1rem", color: "var(--text-secondary)", lineHeight: 1.8, maxWidth: "58ch" }}>
            Rams was founded on a single premise: most digital agencies optimize for the sale, not the outcome. We do it differently — every engagement is structured around results that actually move your business.
          </p>
        </div>
      </div>
    </section>

    {/* Mission / Philosophy — two column editorial */}
    <section style={{ padding: isMobile ? "3rem 1.25rem 4rem" : "5rem 2rem 7rem", background: "var(--bg-secondary)", borderTop: "1px solid var(--border-color)" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? "2.5rem" : "5rem" }}>
        <div>
          <h2 className="display-md" style={{ marginBottom: "1.25rem" }}>The problem with agencies.</h2>
          <div className="prose">
            <p>Most agencies treat strategy, design, and development as separate services that happen to share a client. The handoffs between teams introduce translation errors, alignment debt, and scope that quietly inflates.</p>
            <p>By the time a product ships, it often doesn't resemble what was originally envisioned — and nobody quite knows how it got there.</p>
          </div>
        </div>
        <div>
          <h2 className="display-md" style={{ marginBottom: "1.25rem" }}>How Rams is different.</h2>
          <div className="prose">
            <p>Every Rams engagement runs as a unified team: strategy, design, and engineering in the same room, with a single person accountable for every deliverable.</p>
            <p>We don't hand off. We don't sub-contract. And we don't start the next sprint until the current one is genuinely resolved — not just signed off.</p>
          </div>
        </div>
      </div>
    </section>

    {/* Values */}
    <section style={{ padding: isMobile ? "4rem 1.25rem" : "7rem 2rem", background: "var(--bg-primary)" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto" }}>
        <SectionHead label="What we stand for" title="Principles we won't trade away." center
          subtitle="These aren't marketing copy. They're the standards we hold ourselves to on every engagement." />
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: "1.5rem" }}>
          {[
            { title: "Clarity over cleverness",    desc: "We write code and design interfaces that the next person can understand without a guided tour. Sophistication should be invisible." },
            { title: "Outcomes over deliverables",  desc: "A shipped feature nobody uses is not a success. We measure our work against your business metrics, not our internal checklists." },
            { title: "Honesty over comfort",        desc: "We tell you when a scope is too ambitious, a deadline is unrealistic, or a design decision will hurt conversion. You hired us to know this." },
            { title: "Speed without shortcuts",     desc: "Fast and right aren't opposites. Cutting corners on architecture creates technical debt that costs more to fix later than it saved." },
            { title: "Craft as a business decision", desc: "Polished design isn't vanity — it builds trust, reduces friction, and makes your product easier to sell. Quality is ROI." },
            { title: "Transparency by default",     desc: "Every project runs in a shared workspace. You see exactly what we're doing, how far along we are, and what's blocking us." },
          ].map(v => (
            <div key={v.title} className="card" style={{ padding: "1.75rem" }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--accent)", marginBottom: "1rem" }} />
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1rem", color: "var(--text-primary)", marginBottom: "0.6rem" }}>{v.title}</h3>
              <p style={{ fontSize: "0.87rem", color: "var(--text-secondary)", lineHeight: 1.75 }}>{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Team */}
    <section style={{ padding: isMobile ? "4rem 1.25rem 5rem" : "7rem 2rem 8rem", background: "var(--bg-secondary)", borderTop: "1px solid var(--border-color)" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto" }}>
        <SectionHead label="The team" title="The people behind the work."
          subtitle="A tight group of specialists who've worked at companies you know — and chose to do something better." />
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: "1.5rem" }}>
          {TEAM.map(member => (
            <div key={member.name} className="card" style={{ padding: "1.75rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: "1.25rem" }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: member.color + "18", display: "flex", alignItems: "center", justifyContent: "center", border: "1.5px solid " + member.color + "25", flexShrink: 0 }}>
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1rem", color: member.color }}>{member.initials}</span>
                </div>
                <div>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.95rem", color: "var(--text-primary)" }}>{member.name}</div>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: 2 }}>{member.role}</div>
                </div>
              </div>
              <p style={{ fontSize: "0.86rem", color: "var(--text-secondary)", lineHeight: 1.75 }}>{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section style={{ padding: isMobile ? "4rem 1.25rem" : "6rem 2rem", background: "var(--bg-primary)", borderTop: "1px solid var(--border-color)" }}>
      <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
        <h2 className="display-md" style={{ marginBottom: "1rem" }}>Want to work with us?</h2>
        <p style={{ color: "var(--text-secondary)", marginBottom: "2rem", lineHeight: 1.8 }}>
          We're selective about projects we take on — which means the ones we do, we give everything.
        </p>
        <Btn variant="primary" size="lg" icon={<ArrowRight size={15} />} onClick={() => navigate("contact")}>
          Start the conversation
        </Btn>
      </div>
    </section>
  </div>
  );
};

/* ============================================================
   6. SERVICES PAGE
   ============================================================ */

const SERVICES_FULL = [
  {
    icon: <Code2 size={22} />, title: "Web Development", color: "#1547E8",
    shortDesc: "Scalable applications with clean, maintainable architecture.",
    longDesc: "From marketing sites to complex SaaS platforms, we build performant, maintainable web applications using modern stacks. Every project runs at Lighthouse 90+ from day one.",
    features: ["React / Next.js frontend", "Node.js / Python backend", "PostgreSQL & MongoDB", "CI/CD pipelines", "TypeScript throughout", "80%+ test coverage"],
    deliverables: ["Production-ready codebase", "Architecture documentation", "CI/CD configuration", "Performance audit report"],
    timeline: "8–16 weeks", team: "3–5 specialists",
  },
  {
    icon: <Palette size={22} />, title: "UI/UX Design", color: "#6366F1",
    shortDesc: "Design systems grounded in research, built for conversion.",
    longDesc: "We build comprehensive design systems — not one-off screens. From user research to component libraries, every design decision is connected to a business outcome.",
    features: ["User research & testing", "Information architecture", "Component library", "Interactive prototypes", "Design tokens", "Accessibility compliance"],
    deliverables: ["Figma design system", "Interactive prototype", "Usability test report", "Developer handoff specs"],
    timeline: "4–8 weeks", team: "2–3 designers",
  },
  {
    icon: <BarChart3 size={22} />, title: "Growth & Analytics", color: "#059669",
    shortDesc: "Data-driven strategies that compound over time.",
    longDesc: "Technical SEO, conversion rate optimization, and analytics architecture that produces compounding returns. We build systems that keep working after the engagement ends.",
    features: ["Technical SEO audit", "Core Web Vitals optimization", "Conversion funnel analysis", "A/B testing infrastructure", "Analytics event taxonomy", "Monthly reporting"],
    deliverables: ["SEO audit & roadmap", "Analytics implementation", "CRO test plan", "Quarterly growth report"],
    timeline: "Ongoing retainer", team: "2 specialists",
  },
  {
    icon: <Megaphone size={22} />, title: "Digital Marketing", color: "#D97706",
    shortDesc: "Campaigns that build equity, not just clicks.",
    longDesc: "Paid search, content strategy, and email programs managed against real revenue targets — not vanity metrics.",
    features: ["Paid search management", "Content strategy", "Email lifecycle programs", "Social media strategy", "Campaign attribution", "Budget optimization"],
    deliverables: ["Campaign strategy doc", "Creative assets", "Attribution dashboard", "Monthly performance report"],
    timeline: "Ongoing retainer", team: "2–3 specialists",
  },
  {
    icon: <Globe size={22} />, title: "Brand Identity", color: "#DC2626",
    shortDesc: "Market positioning that builds defensible territory.",
    longDesc: "Brand strategy and visual identity for companies at inflection points — launching, rebranding, or repositioning. We make sure the positioning is sound before the logo is designed.",
    features: ["Brand strategy workshop", "Competitive positioning", "Visual identity system", "Brand guidelines", "Messaging framework", "Asset library"],
    deliverables: ["Brand strategy document", "Identity system (Figma)", "Brand guidelines PDF", "Asset library"],
    timeline: "3–6 weeks", team: "2 designers + strategist",
  },
  {
    icon: <Cpu size={22} />, title: "Tech Consulting", color: "#0891B2",
    shortDesc: "Architecture decisions that don't come back to haunt you.",
    longDesc: "Strategic technology advisory for companies at architectural crossroads. We help you make the right stack decisions before they become expensive to change.",
    features: ["Architecture review", "Stack selection", "Vendor evaluation", "Tech debt audit", "Team structure advice", "Build vs. buy analysis"],
    deliverables: ["Architecture decision record", "Vendor comparison matrix", "Technical roadmap", "Risk register"],
    timeline: "2–4 weeks", team: "1–2 senior architects",
  },
];

const ServicesPage = ({ navigate }) => {
  const isMobile = useIsMobile();
  return (
  <div style={{ paddingTop: "6rem" }}>
    <section style={{ padding: isMobile ? "4rem 1.25rem 3rem" : "7rem 2rem 5rem", background: "var(--bg-primary)" }}>
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        <RuleLabel>What we offer</RuleLabel>
        <h1 className="display-xl" style={{ marginBottom: "1.25rem" }}>
          Six ways we can help.
        </h1>
        <p style={{ fontSize: "1.1rem", color: "var(--text-secondary)", lineHeight: 1.8, maxWidth: "60ch" }}>
          Every service is built to work independently or in combination. Most engagements blend two or three disciplines — which is exactly why we keep them in the same team.
        </p>
      </div>
    </section>

    <section style={{ padding: isMobile ? "1.5rem 1.25rem 5rem" : "2rem 2rem 8rem", background: "var(--bg-primary)" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
        {SERVICES_FULL.map((svc, i) => (
          <div key={svc.title} className="card" style={{ padding: isMobile ? "1.5rem" : "2rem 2.25rem", cursor: "pointer" }}
            onClick={() => navigate("service-detail")}>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "2fr 1fr 1fr", gap: isMobile ? "1.25rem" : "2.5rem", alignItems: "start" }}>
              {/* Left */}
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: "1rem" }}>
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: svc.color + "15", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ color: svc.color }}>{svc.icon}</span>
                  </div>
                  <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.1rem", color: "var(--text-primary)" }}>{svc.title}</h3>
                </div>
                <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.75 }}>{svc.longDesc}</p>
              </div>
              {/* Features */}
              <div>
                <p style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "0.8rem" }}>Includes</p>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 6 }}>
                  {svc.features.slice(0, 4).map(f => (
                    <li key={f} style={{ display: "flex", alignItems: "center", gap: 7, fontSize: "0.84rem", color: "var(--text-secondary)" }}>
                      <Check size={12} style={{ color: svc.color, flexShrink: 0 }} /> {f}
                    </li>
                  ))}
                </ul>
              </div>
              {/* Meta */}
              <div style={{ display: "flex", flexDirection: isMobile ? "row" : "column", gap: isMobile ? "1.5rem" : 12, flexWrap: "wrap" }}>
                {[["Timeline", svc.timeline], ["Team", svc.team]].map(([k, v]) => (
                  <div key={k}>
                    <p style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 4 }}>{k}</p>
                    <p style={{ fontSize: "0.88rem", color: "var(--text-primary)", fontWeight: 600 }}>{v}</p>
                  </div>
                ))}
                <div style={{ display: "flex", alignItems: "center", gap: 6, color: svc.color, fontSize: "0.82rem", fontWeight: 600 }}>
                  View details <ArrowRight size={13} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>

    <section style={{ padding: isMobile ? "4rem 1.25rem" : "6rem 2rem", background: "var(--bg-secondary)", borderTop: "1px solid var(--border-color)" }}>
      <div style={{ maxWidth: 680, margin: "0 auto", textAlign: "center" }}>
        <h2 className="display-md" style={{ marginBottom: "1rem" }}>Not sure where to start?</h2>
        <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "2rem" }}>
          Book a free 30-minute call. We'll listen to what you're trying to accomplish and tell you honestly whether we're the right fit — and what approach we'd recommend.
        </p>
        <Btn variant="primary" size="lg" icon={<ArrowRight size={15} />} onClick={() => navigate("contact")}>
          Book a free consultation
        </Btn>
      </div>
    </section>
  </div>
  );
};

/* ── SERVICE DETAIL ── */
const ServiceDetailPage = ({ navigate }) => {
  const isMobile = useIsMobile();
  return (
  <div style={{ paddingTop: "6rem" }}>
    <section style={{ padding: isMobile ? "3rem 1.25rem 5rem" : "4rem 2rem 7rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <button onClick={() => navigate("services")}
          style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", fontSize: "0.84rem", marginBottom: "2rem", fontFamily: "var(--font-body)" }}>
          <ChevronLeft size={13} /> Back to Services
        </button>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "2fr 1fr", gap: isMobile ? "2rem" : "4rem" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: "1.5rem" }}>
              <div style={{ width: 52, height: 52, borderRadius: 14, background: "#1547E815", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Code2 size={22} color="#1547E8" />
              </div>
              <Badge color="blue">Web Development</Badge>
            </div>
            <h1 className="display-lg" style={{ marginBottom: "1.25rem" }}>
              Web development that performs at scale.
            </h1>
            <p style={{ fontSize: "1.05rem", color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "2.5rem" }}>
              We architect and build web applications with a relentless focus on performance, maintainability, and user experience. From MVPs to enterprise platforms — code your team will be proud to own.
            </p>
            <div className="prose">
              <h2>What we build</h2>
              <p>Our practice covers the full spectrum: marketing sites, SaaS platforms, internal tools, customer portals, and complex data-intensive applications. We specialize in React/Next.js, Node.js, Python, and PostgreSQL or MongoDB for persistence.</p>
              <h2>Our technical standards</h2>
              <p>Every project is built to production-grade standards from day one. TypeScript throughout, 80%+ test coverage, mandatory code review, automated CI/CD pipelines, and Lighthouse scores consistently above 90 across all four Core Web Vitals metrics.</p>
              <h2>How we integrate with your team</h2>
              <p>We work in your tools — Jira, Linear, Notion, Slack. Weekly sprint demos, a shared project wiki, and thorough documentation mean handoffs are seamless whether we're handing back to your internal team or transitioning to a maintenance retainer.</p>
            </div>
          </div>

          {/* Sidebar */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div className="card" style={{ padding: "1.5rem" }}>
              <h4 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.88rem", color: "var(--text-primary)", marginBottom: "1.1rem" }}>Service snapshot</h4>
              {[["Typical timeline", "8–16 weeks"], ["Team size", "3–5 specialists"], ["Methodology", "Agile / Sprint"], ["Post-launch support", "60 days included"]].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", paddingBottom: "0.65rem", marginBottom: "0.65rem", borderBottom: "1px solid var(--border-light)" }}>
                  <span style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>{k}</span>
                  <span style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--text-primary)" }}>{v}</span>
                </div>
              ))}
            </div>
            <div className="card" style={{ padding: "1.5rem" }}>
              <h4 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.88rem", color: "var(--text-primary)", marginBottom: "1rem" }}>Deliverables</h4>
              {["Production-ready codebase", "Architecture documentation", "CI/CD configuration", "Performance audit report", "Component library", "Handoff documentation"].map(d => (
                <div key={d} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.84rem", color: "var(--text-secondary)", marginBottom: 8 }}>
                  <FileCheck size={12} style={{ color: "var(--text-muted)", flexShrink: 0 }} /> {d}
                </div>
              ))}
            </div>
            <Btn variant="primary" fullWidth icon={<ArrowRight size={14} />} onClick={() => navigate("contact")}>
              Start this project
            </Btn>
          </div>
        </div>
      </div>
    </section>
  </div>
  );
};

const PORTFOLIO = [
  { id: 1, title: "Finova", category: "Web Application", industry: "FinTech",      color: "#1547E8",
    challenge: "Finova's analysts were managing billion-dollar portfolios from spreadsheets. Real-time risk visibility didn't exist.",
    solution: "We designed and built a custom analytics platform with live data visualization, AI-powered recommendations, and granular access controls.",
    outcome: "Portfolio managers reduced weekly reporting time by 14 hours. Risk incidents caught in real-time increased by 3×.",
    metrics: [{ v: "+214%", l: "Portfolio returns" }, { v: "14hrs", l: "Weekly time saved" }, { v: "3×", l: "Risk incident detection" }],
    tags: ["React", "TypeScript", "Python", "AWS"],
  },
  { id: 2, title: "MediConnect", category: "SaaS Platform", industry: "Healthcare", color: "#059669",
    challenge: "A network of 40+ clinics was running patient scheduling across 7 different software systems with no unified view.",
    solution: "We built a unified telemedicine and patient management platform with single-sign-on, real-time appointment slots, and automated follow-up workflows.",
    outcome: "Scheduling errors dropped 89%. Patient no-show rate fell 31% through automated reminders. Zero downtime in 18 months.",
    metrics: [{ v: "40+", l: "Clinics migrated" }, { v: "−89%", l: "Scheduling errors" }, { v: "99.99%", l: "Uptime" }],
    tags: ["Next.js", "Node.js", "PostgreSQL", "Twilio"],
  },
  { id: 3, title: "ShopPulse", category: "E-commerce", industry: "Retail",          color: "#D97706",
    challenge: "Legacy platform was losing customers at checkout. Mobile performance was poor; personalization didn't exist.",
    solution: "Full platform rebuild on Next.js with ML-powered product recommendations, one-click checkout, and aggressive performance optimization.",
    outcome: "Conversion rate up 34% in 60 days. Mobile LCP dropped from 7.2s to 1.4s. Revenue per visitor up $1.82.",
    metrics: [{ v: "+34%", l: "Conversion rate" }, { v: "1.4s", l: "Mobile LCP" }, { v: "$1.82", l: "Revenue/visitor gain" }],
    tags: ["Next.js", "Shopify API", "Vercel", "ML"],
  },
  { id: 4, title: "BuildTrack", category: "Mobile Application", industry: "Construction", color: "#7C3AED",
    challenge: "Construction project managers were losing an average of 6 hours per week to status update calls and manual reporting.",
    solution: "Cross-platform mobile app with real-time progress tracking, photo documentation, RFI management, and automated daily summaries.",
    outcome: "Status call time cut by 80%. Document retrieval from days to seconds. 12K+ daily active users within 6 months.",
    metrics: [{ v: "−80%", l: "Status call overhead" }, { v: "12K+", l: "Daily active users" }, { v: "4.8", l: "App store rating" }],
    tags: ["React Native", "TypeScript", "AWS S3", "Node.js"],
  },
  { id: 5, title: "LegalFlow", category: "Document Platform", industry: "Legal Tech", color: "#DC2626",
    challenge: "Contract review was consuming 40% of a law firm's billable hours. Manual document assembly was the main bottleneck.",
    solution: "Intelligent document automation platform with template management, clause library, e-signature integration, and matter tracking.",
    outcome: "Document assembly time reduced by 70%. Contract turnaround down from 5 days to 18 hours. Revenue per attorney up 22%.",
    metrics: [{ v: "−70%", l: "Assembly time" }, { v: "18hrs", l: "Contract turnaround" }, { v: "+22%", l: "Revenue/attorney" }],
    tags: ["React", "Python", "OpenAI", "DocuSign API"],
  },
  { id: 6, title: "EduSphere", category: "Learning Platform", industry: "EdTech",   color: "#0891B2",
    challenge: "A fast-growing online education company had outgrown its Moodle installation. Engagement and completion rates were poor.",
    solution: "Custom LMS with adaptive content delivery, progress tracking, peer collaboration tools, and instructor analytics dashboard.",
    outcome: "Course completion rate up from 24% to 61%. Instructor workload reduced 35% through automation. 120K+ students onboarded.",
    metrics: [{ v: "120K+", l: "Students onboarded" }, { v: "+155%", l: "Completion rate" }, { v: "−35%", l: "Instructor overhead" }],
    tags: ["Next.js", "Python", "PostgreSQL", "Redis"],
  },
];

const PortfolioPage = ({ navigate }) => {
  const [filter, setFilter] = useState("All");
  const isMobile = useIsMobile();
  const categories = ["All", "Web Application", "SaaS Platform", "E-commerce", "Mobile Application", "Document Platform", "Learning Platform"];
  const visible = filter === "All" ? PORTFOLIO : PORTFOLIO.filter(p => p.category === filter);

  return (
    <div style={{ paddingTop: "6rem" }}>
      <section style={{ padding: isMobile ? "4rem 1.25rem 2.5rem" : "7rem 2rem 4rem", background: "var(--bg-primary)" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto" }}>
          <div style={{ maxWidth: 680 }}>
            <RuleLabel>Our work</RuleLabel>
            <h1 className="display-xl" style={{ marginBottom: "1.25rem" }}>
              Case studies.
            </h1>
            <p style={{ fontSize: "1.1rem", color: "var(--text-secondary)", lineHeight: 1.8 }}>
              Every project here is backed by a real story: the challenge, what we built, and the measurable outcome it produced.
            </p>
          </div>
        </div>
      </section>

      {/* Filter chips */}
      <section style={{ padding: isMobile ? "0 1.25rem 2rem" : "0 2rem 3rem", background: "var(--bg-primary)" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", display: "flex", gap: 8, flexWrap: "wrap" }}>
          {categories.map(c => (
            <button key={c} className={`chip ${filter === c ? "active" : ""}`}
              onClick={() => setFilter(c)}>{c}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section style={{ padding: isMobile ? "0 1.25rem 5rem" : "0 2rem 8rem", background: "var(--bg-primary)" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)", gap: "1.5rem" }}>
          {visible.map(proj => (
            <div key={proj.id} className="card" style={{ padding: 0, overflow: "hidden", cursor: "pointer" }}
              onClick={() => navigate("portfolio-detail")}>
              {/* Mockup header */}
              <div style={{ padding: "2rem 2rem 1.5rem", background: proj.color + "0D", borderBottom: "1px solid var(--border-color)" }}>
                <div className="browser" style={{ maxWidth: "100%" }}>
                  <div className="browser-bar">
                    <span className="browser-dot" style={{ background: "#FF5F57" }} />
                    <span className="browser-dot" style={{ background: "#FFBC2E" }} />
                    <span className="browser-dot" style={{ background: "#28C840" }} />
                    <span className="browser-url">{proj.title.toLowerCase()}.app</span>
                  </div>
                  <div style={{ padding: "1.25rem", background: "var(--bg-tertiary)", minHeight: 110 }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                      <div style={{ height: 10, borderRadius: 5, background: proj.color + "35", width: "45%" }} />
                      <div style={{ height: 7, borderRadius: 4, background: "var(--border-color)", width: "72%" }} />
                      <div style={{ height: 7, borderRadius: 4, background: "var(--border-color)", width: "58%" }} />
                      <div style={{ marginTop: 10, display: "flex", gap: 6 }}>
                        {proj.metrics.map((m, i) => (
                          <div key={i} style={{ flex: 1, padding: "6px 8px", borderRadius: 6, background: i === 0 ? proj.color + "18" : "var(--border-color)" + "40", border: "1px solid " + (i === 0 ? proj.color + "28" : "var(--border-color)") }}>
                            <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "0.78rem", color: i === 0 ? proj.color : "var(--text-secondary)" }}>{m.v}</div>
                            <div style={{ fontSize: "0.65rem", color: "var(--text-muted)", marginTop: 1 }}>{m.l}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: "1.5rem 1.75rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.9rem" }}>
                  <div>
                    <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.25rem", letterSpacing: "-0.025em", color: "var(--text-primary)", marginBottom: 4 }}>{proj.title}</h3>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      <Badge color="blue">{proj.category}</Badge>
                      <Badge color="slate">{proj.industry}</Badge>
                    </div>
                  </div>
                  <ArrowUpRight size={18} style={{ color: "var(--text-muted)", flexShrink: 0, marginTop: 4 }} />
                </div>
                <p style={{ fontSize: "0.86rem", color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: "1rem" }}>{proj.challenge}</p>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {proj.tags.map(t => (
                    <span key={t} style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", padding: "2px 7px", borderRadius: 5, background: "var(--bg-tertiary)", color: "var(--text-muted)", border: "1px solid var(--border-color)" }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

/* ── PORTFOLIO DETAIL ── */
const PortfolioDetailPage = ({ navigate }) => {
  const proj = PORTFOLIO[0];
  const isMobile = useIsMobile();
  return (
    <div style={{ paddingTop: "6rem" }}>
      <section style={{ padding: isMobile ? "2.5rem 1.25rem 5rem" : "4rem 2rem 7rem" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <button onClick={() => navigate("portfolio")}
            style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", fontSize: "0.84rem", marginBottom: "2rem", fontFamily: "var(--font-body)" }}>
            <ChevronLeft size={13} /> Back to Portfolio
          </button>

          {/* Hero */}
          <div style={{ marginBottom: isMobile ? "2.5rem" : "4rem" }}>
            <div style={{ display: "flex", gap: 8, marginBottom: "1.25rem", flexWrap: "wrap" }}>
              <Badge color="blue">{proj.category}</Badge>
              <Badge color="slate">{proj.industry}</Badge>
            </div>
            <h1 className="display-xl" style={{ marginBottom: "1.25rem" }}>{proj.title}</h1>
            <p style={{ fontSize: "1.1rem", color: "var(--text-secondary)", lineHeight: 1.8, maxWidth: "65ch" }}>{proj.challenge}</p>
          </div>

          {/* Full mockup */}
          <div className="browser" style={{ marginBottom: isMobile ? "2.5rem" : "4rem" }}>
            <div className="browser-bar">
              <span className="browser-dot" style={{ background: "#FF5F57" }} />
              <span className="browser-dot" style={{ background: "#FFBC2E" }} />
              <span className="browser-dot" style={{ background: "#28C840" }} />
              <span className="browser-url">{proj.title.toLowerCase()}.app/dashboard</span>
            </div>
            <div style={{ padding: isMobile ? "1rem" : "2rem", background: "var(--bg-tertiary)", minHeight: isMobile ? 200 : 320 }}>
              <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "200px 1fr", gap: "1.25rem", height: "100%" }}>
                {!isMobile && (
                  <div style={{ background: "var(--bg-secondary)", borderRadius: 10, padding: "1rem", border: "1px solid var(--border-color)" }}>
                    {[0.7, 0.4, 0.55, 0.45, 0.6].map((w, i) => (
                      <div key={i} style={{ height: 24, marginBottom: 6, borderRadius: 5, background: i === 0 ? proj.color + "25" : "var(--border-color)", width: (w * 100) + "%" }} />
                    ))}
                  </div>
                )}
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  <div style={{ display: "flex", gap: isMobile ? "0.5rem" : "1rem" }}>
                    {proj.metrics.map((m, i) => (
                      <div key={i} style={{ flex: 1, padding: isMobile ? "0.65rem 0.5rem" : "1rem", background: i === 0 ? proj.color + "15" : "var(--bg-secondary)", borderRadius: 10, border: "1px solid " + (i === 0 ? proj.color + "25" : "var(--border-color)") }}>
                        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: isMobile ? "1rem" : "1.4rem", letterSpacing: "-0.03em", color: i === 0 ? proj.color : "var(--text-primary)" }}>{m.v}</div>
                        <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginTop: 4 }}>{m.l}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ flex: 1, background: "var(--bg-secondary)", borderRadius: 10, border: "1px solid var(--border-color)", padding: "1rem" }}>
                    <div style={{ height: 8, borderRadius: 4, background: "var(--border-color)", width: "55%", marginBottom: 8 }} />
                    <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: isMobile ? 50 : 80 }}>
                      {[0.4,0.6,0.45,0.8,0.55,0.9,0.7,0.85,0.6,0.95,0.75,1.0].map((h,i) => (
                        <div key={i} style={{ flex: 1, borderRadius: "3px 3px 0 0", background: proj.color + (i === 11 ? "FF" : "45"), height: (h * (isMobile ? 50 : 80)) + "px" }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Case study body */}
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "2fr 1fr", gap: isMobile ? "2rem" : "4rem" }}>
            <div>
              {[["The challenge", proj.challenge], ["What we built", proj.solution], ["The outcome", proj.outcome]].map(([heading, text]) => (
                <div key={heading} style={{ marginBottom: "2.5rem" }}>
                  <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.3rem", color: "var(--text-primary)", marginBottom: "0.85rem" }}>{heading}</h2>
                  <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, fontSize: "0.95rem" }}>{text}</p>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <div className="card" style={{ padding: "1.5rem" }}>
                <h4 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.88rem", marginBottom: "1rem", color: "var(--text-primary)" }}>Key results</h4>
                {proj.metrics.map(m => (
                  <div key={m.l} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "0.6rem", marginBottom: "0.6rem", borderBottom: "1px solid var(--border-light)" }}>
                    <span style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>{m.l}</span>
                    <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1rem", color: proj.color }}>{m.v}</span>
                  </div>
                ))}
              </div>
              <div className="card" style={{ padding: "1.5rem" }}>
                <h4 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.88rem", marginBottom: "1rem", color: "var(--text-primary)" }}>Tech stack</h4>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {proj.tags.map(t => (
                    <span key={t} style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", padding: "3px 8px", borderRadius: 5, background: "var(--bg-tertiary)", color: "var(--text-secondary)", border: "1px solid var(--border-color)" }}>{t}</span>
                  ))}
                </div>
              </div>
              <Btn variant="primary" fullWidth icon={<ArrowRight size={14} />} onClick={() => navigate("contact")}>
                Start a similar project
              </Btn>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================
   8. BLOG PAGE
   ============================================================ */

const BLOG_POSTS = [
  { id: 1, title: "Why your design system is slowing you down (and how to fix it)", category: "Design", readTime: "8 min", date: "Mar 12, 2025", excerpt: "Most design systems are built to look complete rather than to be used. Here's how to audit yours and ship work that actually scales.", featured: true, author: "Priya Nair" },
  { id: 2, title: "The case against the 'MVP mindset'",          category: "Strategy", readTime: "6 min", date: "Feb 28, 2025", excerpt: "Minimum viable products have become maximum viable excuses. What shipping thin actually costs you — and what to do instead.", featured: false, author: "Marcus Reid" },
  { id: 3, title: "Core Web Vitals in 2025: what actually moves the needle", category: "Engineering", readTime: "10 min", date: "Feb 14, 2025", excerpt: "After auditing 40+ production sites, we found three changes that consistently have the highest LCP impact. Most teams miss all three.", featured: false, author: "Daniel Cho" },
  { id: 4, title: "Pricing your agency work without apology",     category: "Business", readTime: "7 min", date: "Jan 30, 2025", excerpt: "The psychology of agency pricing — and why most firms underprice themselves into a race they can never win.", featured: false, author: "Layla Torres" },
  { id: 5, title: "What enterprise clients actually want from agencies", category: "Strategy", readTime: "9 min", date: "Jan 15, 2025", excerpt: "Six months of discovery calls with VP-level buyers at F500 companies revealed a consistent set of expectations. Here's what they told us.", featured: false, author: "Marcus Reid" },
  { id: 6, title: "The right way to hand off a design to engineering", category: "Design", readTime: "5 min", date: "Jan 3, 2025", excerpt: "Bad handoffs add weeks to timelines and introduce bugs no one intended. Here's the checklist we use on every project.", featured: false, author: "Chloe Whitmore" },
];

const BLOG_COLORS = { Design: "#6366F1", Strategy: "#1547E8", Engineering: "#059669", Business: "#D97706" };

const BlogPage = ({ navigate }) => {
  const [filter, setFilter] = useState("All");
  const isMobile = useIsMobile();
  const cats = ["All", "Design", "Strategy", "Engineering", "Business"];
  const visible = filter === "All" ? BLOG_POSTS : BLOG_POSTS.filter(p => p.category === filter);
  const featured = visible.find(p => p.featured);
  const rest = visible.filter(p => !p.featured);

  return (
    <div style={{ paddingTop: "6rem" }}>
      <section style={{ padding: isMobile ? "4rem 1.25rem 2.5rem" : "7rem 2rem 4rem", background: "var(--bg-primary)" }}>
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <RuleLabel>Insights</RuleLabel>
          <h1 className="display-xl" style={{ marginBottom: "1.25rem" }}>
            Ideas worth your time.
          </h1>
          <p style={{ fontSize: "1.1rem", color: "var(--text-secondary)", lineHeight: 1.8 }}>
            Practical thinking on design, engineering, and digital strategy from the people at Rams who do this work every day.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section style={{ padding: isMobile ? "0 1.25rem 2rem" : "0 2rem 2rem", background: "var(--bg-primary)" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", display: "flex", gap: 8, flexWrap: "wrap" }}>
          {cats.map(c => (
            <button key={c} className={`chip ${filter === c ? "active" : ""}`}
              onClick={() => setFilter(c)}>{c}
            </button>
          ))}
        </div>
      </section>

      {/* Featured */}
      {featured && (
        <section style={{ padding: isMobile ? "0 1.25rem 2rem" : "0 2rem 3rem", background: "var(--bg-primary)" }}>
          <div style={{ maxWidth: 1240, margin: "0 auto" }}>
            <div className="card" style={{ overflow: "hidden", cursor: "pointer", padding: 0 }}
              onClick={() => navigate("blog-detail")}>
              <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1.4fr" }}>
                {/* Left: visual */}
                {!isMobile && (
                  <div style={{ background: (BLOG_COLORS[featured.category] || "#1547E8") + "12", display: "flex", alignItems: "center", justifyContent: "center", minHeight: 300, padding: "3rem", borderRight: "1px solid var(--border-color)" }}>
                    <div style={{ textAlign: "center" }}>
                      <div style={{ width: 72, height: 72, borderRadius: 20, background: BLOG_COLORS[featured.category] + "25", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1rem" }}>
                        <Pen size={28} color={BLOG_COLORS[featured.category]} />
                      </div>
                      <Badge color={featured.category === "Design" ? "indigo" : "blue"}>{featured.category}</Badge>
                    </div>
                  </div>
                )}
                {/* Right: content */}
                <div style={{ padding: isMobile ? "1.5rem" : "2.5rem 2rem" }}>
                  <div style={{ display: "flex", gap: 8, marginBottom: "1.25rem", flexWrap: "wrap", alignItems: "center" }}>
                    <Badge color={featured.category === "Design" ? "indigo" : "blue"}>{featured.category}</Badge>
                    <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "flex", alignItems: "center", gap: 4 }}>
                      <Clock size={12} /> {featured.readTime} read
                    </span>
                    <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>— Featured</span>
                  </div>
                  <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: isMobile ? "1.3rem" : "1.6rem", letterSpacing: "-0.025em", color: "var(--text-primary)", marginBottom: "1rem", lineHeight: 1.2 }}>{featured.title}</h2>
                  <p style={{ fontSize: "0.92rem", color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "1.5rem" }}>{featured.excerpt}</p>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                    <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>By {featured.author} · {featured.date}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--accent)", fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "0.85rem" }}>
                      Read article <ArrowRight size={13} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Post grid */}
      <section style={{ padding: isMobile ? "0 1.25rem 5rem" : "0 2rem 8rem", background: "var(--bg-primary)" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: "1.5rem" }}>
          {rest.map(post => (
            <div key={post.id} className="card" style={{ padding: 0, overflow: "hidden", cursor: "pointer" }}
              onClick={() => navigate("blog-detail")}>
              <div style={{ height: 5, background: BLOG_COLORS[post.category] || "var(--accent)" }} />
              <div style={{ padding: "1.5rem 1.5rem 1.25rem" }}>
                <div style={{ display: "flex", gap: 6, marginBottom: "1rem", alignItems: "center" }}>
                  <Badge color={post.category === "Design" ? "indigo" : post.category === "Engineering" ? "green" : post.category === "Business" ? "orange" : "blue"}>{post.category}</Badge>
                  <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "flex", alignItems: "center", gap: 3 }}>
                    <Clock size={11} /> {post.readTime}
                  </span>
                </div>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1rem", color: "var(--text-primary)", marginBottom: "0.7rem", lineHeight: 1.4, letterSpacing: "-0.015em" }}>{post.title}</h3>
                <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: "1.25rem" }}>{post.excerpt}</p>
                <div style={{ borderTop: "1px solid var(--border-light)", paddingTop: "1rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "0.76rem", color: "var(--text-muted)" }}>{post.date}</span>
                  <span style={{ fontSize: "0.76rem", color: "var(--text-muted)" }}>{post.author}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

/* ── BLOG DETAIL ── */
const BlogDetailPage = ({ navigate }) => {
  const post = BLOG_POSTS[0];
  const isMobile = useIsMobile();
  return (
    <div style={{ paddingTop: "6rem" }}>
      <section style={{ padding: isMobile ? "2.5rem 1.25rem 5rem" : "4rem 2rem 7rem" }}>
        <div style={{ maxWidth: 780, margin: "0 auto" }}>
          <button onClick={() => navigate("blog")}
            style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", fontSize: "0.84rem", marginBottom: "2rem", fontFamily: "var(--font-body)" }}>
            <ChevronLeft size={13} /> Back to Blog
          </button>
          <div style={{ display: "flex", gap: 10, marginBottom: "1.5rem", alignItems: "center" }}>
            <Badge color="indigo">{post.category}</Badge>
            <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{post.readTime} read</span>
            <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>·</span>
            <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{post.date}</span>
          </div>
          <h1 className="display-lg" style={{ marginBottom: "1.5rem" }}>{post.title}</h1>
          <div style={{ display: "flex", alignItems: "center", gap: 12, paddingBottom: "2.5rem", borderBottom: "1px solid var(--border-color)", marginBottom: "2.5rem" }}>
            <div style={{ width: 38, height: 38, borderRadius: "50%", background: "var(--accent-light)", display: "flex", alignItems: "center", justifyContent: "center", border: "1.5px solid rgba(21,71,232,0.2)" }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "0.78rem", color: "var(--accent)" }}>PN</span>
            </div>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "0.88rem", color: "var(--text-primary)" }}>{post.author}</div>
              <div style={{ fontSize: "0.76rem", color: "var(--text-muted)" }}>Design Director at Rams</div>
            </div>
          </div>
          <div className="prose">
            <p>{post.excerpt}</p>
            <h2>The root cause</h2>
            <p>Most design systems are authored by designers for designers — which means they're optimized for Figma, not for the engineers who actually have to implement them. The token structure makes sense in theory; in practice, nobody can find anything, and the component spec hasn't been updated since last quarter.</p>
            <p>The result: engineers implement one-off components instead of using the system. Design diverges from production. The design system becomes a museum piece rather than a working tool.</p>
            <h2>What to audit first</h2>
            <p>Before adding anything new to your system, do a usage audit. Which components are actually being used in production versus which ones exist in Figma? More often than not, 40% of your documented components have no implementation counterpart. That's debt masquerading as documentation.</p>
            <blockquote>A design system that isn't used isn't a system — it's a style guide with ambitions.</blockquote>
            <h2>The one change that unlocks everything</h2>
            <p>Move ownership of the design system to a cross-functional team, not a single discipline. Give one engineer and one designer joint accountability for its health. Schedule a monthly sync specifically to identify divergences. Make the system's changelog as prominent as your product changelog.</p>
            <p>None of this requires a new tool or a full rebuild. It requires a decision about who owns the problem and what "healthy" looks like.</p>
          </div>
          <div style={{ borderTop: "1px solid var(--border-color)", marginTop: "3rem", paddingTop: "2.5rem", textAlign: "center" }}>
            <p style={{ color: "var(--text-secondary)", marginBottom: "1.5rem", fontSize: "0.92rem" }}>Found this useful? We write about design and engineering every two weeks.</p>
            <Btn variant="primary" onClick={() => navigate("blog")}>Read more articles</Btn>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================
   9. CONTACT PAGE
   ============================================================ */

const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", company: "", budget: "", message: "" });
  const [sent, setSent] = useState(false);
  const isMobile = useIsMobile();
  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = e => { e.preventDefault(); setSent(true); };

  return (
    <div style={{ paddingTop: "6rem" }}>
      <section style={{ padding: isMobile ? "4rem 1.25rem 5rem" : "7rem 2rem 8rem", background: "var(--bg-primary)" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1.6fr", gap: isMobile ? "2.5rem" : "5rem", alignItems: "start" }}>
          {/* Left info */}
          <div style={{ position: isMobile ? "static" : "sticky", top: "8rem" }}>
            <RuleLabel>Get in touch</RuleLabel>
            <h1 className="display-lg" style={{ marginBottom: "1.25rem" }}>
              Tell us what you're building.
            </h1>
            <p style={{ fontSize: "1rem", color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "2.5rem" }}>
              We reply to every serious inquiry within one business day. If your timeline is urgent, say so — we'll prioritize accordingly.
            </p>
            {[
              { icon: <Mail size={16} />,    label: "Email",     value: "hello@ramsagency.com" },
              { icon: <Phone size={16} />,   label: "Phone",     value: "+1 (415) 555-0190" },
              { icon: <MapPin size={16} />,  label: "Office",    value: "548 Market St, San Francisco, CA" },
              { icon: <Clock size={16} />,   label: "Hours",     value: "Mon–Fri, 9am–6pm PT" },
            ].map(item => (
              <div key={item.label} style={{ display: "flex", gap: 14, marginBottom: "1.25rem" }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: "var(--accent-light)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span style={{ color: "var(--accent)" }}>{item.icon}</span>
                </div>
                <div>
                  <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--text-muted)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 2 }}>{item.label}</div>
                  <div style={{ fontSize: "0.88rem", color: "var(--text-primary)", fontWeight: 500 }}>{item.value}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          {sent ? (
            <div style={{ background: "var(--bg-secondary)", border: "1px solid var(--border-color)", borderRadius: 20, padding: "4rem", textAlign: "center" }}>
              <div style={{ width: 64, height: 64, borderRadius: "50%", background: "var(--accent-light)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem" }}>
                <Check size={28} color="var(--accent)" />
              </div>
              <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.6rem", marginBottom: "0.85rem" }}>Message received.</h2>
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, maxWidth: "44ch", margin: "0 auto" }}>
                We'll review your project details and respond within one business day. If it's urgent, call us directly.
              </p>
            </div>
          ) : (
            <div style={{ background: "var(--bg-secondary)", border: "1px solid var(--border-color)", borderRadius: 20, padding: "2.5rem" }}>
              <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: "1.25rem" }}>
                  {[["name", "Name", "Your full name"], ["email", "Email", "your@company.com"]].map(([n, l, p]) => (
                    <div key={n}>
                      <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "0.45rem", fontFamily: "var(--font-display)" }}>{l}</label>
                      <input type={n === "email" ? "email" : "text"} name={n} className="field" placeholder={p}
                        value={form[n]} onChange={handle} required />
                    </div>
                  ))}
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "0.45rem", fontFamily: "var(--font-display)" }}>Company</label>
                  <input type="text" name="company" className="field" placeholder="Your company name" value={form.company} onChange={handle} />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "0.45rem", fontFamily: "var(--font-display)" }}>Approximate budget</label>
                  <select name="budget" className="field" value={form.budget} onChange={handle}>
                    <option value="">Select a range</option>
                    <option>Under $5,000</option>
                    <option>$5,000 – $15,000</option>
                    <option>$15,000 – $40,000</option>
                    <option>$40,000 – $100,000</option>
                    <option>$100,000+</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "0.45rem", fontFamily: "var(--font-display)" }}>Tell us about your project</label>
                  <textarea name="message" className="field" rows={5} placeholder="What are you trying to build? What's the timeline? What have you tried so far?"
                    value={form.message} onChange={handle} required style={{ resize: "vertical" }} />
                </div>
                <Btn variant="primary" size="lg" icon={<Send size={14} />}>
                  Send message
                </Btn>
                <p style={{ fontSize: "0.76rem", color: "var(--text-muted)", textAlign: "center" }}>
                  We respond within 1 business day. Your details are never shared.
                </p>
              </form>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

/* ============================================================
   10. PRICING PAGE
   ============================================================ */

const PLANS = [
  {
    name: "Foundation",
    price: "4,900",
    period: "project",
    desc: "For startups and small businesses that need a strong digital foundation without overengineering.",
    features: [
      "Marketing site or landing page",
      "Mobile-responsive design",
      "Performance optimization",
      "Basic SEO configuration",
      "Contact & form integrations",
      "2 rounds of revisions",
      "30-day post-launch support",
    ],
    cta: "Start this project",
    accent: false,
  },
  {
    name: "Professional",
    price: "12,900",
    period: "project",
    desc: "For growing companies that need a full-featured product built to production standards.",
    features: [
      "Up to 15-page web application",
      "Custom UI/UX design system",
      "CMS or headless CMS integration",
      "Performance & Core Web Vitals",
      "SEO & analytics implementation",
      "3rd-party API integrations",
      "4 rounds of revisions",
      "60-day post-launch support",
    ],
    cta: "Start this project",
    accent: true,
    badge: "Most popular",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "engagement",
    desc: "For organizations requiring a strategic partner across the full product lifecycle.",
    features: [
      "Full product development lifecycle",
      "Dedicated project manager",
      "Team augmentation available",
      "Security & compliance review",
      "CI/CD pipeline setup",
      "Quarterly strategy sessions",
      "Priority SLA support",
      "Unlimited revisions",
    ],
    cta: "Talk to us",
    accent: false,
  },
];

const PricingPage = ({ navigate }) => {
  const isMobile = useIsMobile();
  return (
  <div style={{ paddingTop: "6rem" }}>
    <section style={{ padding: isMobile ? "4rem 1.25rem 3rem" : "7rem 2rem 5rem", background: "var(--bg-primary)" }}>
      <div style={{ maxWidth: 680, margin: "0 auto", textAlign: "center" }}>
        <RuleLabel>Pricing</RuleLabel>
        <h1 className="display-xl" style={{ marginBottom: "1.25rem" }}>Transparent. Fixed. No surprises.</h1>
        <p style={{ fontSize: "1.1rem", color: "var(--text-secondary)", lineHeight: 1.8 }}>
          Every project starts with a paid discovery sprint that produces a detailed scope and fixed-price proposal. You always know what you're getting before the engagement begins.
        </p>
      </div>
    </section>

    <section style={{ padding: isMobile ? "1.5rem 1.25rem 4rem" : "2rem 2rem 7rem", background: "var(--bg-primary)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: "1.5rem", alignItems: "start" }}>
        {PLANS.map(plan => (
          <div key={plan.name}
            style={{
              background: plan.accent ? "var(--accent)" : "var(--bg-secondary)",
              border: plan.accent ? "none" : "1px solid var(--border-color)",
              borderRadius: 20,
              padding: "2rem",
              boxShadow: plan.accent ? "0 16px 48px rgba(21,71,232,0.30)" : "var(--shadow-sm)",
              position: "relative",
            }}>
            {plan.badge && (
              <div style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", background: "#fff", color: "var(--accent)", fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", padding: "4px 12px", borderRadius: 999, border: "1.5px solid rgba(21,71,232,0.25)", whiteSpace: "nowrap" }}>
                {plan.badge}
              </div>
            )}
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1rem", marginBottom: "0.6rem", color: plan.accent ? "#fff" : "var(--text-primary)" }}>{plan.name}</h3>
            <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: "0.5rem" }}>
              {plan.price !== "Custom" && <span style={{ fontFamily: "var(--font-display)", fontWeight: 400, fontSize: "1.1rem", color: plan.accent ? "rgba(255,255,255,0.7)" : "var(--text-muted)" }}>$</span>}
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "2.4rem", letterSpacing: "-0.04em", color: plan.accent ? "#fff" : "var(--text-primary)" }}>{plan.price}</span>
              <span style={{ fontSize: "0.82rem", color: plan.accent ? "rgba(255,255,255,0.6)" : "var(--text-muted)" }}>/ {plan.period}</span>
            </div>
            <p style={{ fontSize: "0.85rem", lineHeight: 1.7, marginBottom: "1.5rem", color: plan.accent ? "rgba(255,255,255,0.75)" : "var(--text-secondary)" }}>{plan.desc}</p>

            <Divider />

            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10, margin: "1.25rem 0 1.75rem" }}>
              {plan.features.map(f => (
                <li key={f} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: "0.86rem", color: plan.accent ? "rgba(255,255,255,0.85)" : "var(--text-secondary)" }}>
                  <Check size={14} style={{ color: plan.accent ? "#fff" : "var(--accent)", flexShrink: 0, marginTop: 2 }} />
                  {f}
                </li>
              ))}
            </ul>

            <button onClick={() => navigate("contact")}
              style={{
                width: "100%", padding: "0.75rem", borderRadius: 12,
                background: plan.accent ? "#fff" : "var(--accent)",
                color: plan.accent ? "var(--accent)" : "#fff",
                border: "none", cursor: "pointer",
                fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.9rem",
                transition: "all 0.2s",
              }}>
              {plan.cta}
            </button>
          </div>
        ))}
      </div>
    </section>

    {/* Comparison table */}
    <section style={{ padding: isMobile ? "0 1.25rem 5rem" : "0 2rem 8rem", background: "var(--bg-primary)" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <h2 className="display-md" style={{ textAlign: "center", marginBottom: "2.5rem" }}>What's included in each plan</h2>
        <div style={{ overflowX: "auto", WebkitOverflowScrolling: "touch" }}>
          <div style={{ border: "1px solid var(--border-color)", borderRadius: 16, overflow: "hidden", minWidth: isMobile ? 540 : "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "var(--font-body)" }}>
              <thead>
                <tr style={{ background: "var(--bg-tertiary)" }}>
                  <th style={{ padding: "1rem 1.25rem", textAlign: "left", fontSize: "0.82rem", fontWeight: 700, color: "var(--text-primary)", borderBottom: "1px solid var(--border-color)" }}>Feature</th>
                  {PLANS.map(p => (
                    <th key={p.name} style={{ padding: "1rem 1.25rem", textAlign: "center", fontSize: "0.82rem", fontWeight: 700, color: p.accent ? "var(--accent)" : "var(--text-primary)", borderBottom: "1px solid var(--border-color)" }}>{p.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Custom UI/UX Design",       true, true, true],
                  ["Mobile-responsive",          true, true, true],
                  ["SEO configuration",          "Basic", "Full", "Full"],
                  ["CMS integration",            false, true, true],
                  ["API integrations",           false, true, true],
                  ["Revision rounds",            "2", "4", "Unlimited"],
                  ["Post-launch support",        "30 days", "60 days", "SLA-backed"],
                  ["Dedicated project manager",  false, false, true],
                  ["Quarterly strategy session", false, false, true],
                ].map(([label, ...vals], i) => (
                  <tr key={label} style={{ background: i % 2 === 0 ? "var(--bg-secondary)" : "var(--bg-primary)" }}>
                    <td style={{ padding: "0.85rem 1.25rem", fontSize: "0.86rem", color: "var(--text-secondary)", borderBottom: "1px solid var(--border-light)" }}>{label}</td>
                    {vals.map((v, j) => (
                      <td key={j} style={{ padding: "0.85rem 1.25rem", textAlign: "center", fontSize: "0.84rem", color: "var(--text-secondary)", borderBottom: "1px solid var(--border-light)" }}>
                        {v === true ? <Check size={15} style={{ color: "var(--accent)", margin: "0 auto" }} />
                         : v === false ? <span style={{ color: "var(--border-color)", fontSize: "1.1rem" }}>—</span>
                         : <span style={{ fontWeight: 600, color: "var(--text-primary)" }}>{v}</span>}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  </div>
  );
};

/* ============================================================
   11. LEGAL PAGES
   ============================================================ */

const PrivacyPage = ({ navigate }) => (
  <div style={{ paddingTop: "6rem" }}>
    <section style={{ padding: "4rem 2rem 7rem" }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <button onClick={() => navigate("home")}
          style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", fontSize: "0.84rem", marginBottom: "2rem", fontFamily: "var(--font-body)" }}>
          <ChevronLeft size={13} /> Back to Home
        </button>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: "1.75rem" }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: "var(--accent-light)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Lock size={20} color="var(--accent)" />
          </div>
          <div>
            <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.8rem", letterSpacing: "-0.025em" }}>Privacy Policy</h1>
            <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: 2 }}>Last updated: January 1, 2025</p>
          </div>
        </div>
        <div className="prose">
          <p>Rams Agency is committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website or engage our services.</p>
          <h2>Information we collect</h2>
          <p>We may collect information you voluntarily provide when contacting us, submitting a project brief, or subscribing to our newsletter — including your name, email, company name, and project details. We also automatically collect certain technical data such as your IP address, browser type, and pages visited for analytics purposes.</p>
          <h2>How we use your information</h2>
          <p>We use collected information to respond to inquiries, deliver services, send communications you've opted into, improve our website, and comply with legal obligations. We do not use your data for advertising or sell it to third parties.</p>
          <h2>Data sharing</h2>
          <p>We do not sell, trade, or rent personal information to third parties. We may share data with trusted service providers who assist in delivering our services, under strict confidentiality agreements.</p>
          <h2>Data retention</h2>
          <p>We retain personal data only as long as necessary for the purposes outlined here or as required by law. Project-related data is retained for seven years following project completion.</p>
          <h2>Your rights</h2>
          <p>Depending on your jurisdiction, you may have the right to access, correct, delete, or port your personal data. Contact us at privacy@ramsagency.com to exercise these rights.</p>
          <h2>Contact</h2>
          <p>Questions about this policy? Reach our data protection team at privacy@ramsagency.com or at 548 Market St, San Francisco, CA 94104.</p>
        </div>
      </div>
    </section>
  </div>
);

const TermsPage = ({ navigate }) => (
  <div style={{ paddingTop: "6rem" }}>
    <section style={{ padding: "4rem 2rem 7rem" }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <button onClick={() => navigate("home")}
          style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", fontSize: "0.84rem", marginBottom: "2rem", fontFamily: "var(--font-body)" }}>
          <ChevronLeft size={13} /> Back to Home
        </button>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: "1.75rem" }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: "var(--accent-light)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <FileText size={20} color="var(--accent)" />
          </div>
          <div>
            <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.8rem", letterSpacing: "-0.025em" }}>Terms of Service</h1>
            <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: 2 }}>Last updated: January 1, 2025</p>
          </div>
        </div>
        <div className="prose">
          <p>These Terms govern your use of Rams Agency's website and services. By engaging our services or accessing our website, you agree to be bound by these Terms.</p>
          <h2>Services</h2>
          <p>Rams Agency provides digital design, web development, marketing, and consulting services as described in individual project proposals and statements of work. Specific deliverables, timelines, and fees are defined in a written proposal signed by both parties.</p>
          <h2>Payment terms</h2>
          <p>Invoices are due within 30 days of issuance unless otherwise stated. Fixed-price projects are billed 50% at kickoff and 50% at delivery. Retainer agreements are billed monthly in advance.</p>
          <h2>Intellectual property</h2>
          <p>Upon receipt of full payment, Rams Agency assigns all IP rights in the work product to the client. We retain the right to display completed work in our portfolio unless explicitly restricted in writing.</p>
          <h2>Confidentiality</h2>
          <p>Both parties agree to maintain the confidentiality of proprietary information shared during any engagement. We sign mutual NDAs on request prior to sensitive project discussions.</p>
          <h2>Limitation of liability</h2>
          <p>Rams Agency's aggregate liability for any engagement is limited to the total fees paid in the 12 months preceding the claim.</p>
          <h2>Governing law</h2>
          <p>These Terms are governed by California law. Disputes shall be resolved through binding arbitration in San Francisco, California.</p>
        </div>
      </div>
    </section>
  </div>
);

/* ============================================================
   12. 404 PAGE
   ============================================================ */

const NotFoundPage = ({ navigate }) => (
  <div style={{ paddingTop: "6rem", minHeight: "70vh", display: "flex", alignItems: "center" }}>
    <div style={{ maxWidth: 560, margin: "0 auto", textAlign: "center", padding: "4rem 2rem" }}>
      <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "7rem", lineHeight: 1, color: "var(--border-color)", marginBottom: "1.5rem", letterSpacing: "-0.05em" }}>404</div>
      <div style={{ width: 48, height: 3, background: "var(--accent)", borderRadius: 2, margin: "0 auto 1.5rem" }} />
      <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.7rem", marginBottom: "1rem", letterSpacing: "-0.025em" }}>Page not found</h1>
      <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "2.5rem", fontSize: "0.95rem" }}>
        This page doesn't exist or may have moved. Let's get you somewhere useful.
      </p>
      <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
        <Btn variant="primary" icon={<ArrowRight size={14} />} onClick={() => navigate("home")}>Back to Home</Btn>
        <Btn variant="secondary" onClick={() => navigate("contact")}>Contact Us</Btn>
      </div>
    </div>
  </div>
);

/* ============================================================
   13. APP ROUTER
   ============================================================ */

export default function RamsAgency() {
  const [page, setPage]       = useState("home");
  const [darkMode, setDark]   = useState(false);
  const topRef                = useRef(null);

  const navigate = useCallback(p => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (topRef.current) topRef.current.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const renderPage = () => {
    switch (page) {
      case "home":             return <HomePage            navigate={navigate} />;
      case "about":            return <AboutPage           navigate={navigate} />;
      case "services":         return <ServicesPage        navigate={navigate} />;
      case "service-detail":   return <ServiceDetailPage   navigate={navigate} />;
      case "portfolio":        return <PortfolioPage       navigate={navigate} />;
      case "portfolio-detail": return <PortfolioDetailPage navigate={navigate} />;
      case "blog":             return <BlogPage            navigate={navigate} />;
      case "blog-detail":      return <BlogDetailPage      navigate={navigate} />;
      case "contact":          return <ContactPage />;
      case "pricing":          return <PricingPage         navigate={navigate} />;
      case "privacy":          return <PrivacyPage         navigate={navigate} />;
      case "terms":            return <TermsPage           navigate={navigate} />;
      default:                 return <NotFoundPage        navigate={navigate} />;
    }
  };

  return (
    <>
      <style>{injectStyles()}</style>
      <div data-theme={darkMode ? "dark" : "light"} ref={topRef}
        style={{ minHeight: "100vh", background: "var(--bg-primary)", color: "var(--text-primary)", transition: "background 0.35s, color 0.35s" }}>
        <Navbar navigate={navigate} currentPage={page} darkMode={darkMode} toggleDark={() => setDark(d => !d)} />
        <main style={{ minHeight: "calc(100vh - 70px)" }}>
          {renderPage()}
        </main>
        <Footer navigate={navigate} />
      </div>
    </>
  );
}
