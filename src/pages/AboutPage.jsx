import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useWindowEffects.js';

export default function AboutPage() {
  useDocumentTitle('Our Story');

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link> <span>/</span> <span>Our Story</span>
          </div>
          <h1 className="section-title">
            Built For <em>Gen-Alpha</em> Expression
          </h1>
          <p className="section-subtitle">
            How three Mumbai co-founders set out to create outfits that kids actually want to wear.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container about-stack">
          <div className="story-spotlight">
            <div>
              <span className="section-eyebrow">Founded March 2021 &bull; Mumbai</span>
              <h2 className="section-title">
                Why We Started <em>Taffykids</em>
              </h2>
              <p className="spotlight-copy">
                While designing mainstream fashion, co-founders <strong>Niti Parekh</strong> and{' '}
                <strong>Sangita Rohira</strong> noticed a stark divide in Indian kidswear: repetitive cartoon daily
                basics on one side, and stiff, overpriced formal wear on the other. Together with{' '}
                <strong>Pratik Nagariya</strong>, they launched Taffykids (Hundredclothes Private Limited) to translate
                runway silhouettes into breathable, joyful everyday and party outfits for ages 2 to 12.
              </p>
            </div>
            <div className="spotlight-stats">
              <div className="stat-box">
                <strong>Niti Parekh</strong>
                <span>Co-Founder &amp; CEO</span>
              </div>
              <div className="stat-box">
                <strong>Sangita Rohira</strong>
                <span>Co-Founder &amp; Design</span>
              </div>
              <div className="stat-box">
                <strong>Pratik Nagariya</strong>
                <span>Co-Founder &amp; Ops</span>
              </div>
              <div className="stat-box">
                <strong>Shark Tank S4</strong>
                <span>Backed by Vineeta &amp; Ritesh</span>
              </div>
            </div>
          </div>

          <div className="trust-grid">
            <div className="trust-card">
              <span className="section-eyebrow">01</span>
              <h3>Trend-First Silhouettes</h3>
              <p>
                From Y2K skorts and rosette halters to Cuban resort shirts, every drop reflects what today&apos;s kids
                love wearing.
              </p>
            </div>
            <div className="trust-card">
              <span className="section-eyebrow">02</span>
              <h3>Soft-Touch Comfort</h3>
              <p>100% cotton linings, enzyme-washed poplins, and tag-free seams ensure zero irritation from morning to bedtime.</p>
            </div>
            <div className="trust-card">
              <span className="section-eyebrow">03</span>
              <h3>Small-Batch Drops</h3>
              <p>Instead of bulky seasonal inventory, we release fresh micro-edits frequently so styles stay unique.</p>
            </div>
            <div className="trust-card">
              <span className="section-eyebrow">04</span>
              <h3>Made In India</h3>
              <p>Designed and dispatched with care from our studio in Andheri East, Mumbai.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
