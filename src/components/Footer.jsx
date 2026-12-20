import React from 'react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { HiOutlineArrowUp, HiOutlineEnvelope } from 'react-icons/hi2';
import { PROFILE } from '../data/portfolioData';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="ed-footer">
      <div className="ed-footer-inner">
        <div className="ed-footer-left">
          <strong>{PROFILE.fullName}</strong>
          <span>© {year} · {PROFILE.location}</span>
        </div>

        <div className="ed-footer-right">
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="ed-footer-icon">
            <FaGithub />
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="ed-footer-icon">
            <FaLinkedinIn />
          </a>
          <a href={`mailto:${PROFILE.email}`} aria-label="Email" className="ed-footer-icon">
            <HiOutlineEnvelope />
          </a>
          <a href="#home" className="ed-top-btn">
            <span>Top</span>
            <HiOutlineArrowUp aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
