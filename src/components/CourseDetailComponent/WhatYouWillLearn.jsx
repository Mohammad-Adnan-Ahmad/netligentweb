import React from 'react'
import "../../CSS/CourseDetail/WhatYouWillLearn.css"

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

const CheckIcon = () => (
  <IconWrap>
    <polyline points="20 6 9 17 4 12" />
  </IconWrap>
);

const ICONS = {
  chip: () => (
    <IconWrap>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <rect x="9" y="9" width="6" height="6" rx="1" />
      <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
    </IconWrap>
  ),
  code: () => (
    <IconWrap>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </IconWrap>
  ),
  database: () => (
    <IconWrap>
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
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
  target: () => (
    <IconWrap>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </IconWrap>
  ),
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
  cube: () => (
    <IconWrap>
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <polyline points="3.3 7 12 12 20.7 7" />
      <line x1="12" y1="22" x2="12" y2="12" />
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
  rocket: () => (
    <IconWrap>
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </IconWrap>
  ),
  folder: () => (
    <IconWrap>
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
    </IconWrap>
  ),
};

const renderIcon = (key, fallback = "code") => {
  const Icon = ICONS[key] || ICONS[fallback];
  return <Icon />;
};

/* ---------------------------------------------
   Component  (all content comes from props)
--------------------------------------------- */
const WhatYouWillLearn = ({
  eyebrow = "Learning Outcomes",
  headingPrefix = "What Will You Learn in the",
  headingAccent = "AI & ML Course?",
  subheading,
  items = [],
}) => {
  return (
    <section className="wl-section">
      <div className="wl-glow wl-glow-left" aria-hidden="true" />
      <div className="wl-glow wl-glow-right" aria-hidden="true" />

      <div className="wl-container">

        {/* ── Header ── */}
        <div className="wl-header">
          <span className="wl-eyebrow">
            <BadgeIcon />
            {eyebrow}
          </span>

          <h2 className="wl-heading">
            {headingPrefix}{" "}
            <span className="wl-heading-accent">{headingAccent}</span>
          </h2>

          {subheading && <p className="wl-subheading">{subheading}</p>}
        </div>

        {/* ── Outcome cards ── */}
        <div className="wl-grid">
          {items.map((item, index) => (
            <div className="wl-card" key={index}>
              <span className="wl-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className={`wl-icon-circle wl-icon-${item.color}`}>
                {renderIcon(item.icon)}
              </div>

              <p className="wl-text">{item.text}</p>

              <span className={`wl-check wl-check-${item.color}`} aria-hidden="true">
                <CheckIcon />
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhatYouWillLearn;

