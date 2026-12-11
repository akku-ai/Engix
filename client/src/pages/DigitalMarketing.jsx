import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronDown,
  Compass,
  Eye,
  FileText,
  Globe2,
  Handshake,
  Layers,
  LineChart,
  Loader2,
  Lock,
  Mail,
  Megaphone,
  MessageCircle,
  MousePointer2,
  Plus,
  RefreshCw,
  Rocket,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Workflow,
} from 'lucide-react';

import api from '../api/axios';
import usePageTitle from '../hooks/usePageTitle';

const EMAIL = 'akash@engix.world';

const photo = (id, w = 1400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

/* ---------------------------------------------------------------
   Data
---------------------------------------------------------------- */

const BUSINESS_TYPES = [
  {
    name: 'Local service',
    icon: MapPinIcon,
    channels: ['Google Business Profile', 'Local search', 'Call and booking pages'],
    reason:
      'A nearby customer often arrives with a specific need. Make your service area, opening hours and next available action easy to find.',
    question: 'Which locations and services do you want more enquiries for?',
    goals: ['More local enquiries', 'More phone calls', 'More bookings', 'Better Google Business Profile', 'More reviews'],
  },
  {
    name: 'Ecommerce or D2C',
    icon: ShoppingIcon,
    channels: ['Shopping campaigns', 'Product search', 'Lifecycle email'],
    reason:
      'Product discovery is only part of the purchase. We also look at product information, delivery details, checkout friction and what brings a customer back.',
    question: 'Which products or shopping journeys need attention first?',
    goals: ['More online orders', 'Higher average order value', 'Win back past customers', 'Lower acquisition cost', 'Launch a new product'],
  },
  {
    name: 'B2B company',
    icon: Handshake,
    channels: ['Search campaigns', 'Expert content', 'Lead nurturing'],
    reason:
      'Several people may influence a purchase. Useful comparison pages, clear service explanations and thoughtful follow-up can help the buying team reach a decision.',
    question: 'Who evaluates your offer, and what usually starts a sales conversation?',
    goals: ['More qualified leads', 'More sales calls booked', 'Shorter sales cycle', 'Stronger thought leadership', 'Account-based outreach'],
  },
  {
    name: 'SaaS or tech startup',
    icon: Rocket,
    channels: ['Problem-led search', 'Demo pages', 'Onboarding email'],
    reason:
      'A visitor needs to understand what your product does and experience its value. We look at the journey from the first search through signup, onboarding or a booked demo.',
    question: 'Which action matters most right now: a signup, an activated user or a demo?',
    goals: ['More free signups', 'More demo requests', 'Better activation', 'Lower cost per signup', 'Stronger product positioning'],
  },
  {
    name: 'Real estate',
    icon: Compass,
    channels: ['Location pages', 'Paid search', 'Enquiry routing'],
    reason:
      'Buyers compare locations, budgets and availability. Campaigns work best when each listing gives people enough detail to decide whether to arrange a visit.',
    question: 'Which locations, property types or developments are your priority?',
    goals: ['More buyer enquiries', 'More site visits booked', 'Seller and landlord leads', 'Promote a new development', 'Faster lead follow-up'],
  },
  {
    name: 'Education or coaching',
    icon: Users,
    channels: ['Course search', 'Programme pages', 'Admissions email'],
    reason:
      'Prospective students compare eligibility, schedules and outcomes. Clear programme information and timely admissions follow-up help them take the next step.',
    question: 'Which programmes and admission periods should the campaign support?',
    goals: ['More admissions enquiries', 'Fill an upcoming batch', 'More webinar signups', 'Stronger programme pages', 'Parent and student outreach'],
  },
  {
    name: 'Healthcare or clinic',
    icon: ShieldCheck,
    channels: ['Local discovery', 'Service information', 'Appointment pages'],
    reason:
      'People need accurate service information and a clear way to book. We review public-facing content, location details and the appointment journey with your team.',
    question: 'Which services and locations should patients be able to find?',
    goals: ['More appointment requests', 'Promote a specific service', 'Better local visibility', 'Clearer service pages', 'Patient follow-up and reminders'],
  },
  {
    name: 'Solopreneur or individual project',
    icon: Sparkles,
    channels: ['Personal positioning', 'Portfolio content', 'Consultation pages'],
    reason:
      'A clear explanation of your expertise, examples of your work and a straightforward enquiry process help prospective clients decide whether to get in touch.',
    question: 'What kind of client or engagement would you like to attract?',
    goals: ['More client enquiries', 'A clearer personal brand', 'Grow an audience', 'Launch a product or course', 'A simple website that converts'],
  },
  {
    name: 'Other',
    icon: Globe2,
    channels: ['Audience research', 'Channel review', 'Measurement planning'],
    reason:
      'We start with how people discover your business today, which questions they ask and the action you would like them to take.',
    question: 'How do customers usually find you and decide to get in touch?',
    goals: ['More enquiries', 'More sales', 'Greater awareness', 'Better measurement', 'Not sure yet'],
  },
];

const SERVICES = [
  {
    title: 'Search & AI visibility',
    icon: Search,
    label: 'Discovery',
    image: '1522071820081-009f0129c71c',
    description:
      'Help people find a useful answer when they search for your products, services or expertise.',
    work: ['Technical and on-page SEO', 'Local and product discovery', 'Content structure for search and AI answers'],
    deliverable: 'A prioritized search audit and a map of pages to improve.',
  },
  {
    title: 'Paid media',
    icon: MousePointer2,
    label: 'Acquisition',
    image: '1511707171634-5f897ff02aa9',
    description:
      'Connect search, social or shopping ads to an offer your audience can understand and act on.',
    work: ['Google and Meta campaign planning', 'Audience and creative testing', 'Landing page and tracking reviews'],
    deliverable: 'A campaign plan with audiences, budget assumptions and review points.',
  },
  {
    title: 'Social & creative',
    icon: Megaphone,
    label: 'Communication',
    image: '1516035069371-29a1b244cc32',
    description:
      'Give each channel a clear role and give your team a practical rhythm for producing content.',
    work: ['Channel and editorial planning', 'Campaign graphics and video briefs', 'Publishing and community workflows'],
    deliverable: 'A content calendar, creative direction and an approval workflow.',
  },
  {
    title: 'Content & brand',
    icon: FileText,
    label: 'Consideration',
    image: '1558655146-9f40138edfeb',
    description:
      'Explain your offer in language customers recognize, from the first article to the final service page.',
    work: ['Brand messaging and positioning', 'Articles and service page copy', 'Content reviews and refreshes'],
    deliverable: 'A messaging guide and a prioritized editorial brief.',
  },
  {
    title: 'Leads & automation',
    icon: Workflow,
    label: 'Follow-up',
    image: '1519389950473-47ba0277781c',
    description:
      'Give enquiries a clear owner and build follow-up around the way your sales team actually works.',
    work: ['Lead capture and routing', 'Email journeys and segmentation', 'CRM handoff and exception handling'],
    deliverable: 'A documented enquiry journey with triggers and responsibilities.',
  },
  {
    title: 'Analytics & conversion',
    icon: BarChart3,
    label: 'Measurement',
    image: '1551288049-bebda4e38f71',
    description:
      'See which actions people complete, where they hesitate and which changes deserve a test.',
    work: ['Event and conversion planning', 'Campaign and landing page reporting', 'Usability and form reviews'],
    deliverable: 'A measurement plan that connects each report to a business question.',
  },
];

const JOURNEY = [
  [Search, 'Before the click', 'Match the audience, search intent and creative to one clear offer.'],
  [MousePointer2, 'On the page', 'Answer the questions that matter and make the next action easy on mobile.'],
  [Send, 'After the enquiry', 'Route the lead, agree who follows up and track whether the conversation was useful.'],
];

const PRINCIPLES = [
  [Eye, 'Plain-language reporting', 'Reports explain what happened, what is still uncertain and what we suggest testing next.'],
  [Handshake, 'Shared ownership', 'Responsibilities for content, approvals, development and follow-up are agreed in writing.'],
  [Target, 'Measure what matters', 'We agree the business actions first, then set up tracking that connects to them.'],
  [LineChart, 'Test, learn, refine', 'Each review ends with a clear next experiment instead of a longer list of tasks.'],
];

const ROADMAP = [
  ['Foundation', 'Goals, audiences, tracking and an audit of what already exists.'],
  ['Launch', 'Assets prepared, journey checked and the agreed campaigns go live.'],
  ['Learn', 'Early signals reviewed with you, creative and audiences tested.'],
  ['Refine', 'Budget, messaging and pages adjusted around what is working.'],
];

const TOOLS = [
  'Google Ads', 'Meta Ads', 'Google Analytics', 'Search Console', 'Tag Manager',
  'CRM handoff', 'Email platforms', 'WhatsApp follow-up', 'Landing pages', 'Reporting dashboards',
];

const PROCESS = [
  ['Discovery', 'We discuss your audience, sales cycle, current channels and the business action that matters most.'],
  ['Audit', 'We review the website, campaigns, content and tracking you already have.'],
  ['Proposal', 'You receive a scope with recommended channels, responsibilities, budget assumptions and review dates.'],
  ['Launch', 'Once you approve the plan, we prepare the assets, check the customer journey and launch the agreed work.'],
  ['Review', 'We explain what happened, what remains uncertain and which change to test next.'],
];

const FAQS = [
  ['Do I need to choose services before contacting Engix?', 'No. You can select areas that interest you or leave the selection empty. The consultation helps establish priorities.'],
  ['Can you work with our existing website?', 'Yes. We review the pages, platform and tracking already in place, then discuss which changes are practical within your scope.'],
  ['How do you decide where to spend the budget?', 'We look at customer intent, your offer, geography, available creative and how results can be measured. Advertising spend and delivery fees are discussed separately.'],
  ['What will we see in a report?', 'We agree on the important actions first. Depending on the engagement, reporting may cover qualified enquiries, booked calls, purchases, acquisition costs or landing page behaviour.'],
  ['How soon can we evaluate progress?', 'That depends on the channel, starting point and volume of activity. Tracking can be checked at launch. Search visibility, creative tests and lead quality need different review periods.'],
  ['Can our internal team stay involved?', 'Yes. We can divide responsibilities for design, content, approvals, development and reporting around the people already working on your business.'],
  ['Do you work with businesses outside India?', 'Yes. Engix works with domestic and international businesses and coordinates through documented requirements, agreed responsibilities and regular reviews.'],
  ['Do you guarantee rankings or marketing results?', 'No. Rankings and campaign outcomes depend on many factors outside any agency’s control. We focus on careful implementation, clear measurement and steady improvement.'],
];

const STEPS = ['Business', 'Size', 'Goals', 'Budget', 'Contact'];
const SIZES = ['Just me', '2 to 10', '11 to 50', '51 to 200', 'More than 200'];
const BUDGETS = ['Under $500', '$500 to $1,000', '$1,000 to $2,500', 'Above $2,500', 'Need guidance'];
const STARTS = ['Immediately', 'Within 1 month', 'In 1 to 3 months', 'Just exploring'];

const EMPTY_FORM = {
  size: '',
  goals: [],
  location: '',
  budget: '',
  start: '',
  fullName: '',
  company: '',
  email: '',
  phone: '',
  website: '',
  notes: '',
  consent: false,
  trap: '',
};

/* Small icons used in the business list (lucide has no direct match) */
function MapPinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function ShoppingIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M6 7h13l-1.5 9h-10Z" />
      <path d="M6 7 5 3H2" />
      <circle cx="9" cy="20" r="1" />
      <circle cx="17" cy="20" r="1" />
    </svg>
  );
}

/* ---------------------------------------------------------------
   Pieces
---------------------------------------------------------------- */

