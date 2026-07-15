function StarRating({ rating }) {
  const fullStars = Math.round(rating);
  return (
    <span className="card-stars" aria-label={`${rating} out of 5 stars`}>
      {'★'.repeat(fullStars)}
      {'☆'.repeat(5 - fullStars)}
      <span className="card-rating-value">{rating.toFixed(1)}</span>
    </span>
  );
}

export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="card-image-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
      </div>
      <div className="card-body">
        <p className="card-name">{product.name}</p>
        <StarRating rating={product.rating} />
        <p className="card-price">${product.price.toFixed(2)}</p>
      </div>
    </div>
  );
}
