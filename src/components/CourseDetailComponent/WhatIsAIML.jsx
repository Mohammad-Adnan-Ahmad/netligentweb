import React from 'react'
import "../../CSS/CourseDetail/WhatIsAIML.css"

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

const ArrowIcon = () => (
  <IconWrap>
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </IconWrap>
);

const ICONS = {
  /* AI / data */
  chip: () => (
    <IconWrap>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <rect x="9" y="9" width="6" height="6" rx="1" />
      <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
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

  /* Web / software */
  code: () => (
    <IconWrap>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </IconWrap>
  ),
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
  layers: () => (
    <IconWrap>
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </IconWrap>
  ),
  lock: () => (
    <IconWrap>
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </IconWrap>
  ),

  /* Business / general */
  cart: () => (
    <IconWrap>
      <circle cx="9" cy="20" r="1.2" />
      <circle cx="18" cy="20" r="1.2" />
      <path d="M1 2h3l2.7 12.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H5.1" />
    </IconWrap>
  ),
  mic: () => (
    <IconWrap>
      <rect x="9" y="2" width="6" height="12" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0" />
      <path d="M12 18v4" />
    </IconWrap>
  ),
  shield: () => (
    <IconWrap>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </IconWrap>
  ),
  scan: () => (
    <IconWrap>
      <path d="M4 8V6a2 2 0 0 1 2-2h2" />
      <path d="M16 4h2a2 2 0 0 1 2 2v2" />
      <path d="M20 16v2a2 2 0 0 1-2 2h-2" />
      <path d="M8 20H6a2 2 0 0 1-2-2v-2" />
      <path d="M9 15c.8.7 1.8 1 3 1s2.2-.3 3-1" />
      <path d="M9 9.5v1M15 9.5v1" />
    </IconWrap>
  ),
  wrench: () => (
    <IconWrap>
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </IconWrap>
  ),
  chat: () => (
    <IconWrap>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      <path d="M8 9h8M8 13h5" />
    </IconWrap>
  ),
  pulse: () => (
    <IconWrap>
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </IconWrap>
  ),
  heart: () => (
    <IconWrap>
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </IconWrap>
  ),
  users: () => (
    <IconWrap>
      <circle cx="9" cy="8" r="3" />
      <path d="M2.5 20c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5" />
      <path d="M16 4.3a3 3 0 0 1 0 5.9" />
      <path d="M18.5 13.8c2 .7 3.5 2.6 3.5 4.7" />
    </IconWrap>
  ),
  briefcase: () => (
    <IconWrap>
      <rect x="2.5" y="7.5" width="19" height="12" rx="2" />
      <path d="M8 7.5V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1.5" />
      <path d="M2.5 12.5h19" />
    </IconWrap>
  ),
  cap: () => (
    <IconWrap>
      <path d="M22 10 12 5 2 10l10 5 10-5Z" />
      <path d="M6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" />
      <path d="M22 10v6" />
    </IconWrap>
  ),
  bulb: () => (
    <IconWrap>
      <path d="M9 18h6" />
      <path d="M10 21.5h4" />
      <path d="M12 2.5a6.5 6.5 0 0 0-4 11.6c.7.6 1 1.3 1 2.4h6c0-1.1.3-1.8 1-2.4A6.5 6.5 0 0 0 12 2.5Z" />
    </IconWrap>
  ),
};

const renderIcon = (key, fallback = "bulb") => {
  const Icon = ICONS[key] || ICONS[fallback];
  return <Icon />;
};

/* ---------------------------------------------
   Component  (all content comes from props)
--------------------------------------------- */
const WhatIsCourse = ({
  eyebrow = "Introduction",
  headingPrefix = "What Is",
  headingAccent = "",
  definitions = [],
  examplesIntro,
  examplesTitle = "Examples include:",
  examples = [],
  closing,
}) => {
  const showConnector = definitions.length === 2;

  return (
    <section className="wic-section">
      <div className="wic-glow wic-glow-left" aria-hidden="true" />
      <div className="wic-glow wic-glow-right" aria-hidden="true" />

      <div className="wic-container">

        {/* ── Header ── */}
        <div className="wic-header">
          <span className="wic-eyebrow">
            <BadgeIcon />
            {eyebrow}
          </span>

          <h2 className="wic-heading">
            {headingPrefix}{" "}
            <span className="wic-heading-accent">{headingAccent}</span>
          </h2>
        </div>

        {/* ── Definition cards (1 or 2) ── */}
        {definitions.length > 0 && (
          <div className={`wic-defs ${definitions.length === 1 ? "wic-defs-single" : ""}`}>
            {definitions.map((item, index) => (
              <div className={`wic-def-card wic-def-${item.color}`} key={index}>
                <div className="wic-def-top">
                  <div className={`wic-icon-circle wic-icon-${item.color}`}>
                    {renderIcon(item.icon)}
                  </div>
                  {item.tag && (
                    <span className={`wic-tag wic-tag-${item.color}`}>{item.tag}</span>
                  )}
                </div>
                <h3 className="wic-def-title">{item.title}</h3>
                <span className={`wic-underline wic-underline-${item.color}`} />
                <p className="wic-def-desc">{item.description}</p>
              </div>
            ))}

            {/* connector between two cards */}
            {showConnector && (
              <div className="wic-link" aria-hidden="true">
                <ArrowIcon />
              </div>
            )}
          </div>
        )}

        {/* ── Examples ── */}
        {examples.length > 0 && (
          <div className="wic-examples">
            <div className="wic-examples-head">
              {examplesIntro && <p className="wic-examples-intro">{examplesIntro}</p>}
              <h3 className="wic-examples-title">{examplesTitle}</h3>
            </div>

            <div className="wic-examples-grid">
              {examples.map((item, index) => (
                <div className="wic-ex-card" key={index}>
                  <div className={`wic-ex-icon wic-icon-${item.color}`}>
                    {renderIcon(item.icon)}
                  </div>
                  <p className="wic-ex-text">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Closing statement ── */}
        {closing && (
          <div className="wic-closing">
            <div className="wic-closing-icon">
              <ICONS.bulb />
            </div>
            <p className="wic-closing-text">{closing}</p>
          </div>
        )}

      </div>
    </section>
  );
};

export default WhatIsCourse;