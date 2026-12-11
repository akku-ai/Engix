import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, ArrowUpRight, BarChart3, Camera, Check,
  Cloud, Code2, Cpu, Database, Mail, Monitor, Moon, Pause,
  PenTool, Play, ShoppingBag, Smartphone, Sun, Users, Workflow,
} from 'lucide-react';

import Reviews from '../components/Reviews';
import AIChatbot from '../components/AIChatbot';
import usePageTitle from '../hooks/usePageTitle';
import '../styles/engix-home.css';

/*
 * Local entries use a filename without .jpg.
 * Remote entries use an Unsplash photo ID and a local fallback.
 */
const media = {
  code: ['code-laptop', 'A developer working on a laptop', Code2],
  screen: ['code-screen', 'Source code on a monitor', Monitor],
  office: ['open-office', 'A person working in an open office', Users],
  plan: ['workspace-plan', 'A notebook and laptop arranged for project planning', PenTool],

  servers: ['1558494949-ef010cbdcc31', 'Data centre server racks', Database, 'code-screen'],
  analytics: ['1551288049-bebda4e38f71', 'Analytics dashboards on a screen', BarChart3, 'code-laptop'],
  mobile: ['1511707171634-5f897ff02aa9', 'A smartphone', Smartphone, 'code-laptop'],
  design: ['1558655146-9f40138edfeb', 'A digital design workspace', PenTool, 'workspace-plan'],
  robot: ['1485827404703-89b55fcc595e', 'A white robot', Cpu, 'code-screen'],
  shop: ['1472851294608-062f824d29cc', 'A retail storefront', ShoppingBag, 'workspace-plan'],
  team: ['1521737711867-e3b97375f902', 'A team collaborating', Users, 'open-office'],
  network: ['1519389950473-47ba0277781c', 'People collaborating around laptops', Workflow, 'open-office'],
  camera: ['1516035069371-29a1b244cc32', 'A camera for visual content production', Camera, 'workspace-plan'],
};

const services = [
  ['Custom Software Development', 'Client portals, internal tools and applications built around your workflows.', 'code'],
  ['AI & Intelligent Automation', 'Assistants and automation connected to your information and existing systems.', 'robot'],
  ['Web & Mobile Applications', 'Customer websites, mobile experiences and business platforms.', 'mobile'],
  ['UI/UX Design & Project Discovery', 'Requirements, user journeys, prototypes and interface design.', 'design'],
  ['Backend & API Engineering', 'APIs, authentication, databases and application integrations.', 'servers'],
  ['Cloud & DevOps', 'Release pipelines, environments, infrastructure and monitoring.', 'servers'],
  ['Enterprise Applications', 'Operational dashboards, administration portals and CRM tools.', 'analytics'],
  ['Workflow Integrations', 'Connect business tools and automate manual handoffs.', 'network'],
  ['Legacy Modernization', 'Modernize applications in stages while supporting business continuity.', 'code'],
  ['Quality Assurance & Testing', 'Validate critical journeys, integrations and releases.', 'screen'],
  ['Ecommerce Development', 'Storefronts, catalogues, checkout and inventory integrations.', 'shop'],
  ['Maintenance & Support', 'Issue investigation, maintenance and agreed enhancements.', 'team'],
];

