
import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { brands, services } from '../data/catalog.js';
import Logo from '../components/Logo.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';

import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock3,
  MapPin,
  Menu,
  ShieldCheck,
  Smartphone,
  Wrench,
  X,
  Zap,
  AlertTriangle,
  Send,
  Phone
} from 'lucide-react';

const PHONE = '917703934588';
const leadStore = 'mobilebuzz_leads';

const API_BASE = (
  import.meta.env.VITE_API_URL ||
  'https://mobilebuzz-crm.onrender.com'
).replace(/\/$/, '');

// ==========================================
// SAVE WEBSITE LEAD
// ==========================================

function saveLead(lead) {
  try {
    const existing = JSON.parse(
      localStorage.getItem(leadStore) || '[]'
    );

    existing.unshift({
      ...lead,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      source: 'Website'
    });

    localStorage.setItem(
      leadStore,
      JSON.stringify(existing)
    );
  } catch (error) {
    console.error('Unable to save website lead:', error);
  }
}

// ==========================================
// BOOKING MODAL
// ==========================================

function BookingModal({ open, onClose, preset = {} }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    brand: preset.brand || '',
    model: preset.model || '',
    issue: preset.issue || '',
    address: ''
  });

  useEffect(() => {
    if (!open) return;

    setForm({
      name: '',
      phone: '',
      brand: preset.brand || '',
      model: preset.model || '',
      issue: preset.issue || '',
      address: ''
    });
  }, [open, preset]);

  const selectedBrand = brands.find(
    brand => brand.name === form.brand
  );

  const submit = (e) => {
    e.preventDefault();

    saveLead(form);

    const message = `Hi MobileBuzz, please book a repair.

Name: ${form.name}
Phone: ${form.phone}
Brand: ${form.brand}
Model: ${form.model}
Issue: ${form.issue}
Address: ${form.address}`;

    window.location.href =
      `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="booking-modal"
            initial={{ y: 30, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0 }}
            onClick={e => e.stopPropagation()}
          >
            <button
              className="icon-button modal-close"
              onClick={onClose}
              aria-label="Close booking form"
            >
              <X />
            </button>

            <span className="eyebrow">BOOK A REPAIR</span>

            <h2>
              Let’s get your phone
              <br />
              <em>back to perfect.</em>
            </h2>

            <form onSubmit={submit} className="booking-form">
              <label>
                Your name
                <input
                  required
                  value={form.name}
                  onChange={e =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="Enter your name"
                />
              </label>

              <label>
                Mobile number
                <input
                  required
                  type="tel"
                  pattern="[0-9+ ]{10,15}"
                  value={form.phone}
                  onChange={e =>
                    setForm({ ...form, phone: e.target.value })
                  }
                  placeholder="Your contact number"
                />
              </label>

              <div className="form-grid">
                <label>
                  Brand
                  <select
                    required
                    value={form.brand}
                    onChange={e =>
                      setForm({
                        ...form,
                        brand: e.target.value,
                        model: ''
                      })
                    }
                  >
                    <option value="">Select brand</option>
                    {brands.map(brand => (
                      <option key={brand.key} value={brand.name}>
                        {brand.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Model
                  <select
                    value={form.model}
                    onChange={e =>
                      setForm({ ...form, model: e.target.value })
                    }
                  >
                    <option value="">Select model</option>
                    {(selectedBrand?.models || []).map(model => (
                      <option key={model} value={model}>
                        {model}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label>
                What needs repair?
                <textarea
                  required
                  rows="2"
                  value={form.issue}
                  onChange={e =>
                    setForm({ ...form, issue: e.target.value })
                  }
                  placeholder="Tell us what happened"
                />
              </label>

              <label>
                Service address
                <input
                  value={form.address}
                  onChange={e =>
                    setForm({ ...form, address: e.target.value })
                  }
                  placeholder="Your area / full address"
                />
              </label>

              <button
                className="button button-primary button-full"
                type="submit"
              >
                Continue on WhatsApp
                <ArrowUpRight size={18} />
              </button>

              <p className="form-note">
                Your request is saved in the website CRM demo
                and WhatsApp opens with your details.
              </p>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ==========================================
// COMPLAINT MODAL
// ==========================================

function ComplaintModal({ open, onClose }) {
  const initialForm = {
    customer_name: '',
    phone: '',
    email: '',
    category: '',
    repair_order_no: '',
    description: ''
  };

  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const submit = async (e) => {
    e.preventDefault();

    setSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch(
        `${API_BASE}/api/complaints/public`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            customer_name: form.customer_name.trim(),
            phone: form.phone.trim(),
            email: form.email.trim() || null,
            category: form.category,
            repair_order_no:
              form.repair_order_no.trim() || null,
            description: form.description.trim()
          })
        }
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          typeof result.detail === 'string'
            ? result.detail
            : 'Unable to register complaint.'
        );
      }

      setSubmitted(result.complaint_no || 'Registered');
    } catch (error) {
      setSubmitError(
        error.message ||
        'Unable to register complaint. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const close = () => {
    setForm(initialForm);
    setSubmitted('');
    setSubmitError('');
    setSubmitting(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop complaint-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <motion.div
            className="booking-modal complaint-modal"
            initial={{ y: 35, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0 }}
            onClick={e => e.stopPropagation()}
          >
            <button
              className="icon-button modal-close"
              onClick={close}
              aria-label="Close complaint form"
            >
              <X />
            </button>

            {submitted ? (
              <div className="complaint-success">
                <span className="complaint-success-icon">
                  <Check size={30} />
                </span>

                <span className="eyebrow">
                  COMPLAINT REGISTERED
                </span>

                <h2>
                  We've received
                  <br />
                  <em>your complaint.</em>
                </h2>

                <p>
                  Your complaint has been recorded successfully.
                  Please save your complaint reference number.
                </p>

                <div className="complaint-reference">
                  <small>COMPLAINT REFERENCE</small>
                  <strong>{submitted}</strong>
                </div>

                <button
                  className="button button-yellow button-full"
                  onClick={close}
                >
                  Done <Check size={17} />
                </button>
              </div>
            ) : (
              <>
                <div className="complaint-heading">
                  <span className="complaint-alert-icon">
                    <AlertTriangle size={23} />
                  </span>

                  <span className="eyebrow">
                    CUSTOMER SUPPORT
                  </span>

                  <h2>
                    Register a
                    <br />
                    <em>Complaint.</em>
                  </h2>

                  <p>
                    Something didn't go as expected?
                    Tell us about it. Our team is here to help.
                  </p>
                </div>

                <form
                  className="booking-form"
                  onSubmit={submit}
                >
                  <label>
                    Full name *
                    <input
                      required
                      value={form.customer_name}
                      onChange={e =>
                        setForm({
                          ...form,
                          customer_name: e.target.value
                        })
                      }
                      placeholder="Enter your full name"
                    />
                  </label>

                  <label>
                    Mobile number *
                    <input
                      required
                      type="tel"
                      pattern="[0-9+ ]{10,15}"
                      value={form.phone}
                      onChange={e =>
                        setForm({
                          ...form,
                          phone: e.target.value
                        })
                      }
                      placeholder="Enter your contact number"
                    />
                  </label>

                  <label>
                    Email address
                    <input
                      type="email"
                      value={form.email}
                      onChange={e =>
                        setForm({
                          ...form,
                          email: e.target.value
                        })
                      }
                      placeholder="Your email (optional)"
                    />
                  </label>

                  <label>
                    Complaint category *
                    <select
                      required
                      value={form.category}
                      onChange={e =>
                        setForm({
                          ...form,
                          category: e.target.value
                        })
                      }
                    >
                      <option value="">
                        Select complaint category
                      </option>
                      <option>Repair quality issue</option>
                      <option>Technician behaviour</option>
                      <option>Delayed repair</option>
                      <option>Pricing or payment dispute</option>
                      <option>Device damage during repair</option>
                      <option>Warranty-related complaint</option>
                      <option>Pickup and delivery issue</option>
                      <option>Other</option>
                    </select>
                  </label>

                  <label>
                    Repair order number (optional)
                    <input
                      value={form.repair_order_no}
                      onChange={e =>
                        setForm({
                          ...form,
                          repair_order_no: e.target.value
                        })
                      }
                      placeholder="Enter repair order number"
                    />
                  </label>

                  <label>
                    Describe your complaint *
                    <textarea
                      required
                      rows="4"
                      minLength={10}
                      maxLength={2000}
                      value={form.description}
                      onChange={e =>
                        setForm({
                          ...form,
                          description: e.target.value
                        })
                      }
                      placeholder="Please explain your issue in detail..."
                    />
                  </label>

                  {submitError && (
                    <p
                      className="form-note"
                      role="alert"
                      style={{ color: '#b42318' }}
                    >
                      {submitError}
                    </p>
                  )}

                  <button
                    className="button button-yellow button-full"
                    type="submit"
                    disabled={submitting}
                  >
                    {submitting
                      ? 'Submitting...'
                      : 'Submit Complaint'}
                    <Send size={17} />
                  </button>

                  <p className="form-note">
                    Your complaint will be recorded for our
                    support team. We will review your concern.
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ==========================================
// MAIN WEBSITE
// ==========================================

export default function Website() {
  const [booking, setBooking] = useState(false);
  const [complaintOpen, setComplaintOpen] = useState(false);
  const [preset, setPreset] = useState({});
  const [brandFilter, setBrandFilter] = useState('Apple');
  const [modelSearch, setModelSearch] = useState('');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [expanded, setExpanded] = useState(false);

  // GSAP animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-copy > *', {
        y: 35,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out'
      });

      gsap.utils.toArray('.reveal').forEach(element => {
        gsap.from(element, {
          y: 45,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 88%'
          }
        });
      });
    });

    return () => ctx.revert();
  }, []);

  const currentBrand =
    brands.find(brand => brand.name === brandFilter) ||
    brands[0];

  const filteredModels = useMemo(() => {
    return currentBrand.models.filter(model =>
      model.toLowerCase().includes(modelSearch.toLowerCase())
    );
  }, [currentBrand, modelSearch]);

  const openBooking = (data = {}) => {
    setPreset(data);
    setBooking(true);
  };

  const closeMobileMenu = () => {
    setMobileMenu(false);
  };

  return (
    <>
      {/* TOP ANNOUNCEMENT BAR */}

      <div className="announcement">
        <span>
          <Zap size={13} />
          DOORSTEP REPAIRS. ZERO HASSLE.
        </span>

        <span>
          Call / WhatsApp{' '}
          <a href={`https://wa.me/${PHONE}`}>
            +91 77039 34588
          </a>
        </span>
      </div>

      {/* HEADER */}

      <header className="site-header">
        <div className="container nav-wrap">
          <Logo />

          <nav
            className={
              mobileMenu
                ? 'nav-links nav-links--open'
                : 'nav-links'
            }
          >
            <a href="#services" onClick={closeMobileMenu}>
              Services
            </a>

            <a href="#brands" onClick={closeMobileMenu}>
              Brands
            </a>

            <a href="#process" onClick={closeMobileMenu}>
              How it works
            </a>

            <a href="#why-us" onClick={closeMobileMenu}>
              Why MobileBuzz
            </a>

            <a href="#service-areas" onClick={closeMobileMenu}>
              Service areas
            </a>
          </nav>

          <div className="header-actions">
            <a
              href={`tel:+${PHONE}`}
              className="button call-nav-button"
            >
              <Phone size={16} />
              Call Now
            </a>

            <button
              className="complaint-nav-button"
              onClick={() => setComplaintOpen(true)}
            >
              <AlertTriangle size={15} />
              Register Complaint
            </button>

            <button
              className="button button-primary nav-cta"
              onClick={() => openBooking()}
            >
              Book a repair
              <ArrowUpRight size={17} />
            </button>
          </div>

          <button
            className="icon-button menu-toggle"
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Toggle navigation"
            aria-expanded={mobileMenu}
          >
            {mobileMenu ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        {/* HERO SECTION */}

        <section className="hero-section">
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />

          <div className="container hero-layout">
            <div className="hero-copy">
              <div className="eyebrow eyebrow-light">
                <span className="eyebrow-dot" />
                YOUR PHONE. OUR PRIORITY.
              </div>

              <h1>
                Doorstep Mobile Repair
                <br />
                Across <em>Delhi NCR.</em>
              </h1>

              <p className="hero-description">
                Get professional mobile repair at home with
                MobileBuzz. From cracked screens and battery
                replacement to smartphone hardware repairs,
                our technicians bring convenient repair services
                right to your doorstep across Delhi NCR.
              </p>

              <div className="hero-actions">
                <button
                  className="button button-yellow"
                  onClick={() => openBooking()}
                >
                  Book doorstep repair
                  <ArrowUpRight size={18} />
                </button>

                <a
                  className="text-link text-link-light"
                  href="#services"
                >
                  Explore services
                  <ArrowRight size={17} />
                </a>
              </div>

              <div className="hero-proof">
                <div className="proof-avatars">
                  <span>MB</span>
                  <span>✓</span>
                  <span>★</span>
                </div>

                <div>
                  <strong>Care that comes to you</strong>
                  <small>
                    Simple booking. Skilled repair. Peace of mind.
                  </small>
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-image-frame">
                <img
                  src="/images/hero-smartphone.jpg"
                  alt="Smartphone ready for professional doorstep repair"
                />
              </div>

              <div className="floating-card floating-card-top">
                <span className="floating-icon">
                  <ShieldCheck size={19} />
                </span>

                <div>
                  <b>Trusted technicians</b>
                  <small>Quality-first repairs</small>
                </div>
              </div>

              <div className="floating-card floating-card-bottom">
                <span className="floating-icon floating-icon-yellow">
                  <Clock3 size={19} />
                </span>

                <div>
                  <b>At your convenience</b>
                  <small>Doorstep service</small>
                </div>
              </div>

              <div className="hero-orbit orbit-one" />
              <div className="hero-orbit orbit-two" />
            </div>
          </div>

          <div className="hero-bottom-line">
            <div className="container">
              <span>REPAIR SMARTER</span>
              <span>LIVE EASIER</span>
              <span>STAY CONNECTED</span>
            </div>
          </div>
        </section>

        {/* SUPPORTED BRAND MARQUEE */}

        <section
          className="brand-marquee"
          aria-label="Supported mobile brands"
        >
          <div className="marquee-label">
            WE REPAIR EVERY MAJOR BRAND
          </div>

          <div className="marquee-track">
            <div className="marquee-content">
              {[...brands, ...brands].map((brand, index) => (
                <span key={`${brand.key}-${index}`}>
                  {brand.name}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* REPAIR SERVICES */}

        <section
          className="section services-section"
          id="services"
        >
          <div className="container">
            <div className="section-heading reveal">
              <div>
                <span className="eyebrow">WHAT WE FIX</span>

                <h2>
                  One stop for all your
                  <br />
                  <em>phone problems.</em>
                </h2>
              </div>

              <p>
                From a shattered screen to a battery that
                won’t last the day, our technicians make
                repairs feel effortless.
              </p>
            </div>

            <div className="service-grid">
              {services.map((service, index) => {
                const name = service.name.toLowerCase();

                const serviceImages = [
                  {
                    match: 'screen',
                    image: '/images/screen-damage.jpg'
                  },
                  {
                    match: 'back glass',
                    image: '/images/back-glass-repair.webp'
                  },
                  {
                    match: 'battery',
                    image: '/images/battery-repair.jpg'
                  },
                  {
                    match: 'charging',
                    image: '/images/charging-port-repair.jpg'
                  },
                  {
                    match: 'camera',
                    image: '/images/camera-repair.jpg'
                  },
                  {
                    match: 'speaker',
                    image: '/images/speaker-repair.jpg'
                  },
                  {
                    match: 'water',
                    image: '/images/water-damage-repair.jpg'
                  }
                ];

                const matchedImage = serviceImages.find(item =>
                  name.includes(item.match)
                );

                const image =
                  matchedImage?.image ||
                  '/images/technician-repair.jpg';

                return (
                  <motion.article
                    className="service-card reveal"
                    key={service.name}
                    whileHover={{ y: -7 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="service-image">
                      <img
                        src={image}
                        alt={`${service.name} doorstep mobile repair service`}
                        loading="lazy"
                      />

                      <span className="service-index">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="service-content">
                      <h3>{service.name}</h3>

                      <p>{service.desc}</p>

                      <div className="service-bottom">
                        <span>
                          From{' '}
                          <b>
                            ₹{service.price.toLocaleString('en-IN')}
                          </b>
                        </span>

                        <button
                          onClick={() =>
                            openBooking({ issue: service.name })
                          }
                          aria-label={`Book ${service.name}`}
                        >
                          <ArrowUpRight size={18} />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* REPAIR PHOTO SHOWCASE */}

        <section
          className="photo-showcase section"
          aria-label="Mobile repair work"
        >
          <div className="container">
            <div className="photo-showcase-heading reveal">
              <span className="eyebrow">
                CARE IN EVERY DETAIL
              </span>

              <h2>
                Expert hands. <em>Careful repairs.</em>
              </h2>

              <p>
                From damaged displays to internal components,
                your device is handled with precision.
              </p>
            </div>

            <div className="photo-showcase-grid">
              <article className="photo-card photo-card-wide reveal">
                <img
                  src="/images/technician-repair.jpg"
                  alt="Technician carefully repairing a smartphone"
                />

                <div>
                  <span>01 / EXPERT SERVICE</span>
                  <h3>Precision repair, every time.</h3>
                </div>
              </article>

              <article className="photo-card reveal">
                <img
                  src="/images/screen-damage.jpg"
                  alt="Smartphone with a cracked display"
                  loading="lazy"
                />

                <div>
                  <span>02 / SCREEN CARE</span>
                  <h3>Cracked screen?</h3>
                </div>
              </article>

              <article className="photo-card reveal">
                <img
                  src="/images/battery-repair.jpg"
                  alt="Technician replacing a smartphone battery"
                  loading="lazy"
                />

                <div>
                  <span>03 / COMPONENT CARE</span>
                  <h3>Battery and hardware repair.</h3>
                </div>
              </article>

              <article className="photo-card reveal">
                <img
                  src="/images/back-glass-repair.webp"
                  alt="Technician replacing a smartphone back glass panel"
                  loading="lazy"
                />

                <div>
                  <span>04 / BACK GLASS CARE</span>
                  <h3>Rear glass, renewed.</h3>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* BRANDS AND DEVICE CATALOGUE */}

        <section
          className="brand-section section"
          id="brands"
        >
          <div className="container">
            <div className="section-heading reveal">
              <div>
                <span className="eyebrow">
                  YOUR DEVICE, OUR EXPERTISE
                </span>

                <h2>
                  All brands. All models.
                  <br />
                  <em>All taken care of.</em>
                </h2>
              </div>

              <p>
                Choose your brand and find your device.
                If you don’t see your model, just message us.
              </p>
            </div>

            <div className="catalog-layout reveal">
              <div className="brand-tabs">
                {brands.map(brand => (
                  <button
                    key={brand.key}
                    className={
                      brandFilter === brand.name
                        ? 'brand-tab active'
                        : 'brand-tab'
                    }
                    onClick={() => {
                      setBrandFilter(brand.name);
                      setModelSearch('');
                      setExpanded(false);
                    }}
                  >
                    <span>{brand.name}</span>
                    <ChevronDown size={15} />
                  </button>
                ))}
              </div>

              <div className="model-panel">
                <div className="model-panel-head">
                  <div>
                    <span className="eyebrow">
                      SELECT YOUR DEVICE
                    </span>

                    <h3>{brandFilter} models</h3>
                  </div>

                  <span className="model-count">
                    {currentBrand.models.length} models
                  </span>
                </div>

                <input
                  className="model-search"
                  value={modelSearch}
                  onChange={e => setModelSearch(e.target.value)}
                  placeholder={`Search ${brandFilter} models...`}
                />

                <div className="model-list">
                  {filteredModels
                    .slice(0, expanded ? 100 : 12)
                    .map(model => (
                      <button
                        key={model}
                        className="model-row"
                        onClick={() =>
                          openBooking({
                            brand: brandFilter,
                            model
                          })
                        }
                      >
                        <span>
                          <Smartphone size={17} />
                          {model}
                        </span>

                        <ArrowUpRight size={16} />
                      </button>
                    ))}
                </div>

                {filteredModels.length > 12 && (
                  <button
                    className="show-more"
                    onClick={() => setExpanded(!expanded)}
                  >
                    {expanded ? 'Show less' : 'Show all models'}
                    <ChevronDown size={15} />
                  </button>
                )}

                {filteredModels.length === 0 && (
                  <p className="empty-state">
                    No exact match.{' '}
                    <button
                      onClick={() =>
                        openBooking({ brand: brandFilter })
                      }
                    >
                      Ask us about your model
                    </button>
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}

        <section
          className="process-section section"
          id="process"
        >
          <div className="container process-layout">
            <div className="process-intro reveal">
              <span className="eyebrow eyebrow-light">
                NO STORE VISIT REQUIRED
              </span>

              <h2>
                Repair made
                <br />
                <em>ridiculously easy.</em>
              </h2>

              <p>
                We’ve made getting your phone fixed as simple
                as ordering your favourite meal.
              </p>

              <button
                className="button button-yellow"
                onClick={() => openBooking()}
              >
                Get started
                <ArrowUpRight size={18} />
              </button>
            </div>

            <div className="process-steps">
              {[
                {
                  n: '01',
                  title: 'Tell us what’s wrong',
                  desc: 'Choose your device and share the issue.'
                },
                {
                  n: '02',
                  title: 'We arrange your visit',
                  desc: 'Our team confirms the details and timing.'
                },
                {
                  n: '03',
                  title: 'Expert repair at your door',
                  desc: 'Get your device checked and repaired with care.'
                }
              ].map(step => (
                <div
                  className="process-step reveal"
                  key={step.n}
                >
                  <span className="step-number">
                    {step.n}
                  </span>

                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>

                  <Check className="step-check" size={19} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY MOBILEBUZZ */}

        <section
          className="why-section section"
          id="why-us"
        >
          <div className="container">
            <div className="section-heading reveal">
              <div>
                <span className="eyebrow">
                  THE MOBILEBUZZ DIFFERENCE
                </span>

                <h2>
                  Good repair. Great care.
                  <br />
                  <em>No compromises.</em>
                </h2>
              </div>
            </div>

            <div className="why-grid">
              {[
                {
                  icon: <ShieldCheck />,
                  title: 'Repair with confidence',
                  desc: 'Clear communication and quality-focused service.'
                },
                {
                  icon: <MapPin />,
                  title: 'We come to you',
                  desc: 'Get your phone serviced at a place that works for you.'
                },
                {
                  icon: <Wrench />,
                  title: 'Skilled hands',
                  desc: 'Experienced technicians who treat your device with care.'
                },
                {
                  icon: <Zap />,
                  title: 'Less waiting, more living',
                  desc: 'A convenient booking experience from the first tap.'
                }
              ].map(item => (
                <div
                  className="why-item reveal"
                  key={item.title}
                >
                  <span>{item.icon}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DELHI NCR SERVICE AREA - NEW SEO SECTION */}

        <section
          className="section service-area-section"
          id="service-areas"
        >
          <div className="container">
            <div className="section-heading reveal">
              <div>
                <span className="eyebrow">
                  OUR SERVICE LOCATIONS
                </span>

                <h2>
                  Doorstep mobile repair
                  <br />
                  across <em>Delhi NCR.</em>
                </h2>
              </div>

              <p>
                MobileBuzz brings convenient smartphone repair
                services to your home or preferred location
                across the Delhi NCR region. Contact us to
                confirm technician availability in your area.
              </p>
            </div>

            <div className="service-area-grid">
              {[
                'Delhi',
                'Noida',
                'Greater Noida',
                'Ghaziabad',
                'Gurugram',
                'Faridabad'
              ].map(city => (
                <div
                  className="service-area-card"
                  key={city}
                >
                  <MapPin size={19} />
                  <span>Mobile Repair in {city}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}

        <section className="cta-section">
          <div className="container cta-inner reveal">
            <div>
              <span className="eyebrow eyebrow-light">
                READY WHEN YOU ARE
              </span>

              <h2>
                Your phone deserves
                <br />
                a <em>fresh start.</em>
              </h2>
            </div>

            <button
              className="button button-yellow"
              onClick={() => openBooking()}
            >
              Book your repair
              <ArrowUpRight size={18} />
            </button>
          </div>
        </section>
      </main>

      {/* FOOTER */}

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <Logo variant="dark" />

            <p>
              Doorstep mobile repair, made simple.
              Bringing expert care and convenience right to you.
            </p>

            <a
              className="footer-phone"
              href={`https://wa.me/${PHONE}`}
            >
              +91 77039 34588
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <a href="#services">Repair services</a>
            <a href="#brands">Supported brands</a>
            <a href="#process">How it works</a>
            <a href="#service-areas">Service areas</a>
          </div>

          <div className="footer-col">
            <h4>Get in touch</h4>
            <a href={`https://wa.me/${PHONE}`}>
              WhatsApp us
            </a>
            <a href={`tel:+${PHONE}`}>
              Call MobileBuzz
            </a>
            <a href="/admin">CRM login</a>
          </div>

          <div className="footer-note">
            <span className="eyebrow eyebrow-light">
              HERE FOR YOUR DEVICE
            </span>

            <h3>
              Let’s get
              <br />
              you connected.
            </h3>

            <button
              className="footer-book"
              onClick={() => openBooking()}
            >
              Book a repair
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>

        <div className="container footer-bottom">
          <Logo variant="dark" compact />

          <span>
            © {new Date().getFullYear()} MobileBuzz.
            All rights reserved.
          </span>

          <a
            href="#top"
            onClick={e => {
              e.preventDefault();
              window.scrollTo({
                top: 0,
                behavior: 'smooth'
              });
            }}
          >
            Back to top ↑
          </a>
        </div>
      </footer>

      {/* FLOATING COMPLAINT BUTTON */}

      <button
        className="complaint-float"
        onClick={() => setComplaintOpen(true)}
      >
        <AlertTriangle size={19} />
        <span>Register Complaint</span>
      </button>

      {/* MODALS AND WHATSAPP */}

      <ComplaintModal
        open={complaintOpen}
        onClose={() => setComplaintOpen(false)}
      />

      <WhatsAppButton />

      <BookingModal
        open={booking}
        onClose={() => setBooking(false)}
        preset={preset}
      />
    </>
  );
}
