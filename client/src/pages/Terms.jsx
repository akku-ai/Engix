import { useEffect, useRef, useState } from 'react';
import {
  BriefcaseBusiness,
  CircleAlert,
  FileCheck2,
  Mail,
  Moon,
  Scale,
  ShieldCheck,
  Sun,
} from 'lucide-react';

import usePageTitle from '../hooks/usePageTitle';

const toc = [
  ['acceptance', 'Acceptance'],
  ['company', 'About Engix'],
  ['website', 'Website use'],
  ['services', 'Services'],
  ['enquiries', 'Enquiries & proposals'],
  ['payments', 'Fees & payments'],
  ['client', 'Client responsibilities'],
  ['ip', 'Intellectual property'],
  ['thirdparty', 'Third-party services'],
  ['marketing', 'Marketing services'],
  ['warranties', 'Warranties'],
  ['liability', 'Liability'],
  ['termination', 'Termination'],
  ['law', 'Governing law'],
  ['changes', 'Updates'],
  ['contact', 'Contact'],
];

const HEADLINE = ['Clear terms for using', 'Engix digital services.'];

/* Same click ring as the Home page */
function pulse(event) {
  const control = event.target.closest?.('button,a');
  if (!control || control.matches(':disabled')) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const box = control.getBoundingClientRect();
  const ring = document.createElement('span');
  ring.className = 'et-click';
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
      <span className="engix-terms-number">{number}</span>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default function Terms() {
  usePageTitle('Terms & Conditions');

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
          entry.target.classList.add('et-in');
          reveal.unobserve(entry.target);
        }
      }
    }, { threshold: 0.05 });

    page.querySelectorAll('[data-enter]').forEach((el) => reveal.observe(el));
    page.classList.add('et-ready');

    const spy = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(entry.target.id);
      }
    }, { rootMargin: '-30% 0px -60% 0px' });

    page.querySelectorAll('.engix-terms-article > section').forEach((el) => spy.observe(el));

    function scroll() {
      const distance = document.documentElement.scrollHeight - innerHeight;
      page.style.setProperty('--read', distance > 0 ? scrollY / distance : 0);
    }

    scroll();
    window.addEventListener('scroll', scroll, { passive: true });

    return () => {
      reveal.disconnect();
      spy.disconnect();
      page.classList.remove('et-ready');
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
        className="engix-terms-page"
        data-dark={dark}
        ref={root}
        onClickCapture={pulse}
      >
        <div className="et-progress" aria-hidden="true" />

        {/* HERO */}

        <section className="engix-terms-hero">
          <div className="et-orbit" aria-hidden="true"><i /><i /><i /></div>

          <div className="engix-terms-shell">
            <span className="engix-terms-badge">
              <i aria-hidden="true" /> TERMS & CONDITIONS
            </span>

            <h1 aria-label="Clear terms for using Engix digital services.">
              {HEADLINE.map((line, i) => (
                <span aria-hidden="true" key={line} style={{ '--i': i }}>{line}</span>
              ))}
            </h1>

            <p>
              These Terms & Conditions govern your use of
              the Engix website and establish general terms
              relating to enquiries, proposals and services
              offered by Engix Tech Private Limited.
            </p>

            <div className="engix-terms-meta">
              <span>Effective date: 22 August 2026</span>
              <span>Last updated: 22 August 2026</span>

              <button
                type="button"
                className="et-theme"
                onClick={toggleTheme}
                aria-label={dark ? 'Use light theme' : 'Use dark theme'}
              >
                {dark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>
          </div>
        </section>

        {/* SUMMARY */}

        <section className="engix-terms-summary">
          <div className="engix-terms-shell">
            <div className="engix-terms-summary-grid">
              <article data-enter style={{ '--d': 0 }}>
                <span className="et-icon"><FileCheck2 size={28} /></span>
                <h3>Website use</h3>
                <p>
                  You may use the Engix website for lawful
                  informational and business purposes.
                </p>
              </article>

              <article data-enter style={{ '--d': 1 }}>
                <span className="et-icon"><BriefcaseBusiness size={28} /></span>
                <h3>Client engagements</h3>
                <p>
                  Project-specific scope, fees and timelines
                  are governed by the proposal, agreement
                  or statement of work accepted by the client.
                </p>
              </article>

              <article data-enter style={{ '--d': 2 }}>
                <span className="et-icon"><Scale size={28} /></span>
                <h3>Fair commercial terms</h3>
                <p>
                  Our general website terms do not replace
                  written contractual terms agreed for a
                  specific project or service.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* CONTENT */}

        <section className="engix-terms-content">
          <div className="engix-terms-shell">
            <div className="engix-terms-layout">
              <aside className="engix-terms-sidebar" aria-label="On this page">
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

              <div className="engix-terms-article">
                <Section id="acceptance" number="01" title="Acceptance of these terms">
                  <p>
                    These Terms & Conditions (“Terms”) apply to
                    your use of the Engix Tech Private Limited
                    website, including engix.world and related pages
                    operated by Engix.
                  </p>
                  <p>
                    By accessing or using this website, you agree
                    to use it in accordance with these Terms and
                    applicable law.
                  </p>
                  <p>
                    If you do not agree with these Terms, you
                    should discontinue use of the website.
                  </p>
                </Section>

                <Section id="company" number="02" title="About Engix">
                  <p>
                    Engix Tech Private Limited is a technology
                    company providing services that may include
                    software development, web application development,
                    website development, mobile applications,
                    artificial intelligence solutions, automation,
                    cloud and DevOps services, UI/UX design,
                    digital marketing and related technology services.
                  </p>
                  <p>
                    Information published on the website is provided
                    for general business and informational purposes.
                  </p>
                </Section>

                <Section id="website" number="03" title="Permitted use of the website">
                  <p>
                    You may access and use our website for lawful
                    personal, professional and business purposes.
                  </p>
                  <p>You must not:</p>
                  <ul>
                    <li>
                      Attempt to gain unauthorized access to our
                      systems, servers or accounts.
                    </li>
                    <li>
                      Interfere with the security, integrity or
                      operation of the website.
                    </li>
                    <li>
                      Use automated tools in a way that causes
                      unreasonable load or disruption.
                    </li>
                    <li>
                      Upload or transmit malicious software,
                      viruses or harmful code.
                    </li>
                    <li>
                      Use the website for fraudulent, unlawful
                      or abusive purposes.
                    </li>
                    <li>
                      Copy, reproduce or commercially exploit
                      Engix content without appropriate authorization.
                    </li>
                  </ul>
                </Section>

                <Section id="services" number="04" title="Services and project engagements">
                  <p>
                    Website descriptions of Engix capabilities
                    are general descriptions and do not constitute
                    a binding commitment to provide any particular
                    service, result, feature or timeline.
                  </p>
                  <p>
                    Specific project work will normally be governed
                    by a separate proposal, quotation, statement
                    of work, service agreement, email confirmation
                    or other written commercial arrangement.
                  </p>
                  <p>
                    Where project-specific contractual terms conflict
                    with these general website Terms, the project-specific
                    written agreement will govern that engagement.
                  </p>
                </Section>

                <Section id="enquiries" number="05" title="Enquiries, consultations and proposals">
                  <p>
                    Submitting an enquiry or booking an initial
                    consultation does not automatically create
                    a client-service relationship or bind Engix
                    to undertake a project.
                  </p>
                  <p>
                    A business relationship is established only
                    when the relevant scope, commercial terms
                    and other required conditions have been
                    mutually accepted.
                  </p>
                  <p>
                    Proposals, estimates and quotations may be
                    subject to validity periods and assumptions
                    stated in the relevant communication.
                  </p>
                </Section>

                <Section id="payments" number="06" title="Fees, invoices and payments">
                  <p>
                    Fees for professional services are determined
                    based on the project scope, engagement model
                    and written commercial agreement.
                  </p>
                  <p>
                    Payment schedules, deposits, milestones,
                    taxes and due dates will be specified in
                    the applicable proposal, invoice or agreement.
                  </p>
                  <p>
                    Unless otherwise agreed in writing, work may
                    be paused where invoices remain overdue or
                    agreed payment requirements are not met.
                  </p>
                </Section>

                <Section id="client" number="07" title="Client responsibilities">
                  <p>
                    Successful delivery may depend on timely
                    cooperation from the client.
                  </p>
                  <ul>
                    <li>Providing accurate project requirements.</li>
                    <li>
                      Providing required content, branding,
                      credentials and business information.
                    </li>
                    <li>Giving timely approvals and feedback.</li>
                    <li>
                      Ensuring they have rights to materials
                      supplied to Engix.
                    </li>
                    <li>
                      Ensuring business claims and supplied
                      content comply with applicable law.
                    </li>
                    <li>
                      Maintaining appropriate access to
                      third-party platforms required for delivery.
                    </li>
                  </ul>
                </Section>

                <Section id="ip" number="08" title="Intellectual property">
                  <h3>Engix materials</h3>
                  <p>
                    The Engix name, branding, website design,
                    website text, graphics, layouts, software,
                    processes and other materials owned by Engix
                    are protected by applicable intellectual
                    property laws.
                  </p>

                  <h3>Client project work</h3>
                  <p>
                    Ownership and licensing of project deliverables
                    will be determined by the applicable proposal
                    or client agreement.
                  </p>
                  <p>
                    Unless otherwise agreed, ownership transfer
                    of specifically commissioned deliverables may
                    be subject to full payment of all applicable fees.
                  </p>

                  <h3>Third-party components</h3>
                  <p>
                    Projects may include open-source software,
                    third-party libraries, licensed assets,
                    cloud services, APIs or other materials that
                    remain subject to their respective licenses
                    and terms.
                  </p>
                </Section>

                <Section id="thirdparty" number="09" title="Third-party platforms and services">
                  <p>
                    Engix projects may integrate or rely on
                    third-party services such as hosting providers,
                    cloud platforms, advertising networks,
                    payment gateways, analytics platforms,
                    domain registrars, messaging services,
                    application stores and APIs.
                  </p>
                  <p>
                    These third-party services operate under their
                    own terms, pricing, availability and policies.
                  </p>
                  <p>
                    Engix is not responsible for outages, account
                    restrictions, pricing changes or service changes
                    caused solely by third-party providers beyond
                    our reasonable control.
                  </p>
                </Section>

                <Section id="marketing" number="10" title="Digital marketing and advertising services">
                  <p>
                    Where Engix provides SEO, advertising,
                    social media or digital marketing services,
                    performance can be influenced by many external
                    factors including competition, market demand,
                    advertising budgets, search-engine algorithms,
                    platform policies, website quality and customer
                    behavior.
                  </p>
                  <p>
                    Statements about expected timelines, growth
                    opportunities or campaign objectives represent
                    planning expectations and should not be interpreted
                    as guarantees of a specific ranking, revenue,
                    number of leads, customer acquisition result
                    or advertising return.
                  </p>
                  <p>
                    Advertising expenditure paid to platforms such
                    as Google or Meta may be separate from Engix
                    professional service fees unless expressly
                    stated otherwise.
                  </p>
                </Section>

                <Section id="warranties" number="11" title="Website information and warranties">
                  <p>
                    We aim to keep information on our website
                    accurate and useful, but website content may
                    occasionally contain errors, become outdated
                    or require revision.
                  </p>
                  <p>
                    The website is provided on an “as available”
                    basis. To the extent permitted by applicable
                    law, Engix does not make warranties that the
                    website will always be uninterrupted, completely
                    error-free or suitable for every particular purpose.
                  </p>
                </Section>

                <Section id="liability" number="12" title="Limitation of liability">
                  <p>
                    To the extent permitted by applicable law,
                    Engix will not be liable for indirect,
                    incidental, special or consequential loss
                    arising solely from the use or inability
                    to use this website.
                  </p>
                  <p>
                    Liability relating to paid professional
                    services will be governed by the applicable
                    client agreement, proposal or statement of work.
                  </p>
                  <p>
                    Nothing in these Terms is intended to exclude
                    liability that cannot lawfully be excluded
                    under applicable law.
                  </p>
                </Section>

                <Section id="termination" number="13" title="Suspension or termination">
                  <p>
                    We may restrict access to our website or services
                    where reasonably necessary for security,
                    misuse prevention, legal compliance or protection
                    of Engix systems and users.
                  </p>
                  <p>
                    Termination or suspension of individual client
                    projects will be governed by the terms agreed
                    for that engagement.
                  </p>
                </Section>

                <Section id="law" number="14" title="Governing law">
                  <p>
                    These general website Terms are governed by
                    the laws of India, subject to any different
                    jurisdiction or dispute-resolution provisions
                    contained in a specific written client agreement.
                  </p>
                </Section>

                <Section id="changes" number="15" title="Changes to these Terms">
                  <p>
                    Engix may update these Terms to reflect changes
                    in our services, website, business practices
                    or applicable requirements.
                  </p>
                  <p>
                    Updated Terms will be published on this page
                    together with the applicable revision date.
                  </p>
                </Section>

                <Section id="contact" number="16" title="Contact us">
                  <p>
                    Questions regarding these Terms & Conditions
                    may be directed to:
                  </p>

                  <div className="engix-terms-contact">
                    <strong>Engix Tech Private Limited</strong>
                    <span>Varanasi, Uttar Pradesh, India</span>

                    <a href="mailto:hello@engix.world">
                      <span className="et-icon et-icon-sm"><Mail size={19} /></span>
                      hello@engix.world
                    </a>

                    <a href="tel:+917355985134">
                      <span className="et-icon et-icon-sm"><ShieldCheck size={19} /></span>
                      +91 7355985134
                    </a>
                  </div>
                </Section>
              </div>
            </div>
          </div>
        </section>

        {/* NOTICE */}

        <section className="engix-terms-notice">
          <div className="et-orbit" aria-hidden="true"><i /><i /><i /></div>

          <div className="engix-terms-shell" data-enter>
            <span className="et-icon et-icon-light"><CircleAlert size={28} /></span>

            <div>
              <h3>Project agreements take priority</h3>
              <p>
                Specific Engix client engagements may have their
                own proposal, statement of work or service agreement.
                Those agreed terms govern the relevant project.
              </p>
            </div>
          </div>
        </section>
      </main>

      <style>{`
        html {
          scroll-behavior: smooth;
          scroll-padding-top: 96px;
        }

        body:has(.engix-terms-page) { margin: 0; }

        .engix-terms-page {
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

        .engix-terms-page[data-dark="true"] {
          --bg: #151a22;
          --alt: #10151d;
          --panel: #1d2531;
          --ink: #f4f7fb;
          --muted: #b4c1d1;
          --line: #344254;
          --blue: #83c2ff;
          --tint: #21364c;
        }

        .engix-terms-page *,
        .engix-terms-page *::before,
        .engix-terms-page *::after { box-sizing: border-box; }

        .engix-terms-page :is(h1, h2, h3) {
          color: var(--ink);
          font-family: "Avenir Next", "Segoe UI", Arial, sans-serif;
        }

        .engix-terms-page :is(a, button):focus-visible {
          outline: 3px solid #4099f2;
          outline-offset: 3px;
        }

        .engix-terms-shell {
          width: min(1180px, calc(100% - 48px));
          margin: 0 auto;
        }

        /* Reveal, progress, click ring */

        .et-ready [data-enter] {
          opacity: 0;
          transform: translateY(14px);
          transition: opacity .65s, transform .7s var(--ease);
          transition-delay: calc(var(--d, 0) * 90ms);
        }

        .et-ready .et-in { opacity: 1; transform: none; }

        .et-progress {
          position: fixed;
          inset: 0 0 auto;
          height: 3px;
          z-index: 1001;
          background: #2388e8;
          transform-origin: left;
          transform: scaleX(var(--read, 0));
          pointer-events: none;
        }

        .et-click {
          position: fixed;
          z-index: 2147483646;
          pointer-events: none;
          width: 30px;
          height: 30px;
          border: 2px solid #419df2;
          border-radius: 50%;
          background: #75baff22;
          animation: et-click .4s ease-out both;
        }

        /* HERO */

        .engix-terms-hero {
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

        .engix-terms-hero::before,
        .engix-terms-hero::after {
          content: "";
          position: absolute;
          z-index: -2;
          pointer-events: none;
        }

        .engix-terms-hero::before {
          inset: -6%;
          background:
            radial-gradient(ellipse 35% 40% at 77% 36%, #bfeaff, transparent 90%),
            radial-gradient(ellipse 28% 32% at 90% 65%, #dfdcff, transparent 90%),
            radial-gradient(ellipse 32% 18% at 48% 83%, #e1f9fc, transparent 95%);
          animation: et-wallpaper-light 16s ease-in-out infinite alternate;
        }

        .engix-terms-hero::after {
          inset: -10% -8%;
          background: repeating-radial-gradient(
            ellipse 88% 100% at 88% -37%,
            transparent 0 14px,
            #559ad03b 15px,
            transparent 16px 22px
          );
          mask-image: linear-gradient(105deg, transparent 22%, #0009 59%, #000 86%);
          animation: et-wallpaper-flow 22s ease-in-out infinite alternate;
        }

        .engix-terms-hero .et-orbit {
          right: -4%;
          top: 50%;
          width: min(460px, 45vw);
          transform: translateY(-50%);
        }

        .engix-terms-badge {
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

        .engix-terms-badge i {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #159562;
          animation: et-ping 2.5s infinite;
        }

        .engix-terms-hero h1 {
          max-width: 900px;
          margin: 22px 0 0;
          font-size: clamp(3.4rem, 6vw, 6rem);
          line-height: .98;
          letter-spacing: -.055em;
          font-weight: 850;
        }

        .engix-terms-hero h1 span {
          display: block;
          animation: et-word .75s var(--ease) both;
          animation-delay: calc(var(--i) * 110ms);
        }

        .engix-terms-hero h1 span:nth-child(2) { color: var(--blue); }

        .engix-terms-hero .engix-terms-shell > p {
          max-width: 850px;
          margin: 25px 0 0;
          color: var(--muted);
          font-size: clamp(1.15rem, 1.6vw, 1.4rem);
          line-height: 1.7;
          animation: et-word .8s var(--ease) .25s both;
        }

        .engix-terms-meta {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 10px 25px;
          margin-top: 30px;
          color: var(--muted);
          font-size: 14px;
        }

        .engix-terms-meta > span {
          padding: 6px 12px;
          background: #ffffffb3;
          border: 1px solid var(--line);
          border-radius: 99px;
        }

        .et-theme {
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

        .et-orbit {
          position: absolute;
          z-index: -1;
          aspect-ratio: 1;
          pointer-events: none;
        }

        .et-orbit i {
          position: absolute;
          inset: 8%;
          border: 1px solid #5599d760;
          border-radius: 50%;
          animation: et-spin 30s linear infinite;
        }

        .et-orbit i::after {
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

        .et-orbit i:nth-child(2) {
          inset: 20%;
          border-style: dashed;
          animation-duration: 40s;
          animation-direction: reverse;
        }

        .et-orbit i:nth-child(3) { inset: 0; animation-duration: 55s; }
        .et-orbit i:nth-child(3)::after { background: #72e5c2; }

        /* Icon tiles */

        .et-icon {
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

        .et-icon-sm { width: 38px; height: 38px; border-radius: 10px; }

        /* SUMMARY */

        .engix-terms-summary {
          padding: 55px 0;
          background: var(--alt);
        }

        .engix-terms-summary-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 14px;
        }

        .engix-terms-summary-grid article {
          padding: 28px;
          background: var(--panel);
          border: 1px solid var(--line);
          border-radius: 18px;
        }

        .et-ready .engix-terms-summary-grid article {
          transition: opacity .65s, transform .7s var(--ease), box-shadow .3s, border-color .3s;
        }

        .engix-terms-summary-grid h3 {
          margin: 20px 0 9px;
          font-size: 21px;
          letter-spacing: -.02em;
        }

        .engix-terms-summary-grid p {
          margin: 0;
          color: var(--muted);
          font-size: 16px;
          line-height: 1.65;
        }

        /* LAYOUT */

        .engix-terms-content {
          padding: 45px 0 100px;
          background: var(--bg);
        }

        .engix-terms-layout {
          display: grid;
          grid-template-columns: 250px minmax(0, 1fr);
          gap: 80px;
          align-items: start;
        }

        .engix-terms-sidebar {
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

        .engix-terms-sidebar > span {
          margin-bottom: 10px;
          color: var(--blue);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .08em;
        }

        .engix-terms-sidebar a {
          position: relative;
          padding: 6px 10px;
          color: var(--muted);
          text-decoration: none;
          font-size: 14px;
          line-height: 1.4;
          border-radius: 8px;
          transition: color .2s, background .2s, padding .3s var(--ease);
        }

        .engix-terms-sidebar a:hover { color: var(--ink); background: var(--alt); }

        .engix-terms-sidebar a.is-active {
          padding-left: 16px;
          color: var(--blue);
          background: var(--tint);
          font-weight: 650;
        }

        .engix-terms-sidebar a.is-active::before {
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

        .engix-terms-article { max-width: 790px; }

        .engix-terms-article section {
          padding-bottom: 55px;
          margin-bottom: 55px;
          border-bottom: 1px solid var(--line);
          scroll-margin-top: 96px;
        }

        .engix-terms-article section:last-child { margin-bottom: 0; }

        .engix-terms-number {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
          color: var(--blue);
          font-size: 14px;
          font-weight: 800;
        }

        .engix-terms-number::after {
          content: "";
          width: 0;
          height: 2px;
          background: currentColor;
          border-radius: 2px;
          transition: width .8s var(--ease) .2s;
        }

        .et-in .engix-terms-number::after { width: 36px; }

        .engix-terms-article h2 {
          margin: 0 0 22px;
          font-size: clamp(2rem, 3.4vw, 3.2rem);
          font-weight: 800;
          line-height: 1.05;
          letter-spacing: -.04em;
        }

        .engix-terms-article h3 {
          margin: 28px 0 10px;
          font-size: 21px;
          letter-spacing: -.02em;
        }

        .engix-terms-article p {
          margin: 0 0 17px;
          color: var(--muted);
          font-size: 17px;
          line-height: 1.78;
        }

        .engix-terms-article ul {
          margin: 18px 0 25px;
          padding: 0;
          list-style: none;
        }

        .engix-terms-article li {
          position: relative;
          margin-bottom: 10px;
          padding-left: 26px;
          color: var(--muted);
          font-size: 17px;
          line-height: 1.65;
        }

        .engix-terms-article li::before {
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

        .et-in li {
          animation: et-word .5s var(--ease) both;
          animation-delay: calc(var(--li, 0) * 1ms + 200ms);
        }

        /* CONTACT */

        .engix-terms-contact {
          margin-top: 28px;
          padding: 28px;
          display: grid;
          gap: 14px;
          background: var(--alt);
          border: 1px solid var(--line);
          border-radius: 18px;
        }

        .engix-terms-contact strong,
        .engix-terms-contact > span { display: block; }

        .engix-terms-contact strong { font-size: 18px; }
        .engix-terms-contact > span { color: var(--muted); font-size: 15px; }

        .engix-terms-contact a {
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

        .engix-terms-notice {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: 42px 0;
          background: radial-gradient(ellipse at 85% 15%, #267cc4, transparent 55%), #123f72;
        }

        .engix-terms-notice .et-orbit {
          right: -6%;
          top: -120%;
          width: 420px;
          opacity: .6;
        }

        .engix-terms-notice .et-orbit i { border-color: #8cc4f570; }

        .engix-terms-notice .engix-terms-shell {
          display: grid;
          grid-template-columns: auto 1fr;
          gap: 18px;
          align-items: start;
        }

        .et-icon-light { color: #fff; background: #ffffff1f; }

        .engix-terms-notice h3 {
          margin: 0;
          color: #fff;
          font-size: 21px;
        }

        .engix-terms-notice p {
          max-width: 800px;
          margin: 6px 0 0;
          color: #e0edff;
          font-size: 15px;
          line-height: 1.65;
        }

        /* Hover */

        @media (hover: hover) {
          .engix-terms-summary-grid article:hover {
            transform: translateY(-4px);
            border-color: #bdd3e8;
            box-shadow: 0 18px 40px -26px #1d4f7f66;
          }

          .engix-terms-summary-grid article:hover .et-icon,
          .engix-terms-contact a:hover .et-icon {
            background: #1767b8;
            color: #fff;
            transform: rotate(-6deg);
          }

          .engix-terms-contact a:hover { color: var(--blue); }
        }

        /* Keyframes */

        @keyframes et-wallpaper-light { to { transform: translate3d(-2%, 2%, 0) scale(1.04); } }
        @keyframes et-wallpaper-flow { to { transform: translate3d(1.8%, -1.5%, 0) rotate(2deg); } }
        @keyframes et-word { from { opacity: 0; filter: blur(6px); transform: translateY(12px); } }
        @keyframes et-spin { to { transform: rotate(360deg); } }

        @keyframes et-ping {
          0% { box-shadow: 0 0 0 0 #15956266; }
          70% { box-shadow: 0 0 0 7px #15956200; }
        }

        @keyframes et-click {
          from { opacity: .8; transform: translate(-50%, -50%) scale(.3); }
          to { opacity: 0; transform: translate(-50%, -50%) scale(1.8); }
        }

        /* Responsive */

        @media (max-width: 900px) {
          .engix-terms-layout { grid-template-columns: 1fr; gap: 35px; }
          .engix-terms-sidebar { display: none; }
          .engix-terms-article { max-width: 100%; }

          .engix-terms-hero::after {
            mask-image: linear-gradient(165deg, transparent 8%, #0004 45%, #000a 80%);
          }
        }

        @media (max-width: 650px) {
          .engix-terms-shell { width: calc(100% - 32px); }
          .engix-terms-hero { padding: 55px 0 50px; }
          .engix-terms-hero h1 { font-size: clamp(2.6rem, 12vw, 3.4rem); }
          .engix-terms-hero .et-orbit { width: 300px; right: -40%; opacity: .6; }
          .engix-terms-summary-grid { grid-template-columns: 1fr; }
          .engix-terms-content { padding: 30px 0 70px; }

          .engix-terms-article p,
          .engix-terms-article li { font-size: 16px; }

          .engix-terms-notice .engix-terms-shell { grid-template-columns: 1fr; }
        }

        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }

          .engix-terms-page *,
          .engix-terms-page *::before,
          .engix-terms-page *::after {
            animation: none !important;
            transition: none !important;
          }

          .et-ready [data-enter] { opacity: 1; transform: none; }
          .engix-terms-number::after { width: 36px; }
          .et-click { display: none; }
        }
      `}</style>
    </>
  );
}
