import { useState, useMemo } from 'react';

export function useProductFilter(products) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [priceRange, setPriceRange] = useState([0, Infinity]);
  const [sort, setSort] = useState('');

  const filtered = useMemo(() => {
    let result = products;
    if (search) {
      result = result.filter(p => p.title.toLowerCase().includes(search.toLowerCase()));
    }
    if (category) {
      result = result.filter(p => p.category === category);
    }
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (sort === 'low') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sort === 'high') {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sort === 'newest') {
      result = [...result].sort((a, b) => b.id - a.id);
    }
    return result;
  }, [products, search, category, priceRange, sort]);

  return {
    filtered,
    search,
    setSearch,
    category,
    setCategory,
    priceRange,
    setPriceRange,
    sort,
    setSort,
  };
}
