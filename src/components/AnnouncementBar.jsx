import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ANNOUNCEMENTS } from '../data/editorial.js';

export default function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = ANNOUNCEMENTS[index];
  const step = (delta) => {
    setIndex((prev) => (prev + delta + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length);
  };

  return (
    <div
      className="announcement-bar"
      role="region"
      aria-label="Store promotions"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container announcement-inner">
        <button
          type="button"
          className="announcement-nav-btn"
          aria-label="Previous promotion"
          onClick={() => step(-1)}
        >
          &lsaquo;
        </button>

        <div className="announcement-message" aria-live="polite">
          <span className="announcement-dot" />
          <span>{current.text}</span>
          <Link to={current.to} className="announcement-cta">
            {current.ctaLabel} &rarr;
          </Link>
        </div>

        <button
          type="button"
          className="announcement-nav-btn"
          aria-label="Next promotion"
          onClick={() => step(1)}
        >
          &rsaquo;
        </button>
      </div>
    </div>
  );
}
