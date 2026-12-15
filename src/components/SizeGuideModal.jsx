import { useMemo, useState } from 'react';
import { SIZE_CHART, recommendKidSize } from '../domain/sizeRecommender.js';
import { useKidProfile } from '../context/KidProfileContext.jsx';
import { useUI } from '../context/UIContext.jsx';

export default function SizeGuideModal() {
  const { sizeGuideOpen, setSizeGuideOpen } = useUI();
  const { kidSize, setKidSize } = useKidProfile();

  const [heightCm, setHeightCm] = useState('124');
  const [ageYears, setAgeYears] = useState('7');
  const [fitPreference, setFitPreference] = useState('true');

  const recommendation = useMemo(
    () => recommendKidSize({ ageYears, heightCm, fitPreference }),
    [ageYears, heightCm, fitPreference]
  );

  if (!sizeGuideOpen) return null;

  const handleApplyRecommendation = () => {
    setKidSize(recommendation.size, recommendation.note);
    setSizeGuideOpen(false);
  };

  return (
    <div className="modal is-open" aria-hidden="false" role="dialog" aria-modal="true">
      <div className="modal-backdrop" onClick={() => setSizeGuideOpen(false)} />
      <div className="modal-card modal-card--narrow">
        <button
          type="button"
          className="modal-close"
          aria-label="Close size guide"
          onClick={() => setSizeGuideOpen(false)}
        >
          &times;
        </button>

        <span className="section-eyebrow">Smart Fit Calculator</span>
        <h2 className="modal-heading">Find Your Child&apos;s Exact Size</h2>
        <p className="modal-subheading">
          Height is the most accurate indicator for kids 2-12 years. Adjust fit preference for extra growing room.
        </p>

        <div className="size-finder-box">
          <div className="form-row-2">
            <div className="field">
              <label htmlFor="sf-height">Height (cm)</label>
              <input
                id="sf-height"
                type="number"
                min="80"
                max="165"
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="sf-age">Age (Years)</label>
              <input
                id="sf-age"
                type="number"
                min="2"
                max="12"
                value={ageYears}
                onChange={(e) => setAgeYears(e.target.value)}
              />
            </div>
          </div>

          <div className="fit-toggle-row" role="group" aria-label="Fit preference">
            <button
              type="button"
              className={`filter-tab${fitPreference === 'true' ? ' is-active' : ''}`}
              onClick={() => setFitPreference('true')}
            >
              True to Fit
            </button>
            <button
              type="button"
              className={`filter-tab${fitPreference === 'relaxed' ? ' is-active' : ''}`}
              onClick={() => setFitPreference('relaxed')}
            >
              Relaxed / Room to Grow
            </button>
          </div>

          <div className="size-finder-result">
            <div>
              <span className="size-finder-kicker">Recommended Taffykids Size</span>
              <strong>{recommendation.size}</strong>
              <p>{recommendation.note}</p>
            </div>
            <button type="button" className="btn btn--accent btn--sm" onClick={handleApplyRecommendation}>
              {kidSize === recommendation.size ? `Active: ${recommendation.size}` : `Set ${recommendation.size} Fit`}
            </button>
          </div>
        </div>

        <table className="size-table">
          <thead>
            <tr>
              <th>Age Size</th>
              <th>Height (cm)</th>
              <th>Chest (in)</th>
              <th>Waist (in)</th>
            </tr>
          </thead>
          <tbody>
            {SIZE_CHART.map((row) => (
              <tr key={row.age} className={row.age === recommendation.size ? 'is-highlighted' : undefined}>
                <td>
                  {row.age}
                  {row.age === recommendation.size && <span className="table-match-tag">Match</span>}
                </td>
                <td>{row.minCm} - {row.maxCm}</td>
                <td>{row.chestIn}</td>
                <td>{row.waistIn}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
