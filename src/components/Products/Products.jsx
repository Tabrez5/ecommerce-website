import React from "react";
import Img1 from "../../assets/women/women.png";
import Img2 from "../../assets/women/women2.jpg";
import Img3 from "../../assets/women/women3.jpg";
import Img4 from "../../assets/women/women4.jpg";
import { FaStar } from "react-icons/fa6";

const ProductsData = [
  {
    id: 1,
    img: Img1,
    title: "Women Ethnic",
    rating: 5.0,
    color: "white",
    category: "Clothing",
    price: 49.99,
    aosDelay: "0",
  },
  {
    id: 2,
    img: Img2,
    title: "Women western",
    rating: 4.5,
    color: "Red",
    category: "Clothing",
    price: 59.99,
    aosDelay: "200",
  },
  {
    id: 3,
    img: Img3,
    title: "Goggles",
    rating: 4.7,
    color: "brown",
    category: "Accessories",
    price: 19.99,
    aosDelay: "400",
  },
  {
    id: 4,
    img: Img4,
    title: "Printed T-Shirt",
    rating: 4.4,
    color: "Yellow",
    category: "Clothing",
    price: 29.99,
    aosDelay: "600",
  },
  {
    id: 5,
    img: Img2,
    title: "Fashin T-Shirt",
    rating: 4.5,
    color: "Pink",
    category: "Clothing",
    price: 39.99,
    aosDelay: "800",
  },
];

import { useCart } from '../../context/CartContext';
import { useProductFilter } from '../../hooks/useProductFilter';

const Products = () => {
  const { dispatch } = useCart();
  const {
    filtered,
    search,
    setSearch,
    category,
    setCategory,
    priceRange,
    setPriceRange,
    sort,
    setSort,
  } = useProductFilter(ProductsData);

  // For demo: get unique categories and price range
  const categories = Array.from(new Set(ProductsData.map(p => p.category)));
  const minPrice = Math.min(...ProductsData.map(p => p.price));
  const maxPrice = Math.max(...ProductsData.map(p => p.price));

  return (
    <div className="mt-14 mb-12">
      <div className="container">
        {/* Header section */}
        <div className="text-center mb-10 max-w-[600px] mx-auto">
          <p data-aos="fade-up" className="text-sm text-primary">
            Top Selling Products for you
          </p>
          <h1 data-aos="fade-up" className="text-3xl font-bold">
            Products
          </h1>
          <p data-aos="fade-up" className="text-xs text-gray-400">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sit
            asperiores modi Sit asperiores modi
          </p>
        </div>
        {/* Filter/Search UI */}
        <div className="flex flex-wrap gap-4 mb-8 items-center justify-center">
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search products..."
            className="border px-3 py-1 rounded w-48"
          />
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            className="border px-3 py-1 rounded"
          >
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <div className="flex items-center gap-2">
            <span>Price:</span>
            <input
              type="number"
              min={minPrice}
              max={priceRange[1]}
              value={priceRange[0]}
              onChange={e => setPriceRange([Number(e.target.value), priceRange[1]])}
              className="border px-2 py-1 w-16 rounded"
            />
            <span>-</span>
            <input
              type="number"
              min={priceRange[0]}
              max={maxPrice}
              value={priceRange[1]}
              onChange={e => setPriceRange([priceRange[0], Number(e.target.value)])}
              className="border px-2 py-1 w-16 rounded"
            />
          </div>
          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            className="border px-3 py-1 rounded"
          >
            <option value="">Sort By</option>
            <option value="low">Price: Low → High</option>
            <option value="high">Price: High → Low</option>
            <option value="newest">Newest</option>
          </select>
        </div>
        {/* Body section */}
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 place-items-center gap-5">
            {/* card section */}
            {filtered.length === 0 ? (
              <div className="col-span-full text-center text-gray-500">No products found.</div>
            ) : (
              filtered.map((data) => (
                <div
                  data-aos="fade-up"
                  data-aos-delay={data.aosDelay}
                  key={data.id}
                  className="space-y-3"
                >
                  <img
                    src={data.img}
                    alt=""
                    className="h-[220px] w-[150px] object-cover rounded-md"
                  />
                  <div>
                    <h3 className="font-semibold">{data.title}</h3>
                    <p className="text-sm text-gray-600">{data.color}</p>
                    <div className="flex items-center gap-1">
                      <FaStar className="text-yellow-400" />
                      <span>{data.rating}</span>
                    </div>
                    <div className="text-primary font-bold">${'{'}data.price{'}'}</div>
                    <button
                      className="mt-2 bg-primary text-white px-3 py-1 rounded hover:bg-primary/80"
                      onClick={() => dispatch({ type: 'ADD_ITEM', payload: data })}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
          {/* view all button */}
          <div className="flex justify-center">
            <button className="text-center mt-10 cursor-pointer bg-primary text-white py-1 px-5 rounded-md">
              View All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
