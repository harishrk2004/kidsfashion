import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { HERO_SLIDES } from '../../data/editorial.js';

export default function HeroCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section
      className="hero"
      aria-label="Featured seasonal campaigns"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="hero-slides">
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={slide.pill}
            className={`hero-slide ${slide.className}${index === activeSlide ? ' is-active' : ''}`}
          >
            <div className="hero-copy">
              <span className="hero-pill">{slide.pill}</span>
              <h1 className="hero-title">
                {slide.titlePrefix}
                <em>{slide.titleEmphasis}</em>
                {slide.titleSuffix}
              </h1>
              <p className="hero-desc">{slide.description}</p>
              <div className="hero-actions">
                {slide.actions.map((action) => (
                  <Link key={action.to} to={action.to} className={`btn ${action.variant}`}>
                    {action.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="hero-visual">
              <img src={slide.image} alt={slide.imageAlt} />
            </div>
          </div>
        ))}
      </div>

      <div className="hero-controls" aria-label="Hero slide controls">
        {HERO_SLIDES.map((slide, index) => (
          <button
            key={slide.pill}
            type="button"
            className={`hero-dot${index === activeSlide ? ' is-active' : ''}`}
            aria-label={`Slide ${index + 1}`}
            onClick={() => setActiveSlide(index)}
          />
        ))}
      </div>
    </section>
  );
}
