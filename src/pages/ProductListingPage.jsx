import React, { useState, useEffect, useMemo } from 'react';
import {
  FaFilter,
  FaHeart,
  FaStar,
  FaShoppingBag,
  FaTshirt,
  FaFemale,
  FaMale,
  FaChild,
  FaRing,
  FaFire,
  FaSeedling,
  FaEye,
  FaShippingFast,
  FaShieldAlt,
  FaSort,
  FaTimes
} from 'react-icons/fa';
import { GiMonclerJacket } from 'react-icons/gi';
import { MdCategory, MdGridOn, MdViewList } from 'react-icons/md';
import { mockProducts } from '../assets/mockData';
import ProductCard from '../components/ProductCard';

const ProductListingPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [sortBy, setSortBy] = useState('popular');
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlist, setWishlist] = useState([]);
  const [selectedFilters, setSelectedFilters] = useState({
    category: [],
    priceRange: { min: 0, max: 10000 },
    size: [],
    condition: [],
    availability: 'all'
  });
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const categories = [
    { id: 'all', name: 'All Items', icon: <MdCategory />, count: 1500 },
    { id: 'western', name: 'Western Wear', icon: <FaTshirt />, count: 450 },
    { id: 'ethnic', name: 'Ethnic Wear', icon: <GiMonclerJacket />, count: 620 },
    { id: 'men', name: "Men's Fashion", icon: <FaMale />, count: 380 },
    { id: 'women', name: "Women's Fashion", icon: <FaFemale />, count: 750 },
    { id: 'accessories', name: 'Accessories', icon: <FaRing />, count: 310 },
    { id: 'kids', name: "Kids' Wear", icon: <FaChild />, count: 180 }
  ];

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const conditions = ['new', 'excellent', 'good', 'fair'];
  const sortOptions = [
    { value: 'popular', label: 'Most Popular' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'newest', label: 'Newest First' },
    { value: 'discount', label: 'Best Discount' }
  ];

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setProducts(mockProducts);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (selectedFilters.category.length > 0) {
      filtered = filtered.filter(product =>
        selectedFilters.category.includes(product.category)
      );
    }

    // Price filter
    filtered = filtered.filter(product =>
      product.price >= selectedFilters.priceRange.min &&
      product.price <= selectedFilters.priceRange.max
    );

    // Size filter
    if (selectedFilters.size.length > 0) {
      filtered = filtered.filter(product =>
        product.size.some(size => selectedFilters.size.includes(size))
      );
    }

    // Condition filter
    if (selectedFilters.condition.length > 0) {
      filtered = filtered.filter(product =>
        selectedFilters.condition.includes(product.condition)
      );
    }

    // Sort products
    switch (sortBy) {
      case 'popular':
        filtered.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        filtered.sort((a, b) => b.id - a.id);
        break;
      case 'discount':
        filtered.sort((a, b) =>
          ((b.originalPrice - b.price) / b.originalPrice) -
          ((a.originalPrice - a.price) / a.originalPrice)
        );
        break;
    }

    return filtered;
  }, [products, searchQuery, selectedFilters, sortBy]);

  const toggleWishlist = (productId) => {
    setWishlist(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const toggleFilter = (filterType, value) => {
    setSelectedFilters(prev => ({
      ...prev,
      [filterType]: prev[filterType].includes(value)
        ? prev[filterType].filter(item => item !== value)
        : [...prev[filterType], value]
    }));
  };

  const clearFilters = () => {
    setSelectedFilters({
      category: [],
      priceRange: { min: 0, max: 10000 },
      size: [],
      condition: [],
      availability: 'all'
    });
  };


  const ProductList = ({ product }) => (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 p-6">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Image */}
        <div className="md:w-1/4 relative">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-64 md:h-full object-cover rounded-xl"
          />
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.featured && (
              <span className="bg-gradient-to-r from-primary to-accent text-white px-3 py-1 rounded-full text-xs font-bold">
                <FaFire className="inline mr-1" /> Featured
              </span>
            )}
          </div>
        </div>

        {/* Details */}
        <div className="md:w-3/4">
          <div className="flex justify-between items-start mb-3">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-sm font-semibold text-primary">{product.brand}</span>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  {product.category}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>

              <div className="flex items-center mb-3">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className={`text-sm ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                    />
                  ))}
                </div>
                <span className="ml-2 text-sm text-gray-600">
                  {product.rating} ({product.reviewCount} reviews)
                </span>
              </div>

              <p className="text-gray-600 mb-4 line-clamp-2">
                Available in sizes: {product.size.join(', ')} | Color: {product.color} | Condition: {product.condition}
              </p>
            </div>

            <button
              onClick={() => toggleWishlist(product.id)}
              className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
            >
              <FaHeart className={`${wishlist.includes(product.id) ? 'text-red-500 fill-current' : 'text-gray-400'}`} />
            </button>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl font-bold text-gray-900">₹{product.price}</span>
                <span className="text-lg text-gray-500 line-through">₹{product.originalPrice}</span>
                <span className="text-sm bg-red-100 text-red-600 px-3 py-1 rounded-full">
                  Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                </span>
              </div>
              <div className="text-gray-600">
                <span className="font-semibold">₹{product.dailyRate}/day</span> | Security: ₹{product.securityDeposit}
              </div>
            </div>

            <div className="flex gap-3 mt-4 md:mt-0">
              <button className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-bold hover:bg-gray-200 transition-colors">
                <FaEye className="inline mr-2" /> View Details
              </button>
              <button className="px-6 py-3 bg-gradient-to-r from-primary to-accent text-white rounded-xl font-bold hover:shadow-lg transition-all">
                Rent Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="container-custom py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters - Desktop */}
          <div className="lg:w-1/4 hidden lg:block">
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-8">
              {/* Filter Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 flex items-center">
                  <FaFilter className="mr-3" /> Filters
                </h2>
                <button
                  onClick={clearFilters}
                  className="text-sm text-primary hover:underline"
                >
                  Clear All
                </button>
              </div>

              {/* Categories */}
              <div className="mb-8">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center">
                  <MdCategory className="mr-2" /> Categories
                </h3>
                <div className="space-y-2">
                  {categories.map(category => (
                    <label
                      key={category.id}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          checked={selectedFilters.category.includes(category.id)}
                          onChange={() => toggleFilter('category', category.id)}
                          className="w-4 h-4 text-primary rounded"
                        />
                        <span className="ml-3 flex items-center">
                          <span className="mr-3 text-gray-500">{category.icon}</span>
                          {category.name}
                        </span>
                      </div>
                      <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {category.count}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-8">
                <h3 className="font-bold text-gray-900 mb-4">Price Range</h3>
                <div className="px-2">
                  <input
                    type="range"
                    min="0"
                    max="10000"
                    step="500"
                    value={selectedFilters.priceRange.max}
                    onChange={(e) => setSelectedFilters(prev => ({
                      ...prev,
                      priceRange: { ...prev.priceRange, max: parseInt(e.target.value) }
                    }))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between mt-2 text-sm text-gray-600">
                    <span>₹{selectedFilters.priceRange.min}</span>
                    <span>₹{selectedFilters.priceRange.max}</span>
                  </div>
                </div>
              </div>

              {/* Sizes */}
              <div className="mb-8">
                <h3 className="font-bold text-gray-900 mb-4">Sizes</h3>
                <div className="flex flex-wrap gap-2">
                  {sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => toggleFilter('size', size)}
                      className={`px-4 py-2 rounded-xl transition-all ${selectedFilters.size.includes(size)
                        ? 'bg-primary text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Condition */}
              <div className="mb-8">
                <h3 className="font-bold text-gray-900 mb-4">Condition</h3>
                <div className="space-y-2">
                  {conditions.map(condition => (
                    <label
                      key={condition}
                      className="flex items-center p-3 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={selectedFilters.condition.includes(condition)}
                        onChange={() => toggleFilter('condition', condition)}
                        className="w-4 h-4 text-primary rounded"
                      />
                      <span className="ml-3 capitalize">{condition}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div className="space-y-4">
                <label className="flex items-center">
                  <input type="checkbox" className="w-4 h-4 text-primary rounded mr-3" />
                  <span className="flex items-center">
                    <FaSeedling className="text-green-500 mr-2" />
                    Sustainable Items
                  </span>
                </label>
                <label className="flex items-center">
                  <input type="checkbox" className="w-4 h-4 text-primary rounded mr-3" />
                  <span className="flex items-center">
                    <FaShippingFast className="text-blue-500 mr-2" />
                    Express Delivery
                  </span>
                </label>
                <label className="flex items-center">
                  <input type="checkbox" className="w-4 h-4 text-primary rounded mr-3" />
                  <span className="flex items-center">
                    <FaShieldAlt className="text-green-500 mr-2" />
                    Verified Listers
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            {/* Toolbar */}
            <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-4">
                  <span className="text-gray-600">
                    Showing {filteredProducts.length} of {products.length} items
                  </span>
                  <div className="flex items-center gap-2">
                    {selectedFilters.category.length > 0 && (
                      <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
                        {selectedFilters.category.length} categories
                      </span>
                    )}
                    {selectedFilters.size.length > 0 && (
                      <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
                        {selectedFilters.size.length} sizes
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  {/* View Mode Toggle */}
                  <div className="flex bg-gray-100 p-1 rounded-xl">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-white shadow' : ''}`}
                    >
                      <MdGridOn className="text-xl" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-white shadow' : ''}`}
                    >
                      <MdViewList className="text-xl" />
                    </button>
                  </div>

                  {/* Sort Dropdown */}
                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="appearance-none bg-white border border-gray-300 rounded-xl px-4 py-3 pr-10 focus:outline-none focus:border-primary"
                    >
                      {sortOptions.map(option => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <FaSort className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                  </div>

                  {/* Mobile Filter Button */}
                  <button
                    onClick={() => setMobileFilterOpen(true)}
                    className="lg:hidden flex items-center px-4 py-3 bg-primary text-white rounded-xl font-bold"
                  >
                    <FaFilter className="mr-2" /> Filters
                  </button>
                </div>
              </div>
            </div>

            {/* Products Grid/List */}
            {loading ? (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-white rounded-2xl p-6 animate-pulse">
                    <div className="h-64 bg-gray-200 rounded-xl mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-2/3 mb-4"></div>
                    <div className="h-8 bg-gray-200 rounded"></div>
                  </div>
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">👕</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">No items found</h3>
                <p className="text-gray-600 mb-6">Try adjusting your filters or search term</p>
                <button
                  onClick={clearFilters}
                  className="px-6 py-3 bg-primary text-white rounded-xl font-bold hover:shadow-lg transition-all"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className={viewMode === 'grid'
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                : 'space-y-6'
              }>
                {filteredProducts.map(product => (
                  viewMode === 'grid'
                    ? <ProductCard key={product.id} product={product} />
                    : <ProductList key={product.id} product={product} />
                ))}
              </div>
            )}

            {/* Pagination */}
            <div className="mt-8 flex justify-center">
              <div className="flex items-center gap-2">
                <button className="w-10 h-10 flex items-center justify-center bg-white rounded-xl border border-gray-300 hover:bg-gray-50">
                  ←
                </button>
                {[1, 2, 3, 4, 5].map(num => (
                  <button
                    key={num}
                    className={`w-10 h-10 flex items-center justify-center rounded-xl font-bold ${num === 1
                      ? 'bg-primary text-white'
                      : 'bg-white border border-gray-300 hover:bg-gray-50'
                      }`}
                  >
                    {num}
                  </button>
                ))}
                <button className="w-10 h-10 flex items-center justify-center bg-white rounded-xl border border-gray-300 hover:bg-gray-50">
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Filter Modal */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileFilterOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-4/5 max-w-sm bg-white overflow-y-auto animate-slideIn">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Filters</h2>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  <FaTimes className="text-xl" />
                </button>
              </div>

              {/* Mobile Filter Content */}
              <div className="space-y-6">
                {/* Categories */}
                <div>
                  <h3 className="font-bold text-gray-900 mb-3">Categories</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {categories.map(category => (
                      <label
                        key={category.id}
                        className={`flex items-center p-3 rounded-xl border ${selectedFilters.category.includes(category.id)
                          ? 'border-primary bg-primary/5'
                          : 'border-gray-200'
                          }`}
                      >
                        <input
                          type="checkbox"
                          checked={selectedFilters.category.includes(category.id)}
                          onChange={() => toggleFilter('category', category.id)}
                          className="w-4 h-4 text-primary rounded mr-2"
                        />
                        <span>{category.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <h3 className="font-bold text-gray-900 mb-3">Price Range</h3>
                  <div className="px-2">
                    <input
                      type="range"
                      min="0"
                      max="10000"
                      step="500"
                      value={selectedFilters.priceRange.max}
                      onChange={(e) => setSelectedFilters(prev => ({
                        ...prev,
                        priceRange: { ...prev.priceRange, max: parseInt(e.target.value) }
                      }))}
                      className="w-full"
                    />
                    <div className="flex justify-between mt-2">
                      <span>₹{selectedFilters.priceRange.min}</span>
                      <span>₹{selectedFilters.priceRange.max}</span>
                    </div>
                  </div>
                </div>

                {/* Apply Filters Button */}
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="w-full py-4 bg-gradient-to-r from-primary to-accent text-white rounded-xl font-bold hover:shadow-lg"
                >
                  Apply Filters ({filteredProducts.length} items)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Featured Categories Banner */}
      <div className="container-custom py-12">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: 'Wedding Collection', count: '250+ items', icon: '👰', color: 'from-pink-500 to-rose-500' },
            { name: 'Party Wear', count: '180+ items', icon: '🎉', color: 'from-purple-500 to-pink-500' },
            { name: 'Office Wear', count: '320+ items', icon: '💼', color: 'from-blue-500 to-cyan-500' },
            { name: 'Casual Wear', count: '450+ items', icon: '👕', color: 'from-green-500 to-emerald-500' }
          ].map((cat, i) => (
            <div key={i} className={`bg-gradient-to-r ${cat.color} text-white p-6 rounded-2xl hover:shadow-xl transition-shadow`}>
              <div className="text-4xl mb-3">{cat.icon}</div>
              <h3 className="text-xl font-bold mb-1">{cat.name}</h3>
              <p className="opacity-90">{cat.count}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductListingPage;
