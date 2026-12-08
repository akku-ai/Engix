import { useEffect, useRef, useState } from 'react';
import usePageTitle from '../hooks/usePageTitle';
import ContactForm from '../components/contact/ContactForm';

import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CheckCircle2,
  Globe2,
  Handshake,
  Headphones,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

const EMAIL = 'akash@engix.world';
const HEADLINE = ['Let’s talk', 'about what', 'you’re building.'];

function asset(file) {
  return `${import.meta.env.BASE_URL}animated-home/${file}`;
}

const locations = [
  {
    city: 'Varanasi',
    country: 'India',
    address: '552 Sahityanaka Mod, Ramnagar, Varanasi',
  },
  {
    city: 'Las Vegas',
    country: 'United States',
    address: '4617 Calderwood St, Las Vegas, NV 89103, USA',
  },
  {
    city: 'Austin',
    country: 'United States',
    address: '223 TX-343 Loop, Austin, TX 78701, USA',
  },
  {
    city: 'Calgary',
    country: 'Canada',
    address: '618-640 5 Ave SW, Calgary, AB, Canada',
  },
];

const enquiryTypes = [
  {
    number: '01',
    icon: BriefcaseBusiness,
    photo: 'workspace-plan.webp',
    title: 'Start a new project',
    description:
      'Planning a new website, software platform, mobile application, AI product or digital marketing initiative? Tell us what you are trying to achieve.',
    action: 'Discuss your project',
  },
  {
    number: '02',
    icon: Headphones,
    photo: 'code-screen.webp',
    title: 'Existing client support',
    description:
      'Already working with Engix? Connect with us for product improvements, maintenance, technical support or the next phase of your engagement.',
    action: 'Contact our team',
  },
  {
    number: '03',
    icon: Handshake,
    photo: 'open-office.webp',
    title: 'Technology partnership',
    description:
      'We collaborate with technology businesses, consultants, agencies and delivery partners where our engineering capabilities can create shared value.',
    action: 'Explore partnership',
  },
  {
    number: '04',
    icon: Globe2,
    photo: 'code-laptop.webp',
    title: 'General business enquiry',
    description:
      'For corporate enquiries, collaboration opportunities or anything that does not fit the categories above, send us a message.',
    action: 'Send an enquiry',
  },
];

const engagementPoints = [
  'Custom software and digital product development',
  'AI-powered applications and workflow automation',
  'Web and mobile application engineering',
  'Corporate and technology website development',
  'UI/UX and product experience design',
  'Backend, APIs, cloud and DevOps engineering',
  'SEO, paid advertising and digital marketing strategy',
];

const contextPoints = [
  'Product and technical discovery',
  'Clear scope and delivery priorities',
  'Design and engineering in one workflow',
  'Support from development through launch',
];

const delivery = [
  [
    Globe2,
    'International collaboration',
    'Structured remote delivery enables Engix to work effectively with domestic and international businesses.',
  ],
  [
    ShieldCheck,
    'Clear ownership',
    'Requirements, priorities and responsibilities remain visible throughout the engagement.',
  ],
  [
    Handshake,
    'Long-term thinking',
    'We build relationships around continued product improvement rather than treating launch as the end.',
  ],
];

function pulse(event) {
  const control = event.target.closest?.('button, a, summary');

  if (!control || control.matches(':disabled') || control.closest('form')) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const box = control.getBoundingClientRect();
  const ring = document.createElement('span');

  ring.className = 'ec-click';
  ring.setAttribute('aria-hidden', 'true');
  ring.style.left = `${event.detail ? event.clientX : box.left + box.width / 2}px`;
  ring.style.top = `${event.detail ? event.clientY : box.top + box.height / 2}px`;

  event.currentTarget.append(ring);
  ring.addEventListener('animationend', () => ring.remove(), { once: true });
  window.setTimeout(() => ring.remove(), 520);
}

function Orbit({ small = false }) {
  return (
    <div className={`ec-orbit${small ? ' ec-mini' : ''}`} aria-hidden="true">
      <i />
      <i />
      <i />
      {small && <Sparkles className="ec-core" />}
    </div>
  );
}

