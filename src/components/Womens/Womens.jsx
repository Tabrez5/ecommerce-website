import React from "react";
import { useCart } from "../../context/CartContext";
import { useProductFilter } from "../../hooks/useProductFilter";
import women1 from "../../assets/women/women.png";
import women2 from "../../assets/women/women2.jpg";
import women3 from "../../assets/women/women3.jpg";
import women4 from "../../assets/women/women4.jpg";

const womensProducts = [
  {
    id: 301,
    img: women1,
    title: "Floral Summer Dress",
    price: 39.99,
    rating: 4.8,
    color: "Pink",
    category: "Dresses",
  },
  {
    id: 302,
    img: women2,
    title: "Classic White Blouse",
    price: 29.99,
    rating: 4.7,
    color: "White",
    category: "Tops",
  },
  {
    id: 303,
    img: women3,
    title: "High-Waist Blue Jeans",
    price: 44.99,
    rating: 4.6,
    color: "Blue",
    category: "Bottoms",
  },
  {
    id: 304,
    img: women4,
    title: "Soft Knit Cardigan",
    price: 49.99,
    rating: 4.7,
    color: "Beige",
    category: "Outerwear",
  },
  {
    id: 305,
    img: women2,
    title: "Black Office Trousers",
    price: 37.99,
    rating: 4.5,
    color: "Black",
    category: "Bottoms",
  },
  {
    id: 306,
    img: women3,
    title: "Casual Printed T-Shirt",
    price: 21.99,
    rating: 4.4,
    color: "Multi",
    category: "Tops",
  },
  {
    id: 307,
    img: women4,
    title: "Pleated Midi Skirt",
    price: 34.99,
    rating: 4.6,
    color: "Lavender",
    category: "Skirts",
  },
  {
    id: 308,
    img: women1,
    title: "Comfort Fit Hoodie",
    price: 32.99,
    rating: 4.5,
    color: "Grey",
    category: "Hoodies",
  },
];

const Womens = () => {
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
  } = useProductFilter(womensProducts);
  const categories = [...new Set(womensProducts.map((product) => product.category))];

  const clearFilters = () => {
    setSearch("");
    setCategory("");
    setSort("");
    setPriceRange([0, Infinity]);
  };

  return (
    <div className="container mx-auto py-16">
      <h1 className="text-3xl font-bold mb-3 text-center">Women's Wear</h1>
      <p className="text-center text-gray-500 dark:text-gray-300 mb-6">
        Elegant, comfortable, and everyday-ready womens fashion.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6">
        <input
          type="text"
          placeholder="Search womens clothing..."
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
        Showing {filtered.length} of {womensProducts.length} products
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filtered.map((product) => (
          <div
            key={product.id}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 flex flex-col items-center hover:shadow-xl transition"
          >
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
              onClick={() => dispatch({ type: "ADD_ITEM", payload: product })}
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

export default Womens;