function Pic({ id, alt, w = 1200, icon: Icon = Layers, eager = false }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <div className="dm-art" role="img" aria-label={alt}><Icon size={44} /></div>;
  }

  return (
    <img
      src={photo(id, w)}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

function SectionHeading({ label, title, children, center = false }) {
  return (
    <header className={'dm-heading dm-reveal' + (center ? ' dm-center' : '')}>
      <span className="dm-label">{label}</span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </header>
  );
}

function Ticker({ items, reverse = false }) {
  return (
    <div className="dm-ticker" aria-hidden="true">
      <div className={reverse ? 'dm-reverse' : ''}>
        {[0, 1].map(copy => (
          <div className="dm-ticker-row" key={copy}>
            {items.map(item => (
              <span key={item}><Sparkles size={13} />{item}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

const DECO = {
  hero: [
    ['ring', { top: '6%', right: -90, width: 320, height: 320 }],
    ['plus', { top: '16%', left: '47%' }],
    ['dot', { bottom: '16%', left: '3%', width: 14, height: 14 }],
    ['sq', { bottom: '9%', right: '7%', width: 46, height: 46 }],
    ['halo', { bottom: -120, left: '32%', width: 280, height: 280 }],
    ['dot', { top: '30%', left: '44%', width: 9, height: 9 }],
  ],
  a: [
    ['ring', { top: '8%', right: -80, width: 260, height: 260 }],
    ['plus', { top: '12%', left: '6%' }],
    ['dot', { bottom: '14%', right: '10%', width: 13, height: 13 }],
    ['sq', { bottom: '10%', left: '4%', width: 38, height: 38 }],
    ['halo', { top: '48%', left: -110, width: 230, height: 230 }],
  ],
  b: [
    ['halo', { top: '6%', left: -100, width: 250, height: 250 }],
    ['plus', { top: '10%', right: '8%' }],
    ['sq', { top: '40%', right: '3%', width: 34, height: 34 }],
    ['dot', { bottom: '12%', left: '8%', width: 12, height: 12 }],
    ['ring', { bottom: -90, right: '12%', width: 240, height: 240 }],
  ],
  c: [
    ['ring', { top: '4%', left: -90, width: 240, height: 240 }],
    ['sq', { top: '12%', right: '6%', width: 40, height: 40 }],
    ['plus', { bottom: '18%', left: '9%' }],
    ['dot', { bottom: '10%', right: '14%', width: 14, height: 14 }],
    ['halo', { bottom: -110, right: -90, width: 280, height: 280 }],
    ['dot', { top: '42%', left: '3%', width: 9, height: 9 }],
  ],
};

/* Decorative floating and revolving shapes */
function Deco({ v = 'a' }) {
  return (
    <div className="dm-deco" aria-hidden="true">
      {DECO[v].map(([type, style], i) => (
        <i key={i} className={`dm-shape dm-s-${type}`} style={{ ...style, animationDelay: `${-i * 2.3}s` }} />
      ))}
    </div>
  );
}

const LOOP = [
  [Megaphone, 'Attract', 'Search, ads and content bring the right people to your offer.'],
  [MousePointer2, 'Convert', 'Clear pages and short forms turn visits into enquiries.'],
  [Send, 'Follow up', 'Each lead is routed, answered and tracked by a named owner.'],
  [BarChart3, 'Measure', 'Reports connect activity to the business actions that matter.'],
  [RefreshCw, 'Improve', 'What we learn shapes the next round of tests and content.'],
];

/* Revolving growth-loop diagram */
function LoopGraphic() {
  return (
    <div className="dm-loop" aria-hidden="true">
      <span className="dm-loop-track" />
      <span className="dm-loop-track dm-loop-track-in" />

      <div className="dm-loop-ring">
        {LOOP.map(([Icon, name], i) => (
          <div className="dm-loop-node" key={name} style={{ '--a': `${i * 72}deg` }}>
            <div className="dm-loop-card">
              <Icon size={20} />
              <b>{name}</b>
            </div>
          </div>
        ))}
      </div>

      <div className="dm-loop-core">
        <i /><i />
        <Sparkles size={28} />
        <span>Your growth</span>
      </div>
    </div>
  );
}

function CampaignGraphic() {
  return (
    <figure className="dm-graphic" aria-label="Illustration of a marketing journey from discovery to enquiry">
      <div className="dm-orbit" aria-hidden="true"><i /><i /></div>

      <div className="dm-chart">
        <figcaption>
          <span className="dm-chart-dot" />
          Campaign journey
          <small>Illustration</small>
        </figcaption>

        <svg className="dm-plot" viewBox="0 0 400 166" aria-hidden="true">
          <defs>
            <linearGradient id="dm-chart-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#1E80E3" stopOpacity=".32" />
              <stop offset="100%" stopColor="#1E80E3" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[32, 72, 112, 152].map(y => (
            <path key={y} d={`M8 ${y} H392`} stroke="#DCE5EF" strokeDasharray="3 6" />
          ))}
          <path
            className="dm-chart-area"
            d="M8 136 C66 136 60 104 112 104 S177 121 218 80 S285 81 324 46 S369 48 392 20 V158 H8 Z"
            fill="url(#dm-chart-fill)"
          />
          <path
            className="dm-chart-line"
            pathLength="1"
            d="M8 136 C66 136 60 104 112 104 S177 121 218 80 S285 81 324 46 S369 48 392 20"
            fill="none"
            stroke="#1E80E3"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {[[112, 104], [218, 80], [324, 46], [392, 20]].map(([x, y], i) => (
            <circle key={x} className="dm-chart-point" style={{ '--i': i }} cx={x} cy={y} r="5" />
          ))}
        </svg>

        <div className="dm-chart-stages">
          <span><Search />Discover</span>
          <span><Layers />Explore</span>
          <span><Send />Enquire</span>
        </div>
      </div>

      <div className="dm-inset" aria-hidden="true">
        <Pic id="1522071820081-009f0129c71c" alt="" w={600} />
      </div>

      <span className="dm-chip dm-chip-a"><Search size={15} /> Search visibility</span>
      <span className="dm-chip dm-chip-b"><MousePointer2 size={15} /> Qualified clicks</span>
      <span className="dm-chip dm-chip-c"><MessageCircle size={15} /> New enquiry</span>
    </figure>
  );
}

/* ---------------------------------------------------------------
   Consultation form (5 steps, questions change with business type)
---------------------------------------------------------------- */

function Options({ items, value, onPick, multi = false, label, min = 150 }) {
  return (
    <div className="dm-opts" role="group" aria-label={label} style={{ '--min': `${min}px` }}>
      {items.map((raw, i) => {
        const item = typeof raw === 'string' ? { label: raw } : raw;
        const Icon = item.icon;
        const on = multi ? value.includes(item.label) : value === item.label;

        return (
          <button
            key={item.label}
            type="button"
            className={'dm-opt' + (multi ? ' dm-multi' : '')}
            aria-pressed={on}
            style={{ '--i': i }}
            onClick={() => onPick(item.label)}
          >
            <span className="dm-opt-mark" aria-hidden="true">{on && <Check size={13} />}</span>
            {Icon && <Icon className="dm-opt-icon" size={20} aria-hidden="true" />}
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}

function Consultation({ business, setBusiness, selected, toggleService, clearServices }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ ...EMPTY_FORM });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [failed, setFailed] = useState(false);
  const busy = useRef(false);
  const heading = useRef(null);
  const moved = useRef(false);
  const type = BUSINESS_TYPES.find(item => item.name === business) || BUSINESS_TYPES[0];
  const percent = Math.round((step / STEPS.length) * 100);

  useEffect(() => {
    if (moved.current) heading.current?.focus();
  }, [step, sent]);

  function set(name, value) {
    setForm(previous => ({ ...previous, [name]: value }));
  }

  function update(event) {
    const { name, type: fieldType, value, checked } = event.target;
    set(name, fieldType === 'checkbox' ? checked : value);
  }

  function toggleGoal(goal) {
    setForm(previous => ({
      ...previous,
      goals: previous.goals.includes(goal)
        ? previous.goals.filter(item => item !== goal)
        : [...previous.goals, goal],
    }));
  }

  function move(next) {
    moved.current = true;
    setError('');
    setStep(next);
  }

  function missing() {
    if (step === 0 && !business) return 'Please choose the kind of business you run.';
    if (step === 1 && !form.size) return 'Please choose the size of your team.';
    if (step === 2 && !form.goals.length) return 'Please choose at least one goal.';
    if (step === 3) {
      if (!form.location.trim()) return 'Please tell us where your business is based.';
      if (!form.budget) return 'Please choose a monthly budget, or “Need guidance”.';
      if (!form.start) return 'Please tell us when you would like to start.';
    }
    return '';
  }

  /*
    The server already adds name, email, phone, company, country, budget and
    timeline to the lead email, so `message` carries the remaining answers.
    `full` repeats everything for the email-app fallback.
  */
  function brief() {
    const service = selected.join(', ') || 'Digital marketing consultation';

    const message = [
      `Business type: ${business}`,
      `Team size: ${form.size}`,
      `Goals: ${form.goals.join(', ')}`,
      `Areas of interest: ${service}`,
      `Based in: ${form.location.trim()}`,
      `Website: ${form.website.trim() || 'Not provided'}`,
      `Notes: ${form.notes.trim() || 'None'}`,
    ].join('\n');

    const contact = [
      `Name: ${form.fullName.trim()}`,
      `Business name: ${form.company.trim()}`,
      `Email: ${form.email.trim()}`,
      `Phone / WhatsApp: ${form.phone.trim()}`,
      `Monthly budget (USD): ${form.budget}`,
      `Start: ${form.start}`,
    ].join('\n');

    return { service, message, full: `${contact}\n\n${message}` };
  }

  function mailHref() {
    const { full } = brief();
    const subject = `Digital marketing enquiry from ${form.company.trim() || form.fullName.trim() || 'website'}`;
    return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(full)}`;
  }

  async function submit(event) {
    event.preventDefault();
    if (busy.current) return;

    const problem = missing();
    if (problem) {
      setError(problem);
      return;
    }

    if (step < STEPS.length - 1) {
      move(step + 1);
      return;
    }

    if (!form.consent) return;

    /* Hidden field that only automated form-fillers complete */
    if (form.trap) {
      setSent(true);
      return;
    }

    const [firstName, ...rest] = form.fullName.trim().split(/\s+/);

    if (!rest.length) {
      setError('Please enter your first and last name.');
      return;
    }

    const { service, message } = brief();

    busy.current = true;
    setLoading(true);
    setError('');
    setFailed(false);

    try {
      await api.post('/leads', {
        name: form.fullName.trim(),
        firstName,
        lastName: rest.join(' '),
        email: form.email.trim(),
        phone: form.phone.trim(),
        company: form.company.trim(),
        country: form.location.trim(),
        inquiryType: 'New Project',
        service,
        budget: form.budget,
        timeline: form.start,
        message,
        consent: true,
        source: 'Digital Marketing Landing Page',
        page: window.location.pathname,
      });

      /* Same conversion event as the Contact page form */
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'generate_lead',
        service,
        lead_source: 'digital_marketing_page',
      });

      setSent(true);
    } catch (err) {
      let reason = 'We could not send your enquiry.';

      if (err?.response?.data?.message) {
        reason = err.response.data.message;
      } else if (err?.code === 'ERR_NETWORK') {
        reason = 'The Engix server could not be reached.';
      }

      setFailed(true);
      setError(`${reason} Your details are still here. Try again, or send them straight to ${EMAIL} below.`);
    } finally {
      busy.current = false;
      setLoading(false);
    }
  }

  if (sent) {
    return (
      <div className="dm-form dm-success">
        <span className="dm-success-mark"><Check size={34} aria-hidden="true" /></span>
        <h3 ref={heading} tabIndex={-1}>Your enquiry has been sent.</h3>
        <p>
          Thank you{form.fullName ? `, ${form.fullName.trim().split(/\s+/)[0]}` : ''}.
          Engix can now review your brief and reply to {form.email || 'you'}.
        </p>
        <button
          className="dm-button dm-secondary"
          type="button"
          onClick={() => {
            setForm({ ...EMPTY_FORM });
            clearServices();
            setSent(false);
            move(0);
          }}
        >
          Start another enquiry
        </button>
      </div>
    );
  }

  return (
    <form className="dm-form" onSubmit={submit} noValidate={step < STEPS.length - 1}>
      <div className="dm-form-top">
        <span className="dm-form-badge"><Sparkles size={15} aria-hidden="true" />Consultation brief</span>
        <span className="dm-form-free">Free · No commitment</span>
      </div>

      <div className="dm-step-meta">
        <span>Step {step + 1} of {STEPS.length}: {STEPS[step]}</span>
        <strong>{percent}%</strong>
      </div>

      <div className="dm-progress" role="progressbar" aria-label="Consultation progress"
        aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}>
        <span style={{ width: `${percent}%` }} />
      </div>

      <ol className="dm-stepper" aria-hidden="true">
        {STEPS.map((name, i) => (
          <li key={name} className={i < step ? 'is-done' : i === step ? 'is-current' : ''}>
            <span>{i < step ? <Check size={14} /> : i + 1}</span>
            <em>{name}</em>
          </li>
        ))}
      </ol>

      <div className="dm-step" key={step}>
        {step === 0 && (
          <>
            <h3 ref={heading} tabIndex={-1}>What kind of business are you?</h3>
            <p className="dm-hint">Choose the closest match. The next questions adapt to it.</p>
            <Options
              label="Business type"
              min={200}
              items={BUSINESS_TYPES.map(item => ({ label: item.name, icon: item.icon }))}
              value={business}
              onPick={setBusiness}
            />
          </>
        )}

        {step === 1 && (
          <>
            <h3 ref={heading} tabIndex={-1}>How big is your team?</h3>
            <p className="dm-hint">This helps us suggest a plan that fits the people you already have.</p>
            <Options label="Team size" min={150} items={SIZES} value={form.size} onPick={v => set('size', v)} />
          </>
        )}

        {step === 2 && (
          <>
            <h3 ref={heading} tabIndex={-1}>What would you like to achieve?</h3>
            <p className="dm-hint">{type.question}</p>
            <Options label="Goals" multi min={210} items={type.goals} value={form.goals} onPick={toggleGoal} />

            <fieldset className="dm-areas">
              <legend>Areas you would like to discuss (optional)</legend>
              <Options
                label="Service areas"
                multi
                min={210}
                items={SERVICES.map(item => item.title)}
                value={selected}
                onPick={toggleService}
              />
            </fieldset>
          </>
        )}

        {step === 3 && (
          <>
            <h3 ref={heading} tabIndex={-1}>What can you invest each month?</h3>
            <p className="dm-hint">A range is enough. Choose “Need guidance” if you would like our suggestion.</p>

            <div className="dm-block">
              <span className="dm-block-num">1</span>
              <label>
                First, where is your business based? <span aria-hidden="true">*</span>
                <input name="location" autoComplete="country-name" required maxLength={100}
                  value={form.location} onChange={update} placeholder="Country or city" />
              </label>
            </div>

            <div className="dm-block">
              <span className="dm-block-num">2</span>
              <div>
                <span className="dm-group-label">Monthly budget</span>
                <small>Shown in US dollars ($).</small>
                <Options label="Monthly budget" min={160} items={BUDGETS} value={form.budget} onPick={v => set('budget', v)} />
              </div>
            </div>

            <div className="dm-block">
              <span className="dm-block-num">3</span>
              <div>
                <span className="dm-group-label">When do you want to start?</span>
                <Options label="Start date" min={160} items={STARTS} value={form.start} onPick={v => set('start', v)} />
              </div>
            </div>
          </>
        )}

        {step === 4 && (
          <>
            <h3 ref={heading} tabIndex={-1}>How can we reach you?</h3>
            <p className="dm-hint">We will only use these details to reply to your enquiry.</p>

            <div className="dm-brief" aria-label="Your answers so far">
              <span>{business}</span>
              <span>{form.size} people</span>
              <span>{form.budget}</span>
              <span>{form.start}</span>
            </div>

            <div className="dm-field-pair">
              <label>
                Full name <span aria-hidden="true">*</span>
                <input name="fullName" autoComplete="name" required pattern="\S+\s+\S.*" title="Please enter your first and last name"
                  maxLength={160} value={form.fullName} onChange={update} />
              </label>
              <label>
                Business name <span aria-hidden="true">*</span>
                <input name="company" autoComplete="organization" required pattern=".*\S.*"
                  maxLength={150} value={form.company} onChange={update} />
              </label>
            </div>

            <div className="dm-field-pair">
              <label>
                Email <span aria-hidden="true">*</span>
                <input name="email" type="email" autoComplete="email" required
                  maxLength={254} value={form.email} onChange={update} />
              </label>
              <label>
                Phone or WhatsApp, with country code <span aria-hidden="true">*</span>
                <input name="phone" type="tel" autoComplete="tel" required minLength={7}
                  maxLength={30} value={form.phone} onChange={update} placeholder="+91 …" />
              </label>
            </div>

            <label>
              Website (optional)
              <input name="website" type="text" inputMode="url" autoComplete="url"
                maxLength={300} value={form.website} onChange={update} />
            </label>

            <label>
              Anything else we should know? (optional)
              <textarea name="notes" rows={3} maxLength={2500}
                value={form.notes} onChange={update} />
            </label>

            {/* Honeypot: hidden from people, visible to simple bots */}
            <div className="dm-trap" aria-hidden="true">
              <label>
                Company website
                <input name="trap" tabIndex={-1} autoComplete="off"
                  value={form.trap} onChange={update} />
              </label>
            </div>

            <label className="dm-check">
              <input type="checkbox" name="consent" required checked={form.consent}
                onChange={update} disabled={loading} />
              <span>
                I agree that Engix Tech Private Limited may use this information to respond
                to my enquiry and related business communication. <span aria-hidden="true">*</span>
              </span>
            </label>
          </>
        )}
      </div>

      {error && <p role="alert" className="dm-error">{error}</p>}

      {failed && (
        <a className="dm-button dm-secondary dm-fallback" href={mailHref()}>
          Send it by email instead <Mail size={16} aria-hidden="true" />
        </a>
      )}

      <div className="dm-foot">
        <span className="dm-secure"><Lock size={14} aria-hidden="true" />Private and used only to reply to you</span>

        <div className="dm-actions">
          {step > 0 && (
            <button type="button" className="dm-button dm-secondary"
              onClick={() => move(step - 1)} disabled={loading}>
              Back
            </button>
          )}
          <button type="submit" className="dm-button dm-shine" disabled={loading}>
            {loading ? 'Sending enquiry' : step === STEPS.length - 1 ? 'Send enquiry' : 'Continue'}
            {loading
              ? <Loader2 className="dm-loader" size={17} aria-hidden="true" />
              : <ArrowRight size={17} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </form>
  );
}

/* ---------------------------------------------------------------
   Page
---------------------------------------------------------------- */

export default function DigitalMarketing() {
  usePageTitle('Digital Marketing Services');

  const [business, setBusiness] = useState(BUSINESS_TYPES[0].name);
  const [selected, setSelected] = useState([]);
  const root = useRef(null);
  const fit = BUSINESS_TYPES.find(item => item.name === business) || BUSINESS_TYPES[0];
  const FitIcon = fit.icon;

  useEffect(() => {
    const page = root.current;
    if (!page || !('IntersectionObserver' in window)) return;

    const show = element => element.classList.add('dm-entered');

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          show(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px -4% 0px' });

    /* Backup check: anything already on screen is always revealed */
    function revealVisible() {
      page.querySelectorAll('.dm-reveal:not(.dm-entered)').forEach(element => {
        const box = element.getBoundingClientRect();
        if (box.top < innerHeight * 0.96 && box.bottom > 0) {
          show(element);
          observer.unobserve(element);
        }
      });
    }

    page.classList.add('dm-js');
    page.querySelectorAll('.dm-reveal').forEach(element => observer.observe(element));
    requestAnimationFrame(revealVisible);

    function scroll() {
      const distance = document.documentElement.scrollHeight - innerHeight;
      page.style.setProperty('--read', distance > 0 ? scrollY / distance : 0);
      revealVisible();
    }

    scroll();
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('resize', scroll);

    return () => {
      observer.disconnect();
      page.classList.remove('dm-js');
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('resize', scroll);
    };
  }, []);

  function toggleService(title) {
    setSelected(previous => previous.includes(title)
      ? previous.filter(item => item !== title)
      : [...previous, title]);
  }

  function clickPulse(event) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const control = event.target.closest?.('.dm-button, .dm-choice, .dm-select-service, .dm-opt');
    if (!control?.animate) return;

    control.animate(
      [
        { boxShadow: '0 0 0 0 rgba(30,128,227,.32)' },
        { boxShadow: '0 0 0 9px rgba(30,128,227,0)' },
      ],
      { duration: 380, easing: 'ease-out' }
    );
  }

  return (
    <div className="engix-dm" ref={root} onClick={clickPulse}>
      <style>{styles}</style>
      <div className="dm-progress-top" aria-hidden="true" />

      {/* HERO */}

      <section className="dm-hero" aria-labelledby="dm-title">
        <div className="dm-wallpaper" aria-hidden="true">
          <img
            src={photo('1497366216548-37526070297c', 2000)}
            alt=""
            loading="eager"
            decoding="async"
            onError={e => { e.currentTarget.style.display = 'none'; }}
          />
        </div>
        <div className="dm-glow" aria-hidden="true" />
        <Deco v="hero" />

        <div className="dm-wrap dm-hero-grid">
          <div className="dm-hero-copy">
            <span className="dm-label dm-live"><i aria-hidden="true" />Digital marketing by Engix</span>
            <h1 id="dm-title">
              <span>Growth marketing</span>
              <span>built <em>around your business.</em></span>
            </h1>
            <p>
              Help the right people find you, understand your offer and take the next step.
              Engix brings search, creative, websites and measurement into one marketing plan.
            </p>

            <ul className="dm-hero-points">
              <li><Check size={16} />Free consultation, no commitment</li>
              <li><Check size={16} />One plan for search, ads, content and follow-up</li>
              <li><Check size={16} />Clear reporting in plain language</li>
            </ul>

            <div className="dm-actions">
              <a href="#dm-consultation" className="dm-button dm-shine">
                Book a free consultation <ArrowUpRight size={18} />
              </a>
              <a href="#dm-services" className="dm-button dm-secondary">
                Explore services <ArrowDown size={17} />
              </a>
            </div>
          </div>

          <CampaignGraphic />
        </div>
      </section>

      <Ticker items={SERVICES.map(item => item.title)} />

      {/* FIT */}

      <section className="dm-section" aria-labelledby="dm-fit-title">
        <Deco v="a" />
        <div className="dm-wrap dm-fit-grid">
          <div className="dm-reveal">
            <span className="dm-label">Channel planning</span>
            <h2 id="dm-fit-title">Where do your customers start?</h2>
            <p className="dm-intro">
              Choose your business type to explore a starting point for your consultation.
            </p>
            <div className="dm-choices" role="group" aria-label="Business type">
              {BUSINESS_TYPES.map(({ name }) => (
                <button key={name} type="button" className="dm-choice"
                  aria-pressed={name === business} onClick={() => setBusiness(name)}>
                  {name}
                </button>
              ))}
            </div>
          </div>

          <article className="dm-fit-panel dm-reveal" style={{ '--d': 1 }} aria-live="polite">
            <div className="dm-fit-icon" key={fit.name}><FitIcon size={26} aria-hidden="true" /></div>
            <h3 key={`t-${fit.name}`}>{fit.name}</h3>
            <p key={`p-${fit.name}`}>{fit.reason}</p>
            <ul className="dm-lines" key={`l-${fit.name}`}>
              {fit.channels.map((channel, i) => (
                <li key={channel} style={{ '--i': i }}><Check size={17} aria-hidden="true" />{channel}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      {/* SERVICES */}

      <section id="dm-services" className="dm-section dm-tinted">
        <Deco v="b" />
        <div className="dm-wrap">
          <SectionHeading label="Digital marketing services" title="What we can plan together">
            Select the areas you want to discuss. Your choices appear automatically in your consultation brief.
          </SectionHeading>

          <div className="dm-service-grid">
            {SERVICES.map(({ title, label, icon: Icon, image, description, work, deliverable }, index) => {
              const active = selected.includes(title);

              return (
                <article className="dm-service dm-reveal" key={title} style={{ '--d': index % 3 }}>
                  <div className="dm-service-photo">
                    <Pic id={image} alt="" w={800} icon={Icon} />
                    <span className="dm-service-tag">{label}</span>
                  </div>

                  <div className="dm-service-body">
                    <span className="dm-icon"><Icon size={23} aria-hidden="true" /></span>
                    <h3>{title}</h3>
                    <p>{description}</p>

                    <details className="dm-service-detail">
                      <summary>Scope and deliverables <ChevronDown size={16} /></summary>
                      <ul className="dm-lines">
                        {work.map(item => (
                          <li key={item}><Check size={15} aria-hidden="true" />{item}</li>
                        ))}
                      </ul>
                      <p><strong>Example deliverable</strong><br />{deliverable}</p>
                    </details>

                    <button type="button" className="dm-select-service"
                      aria-pressed={active} aria-label={`Add ${title} to my consultation`}
                      onClick={() => toggleService(title)}>
                      {active ? <Check size={17} /> : <Plus size={17} />}
                      {active ? 'Added to brief' : 'Add to my brief'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="dm-selection">
            <span aria-live="polite">{selected.length} of {SERVICES.length} areas selected</span>
            <a href="#dm-consultation">Review my brief <ArrowRight size={16} /></a>
          </div>
        </div>
      </section>

      {/* JOURNEY */}

      <section className="dm-section">
        <Deco v="c" />
        <div className="dm-wrap dm-editorial">
          <figure className="dm-photo dm-reveal">
            <img
              src={`${import.meta.env.BASE_URL}animated-home/workspace-plan.webp`}
              alt="Open notebook and laptop on a planning desk"
              width="1920" height="1280" loading="lazy" decoding="async"
              onError={e => {
                const img = e.currentTarget;
                if (img.dataset.fallback) { img.hidden = true; return; }
                img.dataset.fallback = '1';
                img.src = photo('1531482615713-2afd69097998', 1400);
              }}
            />
            <div className="dm-photo-fallback" aria-hidden="true"><Layers size={70} /></div>
            <figcaption>Campaign planning and creative direction</figcaption>
          </figure>

          <div>
            <SectionHeading label="Marketing and technology" title="Follow the click all the way through.">
              An ad can bring the right person to the wrong page. We review the message,
              destination and handoff together so each part of the journey supports the next.
            </SectionHeading>

            <ol className="dm-journey">
              {JOURNEY.map(([Icon, title, text], i) => (
                <li className="dm-reveal" key={title} style={{ '--d': i }}>
                  <span className="dm-journey-icon"><Icon size={20} aria-hidden="true" /></span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <Link to="/services" className="dm-text-link">
              Explore Engix technology services <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* GROWTH LOOP */}

      <section className="dm-section dm-tinted dm-loop-section">
        <Deco v="a" />
        <div className="dm-wrap dm-loop-grid">
          <div>
            <SectionHeading label="The Engix growth loop" title="A growth loop, not a one-off campaign.">
              Each stage feeds the next. What we learn from enquiries and reports shapes
              the next round of content, search and advertising.
            </SectionHeading>

            <ol className="dm-loop-list">
              {LOOP.map(([Icon, title, text], i) => (
                <li className="dm-reveal" key={title} style={{ '--d': i }}>
                  <span className="dm-loop-num">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="dm-reveal" style={{ '--d': 1 }}>
            <LoopGraphic />
          </div>
        </div>
      </section>

      {/* APPROACH */}

      <section className="dm-section dm-dark">
        <div className="dm-dark-glow" aria-hidden="true"><i /><i /><i /></div>

        <div className="dm-wrap">
          <SectionHeading label="Our approach" title="Marketing you can understand, question and improve.">
            We keep decisions visible so you always know why a channel, message or budget changed.
          </SectionHeading>

          <div className="dm-principles">
            {PRINCIPLES.map(([Icon, title, text], i) => (
              <article className="dm-principle dm-reveal" key={title} style={{ '--d': i }}>
                <span className="dm-principle-icon"><Icon size={22} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ROADMAP */}

      <section className="dm-section">
        <Deco v="c" />
        <div className="dm-wrap">
          <SectionHeading label="A typical first quarter" title="How the work unfolds">
            An illustrative path. Your own plan depends on your channels, team and starting point.
          </SectionHeading>

          <ol className="dm-roadmap dm-reveal">
            {ROADMAP.map(([title, text], i) => (
              <li key={title} style={{ '--i': i }}>
                <span className="dm-road-dot">{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Ticker items={TOOLS} reverse />

      {/* PROCESS */}

      <section className="dm-section dm-tinted">
        <Deco v="b" />
        <div className="dm-wrap">
          <SectionHeading label="Our process" title="From a first conversation to a working campaign" />
          <ol className="dm-process">
            {PROCESS.map(([title, text], index) => (
              <li className="dm-reveal" key={title} style={{ '--d': index }}>
                <span className="dm-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CONSULTATION */}

      <section id="dm-consultation" className="dm-section dm-consult">
        <div className="dm-consult-bg" aria-hidden="true"><i /><i /></div>
        <Deco v="c" />

        <div className="dm-wrap dm-consult-grid">
          <aside className="dm-consult-info dm-reveal">
            <span className="dm-label">Free consultation</span>
            <h2>Tell us about your business. We will take it from there.</h2>

            <ul className="dm-promises">
              <li><span><Check size={16} /></span>The consultation is free, with no commitment</li>
              <li><span><Check size={16} /></span>Questions change with your type of business</li>
              <li><span><Check size={16} /></span>We use your details only to reply to your enquiry</li>
            </ul>

            <div className="dm-contact-cards">
              <a href={`mailto:${EMAIL}`} className="dm-contact-card">
                <span className="dm-contact-icon"><Mail size={20} /></span>
                <span><small>Email us</small><b>{EMAIL}</b></span>
                <ArrowUpRight size={18} />
              </a>

              <a href="https://wa.me/917355985134" target="_blank" rel="noreferrer" className="dm-contact-card">
                <span className="dm-contact-icon dm-wa"><MessageCircle size={20} /></span>
                <span><small>WhatsApp</small><b>Chat on WhatsApp</b></span>
                <ArrowUpRight size={18} />
              </a>
            </div>

            <ol className="dm-next">
              <li><span>1</span><div><b>We review your brief</b><p>The right people at Engix read your answers.</p></div></li>
              <li><span>2</span><div><b>We reply with a next step</b><p>A practical suggestion, not a generic pitch.</p></div></li>
              <li><span>3</span><div><b>We talk it through</b><p>A free consultation to agree priorities.</p></div></li>
            </ol>

            <div className="dm-consult-photo">
              <Pic id="1521737711867-e3b97375f902" alt="A team discussing a marketing plan" w={1000} icon={Users} />
            </div>
          </aside>

          <div className="dm-reveal" style={{ '--d': 1 }}>
            <Consultation business={business} setBusiness={setBusiness}
              selected={selected} toggleService={toggleService}
              clearServices={() => setSelected([])} />
          </div>
        </div>
      </section>

      {/* FAQ */}

      <section className="dm-section">
        <Deco v="c" />
        <div className="dm-wrap dm-faq-grid">
          <SectionHeading label="Common questions" title="Before we talk" />
          <div className="dm-faq">
            {FAQS.map(([question, answer], i) => (
              <details className="dm-reveal" key={question} style={{ '--d': i % 3 }}>
                <summary>{question}<Plus size={19} aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}

      <section className="dm-final">
        <div className="dm-orbit-big" aria-hidden="true"><i /><i /><i /></div>
        <Deco v="hero" />
        <svg className="dm-final-wave" viewBox="0 0 240 68" preserveAspectRatio="none" aria-hidden="true">
          <path pathLength="1" d="M3 57C33 56 38 29 65 38S105 49 127 27S167 41 190 19S218 22 237 5" />
          <path pathLength="1" d="M3 63C30 49 51 62 79 48S118 55 147 38S190 44 237 26" />
        </svg>
        <div className="dm-wrap dm-reveal">
          <span className="dm-label dm-live"><i aria-hidden="true" />Ready when you are</span>
          <h2>Let’s plan your next stage of growth.</h2>
          <p>Share a few details and we will suggest a practical starting point.</p>
          <a href="#dm-consultation" className="dm-button dm-shine">
            Book a free consultation <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
    </div>
  );
}

/* ---------------------------------------------------------------
   Styles
---------------------------------------------------------------- */

const styles = `
.engix-dm {
  --ink: #171b23;
  --muted: #536274;
  --blue: #1e80e3;
  --action: #1767b8;
  --deep: #0f4f94;
  --tint: #e6f1fd;
  --surface: #f3f6fa;
  --line: #d6e1ed;
  --ease: cubic-bezier(.16, 1, .3, 1);
  color-scheme: light;
  position: relative;
  background: #fff;
  color: var(--ink);
  font: 400 1rem/1.62 system-ui, -apple-system, "Segoe UI", sans-serif;
  text-align: left;
  overflow-wrap: anywhere;
  overflow-x: clip;
}

.engix-dm *, .engix-dm *::before, .engix-dm *::after { box-sizing: border-box; }
.engix-dm :is(h1, h2, h3, p, figure, ol, ul, dl, dd) { margin: 0; }
.engix-dm :is(h1, h2, h3) {
  font-family: "Avenir Next", "Segoe UI", Arial, sans-serif;
  color: var(--ink);
  text-align: left;
  text-wrap: balance;
}
.engix-dm h1 { font-size: clamp(2.65rem, 5.65vw, 5.4rem); line-height: 1.02; letter-spacing: -.058em; font-weight: 850; }
.engix-dm h2 { font-size: clamp(2rem, 3.65vw, 3.5rem); line-height: 1.09; letter-spacing: -.044em; font-weight: 800; }
.engix-dm h3 { font-size: clamp(1.1rem, 1.6vw, 1.38rem); line-height: 1.25; letter-spacing: -.024em; }
.engix-dm p, .engix-dm dd { color: var(--muted); }
.engix-dm a { color: var(--deep); }
.engix-dm :is(button, input, textarea, select) { font: inherit; }
.engix-dm button { cursor: pointer; }
.engix-dm button:disabled { cursor: wait; opacity: .65; }
.engix-dm img { display: block; width: 100%; height: 100%; object-fit: cover; }
.engix-dm :is(button, a, summary, input, select, textarea):focus-visible {
  outline: 3px solid var(--blue);
  outline-offset: 4px;
}
.engix-dm section[id] { scroll-margin-top: 96px; }
.engix-dm .dm-wrap { width: min(1152px, calc(100% - 48px)); margin-inline: auto; position: relative; }
.engix-dm .dm-wrap > * { min-width: 0; }
.engix-dm .dm-section { position: relative; padding-block: clamp(52px, 6.8vw, 96px); }
.engix-dm .dm-tinted { background: var(--surface); }

.engix-dm .dm-label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
  font-size: .74rem;
  font-weight: 750;
  letter-spacing: .105em;
  text-transform: uppercase;
  color: var(--deep);
}
.engix-dm .dm-label::before {
  content: "";
  width: 22px; height: 2px; border-radius: 2px;
  background: currentColor;
}
.engix-dm .dm-label.dm-live::before { display: none; }
.engix-dm .dm-live i {
  width: 8px; height: 8px; border-radius: 50%;
  background: #159562;
  animation: dmPing 2.5s infinite;
}
.engix-dm .dm-heading { max-width: 720px; margin-bottom: 34px; }
.engix-dm .dm-heading p, .engix-dm .dm-intro { max-width: 62ch; margin-top: 14px; font-size: 1.04rem; }
.engix-dm .dm-center { margin-inline: auto; text-align: center; }

/* Scroll progress */
.engix-dm .dm-progress-top {
  position: fixed; inset: 0 0 auto; height: 3px; z-index: 1001;
  background: linear-gradient(90deg, #1767b8, #72e5c2);
  transform-origin: left; transform: scaleX(var(--read, 0));
  pointer-events: none;
}

/* Reveal */
.engix-dm.dm-js .dm-reveal {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity .7s, transform .8s var(--ease);
  transition-delay: calc(var(--d, 0) * 90ms);
}
.engix-dm.dm-js .dm-reveal.dm-entered { opacity: 1; transform: none; }

/* HERO */
.engix-dm .dm-hero {
  position: relative; isolation: isolate; overflow: hidden;
  border-bottom: 1px solid var(--line);
  padding-block: clamp(52px, 8vw, 112px) clamp(48px, 7vw, 96px);
}
.engix-dm .dm-wallpaper { position: absolute; inset: 0; z-index: -3; overflow: hidden; }
.engix-dm .dm-wallpaper img { object-position: center 40%; animation: dmCamera 26s ease-in-out infinite alternate; }
.engix-dm .dm-wallpaper::after {
  content: ""; position: absolute; inset: 0;
  background: linear-gradient(100deg, #fff 0%, #fffffff0 40%, #ffffffbf 66%, #e6f1fdb0 100%);
}
.engix-dm .dm-glow {
  position: absolute; z-index: -2; inset: -9%; pointer-events: none;
  background:
    radial-gradient(ellipse at 78% 58%, #c7e4ffaa 0%, transparent 38%),
    radial-gradient(ellipse at 90% 15%, #dfdcff88 0%, transparent 30%),
    repeating-radial-gradient(ellipse at 103% 4%, transparent 0 17px, #1e80e31a 18px, transparent 19px 28px);
  mask-image: linear-gradient(100deg, transparent 12%, #000 75%);
  animation: dmDrift 16s ease-in-out infinite alternate;
}
.engix-dm .dm-hero-grid, .engix-dm .dm-fit-grid, .engix-dm .dm-editorial,
.engix-dm .dm-consult-grid, .engix-dm .dm-faq-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, .95fr);
  align-items: center;
  gap: clamp(28px, 5vw, 72px);
}
.engix-dm .dm-hero-copy h1 span { display: block; animation: dmWord .8s var(--ease) both; }
.engix-dm .dm-hero-copy h1 span:nth-child(2) { animation-delay: .1s; }
.engix-dm .dm-hero-copy em {
  font-style: normal;
  background: linear-gradient(90deg, #1767b8, #2183e3, #34a3c9, #1767b8);
  background-size: 250% 100%;
  -webkit-background-clip: text; background-clip: text; color: transparent;
  animation: dmTextFlow 6s linear infinite;
}
.engix-dm .dm-hero-copy > p {
  max-width: 54ch; margin-top: 22px;
  font-size: clamp(1.02rem, 1.5vw, 1.2rem);
  animation: dmWord .8s var(--ease) .2s both;
}
.engix-dm .dm-hero-points { list-style: none; padding: 0; margin-top: 18px; display: grid; gap: 7px; animation: dmWord .8s var(--ease) .3s both; }
.engix-dm .dm-hero-points li { display: flex; align-items: center; gap: 9px; font-size: .95rem; font-weight: 600; color: var(--ink); }
.engix-dm .dm-hero-points svg {
  flex: none; padding: 3px; width: 22px; height: 22px; border-radius: 50%;
  color: #fff; background: var(--action);
}
.engix-dm .dm-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-top: 26px; animation: dmWord .8s var(--ease) .4s both; }

.engix-dm .dm-button {
  position: relative; overflow: hidden;
  min-height: 46px; padding: 11px 18px;
  border-radius: 10px; border: 1px solid var(--action);
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  background: var(--action); color: #fff;
  font-size: .94rem; font-weight: 700; text-decoration: none;
  transition: transform .2s, box-shadow .2s, background-color .2s;
}
.engix-dm .dm-button svg { transition: transform .2s; }
.engix-dm .dm-secondary { background: #ffffffe6; color: var(--ink); border-color: var(--line); backdrop-filter: blur(6px); }
.engix-dm .dm-shine::after {
  content: ""; position: absolute; inset: 0;
  background: linear-gradient(110deg, transparent 35%, #ffffff66 50%, transparent 65%);
  transform: translateX(-120%);
  animation: dmShine 4.5s ease-in-out infinite;
}

/* Hero graphic */
.engix-dm .dm-graphic { position: relative; isolation: isolate; padding: 9% 4% 12%; animation: dmWord .9s var(--ease) .25s both; }
.engix-dm .dm-orbit { pointer-events: none; position: absolute; z-index: -1; inset: 0 4%; }
.engix-dm .dm-orbit i {
  position: absolute; inset: 1% 6%;
  border: 1px dashed #87bbed; border-radius: 50%;
  transform: rotate(-15deg); animation: dmSpin 46s linear infinite;
}
.engix-dm .dm-orbit i::after {
  content: ""; position: absolute; top: 50%; left: -5px;
  width: 10px; height: 10px; border-radius: 50%;
  background: var(--blue); box-shadow: 0 0 0 6px #1e80e317;
}
.engix-dm .dm-orbit i:nth-child(2) { inset: 12% 14%; border-style: solid; border-color: #bcd6ee; animation-direction: reverse; animation-duration: 60s; }
.engix-dm .dm-chart {
  position: relative; padding: clamp(17px, 3vw, 30px);
  border: 1px solid #c9dcec; border-radius: 22px;
  background: #ffffffee; backdrop-filter: blur(8px);
  box-shadow: 0 22px 64px -30px #17457599;
  animation: dmFloat 8s ease-in-out infinite;
}
.engix-dm .dm-chart figcaption { display: flex; align-items: center; gap: 8px; font-weight: 750; }
.engix-dm .dm-chart small { margin-left: auto; font-size: .72rem; font-weight: 500; color: var(--muted); }
.engix-dm .dm-chart-dot { width: 9px; height: 9px; border-radius: 50%; background: var(--blue); animation: dmPingBlue 2.4s infinite; }
.engix-dm .dm-plot { display: block; width: 100%; margin-block: 18px; overflow: visible; }
.engix-dm .dm-chart-point { fill: #fff; stroke: var(--blue); stroke-width: 3; animation: dmPop .5s var(--ease) both; animation-delay: calc(var(--i) * 350ms + 900ms); transform-box: fill-box; transform-origin: center; }
.engix-dm .dm-chart-stages { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px; }
.engix-dm .dm-chart-stages span { display: inline-flex; align-items: center; gap: 5px; font-size: .78rem; color: var(--deep); }
.engix-dm .dm-chart-stages svg { width: 15px; height: 15px; }
.engix-dm .dm-inset {
  position: absolute; z-index: 2; top: 1%; right: -2%;
  width: 29%; aspect-ratio: 1.35; overflow: hidden;
  border: 4px solid #fff; border-radius: 14px;
  box-shadow: 0 14px 30px -12px #11233a80;
  transform: rotate(6deg); animation: dmBob 6s ease-in-out infinite;
}
.engix-dm .dm-chip {
  position: absolute; z-index: 3;
  display: inline-flex; align-items: center; gap: 7px;
  padding: 8px 12px; background: #fff; color: var(--ink);
  border: 1px solid var(--line); border-radius: 12px;
  box-shadow: 0 12px 26px -14px #11233a66;
  font-size: .78rem; font-weight: 650;
  animation: dmBob 5.5s ease-in-out infinite;
}
.engix-dm .dm-chip svg { color: var(--action); }
.engix-dm .dm-chip-a { left: -2%; top: 24%; }
.engix-dm .dm-chip-b { right: 0; top: 56%; animation-delay: -2s; }
.engix-dm .dm-chip-c { left: 12%; bottom: 3%; animation-delay: -3.6s; }

/* Ticker */
.engix-dm .dm-ticker {
  overflow: hidden; padding: 12px 0; background: #fff;
  border-bottom: 1px solid var(--line);
  mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
}
.engix-dm .dm-ticker > div, .engix-dm .dm-ticker-row { display: flex; width: max-content; }
.engix-dm .dm-ticker > div { animation: dmSlide 55s linear infinite; }
.engix-dm .dm-ticker .dm-reverse { animation-direction: reverse; animation-duration: 48s; }
.engix-dm .dm-ticker span {
  display: inline-flex; align-items: center; gap: 7px;
  margin-right: 10px; padding: 6px 14px;
  border: 1px solid var(--line); border-radius: 30px;
  white-space: nowrap; font-size: .82rem; font-weight: 600; color: var(--ink);
}
.engix-dm .dm-ticker svg { color: var(--action); }

/* Fit */
.engix-dm .dm-choices { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 22px; }
.engix-dm .dm-choice, .engix-dm .dm-select-service {
  display: inline-flex; align-items: center; justify-content: center; gap: 7px;
  min-height: 44px; padding: 8px 13px;
  border: 1px solid var(--line); border-radius: 9px;
  background: #fff; color: var(--ink);
  font-weight: 650; font-size: .88rem;
}
.engix-dm button[aria-pressed="true"].dm-choice,
.engix-dm button[aria-pressed="true"].dm-select-service {
  background: var(--tint); color: var(--deep); border-color: #72abe0;
}
.engix-dm .dm-fit-panel {
  position: relative; overflow: hidden;
  padding: clamp(24px, 4vw, 44px);
  border-radius: 22px; border: 1px solid #bcd6ee;
  background: linear-gradient(145deg, #edf7ff, #fff 78%);
}
.engix-dm .dm-fit-panel::after {
  content: ""; position: absolute; right: -60px; top: -60px;
  width: 190px; height: 190px; border-radius: 50%;
  border: 1px dashed #8bbdeb; animation: dmSpin 40s linear infinite;
}
.engix-dm .dm-fit-icon {
  display: grid; place-items: center; width: 54px; height: 54px;
  margin-bottom: 14px; border-radius: 15px; color: #fff; background: var(--action);
  animation: dmPop .5s var(--ease) both;
}
.engix-dm .dm-fit-panel h3, .engix-dm .dm-fit-panel p, .engix-dm .dm-fit-panel .dm-lines { animation: dmWord .5s var(--ease) both; }
.engix-dm .dm-fit-panel p { margin: 10px 0 16px; }
.engix-dm .dm-lines { padding: 0; list-style: none; }
.engix-dm .dm-lines li {
  display: grid; grid-template-columns: 18px minmax(0, 1fr);
  gap: 7px; align-items: start; padding-block: 4px;
}
.engix-dm .dm-lines svg { color: var(--action); margin-top: 4px; }
.engix-dm .dm-fit-panel .dm-lines li { animation: dmWord .5s var(--ease) both; animation-delay: calc(var(--i) * 90ms + 150ms); }

/* Services */
.engix-dm .dm-service-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
.engix-dm .dm-service {
  min-width: 0; overflow: hidden; display: flex; flex-direction: column;
  background: #fff; border: 1px solid var(--line); border-radius: 18px;
  transition: transform .3s var(--ease), box-shadow .3s, border-color .3s, opacity .7s;
}
.engix-dm .dm-service-photo { position: relative; height: 158px; overflow: hidden; background: #112437; }
.engix-dm .dm-service-photo img { transition: transform .8s var(--ease); }
.engix-dm .dm-service-photo::after {
  content: ""; position: absolute; inset: 0;
  background: linear-gradient(transparent 45%, #0b1a2bb3);
}
.engix-dm .dm-service-tag {
  position: absolute; z-index: 1; left: 14px; bottom: 12px;
  padding: 4px 10px; border-radius: 99px;
  background: #ffffffe6; color: var(--deep);
  font-size: .72rem; font-weight: 750; letter-spacing: .06em; text-transform: uppercase;
}
.engix-dm .dm-service-body { display: flex; flex: 1; flex-direction: column; gap: 10px; padding: 0 22px 22px; }
.engix-dm .dm-icon {
  display: grid; place-items: center; width: 46px; height: 46px;
  margin-top: -23px; position: relative; z-index: 2;
  border-radius: 13px; background: #fff; color: var(--action);
  box-shadow: 0 8px 18px -8px #11233a80;
  transition: background .25s, color .25s, transform .3s var(--ease);
}
.engix-dm .dm-service-body > p { font-size: .95rem; flex: 1; }
.engix-dm summary {
  list-style: none; cursor: pointer; display: flex; align-items: center;
  justify-content: space-between; gap: 12px; min-height: 44px; font-weight: 650;
}
.engix-dm summary::-webkit-details-marker { display: none; }
.engix-dm summary svg { flex: none; transition: transform .3s var(--ease); }
.engix-dm details[open] > summary svg { transform: rotate(180deg); }
.engix-dm .dm-service-detail { border-top: 1px solid var(--line); font-size: .86rem; }
.engix-dm .dm-service-detail[open] > :not(summary) { animation: dmWord .4s var(--ease) both; }
.engix-dm .dm-service-detail p { margin-top: 9px; }
.engix-dm .dm-select-service { justify-self: start; align-self: flex-start; }
.engix-dm .dm-selection {
  display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center;
  gap: 12px; margin-top: 22px; color: var(--muted); font-size: .91rem;
}
.engix-dm .dm-selection a, .engix-dm .dm-text-link, .engix-dm .dm-contact-links a {
  display: inline-flex; gap: 7px; align-items: center; min-height: 44px;
  font-weight: 700; text-underline-offset: 4px;
}

/* Journey */
.engix-dm .dm-photo {
  position: relative; isolation: isolate; overflow: hidden;
  aspect-ratio: 1.1; border-radius: 22px; background: var(--tint);
}
.engix-dm .dm-photo img { animation: dmCamera 18s ease-in-out infinite alternate; }
.engix-dm .dm-photo img[hidden] { display: none; }
.engix-dm .dm-photo-fallback {
  position: absolute; inset: 0; z-index: -1; display: grid;
  place-items: center; color: var(--blue); background: linear-gradient(140deg, #fff, #cde5fc);
}
.engix-dm .dm-photo figcaption {
  position: absolute; bottom: 14px; left: 14px; right: 14px;
  width: fit-content; max-width: calc(100% - 28px); padding: 7px 12px;
  border-radius: 8px; background: #fff; color: var(--ink); font-size: .8rem;
}
.engix-dm .dm-journey { list-style: none; padding: 0; position: relative; display: grid; gap: 14px; }
.engix-dm .dm-journey::before {
  content: ""; position: absolute; left: 23px; top: 24px; bottom: 24px; width: 2px;
  background: repeating-linear-gradient(180deg, #9cc6ee 0 6px, transparent 6px 12px);
  background-size: 2px 12px; animation: dmFlowY 1.4s linear infinite;
}
.engix-dm .dm-journey li { position: relative; display: flex; gap: 16px; align-items: flex-start; }
.engix-dm .dm-journey-icon {
  position: relative; z-index: 1; display: grid; place-items: center; flex: none;
  width: 48px; height: 48px; border-radius: 14px;
  color: var(--action); background: #fff; border: 1px solid #bcd6ee;
  box-shadow: 0 8px 18px -10px #17457580;
}
.engix-dm .dm-journey h3 { margin-bottom: 4px; }
.engix-dm .dm-journey p { font-size: .95rem; }
.engix-dm .dm-text-link { margin-top: 12px; }

/* Approach (dark) */
.engix-dm .dm-dark { overflow: hidden; background: #0f2238; }
.engix-dm .dm-dark :is(h2, h3) { color: #fff; }
.engix-dm .dm-dark p { color: #b8cbe0; }
.engix-dm .dm-dark .dm-label { color: #8dc4ff; }
.engix-dm .dm-dark-glow { position: absolute; inset: 0; pointer-events: none; }
.engix-dm .dm-dark-glow i {
  position: absolute; border-radius: 50%;
  border: 1px solid #2f5f8f; width: 520px; aspect-ratio: 1;
  right: -140px; top: -200px; animation: dmSpin 60s linear infinite;
}
.engix-dm .dm-dark-glow i:nth-child(2) { width: 360px; right: -60px; top: -120px; border-style: dashed; animation-direction: reverse; }
.engix-dm .dm-dark-glow i:nth-child(3) { width: 420px; left: -180px; right: auto; top: auto; bottom: -240px; }
.engix-dm .dm-principles { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
.engix-dm .dm-principle {
  padding: 24px; border: 1px solid #27435f; border-radius: 18px;
  background: #ffffff0a; backdrop-filter: blur(6px);
  transition: transform .3s var(--ease), border-color .3s, background .3s, opacity .7s;
}
.engix-dm .dm-principle-icon {
  display: grid; place-items: center; width: 46px; height: 46px; margin-bottom: 18px;
  border-radius: 13px; color: #8dc4ff; background: #1e80e326;
}
.engix-dm .dm-principle p { margin-top: 8px; font-size: .94rem; }

/* Roadmap */
.engix-dm .dm-roadmap {
  list-style: none; padding: 0; position: relative;
  display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px;
}
.engix-dm .dm-roadmap::before {
  content: ""; position: absolute; left: 20px; right: 20px; top: 20px; height: 3px;
  border-radius: 3px; background: var(--line);
}
.engix-dm .dm-roadmap::after {
  content: ""; position: absolute; left: 20px; top: 20px; height: 3px; border-radius: 3px;
  width: 0; background: linear-gradient(90deg, #1767b8, #72e5c2);
  transition: width 2.2s var(--ease) .3s;
}
.engix-dm .dm-roadmap.dm-entered::after { width: calc(100% - 40px); }
.engix-dm .dm-roadmap li { position: relative; }
.engix-dm .dm-road-dot {
  position: relative; z-index: 1; display: grid; place-items: center;
  width: 42px; height: 42px; margin-bottom: 16px; border-radius: 50%;
  background: #fff; border: 3px solid var(--action); color: var(--action); font-weight: 800;
}
.engix-dm .dm-roadmap li p { margin-top: 6px; font-size: .94rem; }

/* Process */
.engix-dm .dm-process { padding: 0; list-style: none; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 20px; }
.engix-dm .dm-process li {
  position: relative; padding: 18px 16px 16px;
  background: #fff; border: 1px solid var(--line); border-radius: 16px;
  transition: transform .3s var(--ease), box-shadow .3s, opacity .7s;
}
.engix-dm .dm-process li::before {
  content: ""; position: absolute; left: 16px; right: 16px; top: -1px; height: 3px;
  border-radius: 0 0 3px 3px; background: linear-gradient(90deg, #1767b8, #72e5c2);
}
.engix-dm .dm-number { display: block; color: var(--action); font: 650 .85rem/1.5 ui-monospace, monospace; margin-bottom: 10px; }
.engix-dm .dm-process p { font-size: .92rem; margin-top: 8px; }

/* Consultation */
.engix-dm .dm-consult { overflow: hidden; background: linear-gradient(120deg, #e6f1fd, #f8fbff 70%); }
.engix-dm .dm-consult-bg { position: absolute; inset: 0; pointer-events: none; }
.engix-dm .dm-consult-bg i {
  position: absolute; right: -120px; top: -140px; width: 460px; aspect-ratio: 1;
  border: 1px dashed #8bbdeb; border-radius: 50%; animation: dmSpin 55s linear infinite;
}
.engix-dm .dm-consult-bg i:nth-child(2) { left: -140px; right: auto; top: auto; bottom: -200px; border-style: solid; border-color: #c4dcf2; animation-direction: reverse; }
.engix-dm .dm-consult-grid { align-items: start; }
.engix-dm .dm-consult h2 { max-width: 16ch; }
.engix-dm .dm-promises { list-style: none; padding: 0; margin-top: 20px; display: grid; gap: 10px; }
.engix-dm .dm-promises li { display: flex; align-items: center; gap: 11px; font-weight: 600; color: var(--ink); }
.engix-dm .dm-promises span {
  display: grid; place-items: center; flex: none; width: 26px; height: 26px;
  border-radius: 50%; color: #fff; background: var(--action);
}
.engix-dm .dm-consult-photo { margin-top: 24px; aspect-ratio: 1.7; overflow: hidden; border-radius: 18px; background: #112437; }
.engix-dm .dm-consult-photo img { animation: dmCamera 18s ease-in-out infinite alternate; }
.engix-dm .dm-contact-links { display: grid; justify-items: start; gap: 2px; margin-top: 14px; }

.engix-dm .dm-form {
  position: relative; overflow: hidden;
  background: #fff; border: 1px solid var(--line);
  padding: clamp(20px, 3vw, 36px); border-radius: 22px;
  box-shadow: 0 30px 70px -44px #275a8a99;
}
.engix-dm .dm-form::before {
  content: ""; position: absolute; inset: 0 0 auto; height: 3px;
  background: linear-gradient(90deg, #1767b8, #72e5c2, #8dd4ff, #1767b8);
  background-size: 200% 100%; animation: dmFlowBar 6s linear infinite;
}
.engix-dm .dm-step-meta { display: flex; justify-content: space-between; gap: 8px; color: var(--muted); font-size: .84rem; font-weight: 600; }
.engix-dm .dm-step-meta strong { color: var(--action); }
.engix-dm .dm-progress { height: 8px; margin: 10px 0 22px; overflow: hidden; border-radius: 99px; background: var(--tint); }
.engix-dm .dm-progress span {
  display: block; height: 100%; border-radius: 99px;
  background: linear-gradient(90deg, #1767b8, #72e5c2);
  transition: width .6s var(--ease);
}
.engix-dm .dm-step { animation: dmStep .5s var(--ease) both; }
.engix-dm .dm-form h3 { margin-bottom: 16px; font-size: clamp(1.3rem, 2.2vw, 1.7rem); }
.engix-dm .dm-hint { margin: -6px 0 14px; font-size: .94rem; }
.engix-dm .dm-chips { display: flex; flex-wrap: wrap; gap: 9px; }
.engix-dm .dm-chip-btn {
  display: inline-flex; align-items: center; gap: 7px;
  min-height: 44px; padding: 9px 15px;
  border: 1px solid #b9cbdc; border-radius: 99px;
  background: #fff; color: var(--ink); font-size: .92rem; font-weight: 600;
  transition: transform .2s, border-color .2s, background-color .2s, color .2s;
}
.engix-dm .dm-chip-btn[aria-pressed="true"] {
  background: var(--action); border-color: var(--action); color: #fff;
  animation: dmPop .3s var(--ease);
}
.engix-dm .dm-areas { margin-top: 22px; }
.engix-dm .dm-group { margin-top: 20px; }
.engix-dm .dm-group-label { display: block; font-weight: 700; }
.engix-dm .dm-group small { display: block; margin: 2px 0 10px; color: var(--muted); }
.engix-dm .dm-group .dm-group-label + .dm-chips { margin-top: 10px; }
.engix-dm .dm-brief { display: flex; flex-wrap: wrap; gap: 7px; margin-bottom: 8px; }
.engix-dm .dm-brief span {
  padding: 4px 11px; border-radius: 99px;
  background: var(--tint); color: var(--deep); font-size: .78rem; font-weight: 650;
}
.engix-dm .dm-form label { display: grid; gap: 6px; margin-top: 14px; font-size: .92rem; font-weight: 650; }
.engix-dm .dm-form :is(input:not([type="checkbox"]), select, textarea) {
  display: block; width: 100%; min-width: 0; min-height: 46px;
  border: 1px solid #aebfce; border-radius: 10px; background: #fff; color: var(--ink);
  padding: 10px 12px; font-size: 1rem; font-weight: 400;
  transition: border-color .2s, box-shadow .2s;
}
.engix-dm .dm-form :is(input, select, textarea):focus { border-color: var(--action); box-shadow: 0 0 0 4px var(--tint); outline: none; }
.engix-dm textarea { resize: vertical; }
.engix-dm .dm-field-pair { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 14px; }
.engix-dm fieldset { border: 0; margin: 0; padding: 0; min-width: 0; }
.engix-dm legend { padding: 0; margin-bottom: 10px; font-weight: 700; }
.engix-dm .dm-check { display: flex !important; align-items: flex-start; gap: 10px !important; padding: 8px 0; cursor: pointer; font-weight: 500 !important; }
.engix-dm .dm-check input { width: 18px; height: 18px; flex: none; margin: 3px 0 0; accent-color: var(--action); }
.engix-dm .dm-trap { position: absolute; left: -9999px; width: 1px; height: 1px; overflow: hidden; }
.engix-dm .dm-error { margin-top: 14px; padding: 10px 13px; color: #99283e; background: #fdeff1; border-radius: 10px; font-size: .92rem; animation: dmStep .3s var(--ease); }
.engix-dm .dm-form .dm-actions { margin-top: 22px; animation: none; }
.engix-dm .dm-fallback { margin-top: 12px; }
.engix-dm .dm-success { text-align: left; }
.engix-dm .dm-success-mark {
  display: grid; place-items: center; width: 64px; height: 64px; margin-bottom: 16px;
  border-radius: 50%; color: #fff; background: linear-gradient(135deg, #1767b8, #34a3c9);
  animation: dmPop .6s var(--ease) both;
}
.engix-dm .dm-success button { margin-top: 18px; }

/* FAQ */
.engix-dm .dm-faq-grid { grid-template-columns: minmax(0, .65fr) minmax(0, 1.35fr); align-items: start; }
.engix-dm .dm-faq details { border-top: 1px solid var(--line); }
.engix-dm .dm-faq details:last-child { border-bottom: 1px solid var(--line); }
.engix-dm .dm-faq summary { padding: 15px 0; }
.engix-dm .dm-faq details[open] > summary svg { transform: rotate(45deg); }
.engix-dm .dm-faq details[open] summary { color: var(--action); }
.engix-dm .dm-faq p { padding-bottom: 18px; animation: dmWord .4s var(--ease) both; }

/* Final CTA */
.engix-dm .dm-final {
  position: relative; isolation: isolate; overflow: hidden;
  text-align: center; padding-block: clamp(56px, 8vw, 110px);
  background: radial-gradient(ellipse at 85% 15%, #267cc4, transparent 55%), #123f72;
}
.engix-dm .dm-final .dm-wrap { display: grid; justify-items: center; }
.engix-dm .dm-final :is(h2, p) { text-align: center; color: #fff; }
.engix-dm .dm-final p { margin: 14px 0 24px; color: #e0edff; }
.engix-dm .dm-final .dm-label { color: #a9d4ff; }
.engix-dm .dm-final .dm-button { background: #fff; border-color: #fff; color: #123f72; }
.engix-dm .dm-final .dm-shine::after { background: linear-gradient(110deg, transparent 35%, #cfe6ff99 50%, transparent 65%); }
.engix-dm .dm-orbit-big { position: absolute; inset: -40% 10%; z-index: -1; pointer-events: none; opacity: .55; }
.engix-dm .dm-orbit-big i { position: absolute; inset: 10%; border: 1px solid #8cc4f570; border-radius: 50%; animation: dmSpin 40s linear infinite; }
.engix-dm .dm-orbit-big i::after { content: ""; position: absolute; left: 14%; top: 12%; width: 8px; height: 8px; border-radius: 50%; background: #8dd4ff; box-shadow: 0 0 12px #5db9ff; }
.engix-dm .dm-orbit-big i:nth-child(2) { inset: 22%; border-style: dashed; animation-direction: reverse; }
.engix-dm .dm-orbit-big i:nth-child(3) { inset: 0; animation-duration: 60s; }

.engix-dm .dm-art {
  display: grid; place-items: center; width: 100%; height: 100%;
  color: #9fd7ff; background: radial-gradient(ellipse at 65% 35%, #356b94, transparent 70%), #14253a;
}

/* Hover */
@media (hover: hover) {
  .engix-dm .dm-button:hover { transform: translateY(-2px); box-shadow: 0 8px 18px #19497033; }
  .engix-dm .dm-button:not(.dm-secondary):hover { background: var(--deep); }
  .engix-dm .dm-button:hover svg { transform: translate(2px, -2px); }
  .engix-dm .dm-final .dm-button:hover { background: #fff; }
  .engix-dm :is(.dm-choice, .dm-select-service):hover { border-color: var(--action); transform: translateY(-1px); }
  .engix-dm .dm-chip-btn:hover { border-color: var(--action); transform: translateY(-2px); }
  .engix-dm .dm-service:hover { transform: translateY(-6px); border-color: #94b9dc; box-shadow: 0 24px 46px -28px #1d4f7f80; }
  .engix-dm .dm-service:hover .dm-service-photo img { transform: scale(1.08); }
  .engix-dm .dm-service:hover .dm-icon { background: var(--action); color: #fff; transform: rotate(-6deg); }
  .engix-dm .dm-principle:hover { transform: translateY(-5px); border-color: #4a7bab; background: #ffffff14; }
  .engix-dm .dm-process li:hover { transform: translateY(-4px); box-shadow: 0 18px 38px -26px #1d4f7f80; }
}

/* Motion */
@keyframes dmDrift { to { transform: translate(-2%, 2%) scale(1.035); } }
@keyframes dmCamera { from { transform: scale(1.02); } to { transform: scale(1.1) translateX(-1%); } }
@keyframes dmSpin { to { transform: rotate(345deg); } }
@keyframes dmFloat { 50% { transform: translateY(-8px); } }
@keyframes dmBob { 50% { translate: 0 -7px; } }
@keyframes dmWord { from { opacity: 0; filter: blur(6px); transform: translateY(14px); } }
@keyframes dmStep { from { opacity: 0; transform: translateX(14px); } }
@keyframes dmPop { 0% { transform: scale(.7); opacity: 0; } 70% { transform: scale(1.06); } 100% { transform: scale(1); opacity: 1; } }
@keyframes dmDraw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes dmSlide { to { transform: translateX(-50%); } }
@keyframes dmShine { 0%, 60% { transform: translateX(-120%); } 100% { transform: translateX(120%); } }
@keyframes dmTextFlow { to { background-position: -250% 0; } }
@keyframes dmFlowBar { to { background-position: -200% 0; } }
@keyframes dmFlowY { to { background-position: 0 12px; } }
@keyframes dmPing { 0% { box-shadow: 0 0 0 0 #15956266; } 70% { box-shadow: 0 0 0 7px #15956200; } }
@keyframes dmPingBlue { 0% { box-shadow: 0 0 0 0 #1e80e366; } 70% { box-shadow: 0 0 0 8px #1e80e300; } }
@keyframes dmLoader { to { transform: rotate(360deg); } }
.engix-dm .dm-chart-line { stroke-dasharray: 1; animation: dmDraw 1.8s var(--ease) .3s both; }
.engix-dm .dm-chart-area { animation: dmWord 1.4s var(--ease) .6s both; }
.engix-dm .dm-loader { animation: dmLoader 1s linear infinite; }


/* ===== Floating, revolving and rotating decoration ===== */
.engix-dm .dm-wrap { z-index: 1; }
.engix-dm .dm-deco { position: absolute; inset: 0; z-index: 0; overflow: hidden; pointer-events: none; }
.engix-dm .dm-shape { position: absolute; display: block; }
.engix-dm .dm-s-ring {
  border: 1px dashed #8bbdeb; border-radius: 50%;
  animation: dmSpinFull 42s linear infinite;
}
.engix-dm .dm-s-ring::after {
  content: ""; position: absolute; left: 50%; top: -5px; width: 10px; height: 10px; margin-left: -5px;
  border-radius: 50%; background: var(--blue); box-shadow: 0 0 0 6px #1e80e31a;
}
.engix-dm .dm-s-halo {
  border: 1px solid #c4dcf2; border-radius: 50%;
  animation: dmSpinFull 58s linear infinite reverse;
}
.engix-dm .dm-s-halo::after {
  content: ""; position: absolute; right: 12%; bottom: 8%; width: 8px; height: 8px;
  border-radius: 50%; background: #34c38f; box-shadow: 0 0 0 5px #34c38f22;
}
.engix-dm .dm-s-dot {
  width: 12px; height: 12px; border-radius: 50%;
  background: linear-gradient(135deg, #1e80e3, #72e5c2);
  animation: dmBobBig 7s ease-in-out infinite;
}
.engix-dm .dm-s-plus {
  width: 22px; height: 22px;
  background:
    linear-gradient(#5aa5e8, #5aa5e8) center / 100% 2px no-repeat,
    linear-gradient(#5aa5e8, #5aa5e8) center / 2px 100% no-repeat;
  animation: dmSpinFull 16s linear infinite, dmBobBig 9s ease-in-out infinite;
}
.engix-dm .dm-s-sq {
  border: 2px solid #9cc6ee; border-radius: 9px;
  animation: dmSpinFull 26s linear infinite, dmBobBig 8s ease-in-out infinite;
}

/* Small sway / float on key icons across the page */
.engix-dm .dm-hero-points svg { animation: dmPulseSoft 3s ease-in-out infinite; }
.engix-dm .dm-fit-icon { animation: dmPop .5s var(--ease) both, dmSway 5s ease-in-out .6s infinite; }
.engix-dm .dm-journey-icon { animation: dmBob 5s ease-in-out infinite; }
.engix-dm .dm-journey li:nth-child(2) .dm-journey-icon { animation-delay: -1.6s; }
.engix-dm .dm-journey li:nth-child(3) .dm-journey-icon { animation-delay: -3.2s; }
.engix-dm .dm-principle-icon { animation: dmBob 4.5s ease-in-out infinite; }
.engix-dm .dm-principle:nth-child(2) .dm-principle-icon { animation-delay: -1.1s; }
.engix-dm .dm-principle:nth-child(3) .dm-principle-icon { animation-delay: -2.2s; }
.engix-dm .dm-principle:nth-child(4) .dm-principle-icon { animation-delay: -3.3s; }
.engix-dm .dm-road-dot::after {
  content: ""; position: absolute; inset: -3px; border-radius: 50%;
  border: 2px solid var(--action); animation: dmRingOut 2.8s ease-out infinite;
  animation-delay: calc(var(--i) * .5s);
}
.engix-dm .dm-number { display: inline-block; animation: dmSway 6s ease-in-out infinite; transform-origin: left center; }
.engix-dm .dm-icon { animation: dmBob 5s ease-in-out infinite; }
.engix-dm .dm-service:nth-child(even) .dm-icon { animation-delay: -2.5s; }
.engix-dm .dm-label::before { animation: dmGrow 3s ease-in-out infinite alternate; }
.engix-dm .dm-hero-copy h1 em { display: inline-block; }

/* ===== Growth loop (revolving diagram) ===== */
.engix-dm .dm-loop-grid {
  display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center; gap: clamp(28px, 5vw, 72px);
}
.engix-dm .dm-loop-list { list-style: none; padding: 0; display: grid; gap: 4px; }
.engix-dm .dm-loop-list li {
  display: flex; gap: 16px; padding: 14px 16px;
  border-radius: 14px; border: 1px solid transparent;
  transition: background .3s, border-color .3s, transform .3s var(--ease), opacity .7s;
}
.engix-dm .dm-loop-list li:hover { background: #fff; border-color: var(--line); transform: translateX(6px); }
.engix-dm .dm-loop-num {
  flex: none; display: grid; place-items: center; width: 42px; height: 42px;
  border-radius: 12px; color: var(--action); background: #fff; border: 1px solid #bcd6ee;
  font: 700 .86rem ui-monospace, monospace;
}
.engix-dm .dm-loop-list p { font-size: .94rem; margin-top: 2px; }

.engix-dm .dm-loop {
  --s: clamp(290px, 40vw, 450px);
  position: relative; width: var(--s); height: var(--s); margin-inline: auto;
}
.engix-dm .dm-loop-track {
  position: absolute; inset: 10%; border-radius: 50%;
  border: 2px dashed #a9cdee;
  animation: dmSpinFull 70s linear infinite reverse;
}
.engix-dm .dm-loop-track-in { inset: 30%; border: 1px solid #cfe2f4; animation-duration: 50s; animation-direction: normal; }
.engix-dm .dm-loop-ring { position: absolute; inset: 0; animation: dmSpinFull 48s linear infinite; }
.engix-dm .dm-loop-node {
  position: absolute; left: 50%; top: 50%; width: 0; height: 0;
  transform: rotate(var(--a)) translateY(calc(var(--s) * -.4)) rotate(calc(var(--a) * -1));
}
.engix-dm .dm-loop-card {
  position: absolute; width: 98px; height: 70px; margin: -35px 0 0 -49px;
  display: grid; place-items: center; align-content: center; gap: 3px;
  background: #fff; color: var(--action); border: 1px solid #bcd6ee; border-radius: 16px;
  box-shadow: 0 14px 28px -16px #1d4f7f99;
  animation: dmSpinFull 48s linear infinite reverse;
}
.engix-dm .dm-loop-card b { font-size: .76rem; color: var(--ink); }
.engix-dm .dm-loop:hover :is(.dm-loop-ring, .dm-loop-card, .dm-loop-track) { animation-play-state: paused; }
.engix-dm .dm-loop-core {
  position: absolute; inset: 35%; z-index: 2; border-radius: 50%;
  display: grid; place-items: center; align-content: center; gap: 2px; text-align: center;
  color: #fff; background: radial-gradient(circle at 30% 25%, #34a3c9, #1767b8 60%, #0f4f94);
  box-shadow: 0 20px 44px -16px #1767b8cc;
  animation: dmPulseSoft 4s ease-in-out infinite;
}
.engix-dm .dm-loop-core span { font-size: .72rem; font-weight: 750; letter-spacing: .04em; }
.engix-dm .dm-loop-core i {
  position: absolute; inset: 0; border-radius: 50%; border: 2px solid #1e80e3;
  animation: dmRingOut 3.2s ease-out infinite;
}
.engix-dm .dm-loop-core i:nth-child(2) { animation-delay: 1.6s; }

/* ===== Hero extras and final wave ===== */
.engix-dm .dm-final-wave {
  position: absolute; left: 0; bottom: 0; z-index: -1; width: 100%; height: 45%;
  color: #83c2ff; opacity: .4; pointer-events: none;
}
.engix-dm .dm-final-wave path {
  fill: none; stroke: currentColor; stroke-width: 1.5; stroke-dasharray: 1;
  vector-effect: non-scaling-stroke;
  animation: dmDraw 3s var(--ease) .3s both, dmWaveMove 9s ease-in-out 3.3s infinite alternate;
}
.engix-dm .dm-final .dm-deco .dm-s-ring { border-color: #8cc4f570; }
.engix-dm .dm-final .dm-deco .dm-s-halo { border-color: #8cc4f540; }
.engix-dm .dm-final .dm-deco .dm-s-sq { border-color: #8cc4f5aa; }
.engix-dm .dm-final .dm-deco .dm-s-plus {
  background:
    linear-gradient(#a9d4ff, #a9d4ff) center / 100% 2px no-repeat,
    linear-gradient(#a9d4ff, #a9d4ff) center / 2px 100% no-repeat;
}

/* ===== Consultation — professional layout ===== */
.engix-dm .dm-consult { background: linear-gradient(125deg, #e3effc, #f6faff 55%, #eaf4ff); }
.engix-dm .dm-consult-grid { grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); align-items: start; }
.engix-dm .dm-consult-info { position: sticky; top: 96px; }
.engix-dm .dm-consult h2 { max-width: 15ch; font-size: clamp(2rem, 3.4vw, 3.1rem); }
.engix-dm .dm-promises { margin-top: 22px; }
.engix-dm .dm-promises li { font-size: .98rem; }
.engix-dm .dm-contact-cards { display: grid; gap: 10px; margin-top: 26px; }
.engix-dm .dm-contact-card {
  display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 14px;
  padding: 14px 16px; text-decoration: none; color: var(--ink);
  background: #fff; border: 1px solid var(--line); border-radius: 16px;
  transition: transform .3s var(--ease), box-shadow .3s, border-color .3s;
}
.engix-dm .dm-contact-card small { display: block; color: var(--muted); font-size: .78rem; }
.engix-dm .dm-contact-card b { font-size: .98rem; word-break: break-word; }
.engix-dm .dm-contact-card > svg { color: var(--action); transition: transform .2s; }
.engix-dm .dm-contact-icon {
  display: grid; place-items: center; width: 44px; height: 44px; border-radius: 13px;
  color: var(--action); background: var(--tint);
}
.engix-dm .dm-wa { color: #128c4a; background: #dff5e8; }
.engix-dm .dm-next { list-style: none; padding: 0; margin-top: 26px; position: relative; display: grid; gap: 16px; }
.engix-dm .dm-next::before {
  content: ""; position: absolute; left: 15px; top: 16px; bottom: 16px; width: 2px;
  background: repeating-linear-gradient(180deg, #9cc6ee 0 6px, transparent 6px 12px);
  background-size: 2px 12px; animation: dmFlowY 1.4s linear infinite;
}
.engix-dm .dm-next li { position: relative; display: flex; gap: 14px; align-items: flex-start; }
.engix-dm .dm-next li > span {
  position: relative; z-index: 1; flex: none; display: grid; place-items: center;
  width: 32px; height: 32px; border-radius: 50%; color: #fff; background: var(--action);
  font-weight: 750; font-size: .85rem; box-shadow: 0 0 0 5px #e9f3fd;
}
.engix-dm .dm-next b { display: block; line-height: 1.3; }
.engix-dm .dm-next p { margin-top: 2px; font-size: .9rem; }
.engix-dm .dm-consult-photo { margin-top: 26px; }

.engix-dm .dm-form { padding: clamp(22px, 3vw, 38px); border-radius: 24px; box-shadow: 0 40px 80px -48px #1d4f7fb3; }
.engix-dm .dm-form-top { display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 16px; flex-wrap: wrap; }
.engix-dm .dm-form-badge {
  display: inline-flex; align-items: center; gap: 7px; padding: 6px 12px; border-radius: 99px;
  color: var(--deep); background: var(--tint); font-size: .78rem; font-weight: 750; letter-spacing: .04em;
}
.engix-dm .dm-form-badge svg { animation: dmSpinFull 8s linear infinite; }
.engix-dm .dm-form-free { color: var(--muted); font-size: .8rem; font-weight: 600; }
.engix-dm .dm-step-meta { font-size: .88rem; }
.engix-dm .dm-progress { margin-bottom: 18px; }

.engix-dm .dm-stepper { list-style: none; padding: 0; margin: 0 0 24px; display: flex; justify-content: space-between; }
.engix-dm .dm-stepper li { position: relative; flex: 1; display: grid; justify-items: center; gap: 6px; text-align: center; }
.engix-dm .dm-stepper li::after {
  content: ""; position: absolute; top: 15px; left: calc(50% + 20px); right: calc(-50% + 20px);
  height: 2px; background: var(--line);
}
.engix-dm .dm-stepper li:last-child::after { display: none; }
.engix-dm .dm-stepper li.is-done::after { background: var(--action); }
.engix-dm .dm-stepper li > span {
  position: relative; z-index: 1; display: grid; place-items: center; width: 32px; height: 32px;
  border-radius: 50%; background: #fff; border: 2px solid var(--line); color: var(--muted);
  font-size: .82rem; font-weight: 750; transition: background .3s, border-color .3s, color .3s;
}
.engix-dm .dm-stepper li.is-done > span { background: var(--action); border-color: var(--action); color: #fff; }
.engix-dm .dm-stepper li.is-current > span { border-color: var(--action); color: var(--action); box-shadow: 0 0 0 5px var(--tint); animation: dmPulseSoft 2.4s ease-in-out infinite; }
.engix-dm .dm-stepper em { font-style: normal; font-size: .74rem; font-weight: 650; color: var(--muted); }
.engix-dm .dm-stepper li.is-current em { color: var(--action); }

.engix-dm .dm-form h3 { font-size: clamp(1.4rem, 2.4vw, 1.9rem); margin-bottom: 6px; letter-spacing: -.035em; }
.engix-dm .dm-hint { margin: 0 0 20px; font-size: .96rem; }

.engix-dm .dm-opts { display: grid; grid-template-columns: repeat(auto-fit, minmax(var(--min, 150px), 1fr)); gap: 10px; }
.engix-dm .dm-opt {
  position: relative; display: flex; align-items: center; gap: 10px; text-align: left;
  min-height: 52px; padding: 11px 14px;
  background: #fff; color: var(--ink);
  border: 1.5px solid #c3d3e2; border-radius: 14px;
  font-size: .94rem; font-weight: 600; line-height: 1.3;
  transition: transform .2s, border-color .2s, background-color .2s, box-shadow .2s;
  animation: dmWord .5s var(--ease) both; animation-delay: calc(var(--i) * 40ms);
}
.engix-dm .dm-opt-mark {
  flex: none; display: grid; place-items: center; width: 20px; height: 20px;
  border-radius: 50%; border: 2px solid #aebfce; background: #fff; color: #fff;
  transition: background .2s, border-color .2s;
}
.engix-dm .dm-multi .dm-opt-mark { border-radius: 6px; }
.engix-dm .dm-opt-icon { flex: none; color: var(--action); }
.engix-dm .dm-opt[aria-pressed="true"] {
  background: var(--tint); border-color: var(--action); color: var(--deep);
  box-shadow: 0 8px 20px -14px #1767b8cc;
}
.engix-dm .dm-opt[aria-pressed="true"] .dm-opt-mark { background: var(--action); border-color: var(--action); animation: dmPop .3s var(--ease); }

.engix-dm .dm-areas { margin-top: 26px; padding-top: 20px; border-top: 1px dashed var(--line); }
.engix-dm .dm-block { display: grid; grid-template-columns: 34px minmax(0, 1fr); gap: 14px; margin-top: 22px; }
.engix-dm .dm-block > div, .engix-dm .dm-block > label { min-width: 0; }
.engix-dm .dm-block > label { margin-top: 0; }
.engix-dm .dm-block-num {
  display: grid; place-items: center; width: 34px; height: 34px; border-radius: 10px;
  color: var(--action); background: var(--tint); font-weight: 800; font-size: .9rem;
}
.engix-dm .dm-group-label { display: block; margin-bottom: 2px; font-size: .92rem; font-weight: 700; }
.engix-dm .dm-block small { display: block; margin-bottom: 10px; color: var(--muted); }
.engix-dm .dm-block .dm-group-label + .dm-opts { margin-top: 10px; }

.engix-dm .dm-foot {
  display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 14px;
  margin-top: 26px; padding-top: 18px; border-top: 1px solid var(--line);
}
.engix-dm .dm-secure { display: inline-flex; align-items: center; gap: 7px; color: var(--muted); font-size: .8rem; }
.engix-dm .dm-secure svg { color: #159562; }
.engix-dm .dm-form .dm-foot .dm-actions { margin-top: 0; }

/* Extra hover states */
@media (hover: hover) {
  .engix-dm .dm-opt:hover { transform: translateY(-2px); border-color: var(--action); }
  .engix-dm .dm-contact-card:hover { transform: translateY(-3px); border-color: #94b9dc; box-shadow: 0 18px 36px -24px #1d4f7f80; }
  .engix-dm .dm-contact-card:hover > svg { transform: translate(2px, -2px); }
}

@keyframes dmSpinFull { to { transform: rotate(360deg); } }
@keyframes dmBobBig { 50% { translate: 0 -18px; } }
@keyframes dmSway { 0%, 100% { transform: rotate(-4deg); } 50% { transform: rotate(4deg); } }
@keyframes dmPulseSoft { 50% { transform: scale(1.07); } }
@keyframes dmRingOut { from { opacity: .7; transform: scale(1); } to { opacity: 0; transform: scale(1.7); } }
@keyframes dmGrow { from { width: 14px; } to { width: 30px; } }
@keyframes dmWaveMove { to { transform: translateY(-8%); } }

/* Tablet */
@media (max-width: 1040px) {
  .engix-dm .dm-service-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .engix-dm .dm-principles { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .engix-dm .dm-process { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}

@media (max-width: 860px) {
  .engix-dm .dm-hero-grid, .engix-dm .dm-fit-grid, .engix-dm .dm-editorial,
  .engix-dm .dm-consult-grid, .engix-dm .dm-faq-grid { grid-template-columns: minmax(0, 1fr); }
  .engix-dm .dm-graphic { width: min(100%, 520px); margin-inline: auto; }
  .engix-dm .dm-photo { aspect-ratio: 1.6; }
  .engix-dm .dm-faq-grid { gap: 8px; }
  .engix-dm .dm-wallpaper::after { background: linear-gradient(180deg, #fffffff2, #ffffffd9 60%, #e6f1fdcc); }
  .engix-dm .dm-roadmap { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 30px; }
  .engix-dm .dm-roadmap::before, .engix-dm .dm-roadmap::after { display: none; }
}

/* Mobile */
@media (max-width: 600px) {
  .engix-dm .dm-wrap { width: calc(100% - 32px); }
  .engix-dm .dm-hero { padding-block: 44px 40px; }
  .engix-dm .dm-service-grid, .engix-dm .dm-principles,
  .engix-dm .dm-process, .engix-dm .dm-roadmap { grid-template-columns: minmax(0, 1fr); }
  .engix-dm .dm-field-pair { grid-template-columns: minmax(0, 1fr); }
  .engix-dm .dm-actions > .dm-button { flex: 1 1 100%; }
  .engix-dm .dm-chip-a { left: 0; }
  .engix-dm .dm-chip-b { right: 0; }
  .engix-dm .dm-inset { width: 34%; right: 0; }
  .engix-dm .dm-chart-stages { gap: 5px; }
  .engix-dm .dm-form { border-radius: 16px; }
  .engix-dm .dm-form .dm-actions > .dm-button { flex: 1 1 auto; }
  .engix-dm .dm-roadmap li { display: grid; grid-template-columns: 46px minmax(0, 1fr); gap: 0 12px; }
  .engix-dm .dm-road-dot { grid-row: span 2; margin: 0; }
}

@media (max-width: 1040px) {
  .engix-dm .dm-consult-grid { grid-template-columns: minmax(0, 1fr); }
  .engix-dm .dm-consult-info { position: static; }
  .engix-dm .dm-consult h2 { max-width: 22ch; }
  .engix-dm .dm-consult-photo { display: none; }
}

@media (max-width: 860px) {
  .engix-dm .dm-loop-grid { grid-template-columns: minmax(0, 1fr); }
  .engix-dm .dm-loop { order: -1; }
}

@media (max-width: 600px) {
  .engix-dm .dm-stepper em { display: none; }
  .engix-dm .dm-stepper li::after { left: calc(50% + 18px); right: calc(-50% + 18px); }
  .engix-dm .dm-opts { grid-template-columns: minmax(0, 1fr); }
  .engix-dm .dm-block { grid-template-columns: minmax(0, 1fr); gap: 8px; }
  .engix-dm .dm-foot { flex-direction: column; align-items: stretch; }
  .engix-dm .dm-foot .dm-actions { justify-content: stretch; }
  .engix-dm .dm-loop-card { width: 82px; height: 62px; margin: -31px 0 0 -41px; }
  .engix-dm .dm-loop-card b { font-size: .68rem; }
  .engix-dm .dm-s-ring, .engix-dm .dm-s-halo { opacity: .6; }
}

@media (prefers-reduced-motion: reduce) {
  .engix-dm *, .engix-dm *::before, .engix-dm *::after {
    animation: none !important;
    transition: none !important;
  }
  .engix-dm.dm-js .dm-reveal { opacity: 1; transform: none; }
  .engix-dm .dm-chart-line { stroke-dashoffset: 0; }
  .engix-dm .dm-roadmap::after { width: calc(100% - 40px); }
  .engix-dm .dm-final-wave path { stroke-dashoffset: 0; }
}
`;