function Graphic({ index = 0 }) {
  return (
    <svg
      className="ec-graphic"
      viewBox="0 0 240 68"
      aria-hidden="true"
      focusable="false"
    >
      {[16, 36, 56].map(y => (
        <line key={y} x1="0" x2="240" y1={y} y2={y} />
      ))}

      {index % 3 === 0 && (
        <>
          <path
            pathLength="1"
            d="M4 55H50L75 25H120L141 40H170L199 12H236"
          />
          {[[50, 55], [75, 25], [141, 40], [199, 12]].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="3.5" />
          ))}
        </>
      )}

      {index % 3 === 1 &&
        [20, 33, 25, 40, 34, 49, 43, 55, 47, 59].map((height, i) => (
          <rect
            key={i}
            x={5 + i * 23}
            y={65 - height}
            width="13"
            height={height}
            rx="4"
            opacity={0.35 + i * 0.065}
            style={{ '--i': i }}
          />
        ))}

      {index % 3 === 2 && (
        <>
          <path
            pathLength="1"
            d="M3 57C33 56 38 29 65 38S105 49 127 27S167 41 190 19S218 22 237 5"
          />
          <path
            className="ec-faint"
            pathLength="1"
            d="M3 63C30 49 51 62 79 48S118 55 147 38S190 44 237 26"
          />
        </>
      )}
    </svg>
  );
}

