import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useScrollReveal } from '../hooks/useBoutiqueHooks';
import ProductCard from './ProductCard';

export default function ProductSection({
  eyebrow,
  title,
  subtitle,
  products,
  viewAllTo = '/shop',
  viewAllLabel = 'View All',
}) {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section
      ref={sectionRef}
      className={`section reveal-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <div>
            {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
            <h2 className="section-title">{title}</h2>
            {subtitle && <p className="section-subtitle">{subtitle}</p>}
          </div>
          {viewAllTo && (
            <Link to={viewAllTo} className="view-all-link">
              <span>{viewAllLabel}</span>
              <ArrowRight size={16} />
            </Link>
          )}
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
