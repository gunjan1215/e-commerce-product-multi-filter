import { CATEGORIES } from '../data/products';
import './Sidebar.css';

const STAR_VALUES = [5, 4, 3, 2, 1];

export default function Sidebar({
  selectedCategories,
  onToggleCategory,
  priceBounds,
  priceRange,
  onPriceChange,
  minRating,
  onRatingChange,
  onReset,
}) {
  const handleMinChange = (e) => {
    const next = Math.min(Number(e.target.value), priceRange.max);
    onPriceChange({ ...priceRange, min: next });
  };

  const handleMaxChange = (e) => {
    const next = Math.max(Number(e.target.value), priceRange.min);
    onPriceChange({ ...priceRange, max: next });
  };

  const span = priceBounds.max - priceBounds.min || 1;
  const minPercent = ((priceRange.min - priceBounds.min) / span) * 100;
  const maxPercent = ((priceRange.max - priceBounds.min) / span) * 100;

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Filters</h2>
        <button type="button" className="reset-link" onClick={onReset}>
          Reset all
        </button>
      </div>

      <section className="filter-group">
        <h3>Category</h3>
        <div className="checklist">
          {CATEGORIES.map((category) => (
            <label key={category} className="checklist-item">
              <input
                type="checkbox"
                checked={selectedCategories.includes(category)}
                onChange={() => onToggleCategory(category)}
              />
              <span>{category}</span>
            </label>
          ))}
        </div>
      </section>

      <section className="filter-group">
        <h3>Price Range</h3>
        <div className="price-values">
          <span>${priceRange.min}</span>
          <span>${priceRange.max}</span>
        </div>
        <div className="range-slider">
          <div className="range-track" />
          <div
            className="range-track-active"
            style={{ left: `${minPercent}%`, right: `${100 - maxPercent}%` }}
          />
          <input
            type="range"
            min={priceBounds.min}
            max={priceBounds.max}
            value={priceRange.min}
            onChange={handleMinChange}
            aria-label="Minimum price"
          />
          <input
            type="range"
            min={priceBounds.min}
            max={priceBounds.max}
            value={priceRange.max}
            onChange={handleMaxChange}
            aria-label="Maximum price"
          />
        </div>
      </section>

      <section className="filter-group">
        <h3>Minimum Rating</h3>
        <div className="rating-list">
          <label className="rating-item">
            <input
              type="radio"
              name="minRating"
              checked={minRating === 0}
              onChange={() => onRatingChange(0)}
            />
            <span>Any rating</span>
          </label>
          {STAR_VALUES.map((stars) => (
            <label key={stars} className="rating-item">
              <input
                type="radio"
                name="minRating"
                checked={minRating === stars}
                onChange={() => onRatingChange(stars)}
              />
              <span className="stars" aria-label={`${stars} stars & up`}>
                {'★'.repeat(stars)}
                {'☆'.repeat(5 - stars)}
              </span>
              <span className="rating-suffix">&amp; up</span>
            </label>
          ))}
        </div>
      </section>
    </aside>
  );
}
