import ProductCard from './ProductCard';
import SortDropdown from './SortDropdown';

export default function ProductGrid({ products, resultCount, sortBy, onSortChange, onReset }) {
  return (
    <section className="grid-panel">
      <div className="grid-toolbar">
        <p className="result-count">{resultCount} item{resultCount === 1 ? '' : 's'}</p>
        <SortDropdown value={sortBy} onChange={onSortChange} />
      </div>

      {products.length === 0 ? (
        <div className="empty-state">
          <p>No items match your criteria.</p>
          <button type="button" onClick={onReset}>
            Reset filters
          </button>
        </div>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
