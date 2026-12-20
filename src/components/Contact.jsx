import React, { useState } from 'react';
import {
  HiOutlineArrowDownTray,
  HiOutlineArrowUpRight,
  HiOutlineCheck,
  HiOutlineClipboardDocument,
  HiOutlineEnvelope,
  HiOutlineExclamationTriangle,
  HiOutlinePaperAirplane,
} from 'react-icons/hi2';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { PROFILE } from '../data/portfolioData';
import './Contact.css';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateFields(values) {
  const errs = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errs.name = 'Please enter your full name (at least 2 characters).';
  }
  if (!values.email.trim()) {
    errs.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errs.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errs.subject = 'Please enter a brief role or inquiry subject.';
  }
  if (!values.message.trim() || values.message.trim().length < 15) {
    errs.message = 'Please include at least 15 characters.';
  }
  return errs;
}

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    botTrap: '',
  });
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const next = { ...form, [name]: value };
    setForm(next);
    if (touched[name]) setErrors(validateFields(next));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validateFields(form));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.botTrap) return;

    setTouched({ name: true, email: true, subject: true, message: true });
    const nextErrors = validateFields(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitState({
        status: 'error',
        text: 'Please resolve the highlighted fields before sending.',
      });
      return;
    }

    const formattedBody = [
      'Hello Uday,',
      '',
      form.message.trim(),
      '',
      '---',
      `From: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
    ].join('\n');

    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      `[Portfolio Inquiry] ${form.subject.trim()}`
    )}&body=${encodeURIComponent(formattedBody)}`;

    setSubmitState({
      status: 'success',
      mailtoUrl,
      summary: `Subject: ${form.subject.trim()}\n${formattedBody}`,
      senderName: form.name.trim(),
    });
  };

  const handleCopyBrief = async () => {
    if (!submitState?.summary) return;
    try {
      await navigator.clipboard.writeText(submitState.summary);
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2400);
    } catch {
      setCopiedBrief(false);
    }
  };

  const handleResetForm = () => {
    setForm({ name: '', email: '', subject: '', message: '', botTrap: '' });
    setTouched({});
    setErrors({});
    setSubmitState(null);
  };

  return (
    <div className="section-shell ed-contact-shell">
      <div className="ed-contact-grid">
        {/* Left: Direct Editorial Contact Channels */}
        <div className="ed-contact-left">
          <span className="section-eyebrow">Contact</span>
          <h2 className="section-heading">
            Let&apos;s <em>talk.</em>
          </h2>
          <p className="section-lead">
            Open to Software Engineer, Python Backend, and Full-Stack opportunities. Reach out directly or send a quick note.
          </p>

          <div className="ed-email-card">
            <span className="ed-card-kicker">DIRECT EMAIL</span>
            <strong className="ed-email-val">{PROFILE.email}</strong>
            <div className="ed-email-btns">
              <button type="button" className="btn-dark-pill" onClick={handleCopyEmail}>
                {copiedEmail ? <HiOutlineCheck /> : <HiOutlineClipboardDocument />}
                <span>{copiedEmail ? 'Copied' : 'Copy email'}</span>
              </button>
              <a href={`mailto:${PROFILE.email}`} className="btn-light-pill">
                <HiOutlineEnvelope aria-hidden="true" />
                <span>Open mail</span>
              </a>
            </div>
          </div>

          <div className="ed-social-list">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="ed-social-row"
            >
              <span className="ed-social-left">
                <FaLinkedinIn aria-hidden="true" />
                <span>LinkedIn</span>
              </span>
              <HiOutlineArrowUpRight aria-hidden="true" />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="ed-social-row"
            >
              <span className="ed-social-left">
                <FaGithub aria-hidden="true" />
                <span>GitHub</span>
              </span>
              <HiOutlineArrowUpRight aria-hidden="true" />
            </a>

            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeDownloadName}
              className="ed-social-row"
            >
              <span className="ed-social-left">
                <HiOutlineArrowDownTray aria-hidden="true" />
                <span>Download Resume PDF</span>
              </span>
              <HiOutlineArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right: Clean Monochrome Form */}
        <div className="ed-contact-form-card">
          {submitState?.status === 'success' ? (
            <div className="ed-success-box" role="status" aria-live="polite">
              <div className="ed-success-icon">
                <HiOutlineCheck size={24} />
              </div>
              <h3>Thank you, {submitState.senderName}.</h3>
              <p>
                Your message is formatted for <strong>{PROFILE.email}</strong>. Open your email client or copy the brief below.
              </p>
              <div className="ed-success-actions">
                <a href={submitState.mailtoUrl} className="btn-dark-pill">
                  <HiOutlinePaperAirplane aria-hidden="true" />
                  <span>Open Email Client</span>
                </a>
                <button type="button" className="btn-light-pill" onClick={handleCopyBrief}>
                  {copiedBrief ? <HiOutlineCheck /> : <HiOutlineClipboardDocument />}
                  <span>{copiedBrief ? 'Copied' : 'Copy Brief'}</span>
                </button>
              </div>
              <button type="button" className="ed-reset-btn" onClick={handleResetForm}>
                Send another message
              </button>
            </div>
          ) : (
            <form className="ed-form" onSubmit={handleSubmit} noValidate>
              <h3>Send a message</h3>

              {submitState?.status === 'error' && (
                <div className="ed-form-error" role="alert">
                  <HiOutlineExclamationTriangle aria-hidden="true" />
                  <span>{submitState.text}</span>
                </div>
              )}

              <input
                type="text"
                name="botTrap"
                value={form.botTrap}
                onChange={handleChange}
                className="honeypot-field"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div className="ed-form-two">
                <div className="ed-field">
                  <label htmlFor="ed-name">Name *</label>
                  <input
                    id="ed-name"
                    name="name"
                    type="text"
                    placeholder="Alex Morgan"
                    value={form.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(touched.name && errors.name)}
                  />
                  {touched.name && errors.name && (
                    <span className="ed-field-err" role="alert">{errors.name}</span>
                  )}
                </div>

                <div className="ed-field">
                  <label htmlFor="ed-email">Email *</label>
                  <input
                    id="ed-email"
                    name="email"
                    type="email"
                    placeholder="alex@company.com"
                    value={form.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(touched.email && errors.email)}
                  />
                  {touched.email && errors.email && (
                    <span className="ed-field-err" role="alert">{errors.email}</span>
                  )}
                </div>
              </div>

              <div className="ed-field">
                <label htmlFor="ed-subject">Subject *</label>
                <input
                  id="ed-subject"
                  name="subject"
                  type="text"
                  placeholder="Software Engineer Interview"
                  value={form.subject}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(touched.subject && errors.subject)}
                />
                {touched.subject && errors.subject && (
                  <span className="ed-field-err" role="alert">{errors.subject}</span>
                )}
              </div>

              <div className="ed-field">
                <label htmlFor="ed-message">Message *</label>
                <textarea
                  id="ed-message"
                  name="message"
                  rows={4}
                  placeholder="Tell me about the role, team, or project..."
                  value={form.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(touched.message && errors.message)}
                />
                {touched.message && errors.message && (
                  <span className="ed-field-err" role="alert">{errors.message}</span>
                )}
              </div>

              <button type="submit" className="btn-dark-pill ed-submit-btn">
                <span>Send message</span>
                <HiOutlinePaperAirplane aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
