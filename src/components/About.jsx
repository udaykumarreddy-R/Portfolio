import React, { useState } from 'react';
import {
  HiOutlineArrowDownTray,
  HiOutlineArrowPath,
  HiOutlineArrowUpRight,
} from 'react-icons/hi2';
import { ABOUT_STORY, PROFILE } from '../data/portfolioData';
import './About.css';

export default function About() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="section-shell ed-about-shell">
      <div className="ed-about-three-col">
        {/* Left Column: About Narrative & CTAs */}
        <div className="ed-about-copy">
          <span className="section-eyebrow">01 — About</span>
          <h2 className="section-heading">
            Hi, I&apos;m <em>Uday.</em>
          </h2>
          <p className="ed-about-lead">{ABOUT_STORY.intro}</p>
          <p className="ed-about-body">{ABOUT_STORY.narrative}</p>

          <div className="ed-about-cta">
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeDownloadName}
              className="btn-dark-pill"
            >
              <HiOutlineArrowDownTray aria-hidden="true" />
              <span>Download Resume</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-light-pill"
            >
              <span>LinkedIn</span>
              <HiOutlineArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Center Column: Hanging Lanyard & 3D Flipping Developer ID Card */}
        <div className="id-card-column">
          <div className="id-lanyard-assembly" aria-hidden="true">
            <div className="id-lanyard-strap">
              <span className="lanyard-brand">UDAY · DEV</span>
            </div>
            <div className="id-lanyard-clasp" />
            <div className="id-lanyard-ring" />
          </div>

          <button
            type="button"
            className={`id-card-scene ${flipped ? 'is-flipped' : ''}`}
            onClick={() => setFlipped((prev) => !prev)}
            aria-pressed={flipped}
            aria-label={flipped ? 'Flip ID card to front' : 'Flip ID card to back'}
          >
            <div className="id-card-inner">
              {/* Front Face */}
              <div className="id-card-face id-card-front">
                <div className="id-card-top">
                  <span className="id-org">ATLAS TECH SOLUTIONS</span>
                  <span className="id-serial">ID // UKR-01</span>
                </div>

                <div className="id-photo-box">
                  <img src={PROFILE.portrait} alt={PROFILE.fullName} />
                </div>

                <div className="id-front-info">
                  <h3>{PROFILE.fullName}</h3>
                  <p className="id-role">Software Engineer</p>
                  <span className="id-loc">{PROFILE.location}</span>
                </div>

                <div className="id-front-footer">
                  <div className="id-barcode" aria-hidden="true">
                    <span />
                    <span className="w2" />
                    <span />
                    <span className="w3" />
                    <span />
                    <span className="w2" />
                    <span />
                    <span />
                  </div>
                  <span className="id-flip-hint">
                    <HiOutlineArrowPath aria-hidden="true" />
                    <span>Tap to flip</span>
                  </span>
                </div>
              </div>

              {/* Back Face */}
              <div className="id-card-face id-card-back">
                <div className="id-card-top">
                  <span className="id-org">VERIFIED CREDENTIALS</span>
                  <span className="id-serial">SDLC · FULL STACK</span>
                </div>

                <div className="id-back-specs">
                  <div className="id-spec-row">
                    <span>CORE STACK</span>
                    <strong>Python · Django · Flask · React · MySQL</strong>
                  </div>
                  <div className="id-spec-row">
                    <span>CERTIFICATION</span>
                    <strong>Channex Channel Manager (Stage 1–5)</strong>
                  </div>
                  <div className="id-spec-row">
                    <span>EDUCATION</span>
                    <strong>B.Tech CSE · CGPA 7.92 / 10</strong>
                  </div>
                  <div className="id-spec-row">
                    <span>DIRECT EMAIL</span>
                    <strong>{PROFILE.email}</strong>
                  </div>
                </div>

                <div className="id-front-footer">
                  <span className="id-serial">ISSUED 2025 · HYD</span>
                  <span className="id-flip-hint is-dark">
                    <HiOutlineArrowPath aria-hidden="true" />
                    <span>Front</span>
                  </span>
                </div>
              </div>
            </div>
          </button>
        </div>

        {/* Right Column: Engineering Capability Cards */}
        <div className="ed-pillars-stack">
          {ABOUT_STORY.pillars.map((pillar, idx) => (
            <div key={pillar.id} className="ed-pillar-item">
              <div className="ed-pillar-head">
                <span className="ed-pillar-num">0{idx + 1}</span>
                <h3>{pillar.title}</h3>
              </div>
              <p>{pillar.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
