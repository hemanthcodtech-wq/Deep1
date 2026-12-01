import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Building2,
  ChevronDown,
  ChevronRight,
  Clock,
  Factory,
  HeartPulse,
  Home,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  X,
} from 'lucide-react';
import logoImg from '../../assets/logo.png';
import { BUSINESS_CONFIG } from '../../config/business';
import { useReducedMotionPref } from '../../hooks/useMediaQuery';

const SERVICE_MENU_ITEMS = [
  {
    title: 'Residential Cleaning',
    desc: '1–4 BHK flats, houses & villas',
    to: '/services/residential',
    icon: Home,
    badge: '5 Scopes',
  },
  {
    title: 'Commercial Cleaning',
    desc: 'Offices, cafes, schools & hostels',
    to: '/services/commercial',
    icon: Building2,
    badge: '11 Scopes',
  },
  {
    title: 'Industrial Cleaning',
    desc: 'Factories, warehouses & godowns',
    to: '/services/industrial',
    icon: Factory,
    badge: '4 Scopes',
  },
  {
    title: 'Healthcare Cleaning',
    desc: 'Hospitals, clinics & labs',
    to: '/services/healthcare',
    icon: HeartPulse,
    badge: '4 Scopes',
  },
];

const NAV_LINKS = [
  { label: 'Home', to: '/', icon: Home },
  { label: 'About Us', to: '/about-us', icon: Info },
  { label: 'Blog', to: '/blog', icon: BookOpen },
  { label: 'Contact Us', to: '/contact-us', icon: Mail },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const prefersReduced = useReducedMotionPref();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const dropdownRef = useRef(null);
  const mobileDrawerRef = useRef(null);
  const mobileToggleRef = useRef(null);

  const isServicesActive = pathname.startsWith('/services');

  // Scroll listener for compact header (rAF-throttled)
  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const isScrolled = window.scrollY > 24;
      setScrolled((prev) => (prev === isScrolled ? prev : isScrolled));
    };
    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    update();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-close menus on browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      setServicesOpen(false);
      setMobileOpen(false);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Outside click and Escape key for dropdown & mobile drawer
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        if (mobileOpen) {
          setMobileOpen(false);
          mobileToggleRef.current?.focus();
        }
      }
    };

    const onMouseDown = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onMouseDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onMouseDown);
    };
  }, [mobileOpen]);

  // Lock background scrolling when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      if (window.__dccLenis) window.__dccLenis.stop();
    } else {
      document.body.style.overflow = '';
      if (window.__dccLenis) window.__dccLenis.start();
    }
    return () => {
      document.body.style.overflow = '';
      if (window.__dccLenis) window.__dccLenis.start();
    };
  }, [mobileOpen]);

  const { phoneHref, whatsappHref, isWhatsappConfirmed, phoneDisplay, businessHours } =
    BUSINESS_CONFIG.contact;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 w-full transition-shadow duration-300 ${
          scrolled
            ? 'bg-white shadow-[0_10px_32px_rgba(7,59,120,0.09)] lg:bg-white/95 lg:backdrop-blur-md'
            : 'border-b border-[#E2E8F0] bg-white'
        }`}
      >
        {/* Top Info Bar (Desktop) */}
        <div
          className={`hidden border-b border-white/10 bg-[#082544] text-xs text-white/85 transition-all duration-300 lg:block ${
            scrolled
              ? 'max-h-0 overflow-hidden border-b-0 py-0 opacity-0'
              : 'max-h-12 py-2 opacity-100'
          }`}
        >
          <div className="container-custom flex items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-5">
              <a
                href={phoneHref}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#48A923]"
              >
                <Phone className="h-3.5 w-3.5 text-[#48A923]" aria-hidden="true" />
                <span>{phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${BUSINESS_CONFIG.contact.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#48A923]"
              >
                <Mail className="h-3.5 w-3.5 text-[#48A923]" aria-hidden="true" />
                <span>{BUSINESS_CONFIG.contact.email}</span>
              </a>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#48A923]" aria-hidden="true" />
                <span>{businessHours}</span>
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5 text-white/80">
                <MapPin className="h-3.5 w-3.5 text-[#48A923]" aria-hidden="true" />
                <span>{BUSINESS_CONFIG.contact.serviceLocation}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Main Navigation Row */}
        <div className="container-custom">
          <div
            className={`flex items-center justify-between gap-4 transition-[height] duration-300 ${
              scrolled ? 'h-[68px] lg:h-[74px]' : 'h-[78px] lg:h-[88px]'
            }`}
          >
            {/* Logo */}
            <Link
              to="/"
              className="flex shrink-0 items-center rounded-lg focus-visible:outline-2 focus-visible:outline-[#005DB5]"
              aria-label="DeepCleaningCare Home"
            >
              <img
                src={logoImg}
                alt="DeepCleaningCare logo"
                className={`w-auto object-contain transition-[height] duration-300 ${
                  scrolled ? 'h-10 sm:h-12' : 'h-12 sm:h-14 lg:h-16'
                }`}
                width="260"
                height="64"
              />
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `relative rounded-xl px-4 py-2 text-[15px] font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#EDF6FF]/75 text-[#073B78]'
                      : 'text-[#142438] hover:bg-[#F7FAFC] hover:text-[#005DB5]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>Home</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-line"
                        className="absolute inset-x-4 bottom-0.5 h-0.5 rounded-full bg-[#48A923]"
                      />
                    )}
                  </>
                )}
              </NavLink>

              {/* Services Mega Dropdown */}
              <div
                ref={dropdownRef}
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                  onClick={() => setServicesOpen((prev) => !prev)}
                  className={`relative inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-[15px] font-semibold transition-colors ${
                    isServicesActive || servicesOpen
                      ? 'bg-[#EDF6FF]/75 text-[#073B78]'
                      : 'text-[#142438] hover:bg-[#F7FAFC] hover:text-[#005DB5]'
                  }`}
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      servicesOpen ? 'rotate-180 text-[#005DB5]' : ''
                    }`}
                    aria-hidden="true"
                  />
                  {isServicesActive && (
                    <motion.span
                      layoutId="nav-active-line"
                      className="absolute inset-x-4 bottom-0.5 h-0.5 rounded-full bg-[#48A923]"
                    />
                  )}
                </button>

                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      initial={
                        prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={
                        prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }
                      }
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute left-1/2 top-full mt-2 w-[540px] -translate-x-1/2 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_24px_60px_rgba(8,37,68,0.16)]"
                    >
                      <div className="h-1 w-full bg-gradient-to-r from-[#073B78] via-[#005DB5] to-[#48A923]" />
                      <div className="p-4">
                        <div className="mb-3 flex items-center justify-between px-1">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                            Deep Cleaning Sectors
                          </span>
                          <span className="rounded-md bg-[#EAF7E3] px-2 py-0.5 text-[11px] font-semibold text-[#2A6F11]">
                            24 Service Scopes
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2.5">
                          {SERVICE_MENU_ITEMS.map((item, idx) => {
                            const Icon = item.icon;
                            return (
                              <motion.div
                                key={item.to}
                                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.04 }}
                              >
                                <Link
                                  to={item.to}
                                  onClick={() => setServicesOpen(false)}
                                  className="group flex h-full items-start gap-3 rounded-xl border border-transparent bg-[#F7FAFC]/70 p-3 transition-all hover:border-[#005DB5]/25 hover:bg-[#EDF6FF]"
                                >
                                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#005DB5] shadow-2xs ring-1 ring-[#E2E8F0] transition-colors group-hover:bg-[#073B78] group-hover:text-white group-hover:ring-[#073B78]">
                                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                                  </span>
                                  <div className="min-w-0 flex-1">
                                    <div className="flex items-center justify-between gap-1">
                                      <span className="text-sm font-bold text-[#142438] group-hover:text-[#073B78]">
                                        {item.title}
                                      </span>
                                    </div>
                                    <p className="mt-0.5 text-xs text-[#64748B]">{item.desc}</p>
                                    <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#005DB5]">
                                      <span>{item.badge}</span>
                                      <ChevronRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                                    </span>
                                  </div>
                                </Link>
                              </motion.div>
                            );
                          })}
                        </div>

                        <div className="mt-3.5 flex items-center justify-between gap-3 rounded-xl border border-[#48A923]/25 bg-gradient-to-r from-[#EAF7E3] to-[#EDF6FF] p-3">
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#48A923] text-white">
                              <Sparkles className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <div>
                              <p className="text-xs font-bold text-[#073B78]">
                                Browse Complete Service Directory
                              </p>
                              <p className="text-[11px] text-[#64748B]">
                                Filter by home, office, industrial or clinic needs
                              </p>
                            </div>
                          </div>
                          <Link
                            to="/services"
                            onClick={() => setServicesOpen(false)}
                            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#073B78] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#005DB5]"
                          >
                            <span>View All</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {NAV_LINKS.slice(1).map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `relative rounded-xl px-4 py-2 text-[15px] font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#EDF6FF]/75 text-[#073B78]'
                        : 'text-[#142438] hover:bg-[#F7FAFC] hover:text-[#005DB5]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-line"
                          className="absolute inset-x-4 bottom-0.5 h-0.5 rounded-full bg-[#48A923]"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Desktop CTA Actions */}
            <div className="hidden items-center gap-2.5 lg:flex">
              <a
                href={phoneHref}
                aria-label="Call DeepCleaningCare"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F7FAFC] px-3.5 py-2 text-sm font-semibold text-[#073B78] transition-colors hover:border-[#005DB5]/40 hover:bg-[#EDF6FF]"
              >
                <Phone className="h-4 w-4 text-[#48A923]" aria-hidden="true" />
                <span className="hidden xl:inline">Call Us</span>
              </a>

              <Link
                to="/enquiry"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#073B78] to-[#005DB5] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <span>Enquire Now</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>

            {/* Animated Mobile Hamburger Button */}
            <button
              ref={mobileToggleRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F7FAFC] text-[#073B78] shadow-2xs transition-colors hover:bg-[#EDF6FF] lg:hidden"
            >
              <motion.span
                animate={mobileOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.22 }}
                className="block h-0.5 w-5 rounded-full bg-[#073B78]"
              />
              <motion.span
                animate={mobileOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.16 }}
                className="block h-0.5 w-5 rounded-full bg-[#48A923]"
              />
              <motion.span
                animate={mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.22 }}
                className="block h-0.5 w-5 rounded-full bg-[#073B78]"
              />
            </button>
          </div>
        </div>
      </header>

      {/* Spacer matching fixed header height */}
      <div className="h-[78px] lg:h-[121px]" aria-hidden="true" />

      {/* Premium Mobile Navigation Drawer rendered via portal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {mobileOpen && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.24 }}
                  onClick={() => setMobileOpen(false)}
                  className="fixed inset-0 z-[80] bg-[#082544]/55 backdrop-blur-sm lg:hidden"
                  aria-hidden="true"
                />
                <motion.aside
                  id="mobile-navigation-drawer"
                  ref={mobileDrawerRef}
                  initial={prefersReduced ? { opacity: 0 } : { x: '100%' }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { x: '100%' }}
                  transition={
                    prefersReduced
                      ? { duration: 0.15 }
                      : { type: 'spring', stiffness: 320, damping: 32 }
                  }
                  className="fixed inset-y-0 right-0 z-[90] flex h-[100dvh] w-[90vw] max-w-sm flex-col bg-white shadow-[-16px_0_48px_rgba(8,37,68,0.22)] lg:hidden"
                  aria-label="Mobile navigation"
                >
                  {/* Top gradient strip */}
                  <div className="h-1.5 w-full shrink-0 bg-gradient-to-r from-[#073B78] via-[#005DB5] to-[#48A923]" />

                  {/* Drawer Header */}
                  <div className="flex shrink-0 items-center justify-between border-b border-[#E2E8F0] bg-[#F7FAFC] px-5 py-4">
                    <div>
                      <img
                        src={logoImg}
                        alt="DeepCleaningCare"
                        className="h-11 w-auto object-contain"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => setMobileOpen(false)}
                      aria-label="Close navigation menu"
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#073B78] shadow-2xs transition-colors hover:bg-[#EDF6FF]"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Scrollable Drawer Body */}
                  <div
                    data-lenis-prevent
                    className="flex-1 overflow-y-auto overscroll-contain px-4 py-5"
                  >
                    <p className="mb-3 px-1 text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                      Navigation
                    </p>

                    <motion.nav
                      initial="hidden"
                      animate="visible"
                      variants={{
                        hidden: {},
                        visible: {
                          transition: {
                            staggerChildren: prefersReduced ? 0 : 0.055,
                            delayChildren: prefersReduced ? 0 : 0.06,
                          },
                        },
                      }}
                      className="space-y-2"
                    >
                      {/* Home */}
                      <motion.div
                        variants={{
                          hidden: { opacity: 0, x: 24, scale: 0.97 },
                          visible: {
                            opacity: 1,
                            x: 0,
                            scale: 1,
                            transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
                          },
                        }}
                      >
                        <NavLink
                          to="/"
                          end
                          onClick={() => setMobileOpen(false)}
                          className={({ isActive }) =>
                            `flex min-h-[52px] items-center justify-between rounded-2xl border px-3.5 py-2.5 text-[15px] font-semibold transition-all ${
                              isActive
                                ? 'border-[#005DB5]/25 bg-gradient-to-r from-[#EDF6FF] to-white text-[#073B78] shadow-2xs'
                                : 'border-[#E2E8F0]/70 bg-white text-[#142438] hover:border-[#005DB5]/25 hover:bg-[#F7FAFC]'
                            }`
                          }
                        >
                          {({ isActive }) => (
                            <>
                              <span className="flex items-center gap-3">
                                <span
                                  className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                                    isActive
                                      ? 'bg-[#073B78] text-white'
                                      : 'bg-[#F7FAFC] text-[#005DB5]'
                                  }`}
                                >
                                  <Home className="h-4 w-4" aria-hidden="true" />
                                </span>
                                <span>Home</span>
                              </span>
                              <ChevronRight
                                className={`h-4 w-4 ${
                                  isActive ? 'text-[#48A923]' : 'text-[#94A3B8]'
                                }`}
                                aria-hidden="true"
                              />
                            </>
                          )}
                        </NavLink>
                      </motion.div>

                      {/* Expandable Services Card */}
                      <motion.div
                        variants={{
                          hidden: { opacity: 0, x: 24, scale: 0.97 },
                          visible: {
                            opacity: 1,
                            x: 0,
                            scale: 1,
                            transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
                          },
                        }}
                        className={`overflow-hidden rounded-2xl border transition-colors ${
                          isServicesActive || mobileServicesOpen
                            ? 'border-[#005DB5]/25 bg-gradient-to-b from-[#EDF6FF]/75 to-white'
                            : 'border-[#E2E8F0]/70 bg-white'
                        }`}
                      >
                        <button
                          type="button"
                          aria-expanded={mobileServicesOpen}
                          onClick={() => setMobileServicesOpen((prev) => !prev)}
                          className="flex min-h-[52px] w-full items-center justify-between px-3.5 py-2.5 text-[15px] font-semibold text-[#142438]"
                        >
                          <span className="flex items-center gap-3">
                            <span
                              className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                                isServicesActive || mobileServicesOpen
                                  ? 'bg-[#073B78] text-white'
                                  : 'bg-[#EAF7E3] text-[#48A923]'
                              }`}
                            >
                              <Sparkles className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <span>Services</span>
                          </span>
                          <span className="flex items-center gap-2">
                            <span className="rounded-md bg-white px-2 py-0.5 text-[10px] font-bold text-[#005DB5] ring-1 ring-[#E2E8F0]">
                              4 Sectors
                            </span>
                            <ChevronDown
                              className={`h-4 w-4 transition-transform duration-200 ${
                                mobileServicesOpen ? 'rotate-180 text-[#005DB5]' : 'text-[#94A3B8]'
                              }`}
                            />
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {mobileServicesOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden"
                            >
                              <div className="space-y-1.5 border-t border-[#E2E8F0]/80 px-3 pb-3 pt-2.5">
                                {SERVICE_MENU_ITEMS.map((item, idx) => {
                                  const SubIcon = item.icon;
                                  return (
                                    <motion.div
                                      key={item.to}
                                      initial={prefersReduced ? false : { opacity: 0, x: 14 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      transition={{ delay: idx * 0.045, duration: 0.24 }}
                                    >
                                      <Link
                                        to={item.to}
                                        onClick={() => setMobileOpen(false)}
                                        className="flex min-h-[44px] items-center justify-between gap-2.5 rounded-xl bg-white px-2.5 py-2 shadow-2xs ring-1 ring-[#E2E8F0]/70 transition-colors hover:bg-[#EDF6FF]"
                                      >
                                        <span className="flex min-w-0 items-center gap-2.5">
                                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EDF6FF] text-[#005DB5]">
                                            <SubIcon className="h-4 w-4" aria-hidden="true" />
                                          </span>
                                          <span className="min-w-0">
                                            <span className="block truncate text-xs font-bold text-[#142438]">
                                              {item.title}
                                            </span>
                                            <span className="block truncate text-[11px] text-[#64748B]">
                                              {item.desc}
                                            </span>
                                          </span>
                                        </span>
                                        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#94A3B8]" />
                                      </Link>
                                    </motion.div>
                                  );
                                })}

                                <motion.div
                                  initial={prefersReduced ? false : { opacity: 0, x: 14 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: 0.18, duration: 0.24 }}
                                >
                                  <Link
                                    to="/services"
                                    onClick={() => setMobileOpen(false)}
                                    className="mt-1 flex min-h-[44px] items-center justify-between rounded-xl bg-[#48A923] px-3.5 py-2 text-xs font-bold text-white shadow-xs"
                                  >
                                    <span>View All 24 Services</span>
                                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                  </Link>
                                </motion.div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>

                      {/* Remaining Top-Level Links */}
                      {NAV_LINKS.slice(1).map((item) => {
                        const ItemIcon = item.icon;
                        return (
                          <motion.div
                            key={item.to}
                            variants={{
                              hidden: { opacity: 0, x: 24, scale: 0.97 },
                              visible: {
                                opacity: 1,
                                x: 0,
                                scale: 1,
                                transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
                              },
                            }}
                          >
                            <NavLink
                              to={item.to}
                              onClick={() => setMobileOpen(false)}
                              className={({ isActive }) =>
                                `flex min-h-[52px] items-center justify-between rounded-2xl border px-3.5 py-2.5 text-[15px] font-semibold transition-all ${
                                  isActive
                                    ? 'border-[#005DB5]/25 bg-gradient-to-r from-[#EDF6FF] to-white text-[#073B78] shadow-2xs'
                                    : 'border-[#E2E8F0]/70 bg-white text-[#142438] hover:border-[#005DB5]/25 hover:bg-[#F7FAFC]'
                                }`
                              }
                            >
                              {({ isActive }) => (
                                <>
                                  <span className="flex items-center gap-3">
                                    <span
                                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                                        isActive
                                          ? 'bg-[#073B78] text-white'
                                          : 'bg-[#F7FAFC] text-[#005DB5]'
                                      }`}
                                    >
                                      <ItemIcon className="h-4 w-4" aria-hidden="true" />
                                    </span>
                                    <span>{item.label}</span>
                                  </span>
                                  <ChevronRight
                                    className={`h-4 w-4 ${
                                      isActive ? 'text-[#48A923]' : 'text-[#94A3B8]'
                                    }`}
                                    aria-hidden="true"
                                  />
                                </>
                              )}
                            </NavLink>
                          </motion.div>
                        );
                      })}
                    </motion.nav>

                    {/* Quick Action Dock */}
                    <motion.div
                      initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.28, duration: 0.32 }}
                      className="mt-6 space-y-3 rounded-2xl border border-[#E2E8F0] bg-[#F7FAFC] p-4"
                    >
                      <div className="text-center">
                        <p className="text-xs font-bold text-[#073B78]">
                          {BUSINESS_CONFIG.tagline}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#64748B]">{businessHours}</p>
                      </div>

                      <Link
                        to="/enquiry"
                        onClick={() => setMobileOpen(false)}
                        className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#073B78] to-[#005DB5] px-4 py-3 text-sm font-semibold text-white shadow-sm"
                      >
                        <span>Enquire Now</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>

                      <div className="grid grid-cols-2 gap-2.5">
                        <a
                          href={phoneHref}
                          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#073B78]/20 bg-white px-3 py-2 text-xs font-semibold text-[#073B78]"
                        >
                          <Phone className="h-3.5 w-3.5 text-[#48A923]" aria-hidden="true" />
                          <span>Call Us</span>
                        </a>
                        {isWhatsappConfirmed ? (
                          <a
                            href={whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#48A923] px-3 py-2 text-xs font-semibold text-white"
                          >
                            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>WhatsApp</span>
                          </a>
                        ) : (
                          <Link
                            to="/contact-us"
                            onClick={() => setMobileOpen(false)}
                            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#EAF7E3] px-3 py-2 text-xs font-semibold text-[#2A6F11]"
                          >
                            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Contact</span>
                          </Link>
                        )}
                      </div>
                    </motion.div>
                  </div>
                </motion.aside>
              </>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