const marketing = [
  ['SEO & Organic Visibility', 'Technical, on-page, local and ecommerce SEO to strengthen search discoverability.', 'analytics'],
  ['Paid Ads & PPC', 'Plan search and social campaigns around your audience, goals and budget.', 'mobile'],
  ['Social Media Marketing', 'Coordinate channel strategy, creative production and community management.', 'network'],
  ['Content & Brand Strategy', 'Shape website copy, articles, landing pages and messaging.', 'design'],
  ['Email & Lead Generation', 'Connect segmentation, email journeys and lead capture.', 'plan'],
  ['Analytics & Conversion', 'Use event tracking, reporting and landing-page analysis to guide decisions.', 'analytics'],
  ['Reputation & Digital PR', 'Monitor brand conversations and plan relevant outreach.', 'team'],
  ['AI Search & App Visibility', 'Improve content structure, answer quality and app discoverability.', 'robot'],
  ['Creative & Video Content', 'Develop campaign concepts and short-form visual content.', 'camera'],
  ['Ecommerce Marketing', 'Connect product campaigns and remarketing with the shopping journey.', 'shop'],
  ['B2B Demand Generation', 'Coordinate audience research, campaign pages and lead nurturing.', 'team'],
  ['Marketing Automation', 'Connect lead capture, CRM handoffs and reporting.', 'network'],
];

const industries = [
  ['Technology companies', 'Product applications, customer portals and system integrations.', 'code'],
  ['Service businesses', 'Booking journeys, operational tools and local discovery.', 'office'],
  ['Ecommerce brands', 'Shopping experiences, product campaigns and conversion journeys.', 'shop'],
  ['Professional services', 'Client portals, brand content and enquiry management.', 'team'],
  ['Enterprise teams', 'Operational dashboards and business process automation.', 'servers'],
  ['Startups', 'Product planning, application development and launch.', 'network'],
];

const process = [
  ['Discover', 'Understand your business, users and desired outcomes.', 'team'],
  ['Define', 'Agree on scope, priorities and responsibilities.', 'plan'],
  ['Design', 'Shape user journeys, interfaces and content.', 'design'],
  ['Build', 'Develop in stages and review progress together.', 'code'],
  ['Validate', 'Check critical workflows, integrations and tracking.', 'screen'],
  ['Launch & improve', 'Deploy, maintain and plan the next improvements.', 'servers'],
];

const previews = [
  ['Client portals', 'Customer & Client Portals', 'Your requests',
    'Track requests, review documents and follow delivery milestones in one place.', 'office'],
  ['Booking', 'Booking & Service Platforms', 'Booking calendar',
    'Manage availability, appointment requests and confirmations across your service team.', 'plan'],
  ['Dashboards', 'Business Dashboards', 'Business overview',
    'Bring operational information together so teams can monitor activity and make decisions.', 'screen'],
  ['Lead CRM', 'Lead Capture & CRM', 'Lead pipeline',
    'Capture enquiries, assign follow-ups and track prospects through your pipeline.', 'code'],
];

const features = [
  [Code2, 'End-to-End Development', 'From requirements and design to deployment.'],
  [Workflow, 'AI & Automation', 'Integration services for everyday workflows.'],
  [Cloud, 'Ongoing Improvement', 'Development and marketing support as needs evolve.'],
  [Users, 'International Collaboration', 'Clear coordination across locations and markets.'],
];

const why = [
  ['Business-focused consulting', 'Understand users, priorities and processes before recommending an approach.'],
  ['Transparent communication', 'Document responsibilities, decisions and regular review points.'],
  ['Integrated service delivery', 'Coordinate design, development and marketing around a shared scope.'],
  ['Maintainable foundations', 'Plan for testing, permissions, performance and maintenance throughout delivery.'],
];

const questions = [
  ['Can you develop a custom application from scratch?', 'Yes. We scope development around your users, workflows, integrations and implementation priorities.'],
  ['Can AI be integrated into an existing application?', 'We assess the use case, available information and integration requirements before proposing an implementation.'],
  ['How does an engagement begin?', 'We discuss your business challenge, existing systems, scope, dependencies and next steps.'],
  ['What services does Engix provide?', 'Engix provides software development, AI integration, web and mobile applications, cloud engineering and digital marketing.'],
  ['Can you handle development and marketing together?', 'Yes. We can plan the website, content, campaigns, search visibility and measurement together.'],
  ['Can you improve an existing website or application?', 'We review the code, user experience and requirements, then define the improvements.'],
  ['How do I get an estimate?', 'Share your goals, required features and desired timeline through the contact page.'],
  ['How long does a project take?', 'The delivery plan depends on scope, integrations, content readiness and review cycles.'],
  ['Do you work with international businesses?', 'Yes. We coordinate through documented requirements, agreed responsibilities and regular reviews.'],
  ['Do you guarantee rankings or marketing results?', 'Rankings and campaign outcomes depend on many factors. We focus on implementation, measurement and improvement.'],
];

