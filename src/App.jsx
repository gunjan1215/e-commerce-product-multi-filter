import { useMemo, useState } from 'react';
import Sidebar from './components/Sidebar';
import ProductGrid from './components/ProductGrid';
import { PRODUCTS } from './data/products';
import { filterProducts, sortProducts, SORT_OPTIONS } from './utils/filterProducts';
import './App.css';

const PRICE_BOUNDS = {
  min: 0,
  max: Math.ceil(Math.max(...PRODUCTS.map((p) => p.price)) / 10) * 10,
};

const INITIAL_FILTERS = {
  categories: [],
  priceRange: { min: PRICE_BOUNDS.min, max: PRICE_BOUNDS.max },
  minRating: 0,
};

function App() {
  const [categories, setCategories] = useState(INITIAL_FILTERS.categories);
  const [priceRange, setPriceRange] = useState(INITIAL_FILTERS.priceRange);
  const [minRating, setMinRating] = useState(INITIAL_FILTERS.minRating);
  const [sortBy, setSortBy] = useState(SORT_OPTIONS.DEFAULT);

  const toggleCategory = (category) => {
    setCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    );
  };

  const resetFilters = () => {
    setCategories(INITIAL_FILTERS.categories);
    setPriceRange(INITIAL_FILTERS.priceRange);
    setMinRating(INITIAL_FILTERS.minRating);
  };

  const visibleProducts = useMemo(() => {
    const filtered = filterProducts(PRODUCTS, {
      categories,
      minPrice: priceRange.min,
      maxPrice: priceRange.max,
      minRating,
    });
    return sortProducts(filtered, sortBy);
  }, [categories, priceRange, minRating, sortBy]);

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Product Catalog</h1>
      </header>
      <div className="app-layout">
        <Sidebar
          selectedCategories={categories}
          onToggleCategory={toggleCategory}
          priceBounds={PRICE_BOUNDS}
          priceRange={priceRange}
          onPriceChange={setPriceRange}
          minRating={minRating}
          onRatingChange={setMinRating}
          onReset={resetFilters}
        />
        <ProductGrid
          products={visibleProducts}
          resultCount={visibleProducts.length}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onReset={resetFilters}
        />
      </div>
    </div>
  );
}

export default App;
