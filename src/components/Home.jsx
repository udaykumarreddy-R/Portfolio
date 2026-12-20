import React from 'react';
import { HiOutlineArrowUpRight } from 'react-icons/hi2';
import { PROFILE } from '../data/portfolioData';
import './Home.css';

export default function Home() {
  return (
    <div className="ed-hero">
      <div className="ed-hero-glow" aria-hidden="true" />

      <div className="ed-hero-stage">
        {/* Giant Background Watermark */}
        <div className="ed-hero-watermark" aria-hidden="true">
          UDAY REDDY
        </div>

        {/* Centered Full-Body Standing Cutout */}
        <div className="ed-hero-cutout-wrap">
          <img
            src={PROFILE.heroCutout}
            alt={PROFILE.fullName}
            className="ed-hero-cutout-img"
          />
        </div>

        {/* Bottom Editorial Bar: Left Identity & Bio + Right CTAs */}
        <div className="ed-hero-bottom">
          <div className="ed-hero-identity">
            <span className="ed-hero-name-eyebrow">{PROFILE.fullName}</span>
            <h1 className="ed-hero-title">
              Full Stack <em>Developer.</em>
            </h1>
            <p className="ed-hero-sub">
              I&apos;m <strong>Ragipindi Uday Kumar Reddy</strong>, a Software Engineer at{' '}
              <strong>{PROFILE.currentCompany}</strong> in {PROFILE.location}. I build reliable
              Python backends (Django, Flask, REST APIs), optimized MySQL databases, and React.js
              web applications — including OTP-verified checkout, online payments, and certified
              5-stage Channex channel integrations.
            </p>
            <div className="ed-hero-pills">
              <span className="mono-tag">Software Engineer · Atlas Tech Solutions</span>
              <span className="mono-tag">Channex Stage 1–5 Certified</span>
              <span className="mono-tag">B.Tech CSE · CGPA 7.92/10</span>
            </div>
          </div>

          <div className="ed-hero-actions">
            <a href="#projects" className="btn-dark-pill">
              <span>Explore work</span>
              <HiOutlineArrowUpRight aria-hidden="true" />
            </a>
            <a href="#contact" className="btn-light-pill">
              <span>Let&apos;s talk</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
