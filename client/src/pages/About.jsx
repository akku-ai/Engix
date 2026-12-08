// client/src/pages/About.jsx

import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  BrainCircuit,
  CheckCircle2,
  CloudCog,
  Code2,
  Globe2,
  LayoutDashboard,
  Lightbulb,
  Mail,
  Megaphone,
  MessageSquareText,
  Palette,
  Phone,
  Rocket,
  Search,
  ShieldCheck,
  Smartphone,
  Target,
  Workflow,
} from 'lucide-react';

import usePageTitle from '../hooks/usePageTitle';
import '../styles/engix-about.css';

/* Photographs */

const imageSources = {
  team: [
    'team-collaboration.jpg',
    'photo-1600880292203-757bb62b4baf',
  ],
  office: [
    'project-consultation.jpg',
    'photo-1524758631624-e2822e304c36',
  ],
  session: [
    'working-session.jpg',
    'photo-1531482615713-2afd69097998',
  ],
  engineering: [
    'software-engineering.jpg',
    'photo-1461749280684-dccba630e2f6',
  ],
  marketing: [
    'marketing-research.jpg',
    'photo-1454165804606-c3d57bc86b40',
  ],
};

const imageAlts = {
  team: 'Stock photograph of two professionals celebrating progress at an office table',
  office: 'Stock photograph of a bright office lounge with meeting tables and seating',
  session: 'Stock photograph of colleagues reviewing code together at a computer',
  engineering: 'Stock photograph of programming code displayed on a desktop monitor',
  marketing: 'Stock photograph of professionals reviewing documents and planning at a desk',
};

/* Page content */

const capabilities = [
  {
    icon: Code2,
    title: 'Custom Software Development',
    text: 'Business applications, internal tools and tailored software that connect your teams, information and day-to-day operations.',
  },
  {
    icon: Smartphone,
    title: 'Website & Mobile Development',
    text: 'Company websites, ecommerce experiences and web and mobile applications designed around usability and business requirements.',
  },
  {
    icon: Palette,
    title: 'UI/UX & Experience Design',
    text: 'Research, user journeys, wireframes and interface design that help people navigate your services and complete tasks with confidence.',
  },
  {
    icon: BrainCircuit,
    title: 'AI & Intelligent Automation',
    text: 'AI integrations, assistants and automated workflows shaped around practical use cases, data requirements and human oversight.',
  },
  {
    icon: CloudCog,
    title: 'Backend, APIs & Cloud',
    text: 'Application backends, integrations, databases and deployment foundations, with attention to security, reliability and maintainability.',
  },
  {
    icon: Workflow,
    title: 'Business Workflow Solutions',
    text: 'Customer management, reporting and operational tools that reduce disconnected processes and improve access to useful information.',
  },
  {
    icon: Megaphone,
    title: 'Digital Marketing & Content',
    text: 'SEO, paid advertising, social media, content and email marketing planned around your audience, positioning and business objectives.',
  },
  {
    icon: LayoutDashboard,
    title: 'Analytics & Conversion',
    text: 'Measurement planning, campaign reporting and website improvements that help you understand engagement and make informed decisions.',
  },
];

const engineeringStandards = [
  {
    icon: Code2,
    title: 'Maintainable foundations',
    text: 'Clear application structure, reusable components and documented integrations help make future changes easier to understand and manage.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality and security considerations',
    text: 'Testing, permissions, validation and sensible access controls are considered alongside the features required for the engagement.',
  },
  {
    icon: CloudCog,
    title: 'Deployment and handover',
    text: 'Environment configuration, release planning and useful handover information help your team prepare for the next stage of operation.',
  },
];

const marketingServices = [
  {
    icon: Search,
    title: 'Search visibility',
    text: 'Technical SEO, on-page improvements and relevant content help organize your website around the searches that matter to your audience.',
  },
  {
    icon: Target,
    title: 'Paid campaigns',
    text: 'Campaign structure, audience selection, creative messaging and landing pages are planned around agreed objectives and advertising budgets.',
  },
  {
    icon: Megaphone,
    title: 'Social media and content',
    text: 'Channel planning, brand messaging and useful content help maintain a coherent presence across the places your audience spends time.',
  },
  {
    icon: Mail,
    title: 'Email and measurement',
    text: 'Email communication, conversion tracking and reporting help connect marketing activity with observable engagement and enquiry data.',
  },
];

