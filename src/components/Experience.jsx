import React from 'react';
import { EDUCATION, EXPERIENCE } from '../data/portfolioData';
import './Experience.css';

export default function Experience() {
  const timelineEntries = [
    ...EXPERIENCE.map((job) => ({
      id: job.id,
      year: job.period.match(/\d{4}/)?.[0] || '2025',
      period: job.period,
      kind: job.current ? 'Current Role' : job.type,
      title: job.role,
      org: `${job.company} · ${job.location}`,
      summary: job.summary,
      bullets: job.highlights.slice(0, 3),
      tags: job.technologies,
    })),
    ...EDUCATION.map((edu) => ({
      id: edu.id,
      year: edu.period.match(/\d{4}/)?.[0] || '2021',
      period: edu.period,
      kind: `Education · ${edu.score}`,
      title: edu.degree,
      org: `${edu.institution} · ${edu.location}`,
      summary: edu.highlights,
      bullets: [],
      tags: [],
    })),
  ];

  return (
    <div className="section-shell ed-exp-shell">
      <div className="ed-exp-head">
        <span className="section-eyebrow">Experience &amp; Education</span>
        <h2 className="section-heading">
          Where I&apos;ve <em>worked &amp; studied.</em>
        </h2>
        <p className="section-lead">
          Chronological engineering experience and academic foundation.
        </p>
      </div>

      <div className="center-timeline">
        <div className="center-rail" aria-hidden="true" />

        {timelineEntries.map((item, idx) => {
          const isLeft = idx % 2 === 0;
          return (
            <div
              key={item.id}
              className={`ct-row ${isLeft ? 'is-left' : 'is-right'}`}
            >
              <div className="ct-marker" aria-hidden="true">
                <span className="ct-dot" />
              </div>

              <div className="ct-year-col">
                <span className="ct-year">{item.year}</span>
                <span className="ct-period">{item.period}</span>
              </div>

              <article className="ct-card">
                <span className="ct-kind">{item.kind}</span>
                <h3>{item.title}</h3>
                <p className="ct-org">{item.org}</p>
                <p className="ct-summary">{item.summary}</p>

                {item.bullets.length > 0 && (
                  <ul className="ct-bullets">
                    {item.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}

                {item.tags.length > 0 && (
                  <div className="ct-tags">
                    {item.tags.map((t) => (
                      <span key={t} className="mono-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            </div>
          );
        })}
      </div>
    </div>
  );
}
