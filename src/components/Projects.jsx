import React, { useState } from 'react';
import { HiOutlineArrowUpRight } from 'react-icons/hi2';
import { FaGithub } from 'react-icons/fa';
import { PROJECTS } from '../data/portfolioData';
import './Projects.css';

function CleanProjectPreview({ project }) {
  return (
    <div className="ed-proj-preview">
      <div className="ed-preview-bar">
        <span className="ed-preview-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="ed-preview-url">
          {project.live ? project.live.replace('https://', '') : `${project.id}.architecture`}
        </span>
        <span className="ed-preview-tag">{project.index}</span>
      </div>

      <div className="ed-preview-body">
        <div className="ed-preview-kpis">
          {project.architecture.slice(0, 3).map((node, i) => (
            <div key={node.node} className="ed-preview-kpi">
              <span>0{i + 1}</span>
              <strong>{node.node}</strong>
              <small>{node.detail}</small>
            </div>
          ))}
        </div>

        <div className="ed-preview-flow">
          {project.architecture.map((node, idx) => (
            <React.Fragment key={node.node}>
              <span className="ed-flow-chip">{node.node}</span>
              {idx < project.architecture.length - 1 && (
                <span className="ed-flow-arrow" aria-hidden="true">→</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeId, setActiveId] = useState(PROJECTS[0].id);

  return (
    <div className="section-shell ed-projects-shell">
      <div className="ed-projects-head">
        <span className="section-eyebrow">Work</span>
        <h2 className="section-heading">
          Things I&apos;ve <em>built.</em>
        </h2>
        <p className="section-lead">
          Select any spine tab to inspect the architecture, engineering ownership, and live deployments.
        </p>
      </div>

      <div className="spine-accordion" role="tablist" aria-label="Projects accordion">
        {PROJECTS.map((project) => {
          const isActive = project.id === activeId;
          const shortTitle = project.title.split(' — ')[0];

          return (
            <article
              key={project.id}
              className={`spine-panel ${isActive ? 'is-expanded' : 'is-collapsed'}`}
            >
              {/* Collapsed Spine Button */}
              {!isActive ? (
                <button
                  type="button"
                  role="tab"
                  aria-selected={false}
                  className="spine-trigger"
                  onClick={() => setActiveId(project.id)}
                >
                  <span className="spine-index">{project.index}</span>
                  <span className="spine-title">{shortTitle}</span>
                  <span className="spine-cat">{project.category}</span>
                </button>
              ) : (
                <div className="spine-expanded-body" role="tabpanel">
                  <div className="expanded-top-row">
                    <div>
                      <span className="expanded-meta">
                        {project.index} · {project.category}
                      </span>
                      <h3 className="expanded-title">{project.title}</h3>
                    </div>
                    {project.live && (
                      <span className="expanded-live-pill">LIVE</span>
                    )}
                  </div>

                  <p className="expanded-subtitle">{project.subtitle}</p>

                  <div className="expanded-grid">
                    <div className="expanded-info-col">
                      <ul className="expanded-bullets">
                        {project.features.slice(0, 3).map((feat) => (
                          <li key={feat}>{feat}</li>
                        ))}
                      </ul>

                      <div className="expanded-tech-row">
                        {project.technologies.map((tech) => (
                          <span key={tech} className="mono-tag">
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="expanded-actions">
                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-dark-pill"
                          >
                            <span>Live Demo</span>
                            <HiOutlineArrowUpRight aria-hidden="true" />
                          </a>
                        )}
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-light-pill"
                          >
                            <FaGithub aria-hidden="true" />
                            <span>View on GitHub</span>
                            <HiOutlineArrowUpRight aria-hidden="true" />
                          </a>
                        )}
                        {!project.live && !project.github && (
                          <span className="expanded-private-note">
                            Production system at Atlas Tech Solutions
                          </span>
                        )}
                      </div>
                    </div>

                    <CleanProjectPreview project={project} />
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