const principles = [
  {
    icon: Target,
    title: 'Business understanding first',
    text: 'We start with the problem, the people affected and the outcome you want before recommending a technical or marketing approach.',
  },
  {
    icon: MessageSquareText,
    title: 'Clear communication',
    text: 'Scope, responsibilities, decisions and progress reviews are discussed early so everyone understands how the engagement will work.',
  },
  {
    icon: ShieldCheck,
    title: 'Responsible execution',
    text: 'We consider quality, access controls, maintainability and measurement as part of delivery, rather than leaving them until the end.',
  },
  {
    icon: Lightbulb,
    title: 'Practical improvement',
    text: 'Recommendations reflect your current needs and constraints, with room to improve as requirements and business priorities change.',
  },
];

const process = [
  {
    icon: Search,
    title: 'Discover',
    text: 'Understand your business, audience, existing systems and desired outcomes.',
  },
  {
    icon: Target,
    title: 'Define',
    text: 'Agree on scope, priorities, requirements and delivery responsibilities.',
  },
  {
    icon: Palette,
    title: 'Design',
    text: 'Shape interfaces, workflows, content and campaign direction.',
  },
  {
    icon: Code2,
    title: 'Build',
    text: 'Develop systems or prepare campaigns in planned, reviewable stages.',
  },
  {
    icon: ShieldCheck,
    title: 'Validate',
    text: 'Review functionality, experience, integrations and measurement.',
  },
  {
    icon: Rocket,
    title: 'Launch & Improve',
    text: 'Launch the agreed work and plan support or improvements within scope.',
  },
];

const engagementOptions = [
  {
    icon: Target,
    title: 'Defined project delivery',
    text: 'For a website, application or specific initiative with an agreed scope, delivery stages and review points.',
  },
  {
    icon: Workflow,
    title: 'Ongoing collaboration',
    text: 'For marketing activity, maintenance or improvements delivered through an agreed schedule and set of responsibilities.',
  },
  {
    icon: MessageSquareText,
    title: 'Support for your existing team',
    text: 'For businesses that need additional design, development or marketing capability alongside their internal stakeholders.',
  },
];

const businessTypes = [
  'Growing Businesses',
  'Professional Services',
  'Technology Companies',
  'Ecommerce & Retail',
  'Service Businesses',
  'Enterprise Teams',
];

/* Animation and illustration styles added to the existing About stylesheet. */

