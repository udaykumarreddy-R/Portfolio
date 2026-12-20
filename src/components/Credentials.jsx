import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  HiOutlineAcademicCap,
  HiOutlineArrowTopRightOnSquare,
  HiOutlineCheckBadge,
  HiOutlineEye,
  HiOutlineTrophy,
  HiOutlineXMark,
} from 'react-icons/hi2';
import {
  SiCodechef,
  SiFreecodecamp,
  SiGeeksforgeeks,
  SiHackerearth,
  SiHackerrank,
  SiLeetcode,
} from 'react-icons/si';
import { CERTIFICATIONS, CHANNEX_ACHIEVEMENT } from '../data/portfolioData';
import './Credentials.css';

const ACHIEVEMENT_CARDS = [
  {
    metric: 'Stage 1–5',
    title: 'Channex Channel Manager Certified',
    detail: 'Completed all 5 integration stages from API handshake & ARI sync to production go-live for Atlas Homestays.',
    Icon: HiOutlineCheckBadge,
    iconColor: '#111111',
  },
  {
    metric: 'DSA',
    title: 'LeetCode Problem Solving',
    detail: 'Practicing arrays, trees, recursion, and SQL query optimization in Python and JavaScript.',
    Icon: SiLeetcode,
    iconColor: '#FFA116',
  },
  {
    metric: 'Python · SQL',
    title: 'HackerRank Challenges',
    detail: 'Hands-on problem solving across Python, SQL relational queries, and data structures.',
    Icon: SiHackerrank,
    iconColor: '#00B75A',
  },
  {
    metric: 'Contests',
    title: 'CodeChef Competitive Coding',
    detail: 'Solving algorithmic challenges and timed coding contests in C++ and Python.',
    Icon: SiCodechef,
    iconColor: '#5B4638',
  },
  {
    metric: 'Algorithms',
    title: 'GeeksforGeeks Practice',
    detail: 'Strengthening core CS fundamentals, data structures, and interview problem patterns.',
    Icon: SiGeeksforgeeks,
    iconColor: '#2F8D46',
  },
  {
    metric: 'Coding',
    title: 'HackerEarth Assessments',
    detail: 'Tackling algorithmic problem sets and timed engineering skill challenges.',
    Icon: SiHackerearth,
    iconColor: '#2C3454',
  },
  {
    metric: '300 hrs',
    title: 'freeCodeCamp Algorithms & Data Structures',
    detail: 'Completed the full JavaScript developer certification covering ES6+, recursion, and algorithmic problem solving.',
    Icon: SiFreecodecamp,
    iconColor: '#111111',
  },
  {
    metric: '9 Psets',
    title: 'Harvard CS50 Python',
    detail: 'Completed CS50’s Introduction to Programming with Python, nine problem sets, and final project.',
    Icon: HiOutlineAcademicCap,
    iconColor: '#A51C30',
  },
  {
    metric: '7.92',
    title: 'B.Tech Computer Science CGPA',
    detail: 'Graduated from Mandava Institute of Engineering College (2021–2024) with strong CS fundamentals.',
    Icon: HiOutlineTrophy,
    iconColor: '#111111',
  },
];

export default function Credentials() {
  const [activeCertId, setActiveCertId] = useState('channex');
  const [previewCert, setPreviewCert] = useState(null);

  const allCertRows = [
    {
      id: 'channex',
      title: CHANNEX_ACHIEVEMENT.title,
      issuer: 'Channex · Production Integration',
      date: '2025',
      credentialNote: CHANNEX_ACHIEVEMENT.summary,
      verifyUrl: null,
      image: null,
    },
    ...CERTIFICATIONS,
  ];

  useEffect(() => {
    if (!previewCert) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPreviewCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [previewCert]);

  return (
    <div className="section-shell ed-cred-shell">
      {/* 1. Split Two-Column Certifications ("Always learning.") */}
      <div className="cert-split-layout">
        <div className="cert-left-sticky">
          <span className="section-eyebrow">Certifications</span>
          <h2 className="section-heading">
            Always <em>learning.</em>
          </h2>
          <p className="section-lead">
            Verified technical certifications and production channel-manager milestones. Select any credential to highlight or inspect the certificate.
          </p>
        </div>

        <div className="cert-list-stack">
          {allCertRows.map((cert) => {
            const isSelected = activeCertId === cert.id;
            return (
              <div
                key={cert.id}
                role="button"
                tabIndex={0}
                className={`cert-row-card ${isSelected ? 'is-dark-active' : ''}`}
                onClick={() => setActiveCertId(cert.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveCertId(cert.id);
                  }
                }}
              >
                <div className="cert-row-main">
                  <div className="cert-row-meta">
                    <span>{cert.issuer}</span>
                    <span>{cert.date}</span>
                  </div>
                  <h3>{cert.title}</h3>
                  <p>{cert.credentialNote}</p>
                </div>

                <div className="cert-row-actions">
                  {cert.image && (
                    <button
                      type="button"
                      className="cert-pill-action"
                      onClick={(e) => {
                        e.stopPropagation();
                        setPreviewCert(cert);
                      }}
                    >
                      <HiOutlineEye aria-hidden="true" />
                      <span>View</span>
                    </button>
                  )}
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-pill-action"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span>Verify</span>
                      <HiOutlineArrowTopRightOnSquare aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Sideways-Scrolling Achievements ("Proud moments.") */}
      <div className="achievements-band">
        <div className="achievements-band-head">
          <div>
            <span className="section-eyebrow">Achievements</span>
            <h2 className="section-heading">
              Proud <em>moments.</em>
            </h2>
          </div>
          <span className="scroll-hint-mono">Scroll horizontally →</span>
        </div>

        <div className="achievements-hscroll" role="region" aria-label="Verified achievements">
          {ACHIEVEMENT_CARDS.map((item) => {
            const BrandIcon = item.Icon;
            return (
              <article key={item.title} className="ach-metric-card">
                <div className="ach-card-top">
                  <div className="ach-metric-num">{item.metric}</div>
                  {BrandIcon && (
                    <span
                      className="ach-corner-logo"
                      style={{ color: item.iconColor }}
                      aria-hidden="true"
                    >
                      <BrandIcon />
                    </span>
                  )}
                </div>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            );
          })}
        </div>
      </div>

      {/* High-Resolution Certificate Lightbox */}
      {previewCert &&
        createPortal(
          <div
            className="ed-lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ed-lightbox-title"
            onClick={() => setPreviewCert(null)}
          >
            <div className="ed-lightbox-panel" onClick={(e) => e.stopPropagation()}>
              <div className="ed-lightbox-header">
                <div>
                  <span>
                    {previewCert.issuer} · {previewCert.date}
                  </span>
                  <h3 id="ed-lightbox-title">{previewCert.title}</h3>
                </div>
                <button
                  type="button"
                  className="ed-lightbox-close"
                  onClick={() => setPreviewCert(null)}
                  aria-label="Close certificate preview"
                >
                  <HiOutlineXMark size={22} />
                </button>
              </div>
              <div className="ed-lightbox-body">
                <img src={previewCert.image} alt={previewCert.title} />
              </div>
              {previewCert.verifyUrl && (
                <div className="ed-lightbox-footer">
                  <a
                    href={previewCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-dark-pill"
                  >
                    <span>Verify Official Credential</span>
                    <HiOutlineArrowTopRightOnSquare aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
