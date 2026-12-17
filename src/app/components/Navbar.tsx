import { useState } from 'react';
import { Link, NavLink } from 'react-router';
import { ArrowUpRight, Eye, Menu, Ruler, X, type LucideIcon } from 'lucide-react';

const navigation: { label: string; to: string; icon?: LucideIcon }[] = [
  { label: 'Collections', to: '/collections' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/portfolio' },
  { label: 'Visualize', to: '/visualize', icon: Eye },
  { label: 'Carpet Calculator', to: '/carpet-calculator', icon: Ruler },
  { label: 'About', to: '/about' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        <div className="site-nav__inner">
          <Link className="brand-lockup" to="/" onClick={closeMenu} aria-label="Krishna Enterprises home">
            <span className="brand-lockup__mark" aria-hidden="true">K</span>
            <span className="brand-lockup__name">
              <span>Krishna</span>
              <small>Enterprises</small>
            </span>
          </Link>

          <div className="site-nav__links">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) => `site-nav__link${isActive ? ' is-active' : ''}`}
                >
                  <span className="site-nav__link-content">
                    {Icon && <Icon size={14} strokeWidth={1.7} aria-hidden="true" />}
                    {item.label}
                  </span>
                </NavLink>
              );
            })}
            <NavLink
              className={({ isActive }) => `site-nav__contact${isActive ? ' is-active' : ''}`}
              to="/contact"
            >
              Contact <ArrowUpRight size={15} strokeWidth={1.6} />
            </NavLink>
          </div>

          <button
            className="site-nav__toggle"
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

        <div
          id="mobile-navigation"
          className={`site-nav__mobile${menuOpen ? ' is-open' : ''}`}
          aria-hidden={!menuOpen}
        >
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `site-nav__mobile-link${isActive ? ' is-active' : ''}`
                }
              >
                {Icon && <Icon size={16} strokeWidth={1.7} aria-hidden="true" />}
                {item.label}
              </NavLink>
            );
          })}
          <NavLink
            to="/contact"
            onClick={closeMenu}
            className={({ isActive }) =>
              `site-nav__mobile-contact${isActive ? ' is-active' : ''}`
            }
          >
            Contact Krishna Enterprises <ArrowUpRight size={16} />
          </NavLink>
          <a
            href="https://wa.me/919319106111?text=Hello%2C%20I%27d%20like%20to%20enquire%20about%20carpets%20and%20flooring."
            target="_blank"
            rel="noopener noreferrer"
            className="site-nav__mobile-whatsapp"
          >
            Chat on WhatsApp
          </a>
        </div>
      </nav>
    </header>
  );
}
