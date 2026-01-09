'use client';

import { useState } from 'react';
import { Product, occasions, scents, colors } from '@/data/products';

type FilterSidebarProps = {
  products: Product[];
  onFilterChange: (filtered: Product[]) => void;
};

type Filters = {
  occasion: string[];
  priceRange: [number, number];
  scent: string[];
  color: string[];
  sortBy: 'price-low' | 'price-high' | 'popularity' | 'name';
};

export default function FilterSidebar({ products, onFilterChange }: FilterSidebarProps) {
  const [filters, setFilters] = useState<Filters>({
    occasion: [],
    priceRange: [0, 100],
    scent: [],
    color: [],
    sortBy: 'popularity',
  });

  const [isOpen, setIsOpen] = useState(false);

  const maxPrice = Math.max(...products.map((p) => p.price));

  const handleFilterChange = (newFilters: Partial<Filters>) => {
    const updatedFilters = { ...filters, ...newFilters };
    setFilters(updatedFilters);

    // Apply filters
    let filtered = [...products];

    // Filter by occasion
    if (updatedFilters.occasion.length > 0) {
      filtered = filtered.filter((p) =>
        updatedFilters.occasion.includes(p.occasion)
      );
    }

    // Filter by price range
    filtered = filtered.filter(
      (p) =>
        p.price >= updatedFilters.priceRange[0] &&
        p.price <= updatedFilters.priceRange[1]
    );

    // Filter by scent
    if (updatedFilters.scent.length > 0) {
      filtered = filtered.filter((p) =>
        updatedFilters.scent.includes(p.scent)
      );
    }

    // Filter by color
    if (updatedFilters.color.length > 0) {
      filtered = filtered.filter((p) =>
        updatedFilters.color.includes(p.color)
      );
    }

    // Sort
    switch (updatedFilters.sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'popularity':
        filtered.sort((a, b) => b.popularity - a.popularity);
        break;
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    onFilterChange(filtered);
  };

  const toggleOccasion = (occasion: string) => {
    const newOccasions = filters.occasion.includes(occasion)
      ? filters.occasion.filter((o) => o !== occasion)
      : [...filters.occasion, occasion];
    handleFilterChange({ occasion: newOccasions });
  };

  const toggleScent = (scent: string) => {
    const newScents = filters.scent.includes(scent)
      ? filters.scent.filter((s) => s !== scent)
      : [...filters.scent, scent];
    handleFilterChange({ scent: newScents });
  };

  const toggleColor = (color: string) => {
    const newColors = filters.color.includes(color)
      ? filters.color.filter((c) => c !== color)
      : [...filters.color, color];
    handleFilterChange({ color: newColors });
  };

  return (
    <>
      {/* Mobile Filter Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden w-full bg-amber-600 text-white px-4 py-3 rounded-lg font-medium mb-4 flex items-center justify-between"
      >
        <span>Filters & Sort</span>
        <svg
          className={`w-5 h-5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 9l-7 7-7-7"></path>
        </svg>
      </button>

      {/* Sidebar */}
      <aside
        className={`${
          isOpen ? 'block' : 'hidden'
        } md:block bg-white rounded-lg p-6 border border-beige-200 space-y-6`}
      >
        {/* Sort */}
        <div>
          <h3 className="text-lg font-semibold text-amber-900 mb-3">Sort By</h3>
          <select
            value={filters.sortBy}
            onChange={(e) =>
              handleFilterChange({
                sortBy: e.target.value as Filters['sortBy'],
              })
            }
            className="w-full px-4 py-2 border border-beige-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-amber-900"
          >
            <option value="popularity">Popularity</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>

        {/* Occasion */}
        <div>
          <h3 className="text-lg font-semibold text-amber-900 mb-3">Occasion</h3>
          <div className="space-y-2">
            {occasions.map((occasion) => (
              <label
                key={occasion}
                className="flex items-center space-x-2 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={filters.occasion.includes(occasion)}
                  onChange={() => toggleOccasion(occasion)}
                  className="w-4 h-4 text-amber-600 border-beige-300 rounded focus:ring-amber-500"
                />
                <span className="text-amber-800 capitalize">{occasion}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div>
          <h3 className="text-lg font-semibold text-amber-900 mb-3">
            Price Range
          </h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <input
                type="range"
                min="0"
                max={maxPrice}
                step="5"
                value={filters.priceRange[1]}
                onChange={(e) =>
                  handleFilterChange({
                    priceRange: [filters.priceRange[0], Number(e.target.value)],
                  })
                }
                className="flex-1"
              />
            </div>
            <div className="flex items-center justify-between text-sm text-amber-800">
              <span>${filters.priceRange[0].toFixed(2)}</span>
              <span>${filters.priceRange[1].toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Scent */}
        <div>
          <h3 className="text-lg font-semibold text-amber-900 mb-3">Scent</h3>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {scents.map((scent) => (
              <label
                key={scent}
                className="flex items-center space-x-2 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={filters.scent.includes(scent)}
                  onChange={() => toggleScent(scent)}
                  className="w-4 h-4 text-amber-600 border-beige-300 rounded focus:ring-amber-500"
                />
                <span className="text-amber-800 text-sm">{scent}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Color */}
        <div>
          <h3 className="text-lg font-semibold text-amber-900 mb-3">Color</h3>
          <div className="space-y-2">
            {colors.map((color) => (
              <label
                key={color}
                className="flex items-center space-x-2 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={filters.color.includes(color)}
                  onChange={() => toggleColor(color)}
                  className="w-4 h-4 text-amber-600 border-beige-300 rounded focus:ring-amber-500"
                />
                <span className="text-amber-800 text-sm">{color}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Clear Filters */}
        <button
          onClick={() => {
            const resetFilters: Filters = {
              occasion: [],
              priceRange: [0, maxPrice],
              scent: [],
              color: [],
              sortBy: 'popularity',
            };
            setFilters(resetFilters);
            handleFilterChange(resetFilters);
          }}
          className="w-full bg-amber-100 hover:bg-amber-200 text-amber-900 px-4 py-2 rounded-lg transition-colors font-medium"
        >
          Clear All Filters
        </button>
      </aside>
    </>
  );
}