function DeliveryNetwork() {
  const wires = [
    'M28 20H76L108 42H145',
    'M28 64H76L108 42H145',
    'M145 42H192L220 20H266',
    'M145 42H192L220 64H266',
  ];

  const nodes = [
    [28, 20],
    [28, 64],
    [145, 42],
    [266, 20],
    [266, 64],
  ];

  return (
    <svg
      className="ec-network"
      viewBox="0 0 294 84"
      aria-hidden="true"
      focusable="false"
    >
      {wires.map((path, index) => (
        <g key={path}>
          <path className="ec-wire" d={path} />
          <path
            className="ec-signal"
            pathLength="100"
            d={path}
            style={{ animationDelay: `${index * -0.8}s` }}
          />
        </g>
      ))}

      {nodes.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="9" fill="white" stroke="currentColor" />
          <circle cx={x} cy={y} r="3" fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}

function Photo({ src, alt, eager = false }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="ec-art"
        role={alt ? 'img' : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
      >
        <Globe2 aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

function Label({ children, live = false }) {
  return (
    <span className="ec-label">
      {live && <i aria-hidden="true" />}
      {children}
    </span>
  );
}

export default function Contact() {
  usePageTitle('Contact');

  const root = useRef(null);

  useEffect(() => {
    const page = root.current;
    let observer;

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('ec-in');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.05 });

      page.querySelectorAll('[data-enter]').forEach(element => {
        observer.observe(element);
      });

      page.classList.add('ec-ready');
    }

    function updateProgress() {
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      const progress = distance > 0 ? window.scrollY / distance : 0;
      page.style.setProperty('--read', progress);
    }

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });

    return () => {
      observer?.disconnect();
      page.classList.remove('ec-ready');
      window.removeEventListener('scroll', updateProgress);
    };
  }, []);

  return (
    <>
      <style>{contactStyles}</style>

      <main className="engix-contact-page" ref={root} onClickCapture={pulse}>
        <div className="ec-progress" aria-hidden="true" />

        {/* Hero */}

        <section className="ec-hero">
          <div className="ec-wallpaper" aria-hidden="true">
            <Photo eager src={asset('open-office.webp')} alt="" />
          </div>

          <div className="ec-shell ec-split">
            <div>
              <Label live>CONTACT ENGIX</Label>

              <h1 aria-label="Let’s talk about what you’re building.">
                {HEADLINE.map((line, i) => (
                  <span key={line} aria-hidden="true" style={{ '--i': i }}>
                    {line}
                  </span>
                ))}
              </h1>

              <p className="ec-lead">
                Whether you are launching a new digital product, improving an
                existing platform, growing your digital presence or looking for a
                long-term technology partner, the right conversation is a good
                place to start.
              </p>

              <p>
                Share the business challenge, product idea or technical requirement
                with us. You do not need to have every detail figured out before
                getting in touch.
              </p>

              <div className="ec-actions">
                <a href="#engix-contact-form" className="ec-btn">
                  Start a conversation
                  <ArrowRight size={16} aria-hidden="true" />
                </a>

                <a href={`mailto:${EMAIL}`} className="ec-btn ec-ghost">
                  {EMAIL}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="ec-console">
              <div className="ec-console-head" aria-hidden="true">
                <i /><i /><i />
              </div>

              <div className="ec-hero-photo">
                <Photo
                  eager
                  src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1800&q=90"
                  alt="Professional technology workspace"
                />
                <Orbit />

                <div className="ec-overlay">
                  <span>ENGIX TECH PRIVATE LIMITED</span>
                  <strong>
                    Business understanding.<br />
                    Product thinking.<br />
                    Reliable engineering.
                  </strong>
                </div>
              </div>
            </div>
          </div>

          <div className="ec-shell">
            <div className="ec-strip">
              <a href={`mailto:${EMAIL}`}>
                <Mail aria-hidden="true" />
                <span>
                  <small>Business email</small>
                  <b>{EMAIL}</b>
                </span>
              </a>

              <a href="tel:+917355985134">
                <Phone aria-hidden="true" />
                <span>
                  <small>Talk to Engix</small>
                  <b>+91 7355985134</b>
                </span>
              </a>

              <div>
                <MapPin aria-hidden="true" />
                <span>
                  <small>Based in</small>
                  <b>Varanasi, India</b>
                </span>
              </div>

              <div>
                <Globe2 aria-hidden="true" />
                <span>
                  <small>Delivery</small>
                  <b>India &amp; international markets</b>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Enquiry types */}

        <section className="ec-section ec-muted">
          <div className="ec-shell">
            <div className="ec-heading-grid" data-enter>
              <div>
                <Label>HOW CAN WE HELP?</Label>
                <h2>Start with what matters to you.</h2>
              </div>
              <p>
                Different conversations require different context. Choose the route
                closest to your requirement and share a few details with us.
              </p>
            </div>

            <div className="ec-enquiry-grid">
              {enquiryTypes.map((item, i) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.number}
                    className="ec-card ec-enquiry"
                    data-enter
                    style={{ '--i': i }}
                  >
                    <div className="ec-enquiry-image" aria-hidden="true">
                      <Photo src={asset(item.photo)} alt="" />
                    </div>

                    <div className="ec-enquiry-top">
                      <span>{item.number}</span>
                      <div className="ec-icon">
                        <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
                      </div>
                    </div>

                    <h3>{item.title}</h3>
                    <p>{item.description}</p>

                    <a href="#engix-contact-form" className="ec-link">
                      {item.action}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Working with Engix */}

        <section className="ec-section">
          <div className="ec-shell ec-split">
            <div className="ec-context-photo" data-enter>
              <Photo
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1800&q=90"
                alt="Professionals discussing a digital product strategy"
              />
              <Orbit small />

              <div className="ec-overlay">
                <span>START WITH THE PROBLEM</span>
                <strong>
                  You don’t need a complete specification before talking to us.
                </strong>
              </div>
            </div>

            <div data-enter>
              <Label>WORKING WITH ENGIX</Label>
              <h2>A useful conversation before a line of code.</h2>

              <p>
                Many technology projects begin with an incomplete idea: a process
                that needs improving, software that no longer supports the business,
                an opportunity to automate work, or a new product that still needs
                definition.
              </p>

              <p>
                Our role is not simply to wait for a specification. We help
                understand the requirement, identify the important decisions and
                determine the right product and engineering path.
              </p>

              <ol className="ec-lines">
                {contextPoints.map((point, i) => (
                  <li key={point} style={{ '--i': i }}>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Existing contact form */}

        <section
          className="ec-section ec-muted ec-form-section"
          id="engix-contact-form"
        >
          <div className="ec-shell ec-form-layout">
            <div data-enter>
              <Label>SEND US A MESSAGE</Label>
              <h2>Tell us what you’re trying to achieve.</h2>

              <p>
                Give us some context about your organization, requirement and the
                outcome you are working toward. A short introduction is enough to
                begin.
              </p>

              <div className="ec-response">
                <Sparkles size={24} strokeWidth={1.6} aria-hidden="true" />
                <div>
                  <strong>What happens next?</strong>
                  <p>
                    We review your enquiry, determine the right people to involve
                    and respond with the most practical next step.
                  </p>
                </div>
              </div>

              <div className="ec-capabilities">
                <span>COMMON ENGAGEMENTS</span>
                {engagementPoints.map(point => (
                  <div key={point}>
                    <CheckCircle2 size={16} strokeWidth={1.8} aria-hidden="true" />
                    <p>{point}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="ec-form-card">
              <div className="ec-form-head">
                <span>PROJECT ENQUIRY</span>
                <h3>Start the conversation.</h3>
                <p>
                  Share as much or as little information as you currently have.
                </p>
              </div>
              <ContactForm />
            </div>
          </div>
        </section>

        {/* Direct contact */}

        <section className="ec-section">
          <div className="ec-shell">
            <div className="ec-heading" data-enter>
              <Label>DIRECT CONTACT</Label>
              <h2>Prefer to reach us directly?</h2>
            </div>

            <div className="ec-direct-grid">
              <article className="ec-card" data-enter>
                <div className="ec-icon">
                  <Mail size={24} strokeWidth={1.6} aria-hidden="true" />
                </div>
                <span className="ec-kicker">BUSINESS EMAIL</span>
                <h3>{EMAIL}</h3>
                <p>
                  For project enquiries, corporate communication and technology
                  partnerships.
                </p>
                <Graphic index={0} />
                <a href={`mailto:${EMAIL}`} className="ec-link">
                  Send an email
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </article>

              <article className="ec-card" data-enter style={{ '--i': 1 }}>
                <div className="ec-icon">
                  <Phone size={24} strokeWidth={1.6} aria-hidden="true" />
                </div>
                <span className="ec-kicker">CALL ENGIX</span>
                <h3>+91 7355985134</h3>
                <p>
                  Speak directly with us about a new requirement or an existing
                  Engix engagement.
                </p>
                <Graphic index={2} />
                <a href="tel:+917355985134" className="ec-link">
                  Call now
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* Locations */}

        <section
          className="ec-section ec-muted"
          aria-labelledby="engix-locations-title"
        >
          <div className="ec-shell">
            <div className="ec-heading" data-enter>
              <Label>LOCATIONS</Label>
              <h2 id="engix-locations-title">Find the right location.</h2>
            </div>

            <div className="ec-location-grid">
              {locations.map((location, index) => (
                <article
                  className="ec-card ec-location"
                  key={location.city}
                  data-enter
                  style={{ '--i': index }}
                >
                  <div className="ec-location-top">
                    <div className="ec-icon ec-pin">
                      <MapPin size={22} strokeWidth={1.7} aria-hidden="true" />
                    </div>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                  </div>

                  <span className="ec-kicker">{location.country}</span>
                  <h3>{location.city}</h3>
                  <address>{location.address}</address>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Delivery */}

        <section className="ec-section">
          <div className="ec-shell ec-split ec-top">
            <div data-enter>
              <Label>HOW WE ENGAGE</Label>
              <h2>Professional delivery, wherever your business is.</h2>
              <div className="ec-plot">
                <DeliveryNetwork />
              </div>
            </div>

            <ul className="ec-reasons">
              {delivery.map(([Icon, title, text], i) => (
                <li key={title} data-enter style={{ '--i': i }}>
                  <div className="ec-icon">
                    <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="ec-final">
          <Orbit />
          <div className="ec-shell">
            <Label>START SOMETHING</Label>
            <h2>Great technology starts with the right conversation.</h2>
            <p>
              Tell us what is changing in your business and where technology
              needs to take you next.
            </p>
            <a href="#engix-contact-form" className="ec-btn">
              Start yours
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>
    </>
  );
}

/* Contact page stylesheet */

const contactStyles = `
.engix-contact-page {
  --bg: #fff;
  --alt: #f3f6fa;
  --panel: #fff;
  --ink: #171b23;
  --mut: #536174;
  --line: #dce4ed;
  --blue: #1767b8;
  --tint: #e7f1fd;
  --ease: cubic-bezier(.16, 1, .3, 1);

  display: block;
  width: 100%;
  color-scheme: light;
  color: var(--ink);
  background: var(--bg);
  font: 400 1rem/1.6 system-ui, sans-serif;
  overflow-x: clip;
  overflow-wrap: anywhere;
  -webkit-font-smoothing: antialiased;
}

.engix-contact-page,
.engix-contact-page *,
.engix-contact-page *::before,
.engix-contact-page *::after {
  box-sizing: border-box;
}

.engix-contact-page :where(h1, h2, h3, p, address) {
  margin: 0;
}

.engix-contact-page :is(h1, h2, h3) {
  color: var(--ink);
  font-family: "Avenir Next", "Segoe UI", Arial, sans-serif;
  letter-spacing: -.045em;
  line-height: 1.06;
  text-wrap: balance;
}

.engix-contact-page h1 {
  margin-bottom: 18px;
  font-size: clamp(2.8rem, 6vw, 5.4rem);
  font-weight: 850;
}

.engix-contact-page h2 {
  max-width: 20ch;
  margin-bottom: 14px;
  font-size: clamp(2rem, 4vw, 3.3rem);
  font-weight: 800;
}

.engix-contact-page h3 {
  margin-bottom: 8px;
  font-size: clamp(1.1rem, 1.8vw, 1.35rem);
  letter-spacing: -.03em;
  line-height: 1.2;
}

.engix-contact-page p { margin-bottom: 12px; color: var(--mut); }
.engix-contact-page p:last-child { margin-bottom: 0; }
.engix-contact-page a { color: inherit; }
.engix-contact-page svg { flex-shrink: 0; }
.engix-contact-page button { font: inherit; cursor: pointer; }

.engix-contact-page :is(a, button, input, select, textarea):focus-visible {
  outline: 3px solid #4099f2;
  outline-offset: 3px;
}

/* Layout */

.ec-shell {
  width: min(1152px, calc(100% - 48px));
  margin-inline: auto;
}

.ec-section { padding-block: clamp(46px, 6vw, 82px); }
.ec-muted { background: var(--alt); }

.ec-split {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: center;
  gap: clamp(24px, 5vw, 70px);
}

.ec-split > *,
.ec-form-layout > * {
  min-width: 0;
}

.ec-top { align-items: start; }
.ec-heading { margin-bottom: 26px; }

.ec-label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  color: var(--blue);
  font-size: .72rem;
  font-weight: 750;
  letter-spacing: .09em;
  text-transform: uppercase;
}

.ec-label i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #159562;
  animation: ec-ping 2.5s infinite;
}

.ec-ready [data-enter] {
  opacity: 0;
  transform: translateY(14px);
  transition: opacity .65s, transform .7s var(--ease);
  transition-delay: calc(var(--i, 0) * 70ms);
}

.ec-ready [data-enter].ec-in,
.ec-ready [data-enter]:focus-within {
  opacity: 1;
  transform: none;
}

.ec-progress {
  position: fixed;
  inset: 0 0 auto;
  z-index: 80;
  height: 3px;
  background: #2388e8;
  transform-origin: left;
  transform: scaleX(var(--read, 0));
  pointer-events: none;
}

.ec-click {
  position: fixed;
  z-index: 2147483646;
  width: 30px;
  height: 30px;
  border: 2px solid #419df2;
  border-radius: 50%;
  background: #75baff22;
  pointer-events: none;
  animation: ec-click .4s ease-out both;
}

/* White hero, wallpaper and contours */

.ec-hero {
  --ink: #142339;
  --mut: #42566b;
  --blue: #145fae;
  --line: #ccdeed;
  --tint: #eaf5ff;

  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding: clamp(40px, 6vw, 85px) 0 34px;
  background: white;
  color: var(--ink);
}

.ec-wallpaper {
  position: absolute;
  inset: -3%;
  z-index: -2;
  overflow: hidden;
  pointer-events: none;
  animation: ec-wallpaper-light 18s ease-in-out infinite alternate;
}

.ec-wallpaper img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  opacity: .44;
}

.ec-wallpaper::after {
  content: "";
  position: absolute;
  inset: 0;
  background:
    linear-gradient(95deg, #fff 5%, #fffffff2 32%, #ffffff40 74%, #ffffff75),
    linear-gradient(0deg, #ffffffed, transparent 30%);
}

.ec-hero::before,
.ec-hero::after {
  content: "";
  position: absolute;
  z-index: -1;
  pointer-events: none;
}

.ec-hero::before {
  inset: -6%;
  opacity: .53;
  background:
    radial-gradient(ellipse 35% 40% at 77% 36%, #bfeaff, transparent 90%),
    radial-gradient(ellipse 28% 32% at 90% 65%, #dfdcff, transparent 90%),
    radial-gradient(ellipse 32% 18% at 48% 83%, #e1f9fc, transparent 95%);
  animation: ec-wallpaper-light 16s ease-in-out infinite alternate;
}

.ec-hero::after {
  inset: -10% -8%;
  background: repeating-radial-gradient(
    ellipse 88% 100% at 88% -37%,
    transparent 0 14px,
    #559ad03b 15px,
    transparent 16px 22px
  );
  mask-image: linear-gradient(105deg, transparent 22%, #0009 59%, #000 86%);
  animation: ec-wallpaper-flow 22s ease-in-out infinite alternate;
}

.ec-hero h1 span {
  display: block;
  animation: ec-word .75s var(--ease) both;
  animation-delay: calc(var(--i) * 85ms);
}

.ec-hero h1 span:nth-child(3) { color: var(--blue); }
.ec-hero p { max-width: 56ch; }
.engix-contact-page .ec-lead { font-size: 1.12rem; color: var(--ink); }

.ec-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 9px;
  margin-top: 22px;
}

/* Buttons */

.engix-contact-page .ec-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  max-width: 100%;
  min-height: 44px;
  padding: 10px 15px;
  border: 1px solid #1767b8;
  border-radius: 10px;
  background: #1767b8;
  color: white;
  font-size: .9rem;
  font-weight: 680;
  text-decoration: none;
  transition: transform .2s, box-shadow .2s;
}

.engix-contact-page .ec-ghost {
  border-color: var(--line);
  background: var(--panel);
  color: var(--ink);
}

.engix-contact-page :is(a, button):active { filter: brightness(.92); }

.engix-contact-page .ec-link {
  display: inline-flex;
  align-items: center;
  align-self: start;
  gap: 6px;
  margin-top: auto;
  padding-top: 14px;
  color: var(--blue);
  font-size: .9rem;
  font-weight: 700;
  text-decoration: none;
}

.ec-link svg { transition: transform .2s; }
.ec-link:hover svg { transform: translate(2px, -2px); }

/* Hero and context photographs */

.ec-console {
  padding: 12px;
  border: 1px solid #c8daeb;
  border-radius: 22px;
  background: linear-gradient(155deg, white, #f0f7ff);
  box-shadow: 0 26px 65px -36px #275a8a78;
}

.ec-console-head {
  display: flex;
  gap: 6px;
  padding: 2px 4px 10px;
}

.ec-console-head i {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #bdd3e8;
}

.ec-hero-photo,
.ec-context-photo {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  aspect-ratio: 1.25;
  border-radius: 16px;
  background: #112437;
}

.ec-hero-photo img,
.ec-context-photo img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.ec-hero-photo img {
  animation: ec-camera 14s ease-in-out infinite alternate;
}

.ec-hero-photo::after,
.ec-context-photo::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(transparent 30%, #0b1a2bd9);
  pointer-events: none;
}

.ec-overlay {
  position: absolute;
  z-index: 2;
  inset: auto 22px 22px;
  color: white;
}

.ec-overlay span {
  display: block;
  margin-bottom: 8px;
  color: #a9d4ff;
  font-size: .7rem;
  font-weight: 750;
  letter-spacing: .09em;
}

.ec-overlay strong {
  display: block;
  max-width: 420px;
  font-family: "Avenir Next", "Segoe UI", Arial, sans-serif;
  font-size: clamp(1.2rem, 2.2vw, 1.7rem);
  letter-spacing: -.03em;
  line-height: 1.2;
}

.ec-art {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  color: #9fd7ff;
  background:
    radial-gradient(ellipse at 65% 35%, #356b94, transparent 70%),
    #14253a;
}

.ec-art svg { width: 30%; height: 40%; stroke-width: 1; }

/* Revolving details */

.ec-orbit {
  position: absolute;
  inset: 3% 4%;
  z-index: 1;
  pointer-events: none;
}

.ec-orbit i {
  position: absolute;
  inset: 5% 11%;
  border: 1px solid #8cc4f560;
  border-radius: 50%;
  animation: ec-spin 26s linear infinite;
}

.ec-orbit i::after {
  content: "";
  position: absolute;
  left: 14%;
  top: 12%;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #8dd4ff;
  box-shadow: 0 0 12px #5db9ff;
}

.ec-orbit i:nth-child(2) {
  inset: 10% 17%;
  border-style: dashed;
  animation-duration: 36s;
  animation-direction: reverse;
}

.ec-orbit i:nth-child(3) { inset: 0 6%; animation-duration: 48s; }
.ec-orbit i:nth-child(3)::after { background: #72e5c2; }

.ec-mini {
  inset: 15px 15px auto auto;
  width: 98px;
  height: 98px;
  border-radius: 50%;
  background: #102132db;
}

.ec-core {
  position: absolute;
  inset: 35%;
  width: 30%;
  height: 30%;
  color: #a5dbff;
}

/* Quick contact strip */

.ec-strip {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
  margin-top: 34px;
  padding: 18px 0;
  border-block: 1px solid var(--line);
}

.ec-strip > * {
  display: flex;
  align-items: flex-start;
  min-width: 0;
  gap: 10px;
  text-decoration: none;
}

.ec-strip svg { width: 20px; margin-top: 2px; color: var(--blue); }
.ec-strip small { display: block; color: var(--mut); font-size: .8rem; }
.ec-strip b { display: block; font-size: .92rem; line-height: 1.4; }

/* Cards */

.ec-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 22px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--panel);
  transition: transform .3s var(--ease), box-shadow .3s, opacity .65s;
}

.ec-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: var(--tint);
  color: var(--blue);
}

.ec-kicker {
  display: block;
  margin: 18px 0 6px;
  color: var(--blue);
  font-size: .72rem;
  font-weight: 750;
  letter-spacing: .09em;
  text-transform: uppercase;
}

.ec-heading-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: end;
  gap: 30px;
  margin-bottom: 26px;
}

.ec-heading-grid h2 { margin-bottom: 0; }

.ec-enquiry-grid,
.ec-location-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}

.ec-enquiry-image {
  overflow: hidden;
  aspect-ratio: 2.2;
  margin-bottom: 14px;
  border-radius: 11px;
  background: var(--tint);
  pointer-events: none;
}

.ec-enquiry-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform .6s var(--ease);
}

.ec-enquiry-top,
.ec-location-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.ec-enquiry-top { margin-bottom: 20px; }

.ec-enquiry-top > span {
  color: var(--blue);
  font-size: 1.6rem;
  font-weight: 800;
  letter-spacing: -.04em;
}

.ec-enquiry p { font-size: .93rem; }

.ec-lines {
  list-style: none;
  padding: 0;
  margin: 18px 0 0;
}

.ec-lines li {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin: 8px 0;
}

.ec-lines svg { color: var(--blue); }

.ec-in .ec-lines li {
  animation: ec-word .5s both;
  animation-delay: calc(var(--i) * 120ms + 200ms);
}

/* Existing contact form */

.ec-form-section { scroll-margin-top: 96px; }

.ec-form-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  align-items: start;
  gap: clamp(24px, 5vw, 60px);
}

.ec-response {
  display: grid;
  grid-template-columns: 24px minmax(0, 1fr);
  gap: 12px;
  margin: 22px 0;
  padding: 18px;
  border-radius: 14px;
  background: var(--tint);
  box-shadow: inset 3px 0 var(--blue);
}

.ec-response > svg { color: var(--blue); }
.ec-response strong { display: block; margin-bottom: 4px; }

.ec-capabilities > span,
.ec-form-head > span {
  display: block;
  margin-bottom: 12px;
  color: var(--blue);
  font-size: .72rem;
  font-weight: 750;
  letter-spacing: .09em;
}

.ec-capabilities > div {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  padding: 8px 0;
  border-top: 1px solid var(--line);
}

.ec-capabilities svg { margin-top: 4px; color: var(--blue); }
.ec-capabilities p { margin: 0; font-size: .93rem; }

.ec-form-card {
  position: relative;
  min-width: 0;
  overflow: hidden;
  padding: clamp(20px, 3vw, 32px);
  border: 1px solid var(--line);
  border-radius: 22px;
  background: var(--panel);
  box-shadow: 0 26px 65px -40px #275a8a78;
}

.ec-form-card::before {
  content: "";
  position: absolute;
  inset: 0 0 auto;
  height: 3px;
  background: linear-gradient(90deg, #1767b8, #72e5c2, #8dd4ff);
  pointer-events: none;
}

.ec-form-head {
  padding-bottom: 18px;
  margin-bottom: 20px;
  border-bottom: 1px solid var(--line);
}

.ec-form-card form { min-width: 0; max-width: 100%; }

.ec-form-card :is(
  input:not([type="checkbox"], [type="radio"], [type="hidden"], [type="submit"], [type="button"]),
  select,
  textarea
) {
  max-width: 100%;
  min-width: 0;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--bg);
  color: var(--ink);
  font-family: inherit;
  font-size: 16px;
}

.ec-form-card :is(input, select, textarea):focus {
  border-color: var(--blue);
  box-shadow: 0 0 0 4px var(--tint);
}

.ec-form-card :is(button[type="submit"], input[type="submit"]) {
  border: 1px solid #1767b8;
  border-radius: 10px;
  background: #1767b8;
  color: white;
  font-weight: 680;
}

/* Direct contact and locations */

.ec-direct-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.ec-graphic {
  display: block;
  width: 100%;
  height: 62px;
  margin-top: 12px;
  color: var(--blue);
}

.ec-graphic line { stroke: currentColor; opacity: .12; }

.ec-graphic path {
  fill: none;
  stroke: currentColor;
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.ec-in .ec-graphic path {
  stroke-dasharray: 1;
  animation: ec-draw 1.35s var(--ease) .2s both;
}

.ec-graphic rect,
.ec-graphic circle { fill: currentColor; }

.ec-graphic rect {
  transform-box: fill-box;
  transform-origin: bottom;
}

.ec-in .ec-graphic rect {
  animation: ec-grow .7s var(--ease) both;
  animation-delay: calc(var(--i) * 35ms + 200ms);
}

.ec-graphic .ec-faint { opacity: .4; }

.ec-location-top > span {
  color: var(--mut);
  font-size: .8rem;
  font-weight: 700;
}

.ec-pin { position: relative; }

.ec-pin::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 12px;
  pointer-events: none;
  animation: ec-ping-blue 2.6s infinite;
}

.ec-location h3 { font-size: 1.45rem; }

.ec-location address {
  color: var(--mut);
  font-size: .93rem;
  font-style: normal;
  line-height: 1.6;
}

/* Delivery diagram */

.ec-plot {
  margin-top: 22px;
  padding: 12px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--panel);
}

.ec-network {
  display: block;
  width: 100%;
  height: auto;
  color: var(--blue);
  pointer-events: none;
}

.ec-network .ec-wire {
  fill: none;
  stroke: #a6c7df;
  stroke-width: 2;
}

.ec-network .ec-signal {
  fill: none;
  stroke: currentColor;
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-dasharray: 8 92;
  animation: ec-travel 3.8s linear infinite;
}

.ec-reasons { list-style: none; padding: 0; margin: 0; }

.ec-reasons li {
  display: flex;
  gap: 14px;
  padding: 18px 0;
  border-top: 1px solid var(--line);
}

.ec-reasons li:first-child {
  padding-top: 0;
  border-top: 0;
}

/* Closing section */

.ec-final {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding: clamp(52px, 8vw, 105px) 0;
  background:
    radial-gradient(ellipse at 85% 15%, #267cc4, transparent 55%),
    #123f72;
  text-align: center;
}

.ec-final .ec-orbit { inset: -30% 20%; z-index: -1; opacity: .6; }
.ec-final .ec-label { color: #a9d4ff; }
.ec-final h2 { margin: 0 auto; color: white; }
.ec-final p { max-width: 56ch; margin: 14px auto 22px; color: #e0edff; }

.engix-contact-page .ec-final .ec-btn {
  border-color: white;
  background: white;
  color: #123f72;
}

/* Pointer interactions */

@media (hover: hover) and (pointer: fine) {
  .ec-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 14px #19497019;
  }

  .ec-card:hover {
    box-shadow: 0 18px 40px -26px #1d4f7f66;
  }

  .ec-enquiry:hover .ec-icon {
    background: #1767b8;
    color: white;
  }

  .ec-enquiry:hover .ec-enquiry-image img {
    transform: scale(1.05);
  }
}

/* Tablet */

@media (max-width: 1100px) {
  .ec-enquiry-grid,
  .ec-location-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 900px) {
  .ec-split,
  .ec-form-layout,
  .ec-heading-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .ec-console { width: min(100%, 560px); }
  .ec-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); }

  .ec-hero::after {
    mask-image: linear-gradient(165deg, transparent 8%, #0004 45%, #000a 80%);
  }
}

/* Mobile */

@media (max-width: 600px) {
  .ec-shell { width: calc(100% - 32px); }
  .engix-contact-page h1 { font-size: clamp(2.4rem, 12vw, 3.6rem); }

  .ec-enquiry-grid,
  .ec-direct-grid,
  .ec-location-grid,
  .ec-strip {
    grid-template-columns: minmax(0, 1fr);
  }

  .ec-actions > .ec-btn { flex: 1 1 100%; }
  .ec-console { padding: 8px; border-radius: 15px; }
  .ec-hero-photo, .ec-context-photo { aspect-ratio: 1.05; }
  .ec-overlay { inset: auto 16px 16px; }
  .ec-mini { width: 76px; height: 76px; }

  .ec-wallpaper img { object-position: 65% center; }

  .ec-wallpaper::after {
    background: linear-gradient(180deg, #fffffff2 4%, #ffffff75 70%, #fffffff2);
  }
}

/* Motion */

@keyframes ec-wallpaper-light {
  to { transform: translate3d(-2%, 2%, 0) scale(1.04); }
}

@keyframes ec-wallpaper-flow {
  to { transform: translate3d(1.8%, -1.5%, 0) rotate(2deg); }
}

@keyframes ec-word {
  from { opacity: 0; filter: blur(7px); transform: translateY(12px); }
}

@keyframes ec-camera {
  to { transform: scale(1.08) translateX(-1%); }
}

@keyframes ec-spin {
  to { transform: rotate(360deg); }
}

@keyframes ec-draw {
  from { stroke-dashoffset: 1; }
  to { stroke-dashoffset: 0; }
}

@keyframes ec-grow {
  from { transform: scaleY(.08); }
  to { transform: scaleY(1); }
}

@keyframes ec-travel {
  to { stroke-dashoffset: -100; }
}

@keyframes ec-ping {
  0% { box-shadow: 0 0 0 0 #15956266; }
  70% { box-shadow: 0 0 0 7px #15956200; }
}

@keyframes ec-ping-blue {
  0% { box-shadow: 0 0 0 0 #1767b855; }
  70% { box-shadow: 0 0 0 9px #1767b800; }
}

@keyframes ec-click {
  from { opacity: .8; transform: translate(-50%, -50%) scale(.3); }
  to { opacity: 0; transform: translate(-50%, -50%) scale(1.8); }
}

@media (prefers-reduced-motion: reduce) {
  .engix-contact-page *,
  .engix-contact-page *::before,
  .engix-contact-page *::after {
    animation: none !important;
    transition: none !important;
  }

  .ec-ready [data-enter] { opacity: 1; transform: none; }
  .ec-graphic path { stroke-dashoffset: 0; }
  .ec-graphic rect { transform: none; }
  .ec-click { display: none; }
  .ec-enquiry:hover .ec-enquiry-image img { transform: none; }
}
`;