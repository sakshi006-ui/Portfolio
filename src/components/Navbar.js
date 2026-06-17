'use client';

import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { label: 'Home', href: '#home' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Achievements', href: '#achievements' },
  ];

  const handleClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <a href="#home" className="navbar__logo" onClick={(e) => handleClick(e, '#home')}>
          SB
        </a>

        {/* Desktop nav */}
        <nav className="navbar__links">
          {links.map(link => (
            <a key={link.href} href={link.href} className="navbar__link" onClick={(e) => handleClick(e, link.href)}>
              {link.label}
            </a>
          ))}
        </nav>

        <a href="/resume/sakshi resume.pdf" target="_blank" className="navbar__cta">
          Resume
        </a>

        {/* Mobile hamburger */}
        <button
          className="navbar__hamburger"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className={`navbar__bar ${mobileOpen ? 'open' : ''}`}></span>
          <span className={`navbar__bar ${mobileOpen ? 'open' : ''}`}></span>
          <span className={`navbar__bar ${mobileOpen ? 'open' : ''}`}></span>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav className="navbar__mobile">
          {links.map(link => (
            <a key={link.href} href={link.href} className="navbar__mobile-link" onClick={(e) => handleClick(e, link.href)}>
              {link.label}
            </a>
          ))}
          <a href="/resume/sakshi resume.pdf" target="_blank" className="navbar__mobile-link">
            Resume
          </a>
        </nav>
      )}
    </header>
  );
}
