import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react';

function Linkedin({ size = 22, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" {...props}>
      <rect x="3" y="8" width="4" height="13" rx=".5" />
      <circle cx="5" cy="4" r="2" />
      <path d="M11 21V8h4v2c1-2 6-3 6 3v8h-4v-7c0-3-2-3-2 0v7Z" />
    </svg>
  );
}

function Instagram({ size = 22, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function Github({ size = 22, ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M9 21v-3c-4 1-4-2-6-3m12 6v-4c0-1-.3-1.6-.8-2 3-.3 5.8-1.4 5.8-6a5 5 0 0 0-1.4-3.5c.1-1 .1-2-.4-3.5 0 0-1.2-.3-3.8 1.4a13 13 0 0 0-6.8 0C5 1.7 3.8 2 3.8 2c-.5 1.5-.5 2.5-.4 3.5A5 5 0 0 0 2 9c0 4.6 2.8 5.7 5.8 6-.5.4-.8 1-.8 2v4" />
    </svg>
  );
}

/* Same ENGIX wordmark as the Navbar; letters follow currentColor */
function EngixLogo() {
  return (
    <svg
      className="ef-wordmark"
      viewBox="210 284 1180 232"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="currentColor">
        <path d="M220 294H421V333H260V377H406V416H260V466H421V505H220Z" />
        <path d="M478 294H521L639 428V294H682V505H639L521 373V505H478Z" />
        <path d="M788 294H965V335H802Q779 335 779 358V441Q779 465 802 465H924V424H882V384H965V485Q965 505 945 505H788Q738 505 738 455V344Q738 294 788 294Z" />
        <path d="M1022 294H1062V505H1022Z" />
      </g>
      <path
        className="ef-wordmark-x"
        d="M1119 294H1189L1249 361L1309 294H1379L1284 400L1379 505H1309L1249 438L1189 505H1119L1214 400Z"
      />
    </svg>
  );
}

const companyLinks = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Projects', path: '/portfolio' },
  { label: 'Blog & Resources', path: '/blog' },
  { label: 'Contact', path: '/contact' },
];

const capabilities = [
  'Custom Software Development',
  'Web & Mobile Development',
  'UI/UX Design',
  'AI & Workflow Automation',
  'Backend & API Engineering',
  'Cloud & DevOps',
];

const marketingServices = [
  'Search Engine Optimisation',
  'Paid Advertising',
  'Social Media Marketing',
  'Content & Email Marketing',
  'Branding & Creative Design',
];

const defaultLocations = [
  { id: 'india', label: 'Varanasi, India', address: '552 Sahityanaka Mod, Ramnagar, Varanasi' },
  { id: 'usa-one', label: 'Las Vegas, USA', address: '4617 Calderwood St, Las Vegas, NV 89103, USA' },
  { id: 'usa-two', label: 'Austin, USA', address: '223 TX-343 Loop, Austin, TX 78701, USA' },
  { id: 'canada', label: 'Calgary, Canada', address: '618-640 5 Ave SW, Calgary, AB, Canada' },
];

// Add your actual public profile URLs.
// Empty URLs remain hidden, avoiding non-working links.
const defaultSocialLinks = {
  linkedin: '',
  github: '',
  instagram: '',
};

const socialPlatforms = [
  { key: 'linkedin', label: 'LinkedIn', icon: Linkedin },
  { key: 'github', label: 'GitHub', icon: Github },
  { key: 'instagram', label: 'Instagram', icon: Instagram },
];

const contacts = [
  { href: 'mailto:hello@engix.world', icon: Mail, label: 'Email', value: 'akash@engix.world' },
  { href: 'tel:+917355985134', icon: Phone, label: 'Phone', value: '+91 7355985134' },
  { href: 'tel:+918960958818', icon: Phone, label: 'Phone', value: '+91 8960958818' },
];

function isWebUrl(value) {
  try {
    return ['https:', 'http:'].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

export default function Footer({
  locations = defaultLocations,
  socialLinks = defaultSocialLinks,
}) {
  const root = useRef(null);

  const visibleLocations = locations.filter((location) => location.address?.trim());
  const visibleSocials = socialPlatforms.filter((platform) =>
    isWebUrl(socialLinks[platform.key])
  );

  /* Reveal sections as the footer scrolls into view (same as Home) */
  useEffect(() => {
    const footer = root.current;
    if (!footer || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('ef-in');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.08 });

    footer.querySelectorAll('[data-enter]').forEach((el) => observer.observe(el));
    footer.classList.add('ef-ready');

    return () => {
      observer.disconnect();
      footer.classList.remove('ef-ready');
    };
  }, [visibleLocations.length]);

  return (
    <>
      <footer className="engix-footer" ref={root}>
        <div className="ef-glow" aria-hidden="true" />

        <div className="ef-shell">
          <div className="ef-top">
            <div className="ef-brand" data-enter>
              <Link to="/" className="ef-logo" aria-label="Engix Home">
                <EngixLogo />
              </Link>

              <p>
                Engix Tech Private Limited provides IT services, custom
                software development and digital marketing for businesses in
                India and international markets.
              </p>

              <p>
                From websites and applications to automation and marketing
                campaigns, we shape our work around your requirements,
                customers and business priorities.
              </p>

              {visibleSocials.length > 0 && (
                <div className="ef-socials" aria-label="Engix social profiles">
                  {visibleSocials.map((platform) => {
                    const Icon = platform.icon;

                    return (
                      <a
                        key={platform.key}
                        href={socialLinks[platform.key]}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Engix on ${platform.label} (opens in a new tab)`}
                      >
                        <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              )}
            </div>

            <nav className="ef-column" aria-label="Footer company navigation" data-enter style={{ '--d': 1 }}>
              <h3>Company</h3>
              {companyLinks.map((item, i) => (
                <Link key={item.path} to={item.path} style={{ '--i': i }}>{item.label}</Link>
              ))}
            </nav>

            <nav className="ef-column" aria-label="Footer IT services" data-enter style={{ '--d': 2 }}>
              <h3>IT Services</h3>
              {capabilities.map((item, i) => (
                <Link key={item} to="/services" style={{ '--i': i }}>{item}</Link>
              ))}
            </nav>

            <nav className="ef-column" aria-label="Footer digital marketing services" data-enter style={{ '--d': 3 }}>
              <h3>Digital Marketing</h3>
              {marketingServices.map((item, i) => (
                <Link key={item} to="/services" style={{ '--i': i }}>{item}</Link>
              ))}
            </nav>
          </div>

          <section className="ef-block" aria-labelledby="engix-footer-connect-title" data-enter>
            <h3 id="engix-footer-connect-title">Connect with Engix</h3>

            <div className="ef-contact-grid">
              {contacts.map(({ href, icon: Icon, label, value }, i) => (
                <a key={href} href={href} className="ef-contact" style={{ '--i': i }}>
                  <span className="ef-icon"><Icon size={22} aria-hidden="true" /></span>
                  <span>
                    <small>{label}</small>
                    <strong>{value}</strong>
                  </span>
                  <ArrowUpRight className="ef-arrow" size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
          </section>

          {visibleLocations.length > 0 && (
            <section className="ef-block" aria-labelledby="engix-footer-locations-title" data-enter>
              <h3 id="engix-footer-locations-title">Locations</h3>

              <div className="ef-location-grid">
                {visibleLocations.map((location, i) => (
                  <article key={location.id} className="ef-location" style={{ '--i': i }}>
                    <span className="ef-icon ef-pin">
                      <MapPin size={22} aria-hidden="true" />
                    </span>

                    <div>
                      <h4>{location.label}</h4>
                      <address>{location.address}</address>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          <section className="ef-cta" aria-labelledby="engix-footer-cta-title" data-enter>
            <div className="ef-orbit" aria-hidden="true"><i /><i /><i /></div>

            <svg className="ef-wave" viewBox="0 0 240 68" preserveAspectRatio="none" aria-hidden="true">
              <path pathLength="1" d="M3 57C33 56 38 29 65 38S105 49 127 27S167 41 190 19S218 22 237 5" />
              <path className="ef-faint" pathLength="1" d="M3 63C30 49 51 62 79 48S118 55 147 38S190 44 237 26" />
            </svg>

            <div className="ef-cta-copy">
              <span className="ef-label"><i aria-hidden="true" /> LET’S DISCUSS YOUR REQUIREMENTS</span>

              <h2 id="engix-footer-cta-title">
                Plan Your Next Digital Initiative with Engix.
              </h2>

              <p>
                Tell us what you need to build, improve or promote. We will
                discuss the relevant services, scope and next steps.
              </p>
            </div>

            <Link to="/contact" className="ef-cta-button">
              Discuss your project
              <ArrowUpRight size={22} aria-hidden="true" />
            </Link>
          </section>

          <div className="ef-bottom">
            <p>
              © {new Date().getFullYear()} Engix Tech Private Limited. All
              rights reserved.
            </p>

            <nav className="ef-bottom-links" aria-label="Legal information">
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Terms & Conditions</Link>
            </nav>
          </div>
        </div>
      </footer>

      <style>{`
        /* Uses the same dark palette as the Home page's dark theme */
        .engix-footer {
          --ef-bg: #10151d;
          --ef-panel: #1d2531;
          --ef-ink: #f4f7fb;
          --ef-muted: #b4c1d1;
          --ef-line: #344254;
          --ef-blue: #83c2ff;
          --ef-logo-blue: #2183e3;
          --ef-tint: #21364c;
          --ef-ease: cubic-bezier(.16, 1, .3, 1);

          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: 52px 0 22px;
          color: var(--ef-ink);
          background: var(--ef-bg);
          font-family: inherit;
          font-size: 16px;
          line-height: 1.7;
          overflow-wrap: anywhere;
        }

        /* Animated gradient line along the top edge */
        .engix-footer::before {
          content: "";
          position: absolute;
          inset: 0 0 auto;
          height: 3px;
          background: linear-gradient(90deg, #1767b8, #72e5c2, #83c2ff, #2183e3, #1767b8);
          background-size: 200% 100%;
          animation: ef-bar 8s linear infinite;
        }

        /* Slow drifting glow behind the footer */
        .ef-glow {
          position: absolute;
          inset: -10%;
          z-index: -1;
          pointer-events: none;
          background:
            radial-gradient(ellipse 30% 35% at 85% 10%, #1767b833, transparent 70%),
            radial-gradient(ellipse 28% 30% at 8% 70%, #72e5c21a, transparent 70%),
            radial-gradient(ellipse 25% 25% at 55% 95%, #83c2ff1a, transparent 70%);
          animation: ef-drift 18s ease-in-out infinite alternate;
        }

        .engix-footer *,
        .engix-footer *::before,
        .engix-footer *::after { box-sizing: border-box; }

        .engix-footer :where(h2, h3, h4, p, address) { margin: 0; }
        .engix-footer svg { flex-shrink: 0; }

        .engix-footer a:focus-visible {
          outline: 3px solid #4099f2;
          outline-offset: 3px;
        }

        .ef-shell {
          width: min(1260px, calc(100% - 56px));
          margin-inline: auto;
        }

        /* Scroll reveal */

        .ef-ready [data-enter] {
          opacity: 0;
          transform: translateY(16px);
          transition: opacity .7s, transform .8s var(--ef-ease);
          transition-delay: calc(var(--d, 0) * 90ms);
        }

        .ef-ready .ef-in { opacity: 1; transform: none; }

        .ef-ready .ef-column > a { opacity: 0; transform: translateX(-8px); }

        .ef-ready .ef-in.ef-column > a {
          animation: ef-slide .55s var(--ef-ease) both;
          animation-delay: calc(var(--d, 0) * 90ms + var(--i) * 45ms + 150ms);
        }

        .ef-ready :is(.ef-contact, .ef-location) { opacity: 0; }

        .ef-ready .ef-in :is(.ef-contact, .ef-location) {
          animation: ef-rise .6s var(--ef-ease) both;
          animation-delay: calc(var(--i) * 90ms + 120ms);
        }

        /* Top columns */

        .ef-top {
          display: grid;
          grid-template-columns: minmax(0, 1.35fr) minmax(0, .65fr) repeat(2, minmax(0, 1fr));
          gap: 28px;
          padding-bottom: 32px;
        }

        .ef-brand { min-width: 0; }

        .ef-logo {
          display: inline-flex;
          color: #fff;
          border-radius: 6px;
        }

        .ef-wordmark { display: block; height: 30px; width: auto; }

        .ef-wordmark-x {
          fill: var(--ef-logo-blue);
          transform-box: fill-box;
          transform-origin: center;
          transition: transform .5s var(--ef-ease);
          filter: drop-shadow(0 0 0 #2183e300);
          animation: ef-x-glow 4s ease-in-out infinite;
        }

        .ef-brand p {
          margin-top: 18px;
          color: var(--ef-muted);
          font-size: 16px;
          line-height: 1.75;
        }

        .ef-socials {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 20px;
        }

        .ef-socials a {
          display: grid;
          place-items: center;
          width: 44px;
          height: 44px;
          color: var(--ef-blue);
          background: var(--ef-panel);
          border: 1px solid var(--ef-line);
          border-radius: 12px;
          transition: background .2s, color .2s, transform .2s;
        }

        .engix-footer h3 {
          margin-bottom: 16px;
          color: #fff;
          font-family: "Avenir Next", "Segoe UI", Arial, sans-serif;
          font-size: 21px;
          font-weight: 750;
          line-height: 1.35;
          letter-spacing: -.02em;
        }

        .ef-column {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          min-width: 0;
        }

        .ef-column > a {
          position: relative;
          display: flex;
          align-items: center;
          min-height: 44px;
          padding: 8px 0;
          color: var(--ef-muted);
          font-size: 16px;
          line-height: 1.5;
          text-decoration: none;
          transition: color .2s, transform .25s var(--ef-ease);
        }

        /* Underline that grows on hover */
        .ef-column > a::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 8px;
          width: 100%;
          height: 1px;
          background: var(--ef-blue);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform .35s var(--ef-ease);
        }

        /* Contact + locations */

        .ef-block {
          padding: 28px 0;
          border-top: 1px solid var(--ef-line);
        }

        .ef-contact-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }

        .ef-location-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
        }

        .ef-contact,
        .ef-location {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          min-width: 0;
          padding: 18px 20px;
          background: var(--ef-panel);
          border: 1px solid var(--ef-line);
          border-radius: 16px;
          color: var(--ef-ink);
          text-decoration: none;
          transition: transform .3s var(--ef-ease), box-shadow .3s, border-color .2s;
        }

        .ef-contact { align-items: center; }

        .ef-icon {
          display: grid;
          place-items: center;
          width: 44px;
          height: 44px;
          flex: none;
          color: var(--ef-blue);
          background: var(--ef-tint);
          border-radius: 12px;
          transition: background .25s, color .25s;
        }

        .ef-contact small {
          display: block;
          color: var(--ef-muted);
          font-size: 14px;
        }

        .ef-contact strong { font-size: 17px; font-weight: 650; }

        .ef-arrow {
          margin-left: auto;
          color: var(--ef-muted);
          transition: transform .2s, color .2s;
        }

        .ef-pin { position: relative; }

        .ef-pin::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: 12px;
          animation: ef-ping-blue 2.6s infinite;
          animation-delay: calc(var(--i, 0) * .4s);
        }

        .ef-location h4 {
          margin-bottom: 8px;
          color: #fff;
          font-size: 19px;
          font-weight: 700;
          line-height: 1.4;
        }

        .ef-location address {
          color: var(--ef-muted);
          font-size: 16px;
          font-style: normal;
          line-height: 1.65;
        }

        /* CTA panel */

        .ef-cta {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto;
          align-items: center;
          gap: 28px;
          margin: 8px 0 28px;
          padding: clamp(28px, 4vw, 44px);
          border: 1px solid #2a5d93;
          border-radius: 22px;
          background: radial-gradient(ellipse at 85% 15%, #267cc4, transparent 55%), #123f72;
          color: #fff;
        }

        .ef-label {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #a9d4ff;
          font-size: 13px;
          font-weight: 750;
          letter-spacing: .065em;
        }

        .ef-label i {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #34c38f;
          animation: ef-ping 2.5s infinite;
        }

        .ef-cta h2 {
          max-width: 830px;
          margin: 16px 0;
          color: #fff;
          font-family: "Avenir Next", "Segoe UI", Arial, sans-serif;
          font-size: clamp(29px, 2.85vw, 42px);
          font-weight: 800;
          line-height: 1.2;
          letter-spacing: -.035em;
          text-wrap: balance;
        }

        .ef-cta p {
          max-width: 780px;
          color: #e0edff;
          font-size: 17px;
          line-height: 1.7;
        }

        .ef-cta-button {
          position: relative;
          overflow: hidden;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          min-height: 50px;
          padding: 13px 18px;
          background: #fff;
          color: #123f72;
          border-radius: 10px;
          font-size: 16px;
          font-weight: 700;
          text-decoration: none;
          white-space: nowrap;
          transition: transform .2s, box-shadow .2s;
        }

        /* Light sweep across the button */
        .ef-cta-button::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(110deg, transparent 35%, #cfe6ff99 50%, transparent 65%);
          transform: translateX(-120%);
          animation: ef-shine 4.5s ease-in-out infinite;
        }

        .ef-cta-button svg { transition: transform .2s; }

        .ef-orbit {
          position: absolute;
          right: -8%;
          top: -60%;
          width: 460px;
          aspect-ratio: 1;
          z-index: -1;
          pointer-events: none;
          opacity: .55;
        }

        .ef-orbit i {
          position: absolute;
          inset: 8%;
          border: 1px solid #8cc4f570;
          border-radius: 50%;
          animation: ef-spin 30s linear infinite;
        }

        .ef-orbit i::after {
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

        .ef-orbit i:nth-child(2) {
          inset: 20%;
          border-style: dashed;
          animation-duration: 40s;
          animation-direction: reverse;
        }

        .ef-orbit i:nth-child(3) { inset: 0; animation-duration: 55s; }
        .ef-orbit i:nth-child(3)::after { background: #72e5c2; }

        /* Line chart drawn across the bottom of the CTA */
        .ef-wave {
          position: absolute;
          left: 0;
          bottom: 0;
          z-index: -1;
          width: 100%;
          height: 45%;
          color: #83c2ff;
          opacity: .35;
          pointer-events: none;
        }

        .ef-wave path {
          fill: none;
          stroke: currentColor;
          stroke-width: 1.5;
          stroke-linecap: round;
          stroke-dasharray: 1;
          stroke-dashoffset: 1;
          vector-effect: non-scaling-stroke;
        }

        .ef-wave .ef-faint { opacity: .5; }

        .ef-in .ef-wave path { animation: ef-draw 2s var(--ef-ease) .3s both; }
        .ef-in .ef-wave .ef-faint { animation-delay: .6s; }

        /* Bottom bar */

        .ef-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px 24px;
          padding-top: 20px;
          border-top: 1px solid var(--ef-line);
        }

        .ef-bottom p { color: var(--ef-muted); font-size: 14px; line-height: 1.6; }

        .ef-bottom-links { display: flex; flex-wrap: wrap; gap: 12px 24px; }

        .ef-bottom-links a {
          display: inline-flex;
          align-items: center;
          min-height: 44px;
          color: var(--ef-muted);
          font-size: 14px;
          text-decoration: none;
          transition: color .2s;
        }

        /* Hover */

        @media (hover: hover) {
          .ef-logo:hover .ef-wordmark-x { transform: rotate(90deg); }

          .ef-socials a:hover {
            background: #1767b8;
            color: #fff;
            transform: translateY(-3px);
          }

          .ef-column > a:hover {
            color: #fff;
            transform: translateX(4px);
          }

          .ef-column > a:hover::after { transform: scaleX(1); }

          .ef-contact:hover,
          .ef-location:hover {
            transform: translateY(-4px);
            border-color: #4a6b92;
            box-shadow: 0 20px 40px -24px #000c;
          }

          .ef-contact:hover .ef-icon,
          .ef-location:hover .ef-icon {
            background: #1767b8;
            color: #fff;
          }

          .ef-contact:hover .ef-arrow {
            color: var(--ef-blue);
            transform: translate(3px, -3px);
          }

          .ef-cta-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 24px #0a1f3a80;
          }

          .ef-cta-button:hover svg { transform: translate(2px, -2px); }

          .ef-bottom-links a:hover { color: #fff; }
        }

        .engix-footer :is(a):active { filter: brightness(.92); }

        /* Keyframes */

        @keyframes ef-spin { to { transform: rotate(360deg); } }
        @keyframes ef-bar { to { background-position: -200% 0; } }
        @keyframes ef-drift { to { transform: translate3d(2%, -2%, 0) scale(1.05); } }
        @keyframes ef-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
        @keyframes ef-rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
        @keyframes ef-slide { from { opacity: 0; transform: translateX(-8px); } to { opacity: 1; transform: none; } }

        @keyframes ef-shine {
          0%, 60% { transform: translateX(-120%); }
          100% { transform: translateX(120%); }
        }

        @keyframes ef-x-glow {
          50% { filter: drop-shadow(0 0 6px #2183e399); }
        }

        @keyframes ef-ping {
          0% { box-shadow: 0 0 0 0 #34c38f66; }
          70% { box-shadow: 0 0 0 7px #34c38f00; }
        }

        @keyframes ef-ping-blue {
          0% { box-shadow: 0 0 0 0 #83c2ff55; }
          70% { box-shadow: 0 0 0 9px #83c2ff00; }
        }

        /* Tablet */

        @media (max-width: 1100px) {
          .ef-top { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
          .ef-brand { grid-column: 1 / -1; max-width: 820px; }
          .ef-location-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }

        @media (max-width: 820px) {
          .ef-shell { width: calc(100% - 40px); }
          .ef-contact-grid { grid-template-columns: minmax(0, 1fr); }
          .ef-cta { grid-template-columns: minmax(0, 1fr); gap: 20px; }
          .ef-cta-button { justify-self: start; }
          .ef-orbit { width: 360px; top: -30%; right: -35%; }
        }

        /* Mobile */

        @media (max-width: 540px) {
          .engix-footer { padding-top: 40px; }
          .ef-shell { width: calc(100% - 32px); }

          .ef-top,
          .ef-location-grid { grid-template-columns: minmax(0, 1fr); }

          .ef-brand { grid-column: auto; }
          .ef-wordmark { height: 26px; }
          .ef-label { font-size: 11px; letter-spacing: .045em; }

          .ef-cta-button { width: 100%; justify-content: space-between; }
          .ef-bottom { flex-direction: column; align-items: flex-start; }
        }

        @media (prefers-reduced-motion: reduce) {
          .engix-footer *,
          .engix-footer *::before,
          .engix-footer *::after,
          .engix-footer::before {
            animation: none !important;
            transition: none !important;
          }

          .ef-ready [data-enter],
          .ef-ready .ef-column > a,
          .ef-ready :is(.ef-contact, .ef-location) { opacity: 1; transform: none; }

          .ef-wave path { stroke-dashoffset: 0; }
        }
      `}</style>
    </>
  );
}