function Photo({ kind, eager = false }) {
  const [source, alt, Icon, backup] = media[kind];
  const [attempt, setAttempt] = useState(0);
  const local = name => `${import.meta.env.BASE_URL}animated-home/${name}.jpg`;

  const urls = backup
    ? [
        `https://images.unsplash.com/photo-${source}?auto=format&fit=crop&w=900&q=78`,
        local(backup),
      ]
    : [local(source)];

  if (attempt >= urls.length) {
    return <div className="gx-art" aria-hidden="true"><Icon /></div>;
  }

  return (
    <img
      src={urls[attempt]}
      alt={attempt ? '' : alt}
      width="960"
      height="640"
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setAttempt(n => n + 1)}
    />
  );
}

function Image({ kind, eager = false }) {
  return <Photo key={kind} kind={kind} eager={eager} />;
}

function Orbit({ small = false }) {
  return (
    <div className={'gx-orbit' + (small ? ' gx-mini' : '')} aria-hidden="true">
      <i /><i /><i />
      {small && <Cpu className="gx-core" />}
    </div>
  );
}

function Action({ to = '/contact', children }) {
  return <Link className="gx-btn" to={to}>{children}<ArrowUpRight size={16} /></Link>;
}

function Section({ id, label, title, muted = false, children }) {
  return (
    <section id={id} className={'gx-section' + (muted ? ' gx-muted' : '')}>
      <div className="gx-shell">
        <div className="gx-heading" data-enter>
          <small>{label}</small>
          <h2>{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}

function Graphic({ index = 0 }) {
  return (
    <svg key={index} className="gx-graphic" viewBox="0 0 240 68" aria-hidden="true">
      {[16, 36, 56].map(y => <line key={y} x1="0" x2="240" y1={y} y2={y} />)}

      {index % 3 === 0 && (
        <>
          <path pathLength="1" d="M4 55H50L75 25H120L141 40H170L199 12H236" />
          {[[50, 55], [75, 25], [141, 40], [199, 12]].map(([x, y]) =>
            <circle key={x} cx={x} cy={y} r="3.5" />
          )}
        </>
      )}

      {index % 3 === 1 && [20, 33, 25, 40, 34, 49, 43, 55, 47, 59].map((h, i) => (
        <rect key={i} x={5 + i * 23} y={65 - h} width="13" height={h}
          rx="4" opacity={0.35 + i * 0.065} style={{ '--i': i }} />
      ))}

      {index % 3 === 2 && (
        <>
          <path pathLength="1" d="M3 57C33 56 38 29 65 38S105 49 127 27S167 41 190 19S218 22 237 5" />
          <path className="gx-faint" pathLength="1" d="M3 63C30 49 51 62 79 48S118 55 147 38S190 44 237 26" />
        </>
      )}
    </svg>
  );
}

function Selector({ items, value, onChange, label }) {
  return (
    <div className="gx-options" role="group" aria-label={label}>
      {items.map((item, i) => (
        <button key={item} type="button" aria-pressed={i === value}
          onClick={() => onChange(i)}>
          {item}
        </button>
      ))}
    </div>
  );
}

function Explorer({ rows, label }) {
  const [active, setActive] = useState(0);
  const [title, description, kind] = rows[active];

  return (
    <div className="gx-explorer" data-enter>
      <div className="gx-picker">
        <Selector items={rows.map(row => row[0])} value={active}
          onChange={setActive} label={label} />

        <label className="gx-select">
          {label}
          <select value={active} onChange={e => setActive(Number(e.target.value))}>
            {rows.map(([name], i) => <option key={name} value={i}>{name}</option>)}
          </select>
        </label>
      </div>

      <div className="gx-detail">
        <div className="gx-cover" key={title}>
          <Image kind={kind} />
        </div>
        <div className="gx-detail-body" key={active}>
          <small>{String(active + 1).padStart(2, '0')} / {String(rows.length).padStart(2, '0')}</small>
          <h3>{title}</h3>
          <p>{description}</p>
          <Graphic index={active} />
        </div>
      </div>
    </div>
  );
}

function Screen({ index }) {
  return (
    <div className="gx-screen">
      <aside>Acme<span>Overview</span><span>Activity</span><span>Reports</span></aside>
      <div className="gx-ui">
        <small>Workspace</small>
        <b>{previews[index][2]}</b>

        {index === 0 && (
          <>
            <div>Website redesign <strong>#214</strong></div>
            <Graphic index={0} />
            <div>Proposal.pdf <strong>Ready</strong></div>
          </>
        )}

        {index === 1 && (
          <div className="gx-calendar">
            {Array.from({ length: 28 }, (_, i) =>
              <i key={i} className={i === 11 ? 'chosen' : ''}>{i + 1}</i>
            )}
          </div>
        )}

        {index === 2 && (
          <>
            <div><strong>₹48.2k</strong><strong>1,284</strong><strong>3.8%</strong></div>
            <Graphic index={2} />
          </>
        )}

        {index === 3 && (
          <div className="gx-leads">
            {['New', 'Qualified', 'Proposal'].map((name, i) => (
              <span key={name}>{name}<i>Lead {i + 1}</i><i>Lead {i + 4}</i></span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Devices({ index, hero = false }) {
  return (
    <div className="gx-stage" aria-hidden="true">
      {hero && (
        <div className="gx-hero-photo">
          <Image kind={previews[index][4]} eager />
        </div>
      )}

      <Orbit />

      <div className="gx-laptop">
        <div key={index}><Screen index={index} /></div>
      </div>

      <div className="gx-phone">
        <div key={index}><Screen index={index} /></div>
      </div>

      {hero && (
        <>
          <div className="gx-inset"><Image kind="screen" eager /></div>
          <span className="gx-toast gx-toast-a"><Cloud size={15} /> Deployment successful</span>
          <span className="gx-toast gx-toast-b"><Workflow size={15} /> Workflow automated</span>
        </>
      )}
    </div>
  );
}

function HeroPreview() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer;

    function schedule() {
      clearTimeout(timer);
      if (!paused && !motion.matches) {
        timer = setTimeout(() => setIndex(i => (i + 1) % previews.length), 4200);
      }
    }

    schedule();
    motion.addEventListener('change', schedule);
    return () => {
      clearTimeout(timer);
      motion.removeEventListener('change', schedule);
    };
  }, [index, paused]);

  function selectPreview(next) {
    setPaused(true);
    setIndex(next);
  }

  return (
    <div className="gx-console">
      <div className="gx-studio-head">
        <span>Application preview</span>
        <button type="button" aria-label={paused ? 'Play previews' : 'Pause previews'}
          onClick={() => setPaused(value => !value)}>
          {paused ? <Play size={14} /> : <Pause size={14} />}
        </button>
      </div>

      <Devices index={index} hero />

      <Selector items={previews.map(p => p[0])} value={index}
        onChange={selectPreview} label="Hero application preview" />
    </div>
  );
}

function StoryRail() {
  const host = useRef(null);
  const [edges, setEdges] = useState([true, false]);

  useEffect(() => {
    const grid = host.current.querySelector('.eg-reviews-grid');
    if (!grid) return;

    grid.tabIndex = 0;
    grid.setAttribute('aria-label', 'Fictional testimonial examples');

    function update() {
      setEdges([
        grid.scrollLeft < 2,
        grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 2,
      ]);
    }

    const observer = new ResizeObserver(update);
    observer.observe(grid);
    grid.addEventListener('scroll', update, { passive: true });
    update();

    return () => {
      observer.disconnect();
      grid.removeEventListener('scroll', update);
    };
  }, []);

  function move(direction) {
    const grid = host.current.querySelector('.eg-reviews-grid');
    const card = grid?.querySelector('.eg-review-card');
    if (!card) return;

    const gap = parseFloat(getComputedStyle(grid).columnGap) || 0;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    grid.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: reduce ? 'instant' : 'smooth',
    });
  }

  return (
    <div className="gx-stories" ref={host}>
      <Reviews />
      <div className="gx-story-controls">
        <button type="button" aria-label="Previous testimonial"
          disabled={edges[0]} onClick={() => move(-1)}><ArrowLeft /></button>
        <button type="button" aria-label="Next testimonial"
          disabled={edges[1]} onClick={() => move(1)}><ArrowRight /></button>
      </div>
    </div>
  );
}

function Ticker({ items, reverse = false }) {
  return (
    <div className="gx-ticker" aria-hidden="true">
      <div className={reverse ? 'reverse' : ''}>
        {[0, 1].map(copy => (
          <div className="gx-strip" key={copy}>
            {items.map(([name]) => <span key={name}>{name}</span>)}
          </div>
        ))}
      </div>
    </div>
  );
}

function pulse(event) {
  const control = event.target.closest?.('button,a,summary');
  if (!control || control.matches(':disabled')) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const box = control.getBoundingClientRect();
  const ring = document.createElement('span');
  ring.className = 'gx-click';
  ring.setAttribute('aria-hidden', 'true');

  ring.style.left = (event.detail ? event.clientX : box.left + box.width / 2) + 'px';
  ring.style.top = (event.detail ? event.clientY : box.top + box.height / 2) + 'px';

  document.body.append(ring);
  ring.addEventListener('animationend', () => ring.remove(), { once: true });
  window.setTimeout(() => ring.remove(), 520);
}

export default function Home() {
  usePageTitle('IT Services & Digital Marketing');

  const root = useRef(null);
  const [project, setProject] = useState(0);
  const [step, setStep] = useState(0);
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem('engix-theme') === 'dark'; }
    catch { return false; }
  });

  useEffect(() => {
    const page = root.current;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('gx-in');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.05 });

    page.querySelectorAll('[data-enter]').forEach(el => observer.observe(el));
    page.classList.add('gx-ready');

    function scroll() {
      const distance = document.documentElement.scrollHeight - innerHeight;
      page.style.setProperty('--read', distance > 0 ? scrollY / distance : 0);
    }

    scroll();
    window.addEventListener('scroll', scroll, { passive: true });

    const old = document.querySelector('meta[name="description"]');
    const meta = old || document.createElement('meta');
    const previous = meta.getAttribute('content');
    meta.name = 'description';
    meta.content = 'Engix Tech Private Limited provides custom software development, AI integration, cloud engineering and digital marketing services.';
    if (!old) document.head.append(meta);

    return () => {
      observer.disconnect();
      page.classList.remove('gx-ready');
      window.removeEventListener('scroll', scroll);
      if (!old) meta.remove();
      else if (previous === null) meta.removeAttribute('content');
      else meta.content = previous;
    };
  }, []);

  function toggleTheme() {
    setDark(!dark);
    try { localStorage.setItem('engix-theme', dark ? 'light' : 'dark'); }
    catch { /* The theme still works for this visit. */ }
  }

  return (
    <div className="gx-home" data-dark={dark} ref={root} onClickCapture={pulse}>
      <div className="gx-progress" aria-hidden="true" />

      <section className="gx-hero">
        <div className="gx-shell">
          <div className="gx-split">
            <div>
              <small className="gx-label">
                <i /> Software Engineering · AI · Digital Marketing
              </small>

              <h1 aria-label="Build Smarter. Scale with Confidence.">
                {['Build', 'Smarter.', 'Scale with', 'Confidence.'].map((word, i) => (
                  <span aria-hidden="true" key={word} style={{ '--i': i }}>{word}</span>
                ))}
              </h1>

              <p>Custom software, AI integration and digital marketing services built around your business goals.</p>
              <p>Engix Tech Private Limited brings consulting, design and engineering together to modernize business systems and strengthen your digital presence.</p>

              <div className="gx-actions">
                <Action>Discuss your project</Action>
                <a href="#technology-services">Explore our services <ArrowRight size={15} /></a>
                <button type="button" onClick={toggleTheme}
                  aria-label={dark ? 'Use light theme' : 'Use dark theme'}>
                  {dark ? <Sun /> : <Moon />}
                </button>
              </div>
              <small>One technology partner. From planning to delivery and support.</small>
            </div>

            <HeroPreview />
          </div>

          <div className="gx-features">
            {features.map(([Icon, title, text]) => (
              <div key={title}><Icon /><span><b>{title}</b><small>{text}</small></span></div>
            ))}
          </div>
        </div>
      </section>

      <Ticker items={services} />
      <Ticker items={marketing} reverse />

      <Section id="about-engix" label="About Engix" title="Your Business Is Growing. Your Technology Should Keep Up.">
        <div className="gx-split">
          <figure className="gx-photo"><Image kind="office" /></figure>
          <div>
            <p>Disconnected systems, manual handoffs and missed enquiries can slow a growing business. We start with your people, workflows and priorities.</p>
            <ol className="gx-lines">
              {[
                ['Discover', 'Understand your business requirements and priorities.'],
                ['Connect', 'Connect tools, data and business workflows.'],
                ['Convert', 'Build a clearer path from visibility to enquiry.'],
                ['Improve', 'Improve your platform as requirements evolve.'],
              ].map(([name, text]) => (
                <li key={name}><Check size={16} /><span><b>{name}</b> — {text}</span></li>
              ))}
            </ol>
            <Action to="/about">Learn about Engix</Action>
          </div>
        </div>
      </Section>

      <Section id="technology-services" muted label="Software development & IT services" title="Custom Software and IT Solutions for Your Business">
        <p>We design applications around your requirements, from customer-facing websites to internal systems and cloud environments.</p>
        <Explorer rows={services} label="Technology services" />
        <Action to="/services">Explore all services</Action>
      </Section>

      <Section id="marketing-services" label="Digital marketing" title="Digital Marketing Services to Strengthen Your Online Presence">
        <Explorer rows={marketing} label="Marketing services" />
        <Action>Discuss your marketing goals</Action>
      </Section>

      <Section id="search-growth" muted label="Search visibility & conversion" title="Connect Website Performance with Your Marketing Strategy">
        <div className="gx-split">
          <div>
            <p>Review search visibility, landing pages, customer journeys and campaign tracking together.</p>
            <Action>Plan your digital growth</Action>
          </div>
          <div className="gx-plot"><Graphic index={2} /></div>
        </div>
      </Section>

      <Section id="applied-ai" label="Applied AI & automation" title="AI Integration and Business Process Automation">
        <div className="gx-split">
          <div className="gx-ai-photo">
            <Image kind="robot" />
            <Orbit small />
          </div>

          <div>
            <div className="gx-flow" data-enter>
              <div><Code2 /><b>Business systems</b></div>
              <div><Workflow /><b>Engix AI</b></div>
              <div><Cloud /><b>Connected workflows</b></div>
            </div>
            <Action>Discuss an AI use case</Action>
          </div>
        </div>
      </Section>

      <Section id="engineering-quality" muted label="Development quality & support" title="Built for Today. Designed for Continued Improvement.">
        <div className="gx-split">
          <figure className="gx-photo"><Image kind="screen" /></figure>
          <div>
            <p>Plan requirements, permissions, testing and releases around the workflows your business relies on.</p>
            <div className="gx-terminal" data-enter>
              {[
                '$ engix plan --requirements',
                '✓ Requirements and acceptance criteria',
                '✓ Authentication and permissions',
                '✓ Critical workflow tests',
                '$ keep improving',
              ].map((line, i) => <code key={line} style={{ '--i': i }}>{line}</code>)}
            </div>
            <Action>Discuss your platform</Action>
          </div>
        </div>
      </Section>

      <Section id="marketing-strategy" label="Marketing execution" title="A Coordinated Approach to Digital Marketing">
        <div className="gx-split">
          <figure className="gx-photo"><Image kind="camera" /></figure>
          <div>
            <p>Connect search, social, content and email with consistent messaging and a clear next step.</p>
            <Action>Discuss a marketing plan</Action>
          </div>
        </div>
      </Section>

      <Section id="business-solutions" muted label="Custom development use cases" title="Applications Developed for Your Business Requirements">
        <Selector items={previews.map(p => p[1])} value={project}
          onChange={setProject} label="Development use cases" />
        <div className="gx-split gx-project">
          <div>
            <h3>{previews[project][1]}</h3>
            <p>{previews[project][3]}</p>
            <Action>Discuss this solution</Action>
          </div>
          <Devices index={project} />
        </div>
      </Section>

      <Section id="why-engix" label="Why Engix" title="A Technology Partner Focused on Your Business Priorities">
        <ul className="gx-reasons">
          {why.map(([name, text], i) => (
            <li key={name} data-enter>
              <span>0{i + 1}</span><div><h3>{name}</h3><p>{text}</p></div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="how-we-work" muted label="Our process" title="A Clear Path from First Conversation to Delivery">
        <Selector items={process.map(([name], i) => `0${i + 1} · ${name}`)}
          value={step} onChange={setStep} label="Delivery stages" />

        <div className="gx-step" key={step}>
          <div className="gx-step-photo"><Image kind={process[step][2]} /></div>
          <span>0{step + 1}</span>
          <div><h3>{process[step][0]}</h3><p>{process[step][1]}</p></div>
          <Graphic index={step} />
        </div>
      </Section>

      <Section id="industries" label="Who we help" title="Different Industries. Services Shaped Around Your Needs.">
        <Explorer rows={industries} label="Industries" />
      </Section>

      <Section id="international-delivery" muted label="Domestic & international collaboration" title="A Technology Partner That Works Beyond Borders">
        <p>Engix coordinates across locations through documented requirements, agreed responsibilities and regular progress reviews.</p>
        <Action>Work with Engix</Action>
      </Section>

      <Section id="engagement-options" label="Ways to work together" title="Flexible Ways to Work with Engix">
        <div className="gx-options">
          {['Consulting & project planning', 'Development & delivery', 'Ongoing support & marketing'].map(name => (
            <Link key={name} to="/contact">{name}<ArrowUpRight size={15} /></Link>
          ))}
        </div>
      </Section>

      <StoryRail />

      <Section id="home-faq" label="Common questions" title="Frequently Asked Questions">
        <div className="gx-faq">
          {questions.map(([question, answer]) => (
            <details key={question}><summary>{question}</summary><p>{answer}</p></details>
          ))}
        </div>
      </Section>

      <section id="start-a-project" className="gx-final">
        <div className="gx-shell">
          <h2>Let’s build what’s next.</h2>
          <p>Software, AI and digital marketing, planned and delivered together.</p>
          <Action>Talk to Engix</Action>
          <div>
            <a href="mailto:hello@engix.world">akash@engix.world</a>
            <a href="tel:+917355985134">+91 7355985134</a>
          </div>
        </div>
      </section>

      <AIChatbot />
    </div>
  );
}