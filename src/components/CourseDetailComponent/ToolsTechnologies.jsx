import React from 'react'
import { Link } from "react-router-dom";
import "../../CSS/CourseDetail/ToolsTechnologies.css"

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

const DownloadIcon = () => (
  <IconWrap>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </IconWrap>
);

const ICONS = {
  /* AI / data */
  code: () => (
    <IconWrap>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </IconWrap>
  ),
  sigma: () => (
    <IconWrap>
      <path d="M18 5H6l6 7-6 7h12" />
    </IconWrap>
  ),
  table: () => (
    <IconWrap>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18M3 15h18M9 3v18" />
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

  dashboard: () => (
    <IconWrap>
      <rect x="3" y="3" width="7" height="9" rx="1" />
      <rect x="14" y="3" width="7" height="5" rx="1" />
      <rect x="14" y="12" width="7" height="9" rx="1" />
      <rect x="3" y="16" width="7" height="5" rx="1" />
    </IconWrap>
  ),
  sheet: () => (
    <IconWrap>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <path d="M8 13h2M14 13h2M8 17h2M14 17h2" />
    </IconWrap>
  ),
  chat: () => (
    <IconWrap>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      <path d="M8 9h8M8 13h5" />
    </IconWrap>
  ),
  search: () => (
    <IconWrap>
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.35-4.35" />
    </IconWrap>
  ),
  bot: () => (
    <IconWrap>
      <rect x="3" y="11" width="18" height="10" rx="2" />
      <circle cx="12" cy="5" r="2" />
      <path d="M12 7v4" />
      <path d="M8 16h.01M16 16h.01" />
    </IconWrap>
  ),
  sparkles: () => (
    <IconWrap>
      <path d="m11 3 1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9z" />
      <path d="M19 3v4M17 5h4" />
    </IconWrap>
  ),
  cycle: () => (
    <IconWrap>
      <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <polyline points="3 3 3 8 8 8" />
      <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
      <polyline points="16 16 21 16 21 21" />
    </IconWrap>
  ),

  /* Web / software */
  globe: () => (
    <IconWrap>
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </IconWrap>
  ),
  cloud: () => (
    <IconWrap>
      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
    </IconWrap>
  ),
  server: () => (
    <IconWrap>
      <rect x="2" y="3" width="20" height="7" rx="2" />
      <rect x="2" y="14" width="20" height="7" rx="2" />
      <path d="M6 6.5h.01M6 17.5h.01" />
    </IconWrap>
  ),
  mobile: () => (
    <IconWrap>
      <rect x="7" y="2" width="10" height="20" rx="2" />
      <path d="M12 18h.01" />
    </IconWrap>
  ),
  lock: () => (
    <IconWrap>
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </IconWrap>
  ),
  terminal: () => (
    <IconWrap>
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
    </IconWrap>
  ),
  gear: () => (
    <IconWrap>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" />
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
const ToolsTechnologies = ({
  eyebrow = "Tech Stack",
  headingPrefix = "Tools and Technologies",
  headingAccent = "You Will Learn",
  subheading,
  tools = [],
  columns = 2,           // list columns on desktop (1 or 2)
  ctaText,
  syllabusLink,          // file name inside /public/Syllabus/ (same as HeroSection)
  ctaTo = "/contact-us/", // used only when no syllabusLink is passed
}) => {
  return (
    <section className="tt-section">
      <div className="tt-glow tt-glow-left" aria-hidden="true" />
      <div className="tt-glow tt-glow-right" aria-hidden="true" />

      <div className="tt-container">

        {/* ── Header ── */}
        <div className="tt-header">
          <span className="tt-eyebrow">
            <BadgeIcon />
            {eyebrow}
          </span>

          <h2 className="tt-heading">
            {headingPrefix}{" "}
            <span className="tt-heading-accent">{headingAccent}</span>
          </h2>

          {subheading && <p className="tt-subheading">{subheading}</p>}
        </div>

        {/* ── Tools list ── */}
        <div
          className="tt-list"
          style={{ "--tt-cols": columns, "--tt-rows": Math.ceil(tools.length / columns) }}
        >
          {tools.map((item, index) => (
            <div className="tt-row" key={index}>
              <div className={`tt-icon-circle tt-icon-${item.color}`}>
                {renderIcon(item.icon)}
              </div>

              <div className="tt-row-body">
                <h3 className="tt-name">{item.name}</h3>
                <p className="tt-app">{item.application}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── CTA ── */}
        {ctaText && (
          <div className="tt-cta-wrap">
            {syllabusLink ? (
              <button
                type="button"
                className="tt-cta"
                onClick={() => window.open(`/Syllabus/${syllabusLink}`, "_blank")}
              >
                <DownloadIcon /> {ctaText}
              </button>
            ) : (
              <Link to={ctaTo} className="tt-cta">{ctaText}</Link>
            )}
          </div>
        )}

      </div>
    </section>
  );
};

export default ToolsTechnologies;