const visualStyles = `
  /* Keep the original grid elements as direct children so subgrid still works. */
  .engix-about-page.ea-illustrated [data-ea-reveal] {
    animation: none;
    opacity: 1;
    transform: none;
  }

  @media (prefers-reduced-motion: no-preference) {
    .engix-about-page.ea-illustrated [data-ea-reveal="pending"] {
      opacity: 0;
      transform: translateY(14px);
    }

    .engix-about-page.ea-illustrated [data-ea-reveal="entered"] {
      animation: ea-section-arrive .62s var(--ea-ease) backwards;
      animation-delay: var(--ea-delay, 0ms);
    }

    .engix-about-page.ea-illustrated [data-ea-reveal]:focus-within {
      opacity: 1;
      transform: none;
      animation: none;
    }
  }

  @keyframes ea-section-arrive {
    from { opacity: 0; transform: translateY(14px); }
    to { opacity: 1; transform: translateY(0); }
  }

  /* Story photograph and text */
  .engix-about-page .ea-story-layout {
    display: grid;
    grid-template-columns: minmax(0, .85fr) minmax(0, 1.15fr);
    gap: clamp(24px, 5vw, 70px);
    align-items: center;
  }

  .engix-about-page .ea-story-layout > * { min-width: 0; }
  .engix-about-page .ea-story-layout .ea-photo-window { aspect-ratio: 1.2; }
  .engix-about-page .ea-story-copy p + p { margin-top: 12px; }

  /* Each illustration has its own space, away from the text. */
  .engix-about-page .ea-purpose-grid .ea-purpose-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    width: 100%;
  }

  .engix-about-page .ea-purpose-top .ea-eyebrow { margin: 0; }

  .engix-about-page .ea-purpose-art {
    display: block;
    flex: none;
    width: 74px;
    height: 44px;
    color: #2676b5;
  }

  .engix-about-page .ea-purpose-grid article:nth-child(2) .ea-purpose-art {
    color: #278071;
  }

  .engix-about-page .ea-purpose-art .ea-needle {
    transform-origin: 38px 22px;
    animation: ea-compass-settle 5s ease-in-out infinite alternate;
  }

  .engix-about-page .ea-purpose-art .ea-horizon-sun {
    animation: ea-sun-float 5s ease-in-out infinite alternate;
  }

  @keyframes ea-compass-settle {
    from { transform: rotate(-9deg); }
    to { transform: rotate(10deg); }
  }

  @keyframes ea-sun-float {
    to { transform: translateY(-3px); }
  }

  /* Engineering and marketing image panels */
  .engix-about-page .ea-diagram-panel {
    min-width: 0;
    overflow: hidden;
    border: 1px solid var(--ea-line);
    border-radius: 18px;
    background: white;
  }

  .engix-about-page .ea-diagram-panel .ea-photo {
    border: 0;
    border-radius: 0;
  }

  .engix-about-page .ea-diagram-panel .ea-photo-window {
    aspect-ratio: 1.95;
  }

  .engix-about-page .ea-diagram-panel .ea-photo figcaption {
    padding: 12px 16px;
  }

  .engix-about-page .ea-diagram-strip {
    display: grid;
    place-items: center;
    padding: 10px 16px;
    border-top: 1px solid #d9e7f2;
    background:
      radial-gradient(circle, #bbd3e8 1px, transparent 1px) 0 0 / 14px 14px,
      linear-gradient(105deg, #f5faff, #eff6fc);
  }

  .engix-about-page .ea-diagram-strip svg {
    display: block;
    width: min(100%, 360px);
    height: auto;
    color: #2679bb;
  }

  .engix-about-page .ea-system-wire {
    fill: none;
    stroke: #a6c5dc;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .engix-about-page .ea-system-signal {
    fill: none;
    stroke: #257bbd;
    stroke-width: 2.6;
    stroke-linecap: round;
    stroke-dasharray: 12 88;
    animation: ea-system-flow 3s linear infinite;
  }

  @keyframes ea-system-flow {
    from { stroke-dashoffset: 12; }
    to { stroke-dashoffset: -88; }
  }

  .engix-about-page .ea-campaign-bar {
    transform-box: fill-box;
    transform-origin: center bottom;
  }

  .engix-about-page [data-ea-reveal="entered"] .ea-campaign-bar {
    animation: ea-bar-arrive .8s var(--ea-ease) backwards;
    animation-delay: calc(var(--ea-index) * 65ms + 130ms);
  }

  @keyframes ea-bar-arrive {
    from { transform: scaleY(.12); }
    to { transform: scaleY(1); }
  }

  /* Compact illustrated rows in Digital Marketing */
  .engix-about-page .ea-marketing-grid .ea-marketing-title {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }

  .engix-about-page .ea-marketing-title > svg {
    flex: none;
    color: var(--ea-blue);
  }

  .engix-about-page .ea-marketing-grid article > p {
    padding-inline-start: 30px;
  }

  /* A fine colored rule connects each group visually. */
  .engix-about-page .ea-values-cards .ea-card,
  .engix-about-page .ea-engagement-cards .ea-card {
    border-top: 3px solid var(--ea-card-accent, #70aedb);
  }

  .engix-about-page .ea-values-cards .ea-card:nth-child(2),
  .engix-about-page .ea-engagement-cards .ea-card:nth-child(2) {
    --ea-card-accent: #8e9ed4;
  }

  .engix-about-page .ea-values-cards .ea-card:nth-child(3),
  .engix-about-page .ea-engagement-cards .ea-card:nth-child(3) {
    --ea-card-accent: #71b6a9;
  }

  .engix-about-page .ea-values-cards .ea-card:nth-child(4) {
    --ea-card-accent: #9bbdd7;
  }

  .engix-about-page .ea-handover-layout {
    display: grid;
    grid-template-columns: 38px minmax(0, 1fr);
    align-items: start;
    gap: 14px;
  }

  .engix-about-page .ea-handover-layout > svg {
    width: 38px;
    height: 38px;
    padding: 8px;
    border-radius: 10px;
    background: #eaf4ff;
    color: var(--ea-blue);
  }

  @media (max-width: 900px) {
    .engix-about-page .ea-story-layout {
      grid-template-columns: minmax(0, 1fr);
      gap: 20px;
    }

    .engix-about-page .ea-story-layout .ea-photo-window {
      aspect-ratio: 2.25;
    }
  }

  @media (max-width: 600px) {
    .engix-about-page .ea-story-layout .ea-photo-window {
      aspect-ratio: 1.75;
    }

    .engix-about-page .ea-purpose-art {
      width: 62px;
      height: 38px;
    }

    .engix-about-page .ea-diagram-strip { padding: 8px 10px; }
    .engix-about-page .ea-handover-layout { gap: 10px; }
  }

  @media (prefers-reduced-motion: reduce) {
    .engix-about-page.ea-illustrated [data-ea-reveal] {
      opacity: 1;
      transform: none;
      animation: none;
    }
  }

  @media print {
    .engix-about-page.ea-illustrated [data-ea-reveal] {
      opacity: 1;
      transform: none;
      animation: none;
    }
  }
`;

