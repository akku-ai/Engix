import { useEffect, useRef, useState } from 'react';
import {
  Database,
  FileText,
  LockKeyhole,
  Mail,
  Moon,
  ShieldCheck,
  Sun,
  UserCheck,
  ArrowUpRight,
} from 'lucide-react';

import usePageTitle from '../hooks/usePageTitle';

const toc = [
  ['about', 'About this policy'],
  ['collect', 'Information we collect'],
  ['use', 'How we use information'],
  ['legal', 'Lawful processing'],
  ['cookies', 'Cookies & analytics'],
  ['sharing', 'Information sharing'],
  ['retention', 'Data retention'],
  ['security', 'Security'],
  ['rights', 'Your choices & rights'],
  ['international', 'International engagements'],
  ['children', 'Children'],
  ['changes', 'Policy updates'],
  ['contact', 'Contact us'],
];

const HEADLINE = ['Your privacy', 'matters to us.'];

/* Same click ring as the Home page */
function pulse(event) {
  const control = event.target.closest?.('button,a');
  if (!control || control.matches(':disabled')) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const box = control.getBoundingClientRect();
  const ring = document.createElement('span');
  ring.className = 'ep-click';
  ring.setAttribute('aria-hidden', 'true');
  ring.style.left = (event.detail ? event.clientX : box.left + box.width / 2) + 'px';
  ring.style.top = (event.detail ? event.clientY : box.top + box.height / 2) + 'px';

  document.body.append(ring);
  ring.addEventListener('animationend', () => ring.remove(), { once: true });
  window.setTimeout(() => ring.remove(), 520);
}

