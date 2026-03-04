import React from "react";
import { useCart } from "../../context/CartContext";
import { useProductFilter } from "../../hooks/useProductFilter";

const kidsProducts = [
  {
    id: 201,
    img: "https://images.unsplash.com/photo-1503457574465-494bba506b01?auto=format&fit=crop&w=400&q=80",
    title: "Kids Rainbow T-Shirt",
    price: 19.99,
    rating: 4.7,
    color: "Rainbow",
    category: "T-Shirts",
  },
  {
    id: 202,
    img: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80",
    title: "Blue Denim Overalls",
    price: 29.99,
    rating: 4.8,
    color: "Blue",
    category: "Overalls",
  },
  {
    id: 203,
    img: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80",
    title: "Pink Summer Dress",
    price: 24.99,
    rating: 4.6,
    color: "Pink",
    category: "Dresses",
  },
  {
    id: 204,
    img: "https://images.unsplash.com/photo-1519121782439-2c5f2c2b3c8a?auto=format&fit=crop&w=400&q=80",
    title: "Green Hoodie",
    price: 22.99,
    rating: 4.5,
    color: "Green",
    category: "Hoodies",
  },
  {
    id: 205,
    img: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=400&q=80",
    title: "Yellow Summer Shorts",
    price: 14.99,
    rating: 4.4,
    color: "Yellow",
    category: "Shorts",
  },
  {
    id: 206,
    img: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=400&q=80",
    title: "Cartoon Print Pajama Set",
    price: 21.99,
    rating: 4.8,
    color: "Multi",
    category: "Sleepwear",
  },
  {
    id: 207,
    img: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=400&q=80",
    title: "Striped Long Sleeve Tee",
    price: 16.99,
    rating: 4.5,
    color: "Blue/White",
    category: "T-Shirts",
  },
  {
    id: 208,
    img: "https://images.unsplash.com/photo-1475180098004-ca77a66827be?auto=format&fit=crop&w=400&q=80",
    title: "Fleece Sweatshirt",
    price: 19.49,
    rating: 4.6,
    color: "Red",
    category: "Sweatshirts",
  },
];

const Kids = () => {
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
  } = useProductFilter(kidsProducts);
  const categories = [...new Set(kidsProducts.map((product) => product.category))];

  const clearFilters = () => {
    setSearch("");
    setCategory("");
    setSort("");
    setPriceRange([0, Infinity]);
  };

  return (
    <div className="container mx-auto py-16">
      <h1 className="text-3xl font-bold mb-3 text-center">Kids Wear</h1>
      <p className="text-center text-gray-500 dark:text-gray-300 mb-6">Comfortable and colorful clothes for kids.</p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6">
        <input
          type="text"
          placeholder="Search kids clothing..."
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
        Showing {filtered.length} of {kidsProducts.length} products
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

export default Kids;
