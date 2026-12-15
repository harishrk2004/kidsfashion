import { useState } from 'react';
import { Ruler, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useEscapeKey } from '../hooks/useBoutiqueHooks';

const SIZE_CHART = [
  { age: '2-3 Years', heightCm: '92–98', chestCm: '53–55', waistCm: '50–52' },
  { age: '3-4 Years', heightCm: '98–104', chestCm: '55–57', waistCm: '52–53' },
  { age: '4-5 Years', heightCm: '104–110', chestCm: '57–59', waistCm: '53–55' },
  { age: '5-6 Years', heightCm: '110–116', chestCm: '59–61', waistCm: '55–56' },
  { age: '6-8 Years', heightCm: '116–128', chestCm: '61–66', waistCm: '56–59' },
  { age: '8-10 Years', heightCm: '128–140', chestCm: '66–72', waistCm: '59–62' },
  { age: '10-12 Years', heightCm: '140–152', chestCm: '72–78', waistCm: '62–66' },
];

const toInchesRange = (cmRange) =>
  cmRange
    .split('–')
    .map((n) => (Number(n) / 2.54).toFixed(1))
    .join('–');

export default function SizeGuideModal() {
  const { isSizeGuideOpen, setIsSizeGuideOpen } = useCart();
  const [unit, setUnit] = useState('cm');

  useEscapeKey(() => setIsSizeGuideOpen(false), isSizeGuideOpen);

  if (!isSizeGuideOpen) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={() => setIsSizeGuideOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Kids Size and Age Guide"
    >
      <div
        className="modal-card"
        style={{ maxWidth: '640px', padding: '30px' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          onClick={() => setIsSizeGuideOpen(false)}
          aria-label="Close size guide"
        >
          <X size={18} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
          <Ruler size={20} color="var(--pink-deep)" />
          <span className="section-eyebrow" style={{ marginBottom: 0 }}>
            Tailored Fit Guide
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '18px',
          }}
        >
          <h2 className="section-title" style={{ fontSize: '1.85rem' }}>
            Age &amp; Body Measurements
          </h2>

          <div className="unit-toggle" role="group" aria-label="Measurement unit">
            <button
              type="button"
              className={`unit-btn ${unit === 'cm' ? 'active' : ''}`}
              onClick={() => setUnit('cm')}
            >
              CM
            </button>
            <button
              type="button"
              className={`unit-btn ${unit === 'in' ? 'active' : ''}`}
              onClick={() => setUnit('in')}
            >
              Inches
            </button>
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="size-table">
            <thead>
              <tr>
                <th>Age Group</th>
                <th>Height ({unit})</th>
                <th>Chest ({unit})</th>
                <th>Waist ({unit})</th>
              </tr>
            </thead>
            <tbody>
              {SIZE_CHART.map((row) => (
                <tr key={row.age}>
                  <td>
                    <strong>{row.age}</strong>
                  </td>
                  <td>{unit === 'cm' ? row.heightCm : toInchesRange(row.heightCm)}</td>
                  <td>{unit === 'cm' ? row.chestCm : toInchesRange(row.chestCm)}</td>
                  <td>{unit === 'cm' ? row.waistCm : toInchesRange(row.waistCm)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p
          style={{
            marginTop: '16px',
            fontSize: '0.84rem',
            color: 'var(--ink-secondary)',
            backgroundColor: 'var(--bg-blush)',
            padding: '12px 14px',
            borderRadius: '10px',
          }}
        >
          <strong>Stylist Tip:</strong> If your child is between two age brackets, we
          recommend sizing up for extra room to grow and effortless layering.
        </p>
      </div>
    </div>
  );
}
