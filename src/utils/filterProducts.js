// Applies the active category / price / rating criteria to the master inventory array.
// A product survives only if it satisfies every active criterion; criteria left empty
// (no categories checked, full price range, no minimum rating) are bypassed so the
// full base inventory shows through untouched.
export function filterProducts(products, criteria) {
  const { categories, minPrice, maxPrice, minRating } = criteria;

  const results = [];
  for (const product of products) {
    if (categories && categories.length > 0 && !categories.includes(product.category)) {
      continue;
    }
    if (typeof minPrice === 'number' && product.price < minPrice) {
      continue;
    }
    if (typeof maxPrice === 'number' && product.price > maxPrice) {
      continue;
    }
    if (typeof minRating === 'number' && minRating > 0 && product.rating < minRating) {
      continue;
    }
    results.push(product);
  }
  return results;
}

export const SORT_OPTIONS = {
  DEFAULT: 'default',
  PRICE_LOW_TO_HIGH: 'price-asc',
  TOP_RATED_FIRST: 'rating-desc',
};

// Arranges the already-filtered result set; never mutates the input array.
export function sortProducts(products, sortBy) {
  const sorted = [...products];
  switch (sortBy) {
    case SORT_OPTIONS.PRICE_LOW_TO_HIGH:
      sorted.sort((a, b) => a.price - b.price);
      break;
    case SORT_OPTIONS.TOP_RATED_FIRST:
      sorted.sort((a, b) => b.rating - a.rating);
      break;
    default:
      break;
  }
  return sorted;
}
