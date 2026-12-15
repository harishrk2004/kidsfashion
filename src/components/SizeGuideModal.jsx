import { useStore } from '../context/StoreContext.jsx';

const SIZE_ROWS = [
  { age: '2-3Y', height: '92 - 98', chest: '21.0', waist: '20.0' },
  { age: '3-4Y', height: '98 - 104', chest: '22.0', waist: '20.5' },
  { age: '5-6Y', height: '110 - 116', chest: '23.5', waist: '21.5' },
  { age: '7-8Y', height: '122 - 128', chest: '25.5', waist: '23.0' },
  { age: '9-10Y', height: '134 - 140', chest: '27.5', waist: '24.5' },
  { age: '11-12Y', height: '146 - 152', chest: '29.5', waist: '26.0' }
];

export default function SizeGuideModal() {
  const { sizeGuideOpen, setSizeGuideOpen } = useStore();

  if (!sizeGuideOpen) return null;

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

        <span className="section-eyebrow">Taffykids Fit Chart</span>
        <h2 style={{ fontSize: '1.35rem' }}>Age Size Guide (Inches &amp; cm)</h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--color-ink-muted)', marginTop: '0.35rem' }}>
          If your child is between sizes, we recommend sizing up for relaxed play comfort.
        </p>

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
            {SIZE_ROWS.map((row) => (
              <tr key={row.age}>
                <td>{row.age}</td>
                <td>{row.height}</td>
                <td>{row.chest}</td>
                <td>{row.waist}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
