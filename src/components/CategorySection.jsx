import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  AGE_GROUPS,
  BOYS_CATEGORIES,
  GIRLS_CATEGORIES,
  TRENDING_COLLECTIONS,
} from '../data/products';

export function TrendingCollectionsSection() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">Curated Edits</span>
            <h2 className="section-title">Trending Collections</h2>
            <p className="section-subtitle">
              Signature seasonal capsules tailored in breathable, skin-gentle weaves.
            </p>
          </div>
          <Link to="/shop" className="view-all-link">
            <span>Explore All</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="collections-grid">
          {TRENDING_COLLECTIONS.map((col) => (
            <Link
              key={col.id}
              to={`/shop?${col.query}`}
              className="collection-card"
            >
              <img src={col.image} alt={col.title} loading="lazy" />
              <div className="collection-overlay">
                <h3>{col.title}</h3>
                <p>{col.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GenderCategorySection({ title, eyebrow, subtitle, items, viewAllTo }) {
  return (
    <section className="section-tight">
      <div className="container">
        <div className="section-header">
          <div>
            {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
            <h2 className="section-title">{title}</h2>
            {subtitle && <p className="section-subtitle">{subtitle}</p>}
          </div>
          <Link to={viewAllTo} className="view-all-link">
            <span>Shop All</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="category-grid-5">
          {items.map((item) => (
            <Link key={item.name} to={item.link} className="category-card">
              <div className="category-thumb">
                <img src={item.image} alt={item.name} loading="lazy" />
              </div>
              <div className="category-name">{item.name}</div>
              <div className="category-cta">Explore &rarr;</div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ShopByAgeSection() {
  return (
    <section className="section age-section">
      <div className="container">
        <div className="section-header centered">
          <span className="section-eyebrow">Effortless Sizing</span>
          <h2 className="section-title">Shop by Age</h2>
          <p className="section-subtitle">
            Find comfortable, growth-friendly silhouettes tailored for every milestone.
          </p>
        </div>

        <div className="age-pills-grid">
          {AGE_GROUPS.map((age) => {
            const numericPart = age.replace(' Years', '');
            return (
              <Link
                key={age}
                to={`/shop?age=${encodeURIComponent(age)}`}
                className="age-card"
              >
                <span className="age-num">{numericPart}</span>
                <span className="age-label">Years</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function CategorySection() {
  return (
    <>
      <TrendingCollectionsSection />
      <GenderCategorySection
        eyebrow="Girls Wardrobe"
        title="Shop for Girls"
        subtitle="Pastel florals, pleated skirts, and dreamy celebration tulle."
        items={GIRLS_CATEGORIES}
        viewAllTo="/shop?gender=girls"
      />
      <GenderCategorySection
        eyebrow="Boys Wardrobe"
        title="Shop for Boys"
        subtitle="Crisp linens, structured chinos, and effortless layered sets."
        items={BOYS_CATEGORIES}
        viewAllTo="/shop?gender=boys"
      />
      <ShopByAgeSection />
    </>
  );
}
