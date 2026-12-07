import React from 'react'
import { Link } from "react-router-dom";
import "../../CSS/CourseDetail/WhoShouldJoin.css"

/* ---------------------------------------------
   Inline icons (no external icon library needed)
   Use the key names below in `icon: "..."`
--------------------------------------------- */
const IconWrap = ({ children }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

const BadgeIcon = () => (
  <IconWrap>
    <circle cx="12" cy="9" r="6.2" />
    <path d="m8.4 14.2-1.2 6 4.8-2.4 4.8 2.4-1.2-6" />
  </IconWrap>
);

const InfoIcon = () => (
  <IconWrap>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </IconWrap>
);

const ArrowIcon = () => (
  <IconWrap>
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </IconWrap>
);

const ICONS = {
  graduation: () => (
    <IconWrap>
      <path d="M22 10 12 5 2 10l10 5 10-5z" />
      <path d="M6 12v5c3 2.5 9 2.5 12 0v-5" />
      <path d="M22 10v6" />
    </IconWrap>
  ),
  briefcase: () => (
    <IconWrap>
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      <path d="M2 13h20" />
    </IconWrap>
  ),
  switch: () => (
    <IconWrap>
      <polyline points="17 1 21 5 17 9" />
      <path d="M3 11V9a4 4 0 0 1 4-4h14" />
      <polyline points="7 23 3 19 7 15" />
      <path d="M21 13v2a4 4 0 0 1-4 4H3" />
    </IconWrap>
  ),
  store: () => (
    <IconWrap>
      <path d="M3 9l1.5-5h15L21 9" />
      <path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" />
      <path d="M5 12v9h14v-9" />
      <path d="M10 21v-5h4v5" />
    </IconWrap>
  ),
  sparkles: () => (
    <IconWrap>
      <path d="m11 3 1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9z" />
      <path d="M19 3v4M17 5h4" />
    </IconWrap>
  ),
};

const renderIcon = (key, fallback = "graduation") => {
  const Icon = ICONS[key] || ICONS[fallback];
  return <Icon />;
};

/* ---------------------------------------------
   Component  (all content comes from props)
--------------------------------------------- */
const WhoShouldJoin = ({
  eyebrow = "Who Is It For",
  headingPrefix = "Who Should Join the",
  headingAccent = "AI & Machine Learning Course?",
  subheading,
  audiences = [],
  eligibilityTitle = "Eligibility",
  eligibility,
  ctaText,
  ctaTo = "/contact-us/",
}) => {
  return (
    <section className="wj-section">
      <div className="wj-glow wj-glow-left" aria-hidden="true" />
      <div className="wj-glow wj-glow-right" aria-hidden="true" />

      <div className="wj-container">

        {/* ── Header ── */}
        <div className="wj-header">
          <span className="wj-eyebrow">
            <BadgeIcon />
            {eyebrow}
          </span>

          <h2 className="wj-heading">
            {headingPrefix}{" "}
            <span className="wj-heading-accent">{headingAccent}</span>
          </h2>

          {subheading && <p className="wj-subheading">{subheading}</p>}
        </div>

        {/* ── Audience cards ── */}
        <div className="wj-grid">
          {audiences.map((item, index) => (
            <div className="wj-card" key={index}>
              <span className="wj-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className={`wj-icon-circle wj-icon-${item.color}`}>
                {renderIcon(item.icon)}
              </div>

              <h3 className="wj-title">{item.title}</h3>
              <p className="wj-desc">{item.description}</p>
            </div>
          ))}
        </div>

        {/* ── Eligibility ── */}
        {eligibility && (
          <div className="wj-eligibility">
            <div className="wj-elig-icon">
              <InfoIcon />
            </div>

            <div className="wj-elig-body">
              <h3 className="wj-elig-title">{eligibilityTitle}</h3>
              <p className="wj-elig-text">{eligibility}</p>
            </div>

            {ctaText && (
              <Link to={ctaTo} className="wj-cta">
                {ctaText}
                <ArrowIcon />
              </Link>
            )}
          </div>
        )}

      </div>
    </section>
  );
};

export default WhoShouldJoin;

