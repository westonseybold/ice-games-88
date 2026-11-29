import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';
import { company, nav } from '../content.js';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <header className={`header ${scrolled ? 'header--solid' : ''}`}>
      <div className="container header__inner">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <span className="brand__mark">
            <Icon name="snowflake" size={22} />
          </span>
          <span className="brand__name">
            ICE GAMES <span>88</span>
          </span>
        </a>

        <button
          className="menu-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>

        <nav id="site-nav" className={`nav ${open ? 'nav--open' : ''}`} aria-label="Main">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={item.cta ? 'btn btn--primary btn--sm' : 'nav__link'}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a href={company.phoneHref} className="nav__phone" onClick={() => setOpen(false)}>
            <Icon name="phone" size={18} /> {company.phone}
          </a>
        </nav>
      </div>
    </header>
  );
}
