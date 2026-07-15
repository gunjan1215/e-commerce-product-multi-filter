import { SORT_OPTIONS } from '../utils/filterProducts';

export default function SortDropdown({ value, onChange }) {
  return (
    <label className="sort-dropdown">
      <span>Sort By</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value={SORT_OPTIONS.DEFAULT}>Featured</option>
        <option value={SORT_OPTIONS.PRICE_LOW_TO_HIGH}>Price: Low to High</option>
        <option value={SORT_OPTIONS.TOP_RATED_FIRST}>Top Rated First</option>
      </select>
    </label>
  );
}
