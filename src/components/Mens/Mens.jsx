import React from "react";
import { useCart } from "../../context/CartContext";
import { useProductFilter } from "../../hooks/useProductFilter";

const mensProducts = [
  {
    id: 101,
    img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
    title: "Classic Denim Jacket",
    price: 79.99,
    rating: 4.8,
    color: "Blue",
    category: "Jackets",
  },
  {
    id: 102,
    img: "https://images.unsplash.com/photo-1526178613658-3f1622045557?auto=format&fit=crop&w=400&q=80",
    title: "Slim Fit Chinos",
    price: 49.99,
    rating: 4.6,
    color: "Khaki",
    category: "Pants",
  },
  {
    id: 103,
    img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80",
    title: "White Cotton Shirt",
    price: 39.99,
    rating: 4.7,
    color: "White",
    category: "Shirts",
  },
  {
    id: 104,
    img: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=400&q=80",
    title: "Navy Polo T-Shirt",
    price: 34.99,
    rating: 4.7,
    color: "Navy",
    category: "T-Shirts",
  },
  {
    id: 105,
    img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80",
    title: "Grey Hoodie",
    price: 59.99,
    rating: 4.5,
    color: "Grey",
    category: "Hoodies",
  },
  {
    id: 106,
    img: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&w=400&q=80",
    title: "Olive Cargo Pants",
    price: 54.99,
    rating: 4.6,
    color: "Olive",
    category: "Pants",
  },
  {
    id: 107,
    img: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=400&q=80",
    title: "Black Jogger Pants",
    price: 42.99,
    rating: 4.6,
    color: "Black",
    category: "Pants",
  },
  {
    id: 108,
    img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=400&q=80",
    title: "Oversized Crewneck Tee",
    price: 27.99,
    rating: 4.5,
    color: "Cream",
    category: "T-Shirts",
  },
];

const Mens = () => {
  const { dispatch } = useCart();
  const {
    filtered,
    search,
    setSearch,
    category,
    setCategory,
    setPriceRange,
    sort,
    setSort,
  } = useProductFilter(mensProducts);
  const categories = [...new Set(mensProducts.map((product) => product.category))];

  const clearFilters = () => {
    setSearch("");
    setCategory("");
    setSort("");
    setPriceRange([0, Infinity]);
  };

  return (
    <div className="container mx-auto py-16">
      <h1 className="text-3xl font-bold mb-3 text-center">Men's Wear</h1>
      <p className="text-center text-gray-500 dark:text-gray-300 mb-6">Modern fits for every day and weekend looks.</p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6">
        <input
          type="text"
          placeholder="Search mens clothing..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="rounded-md border border-gray-300 dark:border-gray-600 dark:bg-gray-800 px-3 py-2"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-md border border-gray-300 dark:border-gray-600 dark:bg-gray-800 px-3 py-2"
        >
          <option value="">All Types</option>
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="rounded-md border border-gray-300 dark:border-gray-600 dark:bg-gray-800 px-3 py-2"
        >
          <option value="">Sort By</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
          <option value="newest">Newest</option>
        </select>
        <button
          onClick={clearFilters}
          className="rounded-md border border-primary text-primary hover:bg-primary hover:text-white transition-colors px-3 py-2"
        >
          Clear Filters
        </button>
      </div>

      <div className="mb-4 text-sm text-gray-500 dark:text-gray-300">
        Showing {filtered.length} of {mensProducts.length} products
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filtered.map((product) => (
          <div key={product.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 flex flex-col items-center hover:shadow-xl transition">
            <img src={product.img} alt={product.title} className="h-48 w-40 object-cover rounded mb-4" />
            <h2 className="font-semibold text-lg mb-1">{product.title}</h2>
            <div className="text-primary font-bold mb-1">${product.price.toFixed(2)}</div>
            <div className="text-xs mb-1 px-2 py-1 rounded-full bg-primary/10 text-primary">{product.category}</div>
            <div className="text-sm text-gray-500 mb-2">Color: {product.color}</div>
            <div className="flex items-center gap-1 mb-2">
              <span className="text-yellow-400">★</span>
              <span>{product.rating}</span>
            </div>
            <button
              className="mt-auto bg-primary text-white px-4 py-2 rounded hover:bg-primary/80 w-full"
              onClick={() => dispatch({ type: 'ADD_ITEM', payload: product })}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center mt-8 text-gray-500 dark:text-gray-300">No products found. Try different filters.</div>
      )}
    </div>
  );
};

export default Mens;