/* The page starts fully visible. Enable entrances only when supported. */

function useSectionReveals() {
  const pageRef = useRef(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page || !('IntersectionObserver' in window)) return undefined;

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const elements = Array.from(page.querySelectorAll('[data-ea-reveal]'));
    let observer;

    function configure() {
      observer?.disconnect();

      if (preference.matches) {
        elements.forEach(element => {
          element.dataset.eaReveal = 'visible';
        });
        return;
      }

      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.dataset.eaReveal = 'entered';
          observer.unobserve(entry.target);
        });
      }, { threshold: 0 });

      elements.forEach(element => {
        /* Keep visible content stable on refresh and direct section links. */
        if (element.getBoundingClientRect().top < window.innerHeight) {
          element.dataset.eaReveal = 'visible';
        } else {
          element.dataset.eaReveal = 'pending';
          observer.observe(element);
        }
      });
    }

    configure();
    preference.addEventListener('change', configure);

    return () => {
      observer?.disconnect();
      preference.removeEventListener('change', configure);
      elements.forEach(element => {
        element.dataset.eaReveal = 'visible';
      });
    };
  }, []);

  return pageRef;
}

/* Images and graphics */

function AboutImage({ name, priority = false }) {
  const [attempt, setAttempt] = useState(0);
  const [file, photo] = imageSources[name];

  if (attempt >= 2) {
    return (
      <div className="ea-image-fallback" role="img" aria-label={imageAlts[name]}>
        <Globe2 size={46} strokeWidth={1.4} aria-hidden="true" />
        <span>Technology. Collaboration. Progress.</span>
      </div>
    );
  }

  const src = attempt === 0
    ? `${import.meta.env.BASE_URL}images/about/${file}`
    : `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=1600&q=85`;

  return (
    <img
      src={src}
      alt={imageAlts[name]}
      width="1600"
      height="1067"
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      onError={() => setAttempt(attempt + 1)}
    />
  );
}

