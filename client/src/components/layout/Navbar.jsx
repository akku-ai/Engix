import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, LayoutGrid, Megaphone, Menu, X } from 'lucide-react';


const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  {
    label: 'Services',
    path: '/services',
    children: [
      { label: 'All Services', path: '/services', icon: LayoutGrid, text: 'Software, AI, web and cloud' },
      { label: 'Digital Marketing', path: '/digitalmarketing', icon: Megaphone, text: 'SEO, ads, social and content' },
    ],
  },
  { label: 'Projects', path: '/portfolio' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
];

/* Flat list for the mobile menu: each parent followed by its sub-pages */
const mobileItems = navLinks.flatMap((item) => [
  item,
  ...(item.children || [])
    .filter((child) => child.path !== item.path)
    .map((child) => ({ ...child, sub: true })),
]);

/* ENGIX wordmark, drawn as SVG so it stays sharp at every size */
function EngixLogo() {
  return (
    <svg
      className="engix-wordmark"
      viewBox="210 284 1180 232"
      role="img"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="currentColor">
        {/* E */}
        <path d="M220 294H421V333H260V377H406V416H260V466H421V505H220Z" />
        {/* N */}
        <path d="M478 294H521L639 428V294H682V505H639L521 373V505H478Z" />
        {/* G */}
        <path d="M788 294H965V335H802Q779 335 779 358V441Q779 465 802 465H924V424H882V384H965V485Q965 505 945 505H788Q738 505 738 455V344Q738 294 788 294Z" />
        {/* I */}
        <path d="M1022 294H1062V505H1022Z" />
      </g>
      {/* X */}
      <path
        className="engix-wordmark-x"
        d="M1119 294H1189L1249 361L1309 294H1379L1284 400L1379 505H1309L1249 438L1189 505H1119L1214 400Z"
      />
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const menuRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /* Close the Services dropdown after navigating */
  useEffect(() => {
    setMenu(false);
  }, [location.pathname]);

  /* Close on Escape or when clicking elsewhere */
  useEffect(() => {
    if (!menu) return undefined;

    const onKey = (event) => { if (event.key === 'Escape') setMenu(false); };
    const onDown = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) setMenu(false);
    };

    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [menu]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900) setOpen(false);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <header className={`engix-navbar ${scrolled ? 'engix-navbar-scrolled' : ''}`}>
        <div className="engix-navbar-container">
          <Link
            to="/"
            className="engix-navbar-logo"
            onClick={() => setOpen(false)}
            aria-label="Engix Home"
          >
            <EngixLogo />
          </Link>

          <nav className="engix-navbar-desktop" aria-label="Main navigation">
            {navLinks.map((item) => {
              if (!item.children) {
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) =>
                      isActive ? 'engix-navbar-link active' : 'engix-navbar-link'
                    }
                  >
                    {item.label}
                  </NavLink>
                );
              }

              const parentActive =
                location.pathname === item.path ||
                location.pathname.startsWith(`${item.path}/`) ||
                item.children.some((child) => location.pathname.startsWith(child.path));

              return (
                <div
                  key={item.path}
                  ref={menuRef}
                  className={'engix-nav-item' + (menu ? ' is-open' : '')}
                  onPointerEnter={(event) => event.pointerType === 'mouse' && setMenu(true)}
                  onPointerLeave={(event) => event.pointerType === 'mouse' && setMenu(false)}
                >
                  <div className={'engix-navbar-link engix-navbar-parent' + (parentActive ? ' active' : '')}>
                    <Link to={item.path} className="engix-parent-link">{item.label}</Link>
                    <button
                      type="button"
                      className="engix-parent-toggle"
                      aria-label={`${item.label} menu`}
                      aria-haspopup="true"
                      aria-expanded={menu}
                      onClick={() => setMenu((value) => !value)}
                    >
                      <ChevronDown size={15} strokeWidth={2} />
                    </button>
                  </div>

                  <ul className="engix-dropdown">
                    {item.children.map((child) => {
                      const Icon = child.icon;

                      return (
                        <li key={child.path}>
                          <NavLink
                            to={child.path}
                            end
                            className={({ isActive }) => (isActive ? 'active' : undefined)}
                            onClick={() => setMenu(false)}
                          >
                            <span className="engix-dropdown-icon"><Icon size={19} strokeWidth={1.8} /></span>
                            <span>
                              <b>{child.label}</b>
                              <small>{child.text}</small>
                            </span>
                          </NavLink>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </nav>

          <div className="engix-navbar-actions">
            <Link to="/contact" className="engix-navbar-contact">
              Contact Us
              <ArrowUpRight size={16} />
            </Link>

            <button
              type="button"
              className="engix-navbar-mobile-button"
              onClick={() => setOpen((previous) => !previous)}
              aria-label="Toggle navigation"
              aria-expanded={open}
            >
              {open ? <X size={24} strokeWidth={1.8} /> : <Menu size={24} strokeWidth={1.8} />}
            </button>
          </div>
        </div>

        <div className={`engix-mobile-navigation ${open ? 'engix-mobile-navigation-open' : ''}`}>
          <div className="engix-mobile-navigation-inner">
            {mobileItems.map((item, i) => (
              <NavLink
                key={item.path + item.label}
                to={item.path}
                end={item.path === '/' || item.sub}
                style={{ '--i': i }}
                className={({ isActive }) =>
                  [
                    'engix-mobile-navigation-link',
                    item.sub ? 'sub' : '',
                    isActive ? 'active' : '',
                  ].filter(Boolean).join(' ')
                }
                onClick={() => setOpen(false)}
              >
                <span>{item.label}</span>
                <ArrowUpRight size={20} strokeWidth={1.7} />
              </NavLink>
            ))}

            <Link
              to="/contact"
              className="engix-mobile-contact"
              onClick={() => setOpen(false)}
            >
              <span>Start a conversation</span>
              <ArrowUpRight size={20} strokeWidth={1.7} />
            </Link>
          </div>
        </div>
      </header>

      <style>{`
        .engix-navbar {
          --nav-ink: #1a1e26;
          --nav-muted: #536174;
          --nav-line: #dce4ed;
          --nav-blue: #1767b8;
          --nav-logo-blue: #2183e3;
          --nav-tint: #e7f1fd;
          --nav-ease: cubic-bezier(.16, 1, .3, 1);

          position: sticky;
          top: 0;
          z-index: 1000;
          width: 100%;
          font: 400 1rem/1.6 system-ui, sans-serif;
          background: #fff;
          border-bottom: 1px solid var(--nav-line);
          transition: background .2s, box-shadow .2s;
        }

        .engix-navbar *,
        .engix-navbar *::before,
        .engix-navbar *::after { box-sizing: border-box; }

        .engix-navbar.engix-navbar-scrolled {
          background: rgba(255, 255, 255, .9);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          box-shadow: 0 10px 30px -18px #275a8a55;
        }

        .engix-navbar .engix-navbar-container {
          width: min(1152px, calc(100% - 48px));
          min-height: 74px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: auto minmax(0, 1fr) auto;
          align-items: center;
          gap: clamp(18px, 2.5vw, 34px);
        }

        /* Logo */

        .engix-navbar .engix-navbar-logo {
          display: inline-flex;
          align-items: center;
          color: var(--nav-ink);
          text-decoration: none;
          border-radius: 6px;
        }

        .engix-navbar .engix-wordmark {
          display: block;
          height: 26px;
          width: auto;
        }

        .engix-navbar .engix-wordmark-x {
          fill: var(--nav-logo-blue);
          transform-box: fill-box;
          transform-origin: center;
          transition: transform .5s var(--nav-ease);
        }

        @media (hover: hover) {
          .engix-navbar .engix-navbar-logo:hover .engix-wordmark-x {
            transform: rotate(90deg);
          }
        }

        /* Desktop links */

        .engix-navbar .engix-navbar-desktop {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: clamp(4px, 1vw, 12px);
          min-width: 0;
        }

        .engix-navbar .engix-navbar-link {
          position: relative;
          display: inline-flex;
          align-items: center;
          min-height: 40px;
          padding: 8px 13px;
          color: var(--nav-muted);
          text-decoration: none;
          white-space: nowrap;
          font-size: .94rem;
          font-weight: 620;
          border-radius: 99px;
          transition: color .2s, background .2s;
        }

        .engix-navbar .engix-navbar-link:hover {
          color: var(--nav-ink);
          background: #f3f6fa;
        }

        .engix-navbar .engix-navbar-link.active {
          color: var(--nav-blue);
          background: var(--nav-tint);
        }

        .engix-navbar .engix-navbar-link.active::after {
          content: '';
          position: absolute;
          left: 50%;
          bottom: 4px;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: var(--nav-logo-blue);
          transform: translateX(-50%);
        }

        /* Services dropdown */

        .engix-navbar .engix-nav-item { position: relative; }

        .engix-navbar .engix-navbar-parent { padding: 0; gap: 0; }

        .engix-navbar .engix-parent-link {
          display: inline-flex;
          align-items: center;
          min-height: 40px;
          padding: 8px 2px 8px 13px;
          color: inherit;
          text-decoration: none;
          border-radius: 99px 0 0 99px;
        }

        .engix-navbar .engix-parent-toggle {
          display: grid;
          place-items: center;
          min-height: 40px;
          padding: 0 10px 0 4px;
          color: inherit;
          background: none;
          border: 0;
          border-radius: 0 99px 99px 0;
          cursor: pointer;
        }

        .engix-navbar .engix-parent-toggle svg { transition: transform .3s var(--nav-ease); }
        .engix-navbar .engix-nav-item.is-open .engix-parent-toggle svg { transform: rotate(180deg); }

        .engix-navbar .engix-dropdown {
          position: absolute;
          top: calc(100% + 10px);
          left: 50%;
          z-index: 20;
          width: 310px;
          margin: 0;
          padding: 8px;
          list-style: none;
          background: #fff;
          border: 1px solid var(--nav-line);
          border-radius: 18px;
          box-shadow: 0 28px 56px -26px #275a8a99;
          opacity: 0;
          visibility: hidden;
          transform: translate(-50%, 8px);
          transition: opacity .2s, transform .35s var(--nav-ease), visibility .2s;
        }

        /* Invisible bridge so the menu stays open while the pointer crosses the gap */
        .engix-navbar .engix-dropdown::before {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          top: -14px;
          height: 14px;
        }

        .engix-navbar .engix-nav-item.is-open .engix-dropdown {
          opacity: 1;
          visibility: visible;
          transform: translate(-50%, 0);
        }

        .engix-navbar .engix-dropdown a {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 10px 12px;
          color: var(--nav-ink);
          text-decoration: none;
          border-radius: 12px;
          transition: background .2s;
        }

        .engix-navbar .engix-dropdown a:hover { background: #f3f6fa; }
        .engix-navbar .engix-dropdown a.active { background: var(--nav-tint); }

        .engix-navbar .engix-dropdown-icon {
          display: grid;
          place-items: center;
          flex: none;
          width: 38px;
          height: 38px;
          color: var(--nav-blue);
          background: var(--nav-tint);
          border-radius: 11px;
          transition: background .2s, color .2s, transform .3s var(--nav-ease);
        }

        .engix-navbar .engix-dropdown a:hover .engix-dropdown-icon {
          color: #fff;
          background: var(--nav-blue);
          transform: rotate(-6deg);
        }

        .engix-navbar .engix-dropdown b { display: block; font-size: .94rem; line-height: 1.3; }
        .engix-navbar .engix-dropdown small { display: block; margin-top: 2px; color: var(--nav-muted); font-size: .8rem; line-height: 1.4; }

        /* Actions */

        .engix-navbar .engix-navbar-actions {
          display: flex;
          align-items: center;
          justify-self: end;
          gap: 10px;
        }

        .engix-navbar .engix-navbar-contact {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          min-height: 42px;
          padding: 9px 16px;
          border-radius: 10px;
          background: var(--nav-blue);
          color: #fff;
          text-decoration: none;
          white-space: nowrap;
          font-size: .92rem;
          font-weight: 680;
          transition: transform .2s, box-shadow .2s, background .2s;
        }

        @media (hover: hover) {
          .engix-navbar .engix-navbar-contact:hover {
            background: #145fae;
            transform: translateY(-2px);
            box-shadow: 0 6px 16px #1767b833;
          }
        }

        .engix-navbar .engix-navbar-mobile-button {
          display: none;
          width: 44px;
          height: 44px;
          padding: 0;
          border: 1px solid var(--nav-line);
          border-radius: 12px;
          background: #fff;
          color: var(--nav-ink);
          cursor: pointer;
        }

        .engix-navbar .engix-navbar-mobile-button[aria-expanded="true"] {
          background: var(--nav-tint);
          color: var(--nav-blue);
          border-color: #bdd3e8;
        }

        .engix-navbar .engix-mobile-navigation { display: none; }

        .engix-navbar a:focus-visible,
        .engix-navbar button:focus-visible {
          outline: 3px solid #4099f2;
          outline-offset: 3px;
        }

        .engix-navbar svg { flex-shrink: 0; }

        @media (min-width: 901px) and (max-width: 1050px) {
          .engix-navbar .engix-navbar-container { gap: 14px; }
          .engix-navbar .engix-navbar-desktop { gap: 2px; }
          .engix-navbar .engix-navbar-link { padding-inline: 9px; }
          .engix-navbar .engix-parent-link { padding-left: 9px; }
          .engix-navbar .engix-parent-toggle { padding-right: 7px; }
          .engix-navbar .engix-navbar-contact { padding-inline: 12px; }
          .engix-navbar .engix-wordmark { height: 22px; }
        }

        /* Mobile */

        @media (max-width: 900px) {
          .engix-navbar .engix-navbar-container {
            width: calc(100% - 40px);
            min-height: 66px;
            grid-template-columns: minmax(0, 1fr) auto;
            gap: 16px;
          }

          .engix-navbar .engix-navbar-desktop,
          .engix-navbar .engix-navbar-contact { display: none; }

          .engix-navbar .engix-wordmark { height: 23px; }

          .engix-navbar .engix-navbar-mobile-button {
            display: grid;
            place-items: center;
          }

          .engix-navbar .engix-mobile-navigation {
            display: block;
            max-height: 0;
            overflow: hidden;
            opacity: 0;
            visibility: hidden;
            background: #fff;
            border-top: 1px solid transparent;
            transition: max-height .35s var(--nav-ease), opacity .2s, visibility .2s;
          }

          .engix-navbar .engix-mobile-navigation-open {
            max-height: calc(100dvh - 67px);
            overflow-y: auto;
            overscroll-behavior: contain;
            opacity: 1;
            visibility: visible;
            border-color: var(--nav-line);
            box-shadow: 0 18px 30px -20px #275a8a55;
          }

          .engix-navbar .engix-mobile-navigation-inner {
            width: calc(100% - 40px);
            margin: 0 auto;
            padding: 8px 0 20px;
          }

          .engix-navbar .engix-mobile-navigation-link {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
            min-height: 52px;
            padding: 12px;
            color: var(--nav-ink);
            text-decoration: none;
            border-bottom: 1px solid var(--nav-line);
            font-size: 1.02rem;
            font-weight: 620;
          }

          .engix-navbar .engix-mobile-navigation-link.sub {
            position: relative;
            margin-left: 18px;
            padding-left: 22px;
            font-size: .95rem;
            font-weight: 560;
            border-left: 2px solid var(--nav-line);
          }

          .engix-navbar .engix-mobile-navigation-link.sub.active { border-left-color: var(--nav-blue); }

          .engix-navbar .engix-mobile-navigation-open .engix-mobile-navigation-link {
            animation: engix-nav-in .45s var(--nav-ease) both;
            animation-delay: calc(var(--i) * 40ms);
          }

          .engix-navbar .engix-mobile-navigation-link svg { color: var(--nav-muted); }

          .engix-navbar .engix-mobile-navigation-link.active {
            color: var(--nav-blue);
            background: var(--nav-tint);
            box-shadow: inset 3px 0 currentColor;
          }

          .engix-navbar .engix-mobile-navigation-link.active svg { color: var(--nav-blue); }

          .engix-navbar .engix-mobile-contact {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
            min-height: 50px;
            margin-top: 16px;
            padding: 12px 16px;
            background: var(--nav-blue);
            color: #fff;
            border-radius: 10px;
            text-decoration: none;
            font-weight: 680;
          }
        }

        @media (max-width: 540px) {
          .engix-navbar .engix-navbar-container,
          .engix-navbar .engix-mobile-navigation-inner { width: calc(100% - 32px); }

          .engix-navbar .engix-navbar-container { min-height: 62px; }
          .engix-navbar .engix-wordmark { height: 21px; }
          .engix-navbar .engix-mobile-navigation-open { max-height: calc(100dvh - 63px); }
        }

        @keyframes engix-nav-in {
          from { opacity: 0; transform: translateY(-6px); }
        }

        @media (prefers-reduced-motion: reduce) {
          .engix-navbar,
          .engix-navbar *,
          .engix-navbar .engix-mobile-navigation {
            transition: none !important;
            animation: none !important;
          }
        }
      `}</style>
    </>
  );
}
