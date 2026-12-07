import React from 'react'
import { Link } from "react-router-dom";
import "../../CSS/CourseDetail/CourseDetailsTable.css"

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

const PhoneIcon = () => (
  <IconWrap>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  </IconWrap>
);

const ICONS = {
  book: () => (
    <IconWrap>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </IconWrap>
  ),
  clock: () => (
    <IconWrap>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </IconWrap>
  ),
  mode: () => (
    <IconWrap>
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </IconWrap>
  ),
  level: () => (
    <IconWrap>
      <path d="M3 17l6-6 4 4 8-8" />
      <polyline points="14 7 21 7 21 14" />
    </IconWrap>
  ),
  code: () => (
    <IconWrap>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </IconWrap>
  ),
  branch: () => (
    <IconWrap>
      <line x1="6" y1="3" x2="6" y2="15" />
      <circle cx="18" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M18 9a9 9 0 0 1-9 9" />
    </IconWrap>
  ),
  layers: () => (
    <IconWrap>
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </IconWrap>
  ),
  chip: () => (
    <IconWrap>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <rect x="9" y="9" width="6" height="6" rx="1" />
      <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
    </IconWrap>
  ),
  rocket: () => (
    <IconWrap>
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </IconWrap>
  ),
  cert: () => (
    <IconWrap>
      <circle cx="12" cy="9" r="6.2" />
      <path d="m8.4 14.2-1.2 6 4.8-2.4 4.8 2.4-1.2-6" />
    </IconWrap>
  ),
  briefcase: () => (
    <IconWrap>
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      <path d="M2 13h20" />
    </IconWrap>
  ),
};

const renderIcon = (key, fallback = "book") => {
  const Icon = ICONS[key] || ICONS[fallback];
  return <Icon />;
};

/* ---------------------------------------------
   Component  (all content comes from props)
--------------------------------------------- */
const CourseDetailsTable = ({
  eyebrow = "Course Overview",
  headingPrefix = "Course Duration, Mode",
  headingAccent = "and Certification",
  subheading,
  detailLabel = "Course Detail",
  infoLabel = "Information",
  rows = [],
  note,
  ctaText,
  ctaPhone,
  ctaTo = "/contact-us/", // used only when no ctaPhone is passed
}) => {
  return (
    <section className="cd-section">
      <div className="cd-glow cd-glow-left" aria-hidden="true" />
      <div className="cd-glow cd-glow-right" aria-hidden="true" />

      <div className="cd-container">

        {/* ── Header ── */}
        <div className="cd-header">
          <span className="cd-eyebrow">
            <BadgeIcon />
            {eyebrow}
          </span>

          <h2 className="cd-heading">
            {headingPrefix}{" "}
            <span className="cd-heading-accent">{headingAccent}</span>
          </h2>

          {subheading && <p className="cd-subheading">{subheading}</p>}
        </div>

        {/* ── Details table ── */}
        <div className="cd-table" role="table">
          <div className="cd-thead" role="row">
            <span className="cd-th" role="columnheader">{detailLabel}</span>
            <span className="cd-th" role="columnheader">{infoLabel}</span>
          </div>

          {rows.map((row, index) => (
            <div className="cd-row" role="row" key={index}>
              <div className="cd-cell cd-cell-label" role="cell">
                <div className={`cd-icon-circle cd-icon-${row.color}`}>
                  {renderIcon(row.icon)}
                </div>
                <span className="cd-label">{row.label}</span>
              </div>

              <div className="cd-cell cd-cell-value" role="cell">
                <span className="cd-value">{row.value}</span>
              </div>
            </div>
          ))}
        </div>

        {/* ── Note + CTA ── */}
        {(note || ctaText) && (
          <div className="cd-footer">
            {note && <p className="cd-note">{note}</p>}

            {ctaText && (
              ctaPhone ? (
                <a href={`tel:${ctaPhone}`} className="cd-cta">
                  <PhoneIcon /> {ctaText}
                </a>
              ) : (
                <Link to={ctaTo} className="cd-cta">{ctaText}</Link>
              )
            )}
          </div>
        )}

      </div>
    </section>
  );
};

export default CourseDetailsTable;

