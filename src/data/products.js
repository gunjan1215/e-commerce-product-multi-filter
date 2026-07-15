export const CATEGORIES = ['Electronics', 'Apparel', 'Footwear', 'Home & Kitchen', 'Accessories'];

// Keyword-searched real photos (via LoremFlickr) instead of random stock photos,
// so each card's image actually matches the product it names. `lock` pins the
// result so the same product always gets the same photo across re-renders.
function productImage(tags, id) {
  return `https://loremflickr.com/400/400/${tags}?lock=${id}`;
}

const RAW_PRODUCTS = [
  { id: 1, name: 'Wireless Noise-Cancelling Headphones', category: 'Electronics', price: 249.99, rating: 4.5, tags: 'headphones' },
  { id: 2, name: 'Smart Fitness Watch', category: 'Electronics', price: 129.0, rating: 4.0, tags: 'smartwatch' },
  { id: 3, name: '4K Streaming Media Player', category: 'Electronics', price: 49.99, rating: 3.5, tags: 'streaming,device' },
  { id: 4, name: 'Portable Bluetooth Speaker', category: 'Electronics', price: 79.5, rating: 4.5, tags: 'bluetooth,speaker' },
  { id: 5, name: 'Mechanical Gaming Keyboard', category: 'Electronics', price: 89.99, rating: 4.0, tags: 'gaming,keyboard' },
  { id: 6, name: 'Budget Wired Earbuds', category: 'Electronics', price: 12.99, rating: 2.5, tags: 'earbuds' },

  { id: 7, name: 'Classic Denim Jacket', category: 'Apparel', price: 65.0, rating: 4.0, tags: 'denim,jacket' },
  { id: 8, name: 'Slim Fit Cotton T-Shirt', category: 'Apparel', price: 19.99, rating: 3.5, tags: 'cotton,tshirt' },
  { id: 9, name: 'Merino Wool Sweater', category: 'Apparel', price: 89.0, rating: 4.5, tags: 'wool,sweater' },
  { id: 10, name: 'Waterproof Rain Coat', category: 'Apparel', price: 110.0, rating: 4.0, tags: 'raincoat' },
  { id: 11, name: 'Everyday Jogger Pants', category: 'Apparel', price: 39.99, rating: 3.0, tags: 'jogger,pants' },
  { id: 12, name: 'Clearance Graphic Tee', category: 'Apparel', price: 7.99, rating: 2.0, tags: 'graphic,tshirt' },

  { id: 13, name: 'Trail Running Shoes', category: 'Footwear', price: 95.0, rating: 4.5, tags: 'running,shoes' },
  { id: 14, name: 'Classic Leather Boots', category: 'Footwear', price: 150.0, rating: 5.0, tags: 'leather,boots' },
  { id: 15, name: 'Everyday Canvas Sneakers', category: 'Footwear', price: 45.0, rating: 3.5, tags: 'canvas,sneakers' },
  { id: 16, name: 'Slide Sandals', category: 'Footwear', price: 22.5, rating: 3.0, tags: 'sandals' },
  { id: 17, name: 'Performance Basketball Shoes', category: 'Footwear', price: 130.0, rating: 4.0, tags: 'basketball,shoes' },

  { id: 18, name: 'Stainless Steel Cookware Set', category: 'Home & Kitchen', price: 199.99, rating: 4.5, tags: 'cookware,kitchen' },
  { id: 19, name: 'Programmable Coffee Maker', category: 'Home & Kitchen', price: 59.99, rating: 4.0, tags: 'coffeemaker' },
  { id: 20, name: 'Memory Foam Pillow Set', category: 'Home & Kitchen', price: 34.99, rating: 3.5, tags: 'pillow,bedroom' },
  { id: 21, name: 'Robot Vacuum Cleaner', category: 'Home & Kitchen', price: 279.0, rating: 4.5, tags: 'robot,vacuum' },
  { id: 22, name: 'Budget Toaster Oven', category: 'Home & Kitchen', price: 24.99, rating: 2.5, tags: 'toaster,oven' },

  { id: 23, name: 'Genuine Leather Wallet', category: 'Accessories', price: 42.0, rating: 4.5, tags: 'leather,wallet' },
  { id: 24, name: 'Polarized Aviator Sunglasses', category: 'Accessories', price: 29.99, rating: 4.0, tags: 'aviator,sunglasses' },
  { id: 25, name: 'Minimalist Analog Watch', category: 'Accessories', price: 75.0, rating: 4.0, tags: 'wristwatch' },
  { id: 26, name: 'Everyday Canvas Tote Bag', category: 'Accessories', price: 18.5, rating: 3.0, tags: 'canvas,totebag' },
  { id: 27, name: 'Clearance Baseball Cap', category: 'Accessories', price: 5.99, rating: 1.5, tags: 'baseball,cap' },
];

export const PRODUCTS = RAW_PRODUCTS.map(({ tags, ...product }) => ({
  ...product,
  image: productImage(tags, product.id),
}));
