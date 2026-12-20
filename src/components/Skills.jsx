import React, { useMemo, useState } from 'react';
import {
  FaBootstrap,
  FaCode,
  FaCss3Alt,
  FaCuttlefish,
  FaDatabase,
  FaGitAlt,
  FaHtml5,
  FaJsSquare,
  FaPython,
  FaReact,
  FaShieldAlt,
} from 'react-icons/fa';
import {
  SiDjango,
  SiFastapi,
  SiFlask,
  SiGithub,
  SiMysql,
  SiNetlify,
  SiPostman,
  SiRailway,
  SiSwagger,
  SiTailwindcss,
  SiVercel,
} from 'react-icons/si';
import { TbBrandCpp, TbBrandVscode } from 'react-icons/tb';
import {
  HiOutlineArrowPathRoundedSquare,
  HiOutlineCheckBadge,
  HiOutlineCloudArrowUp,
  HiOutlineCpuChip,
  HiOutlineCubeTransparent,
  HiOutlineSquares2X2,
} from 'react-icons/hi2';
import './Skills.css';

const SKILL_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'languages', label: 'Languages' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'databases', label: 'Databases' },
  { id: 'tools', label: 'Tools' },
  { id: 'core', label: 'Core' },
];

const PERIODIC_ELEMENTS = [
  { num: 1, sym: 'Py', name: 'Python', cat: 'languages', catLabel: 'Languages · Backend', tone: 'dark', iconColor: '#3776AB', Icon: FaPython, detail: 'Primary backend language across production booking platforms, REST services, and Harvard CS50P.' },
  { num: 2, sym: 'Js', name: 'JavaScript', cat: 'languages', catLabel: 'Languages · Frontend', tone: 'dark', iconColor: '#D97706', Icon: FaJsSquare, detail: 'ES6+ browser runtime and freeCodeCamp JavaScript Algorithms & Data Structures certified.' },
  { num: 3, sym: 'C', name: 'C', cat: 'languages', catLabel: 'Languages', tone: 'light', iconColor: '#475569', Icon: FaCuttlefish, detail: 'Procedural programming, memory management, and foundational systems logic.' },
  { num: 4, sym: 'C+', name: 'C++', cat: 'languages', catLabel: 'Languages', tone: 'mid', iconColor: '#00599C', Icon: TbBrandCpp, detail: 'Object-oriented programming (OOP) and algorithmic problem solving.' },
  { num: 5, sym: 'Sq', name: 'SQL', cat: 'languages', catLabel: 'Languages · Data', tone: 'mid', iconColor: '#0F766E', Icon: FaDatabase, detail: 'Normalized relational querying, joins, views, indexing, and transactional operations.' },

  { num: 6, sym: 'Re', name: 'React.js', cat: 'frontend', catLabel: 'Frontend', tone: 'dark', iconColor: '#0284C7', Icon: FaReact, detail: 'Component-driven SPAs, hooks, dynamic filtering, and interactive UI state.' },
  { num: 7, sym: 'H5', name: 'HTML5', cat: 'frontend', catLabel: 'Frontend', tone: 'mid', iconColor: '#E34F26', Icon: FaHtml5, detail: 'Semantic document structure, accessible forms, and SEO foundations.' },
  { num: 8, sym: 'C3', name: 'CSS3', cat: 'frontend', catLabel: 'Frontend', tone: 'mid', iconColor: '#1572B6', Icon: FaCss3Alt, detail: 'Responsive Grid/Flexbox layouts, fluid typography, and smooth transitions.' },
  { num: 9, sym: 'Bs', name: 'Bootstrap', cat: 'frontend', catLabel: 'Frontend', tone: 'light', iconColor: '#7952B3', Icon: FaBootstrap, detail: 'Rapid responsive layout systems and consistent UI component primitives.' },
  { num: 10, sym: 'Tw', name: 'Tailwind CSS', cat: 'frontend', catLabel: 'Frontend', tone: 'light', iconColor: '#06B6D4', Icon: SiTailwindcss, detail: 'Utility-first styling used across modern web application builds.' },

  { num: 11, sym: 'Dj', name: 'Django', cat: 'backend', catLabel: 'Backend', tone: 'dark', iconColor: '#092E20', Icon: SiDjango, detail: 'ORM modeling, role-based portals, MVC architecture, and institutional CRM backends.' },
  { num: 12, sym: 'Fl', name: 'Flask', cat: 'backend', catLabel: 'Backend', tone: 'mid', iconColor: '#111111', Icon: SiFlask, detail: 'Lightweight Python microservices and custom RESTful API endpoints.' },
  { num: 13, sym: 'Fa', name: 'FastAPI', cat: 'backend', catLabel: 'Backend', tone: 'light', iconColor: '#009688', Icon: SiFastapi, detail: 'Modern typed Python API services paired with OpenAPI/Swagger contracts.' },
  { num: 14, sym: 'Rs', name: 'REST APIs', cat: 'backend', catLabel: 'Backend', tone: 'dark', iconColor: '#2563EB', Icon: HiOutlineCloudArrowUp, detail: 'JSON contract design, OTP/payment integrations, and Channex channel sync.' },
  { num: 15, sym: 'Ot', name: 'OTP & Pay', cat: 'backend', catLabel: 'Backend', tone: 'mid', iconColor: '#16A34A', Icon: FaShieldAlt, detail: 'Guest identity verification and online payment confirmation flows in production.' },

  { num: 16, sym: 'My', name: 'MySQL', cat: 'databases', catLabel: 'Databases', tone: 'dark', iconColor: '#4479A1', Icon: SiMysql, detail: 'Production relational store for property listings, bookings, and CRM records.' },
  { num: 17, sym: 'Pl', name: 'PL/SQL', cat: 'databases', catLabel: 'Databases', tone: 'mid', iconColor: '#B45309', Icon: FaDatabase, detail: 'Explicit/ref cursors, exception handling, views, and multi-schema queries.' },
  { num: 18, sym: 'Er', name: 'ER Modeling', cat: 'databases', catLabel: 'Databases', tone: 'light', iconColor: '#334155', Icon: HiOutlineSquares2X2, detail: 'Entity-relationship schema design and query optimization for fast lookups.' },

  { num: 19, sym: 'Gt', name: 'Git', cat: 'tools', catLabel: 'Tools & DevOps', tone: 'dark', iconColor: '#F05032', Icon: FaGitAlt, detail: 'Branching, pull requests, conflict resolution, and clean commit history.' },
  { num: 20, sym: 'Gh', name: 'GitHub', cat: 'tools', catLabel: 'Tools & DevOps', tone: 'mid', iconColor: '#181717', Icon: SiGithub, detail: 'Source hosting, team collaboration, and open-source project repositories.' },
  { num: 21, sym: 'Pm', name: 'Postman', cat: 'tools', catLabel: 'Tools & DevOps', tone: 'mid', iconColor: '#FF6C37', Icon: SiPostman, detail: 'End-to-end REST endpoint testing, auth flows, and webhook verification.' },
  { num: 22, sym: 'Sw', name: 'Swagger', cat: 'tools', catLabel: 'Tools & DevOps', tone: 'light', iconColor: '#4D7C0F', Icon: SiSwagger, detail: 'Interactive API documentation and request/response payload validation.' },
  { num: 23, sym: 'Vc', name: 'Vercel', cat: 'tools', catLabel: 'Tools & DevOps', tone: 'mid', iconColor: '#111111', Icon: SiVercel, detail: 'Frontend production deployments with instant preview environments.' },
  { num: 24, sym: 'Nf', name: 'Netlify', cat: 'tools', catLabel: 'Tools & DevOps', tone: 'light', iconColor: '#00C7B7', Icon: SiNetlify, detail: 'Static and SPA web application hosting and continuous deployment.' },
  { num: 25, sym: 'Rw', name: 'Railway', cat: 'tools', catLabel: 'Tools & DevOps', tone: 'light', iconColor: '#5E17EB', Icon: SiRailway, detail: 'Cloud service and backend application deployment workflows.' },
  { num: 26, sym: 'Vs', name: 'VS Code', cat: 'tools', catLabel: 'Tools & DevOps', tone: 'light', iconColor: '#007ACC', Icon: TbBrandVscode, detail: 'Primary IDE configured for Python, Django, and React debugging.' },

  { num: 27, sym: 'Ag', name: 'Agile', cat: 'core', catLabel: 'Core CS', tone: 'mid', iconColor: '#111111', Icon: HiOutlineArrowPathRoundedSquare, detail: 'Iterative sprint delivery, peer reviews, and cross-functional collaboration.' },
  { num: 28, sym: 'Sd', name: 'SDLC', cat: 'core', catLabel: 'Core CS', tone: 'mid', iconColor: '#334155', Icon: HiOutlineCpuChip, detail: 'Full software development lifecycle from schema design to production release.' },
  { num: 29, sym: 'Oo', name: 'OOP', cat: 'core', catLabel: 'Core CS', tone: 'light', iconColor: '#4F46E5', Icon: HiOutlineCubeTransparent, detail: 'Modular object-oriented architecture in Python, C++, and JavaScript.' },
  { num: 30, sym: 'Ts', name: 'Testing', cat: 'core', catLabel: 'Core CS', tone: 'light', iconColor: '#16A34A', Icon: HiOutlineCheckBadge, detail: 'Systematic debugging, edge-case validation, and clean code practices.' },
];

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedNum, setSelectedNum] = useState(1);

  const visibleElements = useMemo(() => {
    if (activeFilter === 'all') return PERIODIC_ELEMENTS;
    return PERIODIC_ELEMENTS.filter((el) => el.cat === activeFilter);
  }, [activeFilter]);

  const activeElement =
    PERIODIC_ELEMENTS.find((el) => el.num === selectedNum) || visibleElements[0] || PERIODIC_ELEMENTS[0];

  const ActiveLogo = activeElement.Icon || FaCode;

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
    const firstMatch =
      filterId === 'all'
        ? PERIODIC_ELEMENTS[0]
        : PERIODIC_ELEMENTS.find((el) => el.cat === filterId);
    if (firstMatch) setSelectedNum(firstMatch.num);
  };

  return (
    <div className="section-shell ed-skills-shell">
      <div className="ed-skills-head">
        <div>
          <span className="section-eyebrow">Skills</span>
          <h2 className="section-heading">
            Periodic Table of <em>Skills.</em>
          </h2>
          <p className="section-lead">
            Every element represents a verified language, framework, database, or engineering practice from my production work and resume.
          </p>
        </div>

        <div className="pt-filter-pills" role="tablist" aria-label="Filter skills by category">
          {SKILL_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === f.id}
              className={`pt-filter-btn ${activeFilter === f.id ? 'is-active' : ''}`}
              onClick={() => handleFilterChange(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-layout">
        {/* Left: Periodic Table Tile Grid */}
          <div className="pt-grid" role="tabpanel" aria-label="Technical skill elements">
          {visibleElements.map((el) => {
            const isSelected = activeElement.num === el.num;
            return (
              <button
                key={el.num}
                type="button"
                className={`pt-tile ${isSelected ? 'is-selected' : ''}`}
                onClick={() => setSelectedNum(el.num)}
                onMouseEnter={() => setSelectedNum(el.num)}
              >
                <span className="pt-num">{String(el.num).padStart(2, '0')}</span>
                <strong className="pt-sym">{el.sym}</strong>
                <span className="pt-name">{el.name}</span>
              </button>
            );
          })}
        </div>

        {/* Right: Synced Detail Card Preview with Real Technology Logo */}
        <aside className="pt-detail-card" aria-live="polite">
          <div className="pt-detail-top">
            <span className="pt-detail-badge">
              ELEMENT {String(activeElement.num).padStart(2, '0')} · {activeElement.sym.toUpperCase()}
            </span>
            <span className="pt-detail-cat">{activeElement.catLabel}</span>
          </div>

          <div className="pt-detail-hero">
            <div
              className="pt-detail-logo-box"
              style={{ color: activeElement.iconColor }}
              aria-hidden="true"
            >
              <ActiveLogo />
            </div>
            <div>
              <h3 className="pt-detail-title">{activeElement.name}</h3>
              <p className="pt-detail-cat-sub">{activeElement.catLabel}</p>
            </div>
          </div>

          <p className="pt-detail-desc">{activeElement.detail}</p>
        </aside>
      </div>
    </div>
  );
}
