import { Link } from 'react-router-dom';
import { AGE_GROUPS, PRODUCTS } from '../data/catalog.js';
import { useKidProfile } from '../context/KidProfileContext.jsx';
import { useUI } from '../context/UIContext.jsx';

/**
 * Sticky-free interactive helper bar allowing parents to lock in their child's age size once
 * instead of choosing it repeatedly across product cards and pages.
 */
export default function KidFitBanner() {
  const { kidSize, setKidSize, clearKidProfile } = useKidProfile();
  const { setSizeGuideOpen } = useUI();

  const matchingCount = kidSize
    ? PRODUCTS.filter((product) => product.sizes.includes(kidSize)).length
    : PRODUCTS.length;

  return (
    <div className="kid-fit-bar" role="region" aria-label="Child fit preference">
      <div className="container kid-fit-inner">
        <div className="kid-fit-copy">
          <strong>{kidSize ? `Shopping for ${kidSize}` : 'Shopping for your kid?'}</strong>
          <span>
            {kidSize
              ? `${matchingCount} outfits ready in ${kidSize} — auto-selected on cards & product pages.`
              : 'Pick an age size once to auto-highlight fits across the store.'}
          </span>
        </div>

        <div className="kid-fit-pills" role="group" aria-label="Select child age size">
          {AGE_GROUPS.map((group) => (
            <button
              key={group.id}
              type="button"
              className={`kid-fit-pill${kidSize === group.id ? ' is-active' : ''}`}
              onClick={() => setKidSize(group.id)}
            >
              {group.id}
            </button>
          ))}

          <button
            type="button"
            className="kid-fit-finder-btn"
            onClick={() => setSizeGuideOpen(true)}
          >
            Height Calculator
          </button>

          {kidSize && (
            <>
              <Link to={`/collections?age=${kidSize}`} className="kid-fit-shop-link">
                Shop {kidSize} &rarr;
              </Link>
              <button
                type="button"
                className="remove-item-btn"
                onClick={clearKidProfile}
              >
                Reset
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