function Section({ id, number, title, children }) {
  return (
    <section id={id} data-enter>
      <span className="engix-legal-number">{number}</span>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default function Privacy() {
  usePageTitle('Privacy Policy');

  const root = useRef(null);
  const [active, setActive] = useState(toc[0][0]);
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem('engix-theme') === 'dark'; }
    catch { return false; }
  });

  /* Reveal on scroll, reading progress and active sidebar link */
  useEffect(() => {
    const page = root.current;

    const reveal = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('ep-in');
          reveal.unobserve(entry.target);
        }
      }
    }, { threshold: 0.05 });

    page.querySelectorAll('[data-enter]').forEach((el) => reveal.observe(el));
    page.classList.add('ep-ready');

    const spy = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(entry.target.id);
      }
    }, { rootMargin: '-30% 0px -60% 0px' });

    page.querySelectorAll('.engix-legal-article > section').forEach((el) => spy.observe(el));

    function scroll() {
      const distance = document.documentElement.scrollHeight - innerHeight;
      page.style.setProperty('--read', distance > 0 ? scrollY / distance : 0);
    }

    scroll();
    window.addEventListener('scroll', scroll, { passive: true });

    return () => {
      reveal.disconnect();
      spy.disconnect();
      page.classList.remove('ep-ready');
      window.removeEventListener('scroll', scroll);
    };
  }, []);

  function toggleTheme() {
    setDark(!dark);
    try { localStorage.setItem('engix-theme', dark ? 'light' : 'dark'); }
    catch { /* The theme still works for this visit. */ }
  }

  return (
    <>
      <main
        className="engix-legal-page"
        data-dark={dark}
        ref={root}
        onClickCapture={pulse}
      >
        <div className="ep-progress" aria-hidden="true" />

        {/* HERO */}

        <section className="engix-legal-hero">
          <div className="ep-orbit" aria-hidden="true"><i /><i /><i /></div>

          <div className="engix-legal-shell">
            <span className="engix-legal-badge">
              <i aria-hidden="true" /> PRIVACY POLICY
            </span>

            <h1 aria-label="Your privacy matters to us.">
              {HEADLINE.map((line, i) => (
                <span aria-hidden="true" key={line} style={{ '--i': i }}>{line}</span>
              ))}
            </h1>

            <p>
              This Privacy Policy explains how Engix Tech Private
              Limited collects, uses, stores and protects personal
              information when you visit our website, contact our team,
              submit an enquiry or engage with our services.
            </p>

            <div className="engix-legal-meta">
              <span>Effective date: 22 August 2026</span>
              <span>Last updated: 22 August 2026</span>

              <button
                type="button"
                className="ep-theme"
                onClick={toggleTheme}
                aria-label={dark ? 'Use light theme' : 'Use dark theme'}
              >
                {dark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>
          </div>
        </section>

        {/* SUMMARY */}

        <section className="engix-legal-summary">
          <div className="engix-legal-shell">
            <div className="engix-legal-summary-grid">
              <article data-enter style={{ '--d': 0 }}>
                <span className="ep-icon"><UserCheck size={28} /></span>
                <h3>Information you provide</h3>
                <p>
                  Contact details, company information,
                  project requirements and other information
                  you choose to submit.
                </p>
              </article>

              <article data-enter style={{ '--d': 1 }}>
                <span className="ep-icon"><Database size={28} /></span>
                <h3>How we use it</h3>
                <p>
                  To respond to enquiries, provide services,
                  communicate with clients and improve our
                  website and business operations.
                </p>
              </article>

              <article data-enter style={{ '--d': 2 }}>
                <span className="ep-icon"><ShieldCheck size={28} /></span>
                <h3>How we protect it</h3>
                <p>
                  We use reasonable technical and organizational
                  safeguards intended to protect personal
                  information from unauthorized access or misuse.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* CONTENT */}

        <section className="engix-legal-content">
          <div className="engix-legal-shell">
            <div className="engix-legal-layout">
              <aside className="engix-legal-sidebar" aria-label="On this page">
                <span>ON THIS PAGE</span>

                {toc.map(([id, label]) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    className={active === id ? 'is-active' : undefined}
                    aria-current={active === id ? 'location' : undefined}
                  >
                    {label}
                  </a>
                ))}
              </aside>

              <div className="engix-legal-article">
                <Section id="about" number="01" title="About this Privacy Policy">
                  <p>
                    This Privacy Policy applies to the website
                    operated by Engix Tech Private Limited
                    (“Engix”, “we”, “our” or “us”), including
                    engix.world and pages operated under that domain.
                  </p>
                  <p>
                    It applies to personal information collected
                    through website forms, email, telephone,
                    WhatsApp, consultations and other business
                    communications with Engix.
                  </p>
                  <p>
                    By using our website or voluntarily providing
                    information to us, you acknowledge the practices
                    described in this Privacy Policy.
                  </p>
                </Section>

                <Section id="collect" number="02" title="Information we may collect">
                  <p>
                    The information we collect depends on how you
                    interact with Engix.
                  </p>

                  <h3>Information you provide directly</h3>
                  <ul>
                    <li>First name and last name.</li>
                    <li>Business email address.</li>
                    <li>Telephone or WhatsApp number.</li>
                    <li>Company or organization name.</li>
                    <li>Job role or business function.</li>
                    <li>Country or region.</li>
                    <li>Services you are interested in.</li>
                    <li>
                      Project budget or expected timeline,
                      where voluntarily provided.
                    </li>
                    <li>
                      Messages, project requirements and
                      business enquiries.
                    </li>
                    <li>
                      Information included in emails,
                      calls or other communication with us.
                    </li>
                  </ul>

                  <h3>Information collected automatically</h3>
                  <p>
                    When analytics, advertising or similar
                    technologies are enabled, we may receive
                    technical information such as:
                  </p>
                  <ul>
                    <li>IP address.</li>
                    <li>Browser and device information.</li>
                    <li>Pages viewed and approximate visit duration.</li>
                    <li>Referring website or advertising source.</li>
                    <li>
                      Interactions with forms, buttons,
                      calls or WhatsApp links.
                    </li>
                    <li>
                      General geographic information derived
                      from technical data.
                    </li>
                  </ul>
                </Section>

                <Section id="use" number="03" title="How we use your information">
                  <p>
                    We may use personal information for legitimate
                    business purposes including:
                  </p>
                  <ul>
                    <li>Responding to enquiries and consultation requests.</li>
                    <li>Understanding your project or business requirements.</li>
                    <li>Preparing proposals, estimates or commercial discussions.</li>
                    <li>
                      Providing software, marketing, website,
                      AI, cloud and related technology services.
                    </li>
                    <li>Managing ongoing client relationships.</li>
                    <li>Providing customer or technical support.</li>
                    <li>Communicating about requested services.</li>
                    <li>Improving our website, services and user experience.</li>
                    <li>Measuring advertising and marketing performance.</li>
                    <li>Detecting fraud, misuse or security issues.</li>
                    <li>
                      Meeting legal, regulatory, tax or accounting obligations.
                    </li>
                  </ul>
                  <p className="ep-highlight">
                    We do not sell your personal information
                    to third parties.
                  </p>
                </Section>

                <Section id="legal" number="04" title="Lawful processing">
                  <p>
                    Engix processes personal information for
                    lawful business purposes, including responding
                    to requests initiated by you, providing requested
                    services, administering business relationships,
                    complying with legal obligations and, where
                    applicable, processing information with your consent.
                  </p>
                  <p>
                    Where consent is used as the basis for a particular
                    activity, you may contact us to withdraw that
                    consent for future processing, subject to applicable
                    law and any information we are required to retain.
                  </p>
                </Section>

                <Section id="cookies" number="05" title="Cookies, analytics and advertising">
                  <p>
                    Our website may use cookies and similar technologies
                    to support website functionality, understand visitor
                    behavior and measure marketing performance.
                  </p>
                  <p>
                    We may use services such as Google Analytics,
                    Google Tag Manager and Google Ads measurement tools.
                    These services may process technical information
                    relating to website visits and interactions according
                    to their own terms and privacy practices.
                  </p>
                  <p>
                    If advertising conversion tracking is enabled,
                    we may measure actions such as:
                  </p>
                  <ul>
                    <li>Enquiry form submissions.</li>
                    <li>Telephone link clicks.</li>
                    <li>WhatsApp link clicks.</li>
                    <li>Consultation or project enquiry actions.</li>
                  </ul>
                  <p>
                    You may control cookies through your browser settings
                    and, where available, website cookie controls.
                    Disabling certain technologies may affect some
                    website functionality or measurement.
                  </p>
                </Section>

                <Section id="sharing" number="06" title="When information may be shared">
                  <p>
                    We may share information only where reasonably
                    necessary for business operations, service delivery
                    or legal compliance.
                  </p>
                  <ul>
                    <li>Hosting and cloud infrastructure providers.</li>
                    <li>Email and communication service providers.</li>
                    <li>Website analytics and advertising platforms.</li>
                    <li>
                      Payment providers where payment services
                      are involved.
                    </li>
                    <li>
                      Professional advisers such as accountants,
                      legal advisers or auditors where required.
                    </li>
                    <li>
                      Contractors or service partners involved
                      in delivering an agreed client engagement.
                    </li>
                    <li>
                      Government, regulatory or law-enforcement
                      authorities where disclosure is legally required.
                    </li>
                  </ul>
                  <p>
                    Service providers are expected to use information
                    only for the purposes for which it is provided
                    and subject to applicable contractual and legal
                    requirements.
                  </p>
                </Section>

                <Section id="retention" number="07" title="How long we retain information">
                  <p>
                    We retain personal information only for as long as
                    reasonably necessary for the purpose for which it
                    was collected, including business communication,
                    service delivery, record keeping, dispute resolution
                    and legal or regulatory requirements.
                  </p>
                  <p>
                    Enquiries that do not result in a business engagement
                    may be retained for a reasonable period so that we can
                    manage follow-up communication and maintain appropriate
                    business records.
                  </p>
                  <p>
                    Client records may be retained for longer where
                    reasonably necessary for contractual, accounting,
                    legal, security or compliance purposes.
                  </p>
                </Section>

                <Section id="security" number="08" title="Information security">
                  <p>
                    We use reasonable administrative, organizational
                    and technical safeguards designed to protect
                    personal information against unauthorized access,
                    loss, alteration, disclosure or misuse.
                  </p>
                  <p>
                    These safeguards may include controlled access,
                    secure server configurations, HTTPS encryption,
                    authentication controls and appropriate access
                    restrictions.
                  </p>
                  <p>
                    No internet transmission or electronic storage
                    method can be guaranteed to be completely secure,
                    and therefore we cannot guarantee absolute security.
                  </p>
                </Section>

                <Section id="rights" number="09" title="Your choices and rights">
                  <p>
                    Subject to applicable law, you may contact Engix
                    regarding personal information that we hold about you.
                  </p>
                  <ul>
                    <li>Information about how your personal data is used.</li>
                    <li>Correction of inaccurate or incomplete information.</li>
                    <li>Deletion of information where appropriate.</li>
                    <li>
                      Withdrawal of consent for future processing
                      where consent is the applicable basis.
                    </li>
                    <li>That we stop certain marketing communication.</li>
                  </ul>
                  <p>
                    We may need to verify your identity before processing
                    certain privacy-related requests.
                  </p>
                </Section>

                <Section id="international" number="10" title="International engagements">
                  <p>
                    Engix operates from India and may work with clients,
                    technology providers and service providers located
                    in other countries.
                  </p>
                  <p>
                    As a result, information connected with an international
                    engagement may be processed or stored in jurisdictions
                    outside your country. Where applicable, we take reasonable
                    steps to handle such information in accordance with
                    applicable data-protection requirements and contractual
                    obligations.
                  </p>
                </Section>

                <Section id="children" number="11" title="Children's information">
                  <p>
                    Engix's website and services are primarily intended
                    for businesses and professional users.
                  </p>
                  <p>
                    We do not knowingly seek to collect personal
                    information from children through our business
                    enquiry forms. If you believe a child has submitted
                    personal information to us inappropriately, please
                    contact us so that we can review the matter.
                  </p>
                </Section>

                <Section id="changes" number="12" title="Changes to this policy">
                  <p>
                    We may update this Privacy Policy from time to time
                    to reflect changes in our services, technology,
                    business practices or legal requirements.
                  </p>
                  <p>
                    The latest version will be published on this page
                    with an updated effective or revision date.
                  </p>
                </Section>

                <Section id="contact" number="13" title="Contact Engix">
                  <p>
                    For questions about this Privacy Policy or requests
                    relating to personal information, contact:
                  </p>

                  <div className="engix-legal-contact">
                    <strong>Engix Tech Private Limited</strong>
                    <span>Varanasi, Uttar Pradesh, India</span>

                    <a href="mailto:hello@engix.world">
                      <span className="ep-icon ep-icon-sm"><Mail size={19} /></span>
                      hello@engix.world
                    </a>

                    <a href="tel:+917355985134">
                      <span className="ep-icon ep-icon-sm"><FileText size={19} /></span>
                      +91 7355985134
                    </a>
                  </div>
                </Section>
              </div>
            </div>
          </div>
        </section>

        {/* BOTTOM */}

        <section className="engix-legal-notice">
          <div className="ep-orbit" aria-hidden="true"><i /><i /><i /></div>

          <div className="engix-legal-shell" data-enter>
            <span className="ep-icon ep-icon-light ep-lock"><LockKeyhole size={28} /></span>

            <div>
              <h3>Have a privacy question?</h3>
              <p>
                Contact our team at hello@engix.world
                and we will review your request.
              </p>
            </div>

            <a href="mailto:hello@engix.world" className="ep-notice-btn">
              Contact Engix
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <style>{`
        html {
          scroll-behavior: smooth;
          scroll-padding-top: 96px;
        }

        body:has(.engix-legal-page) { margin: 0; }

        .engix-legal-page {
          --bg: #fff;
          --alt: #f3f6fa;
          --panel: #fff;
          --ink: #171b23;
          --muted: #536174;
          --line: #dce4ed;
          --blue: #1767b8;
          --tint: #e7f1fd;
          --ease: cubic-bezier(.16, 1, .3, 1);

          display: block;
          color: var(--ink);
          background: var(--bg);
          font: 400 1rem/1.6 system-ui, sans-serif;
          overflow-x: clip;
          overflow-wrap: anywhere;
          -webkit-font-smoothing: antialiased;
        }

        .engix-legal-page[data-dark="true"] {
          --bg: #151a22;
          --alt: #10151d;
          --panel: #1d2531;
          --ink: #f4f7fb;
          --muted: #b4c1d1;
          --line: #344254;
          --blue: #83c2ff;
          --tint: #21364c;
        }

        .engix-legal-page *,
        .engix-legal-page *::before,
        .engix-legal-page *::after { box-sizing: border-box; }

        .engix-legal-page :is(h1, h2, h3) {
          color: var(--ink);
          font-family: "Avenir Next", "Segoe UI", Arial, sans-serif;
        }

        .engix-legal-page :is(a, button):focus-visible {
          outline: 3px solid #4099f2;
          outline-offset: 3px;
        }

        .engix-legal-shell {
          width: min(1180px, calc(100% - 48px));
          margin: 0 auto;
        }

        /* Reveal, progress, click ring */

        .ep-ready [data-enter] {
          opacity: 0;
          transform: translateY(14px);
          transition: opacity .65s, transform .7s var(--ease);
          transition-delay: calc(var(--d, 0) * 90ms);
        }

        .ep-ready .ep-in { opacity: 1; transform: none; }

        .ep-progress {
          position: fixed;
          inset: 0 0 auto;
          height: 3px;
          z-index: 1001;
          background: #2388e8;
          transform-origin: left;
          transform: scaleX(var(--read, 0));
          pointer-events: none;
        }

        .ep-click {
          position: fixed;
          z-index: 2147483646;
          pointer-events: none;
          width: 30px;
          height: 30px;
          border: 2px solid #419df2;
          border-radius: 50%;
          background: #75baff22;
          animation: ep-click .4s ease-out both;
        }

        /* HERO */

        .engix-legal-hero {
          --bg: #fff;
          --panel: #fff;
          --ink: #142339;
          --muted: #42566b;
          --blue: #145fae;
          --line: #ccdeed;
          --tint: #eaf5ff;

          position: relative;
          isolation: isolate;
          overflow: hidden;
          color-scheme: light;
          padding: 90px 0 75px;
          color: var(--ink);
          background: #fff;
          border-bottom: 1px solid var(--line);
        }

        .engix-legal-hero::before,
        .engix-legal-hero::after {
          content: "";
          position: absolute;
          z-index: -2;
          pointer-events: none;
        }

        .engix-legal-hero::before {
          inset: -6%;
          background:
            radial-gradient(ellipse 35% 40% at 77% 36%, #bfeaff, transparent 90%),
            radial-gradient(ellipse 28% 32% at 90% 65%, #dfdcff, transparent 90%),
            radial-gradient(ellipse 32% 18% at 48% 83%, #e1f9fc, transparent 95%);
          animation: ep-wallpaper-light 16s ease-in-out infinite alternate;
        }

        .engix-legal-hero::after {
          inset: -10% -8%;
          background: repeating-radial-gradient(
            ellipse 88% 100% at 88% -37%,
            transparent 0 14px,
            #559ad03b 15px,
            transparent 16px 22px
          );
          mask-image: linear-gradient(105deg, transparent 22%, #0009 59%, #000 86%);
          animation: ep-wallpaper-flow 22s ease-in-out infinite alternate;
        }

        .engix-legal-hero .ep-orbit {
          right: -4%;
          top: 50%;
          width: min(460px, 45vw);
          transform: translateY(-50%);
        }

        .engix-legal-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 13px;
          border-radius: 999px;
          background: var(--tint);
          color: var(--blue);
          font-size: 14px;
          font-weight: 800;
          letter-spacing: .08em;
        }

        .engix-legal-badge i {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #159562;
          animation: ep-ping 2.5s infinite;
        }

        .engix-legal-hero h1 {
          max-width: 900px;
          margin: 22px 0 0;
          font-size: clamp(3.4rem, 6vw, 6rem);
          line-height: .98;
          letter-spacing: -.055em;
          font-weight: 850;
        }

        .engix-legal-hero h1 span {
          display: block;
          animation: ep-word .75s var(--ease) both;
          animation-delay: calc(var(--i) * 110ms);
        }

        .engix-legal-hero h1 span:nth-child(2) { color: var(--blue); }

        .engix-legal-hero .engix-legal-shell > p {
          max-width: 850px;
          margin: 25px 0 0;
          color: var(--muted);
          font-size: clamp(1.15rem, 1.6vw, 1.4rem);
          line-height: 1.7;
          animation: ep-word .8s var(--ease) .25s both;
        }

        .engix-legal-meta {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 10px 25px;
          margin-top: 30px;
          color: var(--muted);
          font-size: 14px;
        }

        .engix-legal-meta > span {
          padding: 6px 12px;
          background: #ffffffb3;
          border: 1px solid var(--line);
          border-radius: 99px;
        }

        .ep-theme {
          display: grid;
          place-items: center;
          width: 42px;
          height: 42px;
          color: var(--ink);
          background: var(--panel);
          border: 1px solid var(--line);
          border-radius: 12px;
          cursor: pointer;
        }

        /* Orbit graphic */

        .ep-orbit {
          position: absolute;
          z-index: -1;
          aspect-ratio: 1;
          pointer-events: none;
        }

        .ep-orbit i {
          position: absolute;
          inset: 8%;
          border: 1px solid #5599d760;
          border-radius: 50%;
          animation: ep-spin 30s linear infinite;
        }

        .ep-orbit i::after {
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

        .ep-orbit i:nth-child(2) {
          inset: 20%;
          border-style: dashed;
          animation-duration: 40s;
          animation-direction: reverse;
        }

        .ep-orbit i:nth-child(3) { inset: 0; animation-duration: 55s; }
        .ep-orbit i:nth-child(3)::after { background: #72e5c2; }

        /* Icon tiles */

        .ep-icon {
          display: grid;
          place-items: center;
          width: 54px;
          height: 54px;
          flex: none;
          color: var(--blue);
          background: var(--tint);
          border-radius: 14px;
          transition: background .25s, color .25s, transform .3s var(--ease);
        }

        .ep-icon-sm { width: 38px; height: 38px; border-radius: 10px; }

        /* SUMMARY */

        .engix-legal-summary {
          padding: 55px 0;
          background: var(--alt);
        }

        .engix-legal-summary-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 14px;
        }

        .engix-legal-summary-grid article {
          padding: 28px;
          background: var(--panel);
          border: 1px solid var(--line);
          border-radius: 18px;
        }

        .ep-ready .engix-legal-summary-grid article {
          transition: opacity .65s, transform .7s var(--ease), box-shadow .3s, border-color .3s;
        }

        .engix-legal-summary-grid h3 {
          margin: 20px 0 9px;
          font-size: 21px;
          letter-spacing: -.02em;
        }

        .engix-legal-summary-grid p {
          margin: 0;
          color: var(--muted);
          font-size: 16px;
          line-height: 1.65;
        }

        /* LAYOUT */

        .engix-legal-content {
          padding: 45px 0 100px;
          background: var(--bg);
        }

        .engix-legal-layout {
          display: grid;
          grid-template-columns: 250px minmax(0, 1fr);
          gap: 80px;
          align-items: start;
        }

        .engix-legal-sidebar {
          position: sticky;
          top: 96px;
          display: flex;
          flex-direction: column;
          gap: 2px;
          padding: 20px;
          background: var(--panel);
          border: 1px solid var(--line);
          border-radius: 18px;
        }

        .engix-legal-sidebar > span {
          margin-bottom: 10px;
          color: var(--blue);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .08em;
        }

        .engix-legal-sidebar a {
          position: relative;
          padding: 6px 10px;
          color: var(--muted);
          text-decoration: none;
          font-size: 14px;
          line-height: 1.4;
          border-radius: 8px;
          transition: color .2s, background .2s, padding .3s var(--ease);
        }

        .engix-legal-sidebar a:hover { color: var(--ink); background: var(--alt); }

        .engix-legal-sidebar a.is-active {
          padding-left: 16px;
          color: var(--blue);
          background: var(--tint);
          font-weight: 650;
        }

        .engix-legal-sidebar a.is-active::before {
          content: "";
          position: absolute;
          left: 6px;
          top: 50%;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: currentColor;
          transform: translateY(-50%);
        }

        /* ARTICLE */

        .engix-legal-article { max-width: 790px; }

        .engix-legal-article section {
          padding-bottom: 55px;
          margin-bottom: 55px;
          border-bottom: 1px solid var(--line);
          scroll-margin-top: 96px;
        }

        .engix-legal-article section:last-child { margin-bottom: 0; }

        .engix-legal-number {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
          color: var(--blue);
          font-size: 14px;
          font-weight: 800;
        }

        .engix-legal-number::after {
          content: "";
          width: 0;
          height: 2px;
          background: currentColor;
          border-radius: 2px;
          transition: width .8s var(--ease) .2s;
        }

        .ep-in .engix-legal-number::after { width: 36px; }

        .engix-legal-article h2 {
          margin: 0 0 22px;
          font-size: clamp(2rem, 3.4vw, 3.2rem);
          font-weight: 800;
          line-height: 1.05;
          letter-spacing: -.04em;
        }

        .engix-legal-article h3 {
          margin: 28px 0 10px;
          font-size: 21px;
          letter-spacing: -.02em;
        }

        .engix-legal-article p {
          margin: 0 0 17px;
          color: var(--muted);
          font-size: 17px;
          line-height: 1.78;
        }

        .engix-legal-article ul {
          margin: 18px 0 25px;
          padding: 0;
          list-style: none;
        }

        .engix-legal-article li {
          position: relative;
          margin-bottom: 10px;
          padding-left: 26px;
          color: var(--muted);
          font-size: 17px;
          line-height: 1.65;
        }

        .engix-legal-article li::before {
          content: "";
          position: absolute;
          left: 4px;
          top: .62em;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--tint);
          box-shadow: 0 0 0 2px var(--blue);
        }

        .ep-in li {
          animation: ep-word .5s var(--ease) both;
          animation-delay: 200ms;
        }

        /* CONTACT */

        .engix-legal-contact {
          margin-top: 28px;
          padding: 28px;
          display: grid;
          gap: 14px;
          background: var(--alt);
          border: 1px solid var(--line);
          border-radius: 18px;
        }

        .engix-legal-contact strong,
        .engix-legal-contact > span { display: block; }

        .engix-legal-contact strong { font-size: 18px; }
        .engix-legal-contact > span { color: var(--muted); font-size: 15px; }

        .engix-legal-contact a {
          width: max-content;
          max-width: 100%;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: var(--ink);
          text-decoration: none;
          font-size: 16px;
          font-weight: 650;
          transition: color .2s;
        }

        /* NOTICE */

        .engix-legal-notice {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: 42px 0;
          background: radial-gradient(ellipse at 85% 15%, #267cc4, transparent 55%), #123f72;
        }

        .engix-legal-notice .ep-orbit {
          right: -6%;
          top: -120%;
          width: 420px;
          opacity: .6;
        }

        .engix-legal-notice .ep-orbit i { border-color: #8cc4f570; }

        .engix-legal-notice .engix-legal-shell {
          display: grid;
          grid-template-columns: auto 1fr;
          gap: 18px;
          align-items: start;
        }

        .ep-icon-light { color: #fff; background: #ffffff1f; }

        .engix-legal-notice h3 {
          margin: 0;
          color: #fff;
          font-size: 21px;
        }

        .engix-legal-notice p {
          max-width: 800px;
          margin: 6px 0 0;
          color: #e0edff;
          font-size: 15px;
          line-height: 1.65;
        }

        /* Hover */

        @media (hover: hover) {
          .engix-legal-summary-grid article:hover {
            transform: translateY(-4px);
            border-color: #bdd3e8;
            box-shadow: 0 18px 40px -26px #1d4f7f66;
          }

          .engix-legal-summary-grid article:hover .ep-icon,
          .engix-legal-contact a:hover .ep-icon {
            background: #1767b8;
            color: #fff;
            transform: rotate(-6deg);
          }

          .engix-legal-contact a:hover { color: var(--blue); }
        }

        /* Keyframes */

        @keyframes ep-wallpaper-light { to { transform: translate3d(-2%, 2%, 0) scale(1.04); } }
        @keyframes ep-wallpaper-flow { to { transform: translate3d(1.8%, -1.5%, 0) rotate(2deg); } }
        @keyframes ep-word { from { opacity: 0; filter: blur(6px); transform: translateY(12px); } }
        @keyframes ep-spin { to { transform: rotate(360deg); } }

        @keyframes ep-ping {
          0% { box-shadow: 0 0 0 0 #15956266; }
          70% { box-shadow: 0 0 0 7px #15956200; }
        }

        @keyframes ep-click {
          from { opacity: .8; transform: translate(-50%, -50%) scale(.3); }
          to { opacity: 0; transform: translate(-50%, -50%) scale(1.8); }
        }

        /* Responsive */

        @media (max-width: 900px) {
          .engix-legal-layout { grid-template-columns: 1fr; gap: 35px; }
          .engix-legal-sidebar { display: none; }
          .engix-legal-article { max-width: 100%; }

          .engix-legal-hero::after {
            mask-image: linear-gradient(165deg, transparent 8%, #0004 45%, #000a 80%);
          }
        }

        @media (max-width: 650px) {
          .engix-legal-shell { width: calc(100% - 32px); }
          .engix-legal-hero { padding: 55px 0 50px; }
          .engix-legal-hero h1 { font-size: clamp(2.6rem, 12vw, 3.4rem); }
          .engix-legal-hero .ep-orbit { width: 300px; right: -40%; opacity: .6; }
          .engix-legal-summary-grid { grid-template-columns: 1fr; }
          .engix-legal-content { padding: 30px 0 70px; }

          .engix-legal-article p,
          .engix-legal-article li { font-size: 16px; }

          .engix-legal-notice .engix-legal-shell { grid-template-columns: 1fr; }
        }

        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }

          .engix-legal-page *,
          .engix-legal-page *::before,
          .engix-legal-page *::after {
            animation: none !important;
            transition: none !important;
          }

          .ep-ready [data-enter] { opacity: 1; transform: none; }
          .engix-legal-number::after { width: 36px; }
          .ep-click { display: none; }
        }
      
        /* Privacy-only additions */

        .ep-highlight {
          padding: 14px 18px;
          color: var(--ink) !important;
          font-weight: 650;
          background: var(--tint);
          border-radius: 12px;
          box-shadow: inset 3px 0 var(--blue);
        }

        .engix-legal-notice .engix-legal-shell {
          grid-template-columns: auto 1fr auto;
          align-items: center;
        }

        .ep-lock { animation: ep-bob 3.5s ease-in-out infinite; }

        .ep-notice-btn {
          position: relative;
          overflow: hidden;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 48px;
          padding: 0 18px;
          background: #fff;
          color: #123f72;
          border-radius: 10px;
          text-decoration: none;
          font-size: 15px;
          font-weight: 700;
          white-space: nowrap;
          transition: transform .2s, box-shadow .2s;
        }

        .ep-notice-btn::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(110deg, transparent 35%, #cfe6ff99 50%, transparent 65%);
          transform: translateX(-120%);
          animation: ep-shine 4.5s ease-in-out infinite;
        }

        @media (hover: hover) {
          .ep-notice-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 24px #0a1f3a80;
          }
        }

        @keyframes ep-bob { 50% { transform: translateY(-4px); } }

        @keyframes ep-shine {
          0%, 60% { transform: translateX(-120%); }
          100% { transform: translateX(120%); }
        }

        @media (max-width: 650px) {
          .engix-legal-notice .engix-legal-shell {
            grid-template-columns: 1fr;
            align-items: start;
          }

          .ep-notice-btn { width: 100%; }
        }

        @media (prefers-reduced-motion: reduce) {
          .ep-lock, .ep-notice-btn::after { animation: none !important; }
        }
      `}</style>
    </>
  );
}
