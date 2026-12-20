import React, { useEffect, useState } from 'react';
import {
  HiOutlineArrowDownTray,
  HiOutlineBars3,
  HiOutlineXMark,
} from 'react-icons/hi2';
import { PROFILE } from '../data/portfolioData';
import './Header.css';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Work' },
  { id: 'credentials', label: 'Achievements' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export default function Header({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`ed-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="ed-header-inner">
        <a
          href="#home"
          className="ed-brand"
          aria-label={`${PROFILE.fullName} — Back to top`}
          onClick={closeMenu}
        >
          <span className="ed-monogram" aria-hidden="true">UR</span>
          <span className="ed-brand-name">{PROFILE.shortName}</span>
        </a>

        <div className="ed-right-cluster">
          <nav className={`ed-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={closeMenu}
                  className={`ed-nav-link ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeDownloadName}
            className="ed-resume-circle"
            title="Download Resume PDF"
            aria-label="Download Resume PDF"
          >
            <HiOutlineArrowDownTray aria-hidden="true" />
          </a>

          <button
            type="button"
            className="ed-burger"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <HiOutlineXMark size={22} /> : <HiOutlineBars3 size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
