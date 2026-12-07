import React from 'react'
import { Link } from "react-router-dom";
import "../../CSS/CourseDetail/CareerOpportunities.css"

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
  network: () => (
    <IconWrap>
      <circle cx="5" cy="6" r="2" />
      <circle cx="5" cy="18" r="2" />
      <circle cx="12" cy="12" r="2" />
      <circle cx="19" cy="6" r="2" />
      <circle cx="19" cy="18" r="2" />
      <path d="M6.6 7.3 10.4 10.7M6.6 16.7l3.8-3.4M13.6 10.7l3.8-3.4M13.6 13.3l3.8 3.4" />
    </IconWrap>
  ),
  chip: () => (
    <IconWrap>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <rect x="9" y="9" width="6" height="6" rx="1" />
      <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
    </IconWrap>
  ),
  chart: () => (
    <IconWrap>
      <path d="M4 20V11" />
      <path d="M10 20V7" />
      <path d="M16 20v-9" />
      <path d="M20 20V4" />
    </IconWrap>
  ),
  text: () => (
    <IconWrap>
      <path d="M4 7V4h16v3" />
      <path d="M9 20h6" />
      <path d="M12 4v16" />
    </IconWrap>
  ),
  eye: () => (
    <IconWrap>
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z" />
      <circle cx="12" cy="12" r="3" />
    </IconWrap>
  ),
  layers: () => (
    <IconWrap>
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </IconWrap>
  ),
  search: () => (
    <IconWrap>
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.35-4.35" />
    </IconWrap>
  ),
};

const renderIcon = (key, fallback = "network") => {
  const Icon = ICONS[key] || ICONS[fallback];
  return <Icon />;
};

/* ---------------------------------------------
   Component  (all content comes from props)
--------------------------------------------- */
const CareerOpportunities = ({
  eyebrow = "Career Paths",
  headingPrefix = "Career Opportunities After an",
  headingAccent = "AI & Machine Learning Course",
  subheading,
  roles = [],
  disclaimer,
  ctaText,
  ctaTo = "/contact-us/",
}) => {
  const subheadingList = Array.isArray(subheading)
    ? subheading
    : subheading
    ? [subheading]
    : [];

  return (
    <section className="co-section">
      <div className="co-glow co-glow-left" aria-hidden="true" />
      <div className="co-glow co-glow-right" aria-hidden="true" />

      <div className="co-container">

        {/* ── Header ── */}
        <div className="co-header">
          <span className="co-eyebrow">
            <BadgeIcon />
            {eyebrow}
          </span>

          <h2 className="co-heading">
            {headingPrefix}{" "}
            <span className="co-heading-accent">{headingAccent}</span>
          </h2>

          {subheadingList.map((text, i) => (
            <p className="co-subheading" key={i}>{text}</p>
          ))}
        </div>

        {/* ── Role cards ── */}
        <div className="co-grid">
          {roles.map((item, index) => (
            <div className="co-card" key={index}>
              <span className="co-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className={`co-icon-circle co-icon-${item.color}`}>
                {renderIcon(item.icon)}
              </div>

              <h3 className="co-title">{item.title}</h3>
              <p className="co-desc">{item.description}</p>
            </div>
          ))}
        </div>

        {/* ── Disclaimer ── */}
        {disclaimer && (
          <div className="co-disclaimer">
            <div className="co-disc-icon">
              <InfoIcon />
            </div>
            <p className="co-disc-text">{disclaimer}</p>
          </div>
        )}

        {/* ── CTA ── */}
        {ctaText && (
          <div className="co-cta-wrap">
            <Link to={ctaTo} className="co-cta">
              {ctaText}
              <ArrowIcon />
            </Link>
          </div>
        )}

      </div>
    </section>
  );
};

export default CareerOpportunities;