function Photo({ name, caption, hero = false }) {
  return (
    <figure className={`ea-photo${hero ? ' ea-hero-photo' : ''}`}>
      <div className="ea-photo-window">
        <AboutImage key={name} name={name} priority={hero} />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

function PurposeArt({ vision = false }) {
  return (
    <svg
      className="ea-purpose-art"
      viewBox="0 0 76 44"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {vision ? (
        <>
          <circle className="ea-horizon-sun" cx="49" cy="15" r="6" fill="#d5eee8" />
          <path d="M4 32 21 17l12 11 9-8 17 12h13" />
          <path d="M5 37h66M12 41h24" opacity=".38" />
        </>
      ) : (
        <>
          <path d="M4 22h12m44 0h12" opacity=".45" />
          <circle cx="38" cy="22" r="18" fill="#f5faff" />
          <circle cx="38" cy="22" r="13" strokeDasharray="1 5" />
          <g className="ea-needle">
            <path d="m46 12-5 13-11 7 5-14Z" fill="#c7e4f7" />
            <path d="m46 12-8 10-3-4Z" fill="currentColor" />
            <circle cx="38" cy="22" r="2" fill="white" />
          </g>
        </>
      )}
    </svg>
  );
}

function EngineeringGraphic() {
  const routes = [
    'M52 34H86Q92 34 96 28L102 21Q106 16 112 16H145',
    'M52 34H86Q92 34 96 40L102 47Q106 52 112 52H145',
    'M185 16H214Q220 16 224 22L230 29Q234 34 240 34H272',
    'M185 52H214Q220 52 224 46L230 39Q234 34 240 34H272',
  ];

  return (
    <svg viewBox="0 0 320 68" aria-hidden="true" focusable="false">
      {routes.map((d, index) => (
        <g key={d}>
          <path d={d} className="ea-system-wire" />
          <path
            d={d}
            pathLength="100"
            className="ea-system-signal"
            style={{ animationDelay: `${index * -.65}s` }}
          />
        </g>
      ))}

      <g fill="white" stroke="#82afd0" strokeWidth="1.5">
        <rect x="12" y="19" width="40" height="30" rx="7" />
        <rect x="145" y="4" width="40" height="24" rx="6" />
        <rect x="145" y="40" width="40" height="24" rx="6" />
        <rect x="272" y="19" width="36" height="30" rx="7" />
      </g>

      <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="m27 29-5 5 5 5m10-10 5 5-5 5m-3-12-4 14" />
        <path d="M155 12h20m-20 7h13M155 48h20m-20 7h13" />
        <path d="m282 34 5 5 10-11" />
      </g>
    </svg>
  );
}

function MarketingGraphic() {
  const bars = [15, 24, 20, 32, 26, 36];

  return (
    <svg viewBox="0 0 320 68" aria-hidden="true" focusable="false">
      <g fill="#fff" stroke="#b7cfe2">
        <rect x="12" y="8" width="126" height="52" rx="8" />
        <rect x="152" y="8" width="156" height="52" rx="8" />
      </g>

      <g fill="none" strokeLinecap="round">
        <circle cx="37" cy="34" r="13" stroke="#dcebf6" strokeWidth="5" />
        <circle
          cx="37" cy="34" r="13"
          stroke="#3889c7" strokeWidth="5"
          strokeDasharray="52 82"
          transform="rotate(-90 37 34)"
        />
        <path d="M61 26h55M61 34h37M61 42h46" stroke="#91b9d8" strokeWidth="3" />
      </g>

      <path d="M165 50h132" stroke="#c9dce9" />
      {bars.map((height, index) => (
        <rect
          key={index}
          className="ea-campaign-bar"
          style={{ '--ea-index': index }}
          x={172 + index * 21}
          y={50 - height}
          width="12"
          height={height}
          rx="2"
          fill={index % 2 ? '#3988bf' : '#70b5b0'}
        />
      ))}
    </svg>
  );
}

function DiagramPhoto({ name, caption, children }) {
  return (
    <div className="ea-diagram-panel" data-ea-reveal="visible">
      <Photo name={name} caption={caption} />
      <div className="ea-diagram-strip" aria-hidden="true">{children}</div>
    </div>
  );
}

/* Content components */

function Heading({ eyebrow, id, title, children }) {
  return (
    <div className="ea-heading" data-ea-reveal="visible">
      <span className="ea-eyebrow">{eyebrow}</span>
      <h2 id={id}>{title}</h2>
      {children}
    </div>
  );
}

function Checklist({ items }) {
  return (
    <ul className="ea-checklist">
      {items.map(text => (
        <li key={text}>
          <CheckCircle2 size={19} aria-hidden="true" />
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}

function CardGrid({ items, className = '' }) {
  return (
    <div className={`ea-card-grid ${className}`}>
      {items.map(({ icon: Icon, title, text }, index) => (
        <article
          key={title}
          className="ea-card"
          data-ea-reveal="visible"
          style={{ '--ea-delay': `${(index % 4) * 55}ms` }}
        >
          <span className="ea-icon">
            <Icon size={23} strokeWidth={1.7} aria-hidden="true" />
          </span>
          <h3>{title}</h3>
          <p>{text}</p>
        </article>
      ))}
    </div>
  );
}

/* About page */

export default function About() {
  usePageTitle('About');
  const pageRef = useSectionReveals();

  return (
    <div ref={pageRef} className="engix-about-page ea-illustrated">
      <style>{visualStyles}</style>

      <section className="ea-hero" aria-labelledby="ea-title">
        <div className="ea-shell ea-split">
          <div className="ea-hero-copy">
            <span className="ea-eyebrow">ABOUT ENGIX TECH PRIVATE LIMITED</span>
            <h1 id="ea-title">
              Technology Expertise.<br />
              <span>Business Focus.</span>
            </h1>
            <p className="ea-lead">
              IT services, custom development and digital marketing built around
              the way your business works.
            </p>
            <p>
              Engix helps businesses strengthen their digital presence, improve
              operations and develop the technology they need. We bring design,
              engineering and marketing capabilities together around clear
              objectives and a practical delivery approach.
            </p>
            <Link className="ea-button" to="/contact">
              Discuss your requirements
              <ArrowUpRight size={19} aria-hidden="true" />
            </Link>
          </div>

          <div className="ea-hero-art">
            <Photo
              name="team"
              hero
              caption="Thoughtful collaboration. Clear direction."
            />
          </div>
        </div>
      </section>

      <section className="ea-section" aria-labelledby="ea-story">
        <div className="ea-shell">
          <Heading
            eyebrow="WHO WE ARE"
            id="ea-story"
            title="A Services Partner for Your Next Stage of Growth"
          >
            <p>
              Engix Tech Private Limited works with organizations that want
              technology and digital marketing to support real business priorities.
            </p>
          </Heading>

          <div className="ea-story-layout">
            <div data-ea-reveal="visible">
              <Photo name="session" />
            </div>
            <div className="ea-story-copy" data-ea-reveal="visible">
              <p>
                Your requirements may involve a new website, a custom application,
                connected business systems or a more coordinated marketing
                presence. We help clarify what is needed and turn that understanding
                into a defined scope of work.
              </p>
              <p>
                Our focus is service delivery: building and improving solutions
                for clients, with attention to the people who use them and the
                teams responsible for managing them.
              </p>
              <p>
                We connect business context with technical decisions and creative
                execution. That means considering user experience, operational
                workflows, integrations and measurement alongside the visible design.
              </p>
              <p>
                From an initial conversation through delivery, our aim is to keep
                priorities clear, decisions understandable and the work aligned
                with the agreed objectives.
              </p>
            </div>
          </div>

          <div className="ea-purpose-grid">
            <article data-ea-reveal="visible">
              <div className="ea-purpose-top">
                <span className="ea-eyebrow">OUR MISSION</span>
                <PurposeArt />
              </div>
              <h3>Make Digital Work More Useful</h3>
              <p>
                Help businesses adopt practical technology and marketing
                solutions that improve how they operate, communicate and serve
                their customers.
              </p>
            </article>

            <article data-ea-reveal="visible" style={{ '--ea-delay': '65ms' }}>
              <div className="ea-purpose-top">
                <span className="ea-eyebrow">OUR VISION</span>
                <PurposeArt vision />
              </div>
              <h3>Build Relationships Through Dependable Work</h3>
              <p>
                Become a trusted services partner by combining thoughtful
                advice, clear collaboration and consistent attention to delivery
                quality.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="ea-section ea-soft" aria-labelledby="ea-services">
        <div className="ea-shell">
          <Heading
            eyebrow="OUR EXPERTISE"
            id="ea-services"
            title="IT and Digital Marketing, Connected by Your Goals"
          >
            <p>
              Choose the capabilities your business needs. We discuss how
              development, design, automation and marketing can work together
              within the engagement.
            </p>
          </Heading>

          <CardGrid items={capabilities} />

          <Link className="ea-text-link" to="/services">
            View our services <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="ea-section" aria-labelledby="ea-approach">
        <div className="ea-shell ea-split">
          <Photo
            name="office"
            caption="Space for clear thinking and organized work."
          />
          <div>
            <span className="ea-eyebrow">OUR DELIVERY APPROACH</span>
            <h2 id="ea-approach">Good Work Starts with a Shared Understanding</h2>
            <p>
              Before delivery begins, we discuss what success means for your
              business, what needs to be included and which dependencies could
              affect the work.
            </p>
            <p>
              For development, this may include existing systems, user roles,
              integrations and deployment requirements. For marketing, it may
              include audience research, messaging, channels, content and reporting.
            </p>
            <Checklist items={[
              'Defined scope and practical priorities',
              'Documented requirements and key decisions',
              'Planned reviews and clear responsibilities',
              'Quality checks appropriate to the work',
              'Handover and support arrangements agreed in advance',
            ]} />
          </div>
        </div>
      </section>

      <section className="ea-section ea-soft" aria-labelledby="ea-engineering">
        <div className="ea-shell">
          <div className="ea-split">
            <div data-ea-reveal="visible">
              <span className="ea-eyebrow">ENGINEERING QUALITY</span>
              <h2 id="ea-engineering">Software Designed for Everyday Business Use</h2>
              <p>
                A useful business application needs more than an attractive
                interface. It needs to support real workflows, exchange
                information reliably and remain understandable when requirements
                change.
              </p>
              <p>
                We consider architecture, user experience, integrations and
                operational needs together. Technology choices are discussed
                around your requirements, existing systems and the resources
                available to maintain the solution.
              </p>
              <Checklist items={[
                'User journeys connected to business workflows',
                'Frontend, backend and integrations planned together',
                'Performance and accessibility considered during development',
                'Support and future enhancements defined within scope',
              ]} />
            </div>

            <DiagramPhoto
              name="engineering"
              caption="Engineering with the next stage in mind."
            >
              <EngineeringGraphic />
            </DiagramPhoto>
          </div>

          <CardGrid
            items={engineeringStandards}
            className="ea-three-grid ea-followup-grid"
          />
        </div>
      </section>

      <section className="ea-section" aria-labelledby="ea-marketing">
        <div className="ea-shell">
          <div className="ea-split">
            <DiagramPhoto
              name="marketing"
              caption="Research, communication and measurement."
            >
              <MarketingGraphic />
            </DiagramPhoto>

            <div data-ea-reveal="visible">
              <span className="ea-eyebrow">DIGITAL MARKETING</span>
              <h2 id="ea-marketing">
                A Clearer Digital Presence. A More Coordinated Marketing Approach.
              </h2>
              <p>
                Your website, content and campaigns should communicate a
                consistent message. We help connect the technical and creative
                work so your audience can understand your services and find a
                clear next step.
              </p>
              <p>
                Marketing engagements begin with your objectives, target
                audience, current channels and available budget. Reporting
                focuses on the measurements agreed for the work, helping you
                understand what to review and improve.
              </p>
              <div className="ea-note">
                <strong>Planned around your business</strong>
                <p>
                  Channel selection, content priorities and campaign
                  recommendations depend on your market, audience and engagement
                  scope.
                </p>
              </div>
            </div>
          </div>

          <div className="ea-marketing-grid">
            {marketingServices.map(({ icon: Icon, title, text }, index) => (
              <article
                key={title}
                data-ea-reveal="visible"
                style={{ '--ea-delay': `${(index % 2) * 60}ms` }}
              >
                <div className="ea-marketing-title">
                  <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                  <h3>{title}</h3>
                </div>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ea-section ea-green" aria-labelledby="ea-values">
        <div className="ea-shell">
          <Heading
            eyebrow="WHAT GUIDES US"
            id="ea-values"
            title="Professional Standards. Practical Decisions."
          >
            <p>
              These principles guide how we assess requirements, collaborate
              with clients and deliver the agreed work.
            </p>
          </Heading>
          <CardGrid items={principles} className="ea-values-cards" />
        </div>
      </section>

      <section className="ea-section" aria-labelledby="ea-process">
        <div className="ea-shell">
          <Heading
            eyebrow="HOW WE WORK"
            id="ea-process"
            title="A Clear Path from Conversation to Delivery"
          >
            <p>
              We organize the engagement into understandable stages, with
              review points that allow decisions to improve as the work develops.
            </p>
          </Heading>
          <ol className="ea-timeline">
            {process.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <span className="ea-icon">
                  <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ea-section ea-soft" aria-labelledby="ea-global">
        <div className="ea-shell ea-split">
          <div>
            <span className="ea-eyebrow">
              DOMESTIC &amp; INTERNATIONAL COLLABORATION
            </span>
            <h2 id="ea-global">A Technology Partner That Works Beyond Borders</h2>
            <p>
              Engix collaborates with businesses across locations through
              structured remote working practices. Project scope, dependencies
              and communication arrangements are agreed around the engagement.
            </p>
            <h3>Clear Coordination Across Locations</h3>
            <p>
              Shared priorities and documented decisions help keep development
              and marketing activities organized. We discuss how your team wants
              to work and establish practical review points.
            </p>
            <Checklist items={[
              'Agreed communication channels and progress reviews',
              'Delivery stages that make dependencies visible',
              'Continued collaboration based on the agreed scope',
            ]} />
          </div>
          <Photo name="session" caption="Connected teams. Shared priorities." />
        </div>
      </section>

      <section className="ea-section ea-green" aria-labelledby="ea-partnership">
        <div className="ea-shell">
          <Heading
            eyebrow="WORKING WITH ENGIX"
            id="ea-partnership"
            title="An Engagement Built Around Your Requirements"
          >
            <p>
              Different priorities call for different working arrangements. We
              discuss the scope, communication and review process before
              recommending how the engagement should be organized.
            </p>
          </Heading>

          <CardGrid
            items={engagementOptions}
            className="ea-three-grid ea-engagement-cards"
          />

          <div className="ea-handover ea-handover-layout" data-ea-reveal="visible">
            <CheckCircle2 strokeWidth={1.7} aria-hidden="true" />
            <div>
              <h3>Clear Handover and Next Steps</h3>
              <p>
                At the relevant delivery stage, we agree on the documentation,
                access, training or reporting needed for your team. Any ongoing
                maintenance, campaign management or additional development is
                discussed as part of the scope.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="ea-section" aria-labelledby="ea-businesses">
        <div className="ea-shell ea-audiences">
          <span className="ea-eyebrow">WHO WE WORK WITH</span>
          <h2 id="ea-businesses">
            Different Businesses. A Focus on Useful Outcomes.
          </h2>
          <p>
            We discuss each engagement around its requirements, whether the
            priority is a stronger online presence, a custom business system or
            better coordinated digital marketing.
          </p>
          <ul className="ea-tags">
            {businessTypes.map(type => <li key={type}>{type}</li>)}
          </ul>
        </div>
      </section>

      <section className="ea-section ea-contact" aria-labelledby="ea-contact-title">
        <div className="ea-shell ea-contact-grid">
          <div>
            <span className="ea-eyebrow">CONTACT ENGIX</span>
            <h2 id="ea-contact-title">
              Have a Challenge? Let’s Plan the Right Solution.
            </h2>
            <p>
              Share your requirements, existing systems and business priorities.
              We will discuss the services you need, the proposed scope and the
              next steps.
            </p>
            <Link className="ea-button" to="/contact">
              Discuss your project <ArrowUpRight size={19} aria-hidden="true" />
            </Link>
          </div>

          <div className="ea-contact-details">
            <h3>Connect with Engix</h3>
            <a href="mailto:hello@engix.world">
              <Mail size={22} aria-hidden="true" />
              <span>Email<strong>hello@engix.world</strong></span>
            </a>
            <a href="tel:+917355985134">
              <Phone size={22} aria-hidden="true" />
              <span>Phone<strong>+91 7355985134</strong></span>
            </a>
            <p>
              Engix Tech Private Limited — IT services, custom development and
              digital marketing.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}