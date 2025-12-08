import React, { useState } from 'react';
import {
  FaHeart,
  FaStar,
  FaShoppingBag,
  FaEye,
  FaFilter,
  FaFire,
  FaSeedling,
  FaTag,
  FaChevronRight,
  FaTshirt,
  FaFemale,
  FaMale,
  FaChild,
  FaRing
} from 'react-icons/fa';
import { GiNecklace, GiMonclerJacket } from 'react-icons/gi';
import { Link } from 'react-router-dom';
import { mockProducts } from '../assets/mockData';
import ProductCard from './ProductCard';

const ProductSection = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [wishlist, setWishlist] = useState([]);
  const [viewMode, setViewMode] = useState('grid');

  const categories = [
    { id: 'all', name: 'All Items', icon: <FaTshirt />, count: 156 },
    { id: 'western', name: 'Western Wear', icon: <GiMonclerJacket />, count: 42 },
    { id: 'ethnic', name: 'Ethnic Wear', icon: <FaFemale />, count: 68 },
    { id: 'men', name: "Men's Fashion", icon: <FaMale />, count: 32 },
    { id: 'women', name: "Women's Fashion", icon: <FaFemale />, count: 89 },
    { id: 'accessories', name: 'Accessories', icon: <FaRing />, count: 24 },
    { id: 'kids', name: "Kids' Wear", icon: <FaChild />, count: 18 }
  ];

  const products = [
    {
      id: 1,
      name: "Designer Silk Saree with Zari Work",
      brand: "Sabyasachi",
      category: "ethnic",
      price: 2999,
      originalPrice: 5999,
      rating: 4.8,
      reviews: 124,
      image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      size: ["S", "M", "L"],
      color: "Red",
      condition: "Excellent",
      delivery: "2-3 days",
      featured: true,
      sustainable: true,
      discount: 50
    },
    {
      id: 2,
      name: "Embroidered Lehenga Set",
      brand: "Manish Malhotra",
      category: "ethnic",
      price: 4999,
      originalPrice: 12999,
      rating: 4.9,
      reviews: 89,
      image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      size: ["M", "L"],
      color: "Gold",
      condition: "New",
      delivery: "1-2 days",
      featured: true,
      sustainable: false,
      discount: 61
    },
    {
      id: 3,
      name: "Designer Evening Gown",
      brand: "Tarun Tahiliani",
      category: "western",
      price: 3999,
      originalPrice: 8999,
      rating: 4.6,
      reviews: 67,
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      size: ["XS", "S", "M"],
      color: "Black",
      condition: "Good",
      delivery: "3-4 days",
      featured: false,
      sustainable: true,
      discount: 55
    },
    {
      id: 4,
      name: "Men's Designer Sherwani",
      brand: "Rohit Bal",
      category: "ethnic",
      price: 5999,
      originalPrice: 15999,
      rating: 4.7,
      reviews: 45,
      image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      size: ["M", "L", "XL"],
      color: "Cream",
      condition: "Excellent",
      delivery: "2-3 days",
      featured: true,
      sustainable: false,
      discount: 62
    },
    {
      id: 5,
      name: "Designer Handbag",
      brand: "Gucci",
      category: "accessories",
      price: 1999,
      originalPrice: 4999,
      rating: 4.5,
      reviews: 212,
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      size: ["One Size"],
      color: "Brown",
      condition: "Good",
      delivery: "1-2 days",
      featured: false,
      sustainable: true,
      discount: 60
    },
    {
      id: 6,
      name: "Casual Summer Dress",
      brand: "Zara",
      category: "western",
      price: 1499,
      originalPrice: 3999,
      rating: 4.3,
      reviews: 89,
      image: "https://images.unsplash.com/photo-1567095761054-7a02e69e5c43?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      size: ["S", "M", "L"],
      color: "Blue",
      condition: "Good",
      delivery: "2-3 days",
      featured: false,
      sustainable: true,
      discount: 62
    },
    {
      id: 7,
      name: "Designer Jewellery Set",
      brand: "Tanishq",
      category: "accessories",
      price: 3999,
      originalPrice: 9999,
      rating: 4.9,
      reviews: 78,
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      size: ["One Size"],
      color: "Gold",
      condition: "Excellent",
      delivery: "1-2 days",
      featured: true,
      sustainable: false,
      discount: 60
    },
    {
      id: 8,
      name: "Kids Party Dress",
      brand: "Mothercare",
      category: "kids",
      price: 999,
      originalPrice: 2999,
      rating: 4.4,
      reviews: 45,
      image: "https://images.unsplash.com/photo-1558769132-cb1c458e4222?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      size: ["2-4Y", "4-6Y"],
      color: "Pink",
      condition: "New",
      delivery: "2-3 days",
      featured: false,
      sustainable: true,
      discount: 66
    }
  ];

  const filteredProducts = activeCategory === 'all'
    ? mockProducts
    : mockProducts.filter(product => product.category === activeCategory);

  const toggleWishlist = (productId) => {
    setWishlist(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };


  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">

        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Featured Collections
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover our most popular designer pieces. Rent high-quality fashion for any occasion at unbeatable prices.
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
            <div className="flex items-center">
              <FaFilter className="text-gray-500 mr-2" />
              <span className="font-semibold text-gray-700">Filter by:</span>
            </div>

            {/* View Toggle */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-blue-100 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex overflow-x-auto pb-2 scrollbar-hide">
            <div className="flex space-x-2">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center px-4 py-3 rounded-xl whitespace-nowrap transition-all ${activeCategory === category.id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                    }`}
                >
                  <span className="mr-2">{category.icon}</span>
                  <span className="font-medium">{category.name}</span>
                  <span className={`ml-2 text-xs px-2 py-1 rounded-full ${activeCategory === category.id
                    ? 'bg-white/20'
                    : 'bg-gray-100'
                    }`}>
                    {category.count}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className={viewMode === 'grid'
          ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
          : 'space-y-4'
        }>
          {filteredProducts.map(product => (
            viewMode === 'grid'
              ? <ProductCard key={product.id} product={product} />
              : (
                <div key={product.id} className="bg-white rounded-2xl shadow-sm p-6 flex flex-col md:flex-row gap-6 hover:shadow-md transition-shadow">
                  {/* Product Image */}
                  <div className="md:w-1/4">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-48 md:h-full object-cover rounded-xl"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="md:w-2/4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-semibold text-blue-600">{product.brand}</span>
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {product.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>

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
                        {product.rating} ({product.reviews} reviews)
                      </span>
                    </div>

                    <div className="flex items-center gap-3 mb-3 text-sm text-gray-600">
                      <span>Size: {product.size.join(', ')}</span>
                      <span>•</span>
                      <span>Color: {product.color}</span>
                      <span>•</span>
                      <span>Delivery: {product.delivery}</span>
                    </div>

                    <p className="text-gray-600 text-sm line-clamp-2">
                      Perfect for weddings, parties, and special occasions. Premium quality with excellent condition.
                    </p>
                  </div>

                  {/* Price and Actions */}
                  <div className="md:w-1/4 flex flex-col justify-between">
                    <div>
                      <div className="text-2xl font-bold text-gray-900 mb-1">₹{product.price}</div>
                      <div className="text-sm text-gray-500 line-through mb-2">₹{product.originalPrice}</div>
                      <div className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded inline-block mb-4">
                        Save ₹{product.originalPrice - product.price}
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <button className="bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors">
                        Rent Now
                      </button>
                      <button className="border border-gray-300 text-gray-700 py-3 rounded-xl font-medium hover:bg-gray-50 transition-colors">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              )
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link to='/products' className="inline-flex items-center px-8 py-3 bg-white text-blue-600 font-semibold rounded-xl border border-blue-200 hover:bg-blue-50 hover:border-blue-300 transition-all">
            View All Collections
            <FaChevronRight className="ml-2" />
          </Link>
        </div>

        {/* Stats Banner */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold">10K+</div>
              <div className="text-blue-100">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">₹2Cr+</div>
              <div className="text-blue-100">Total Savings</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">250+</div>
              <div className="text-blue-100">Designer Brands</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">4.9★</div>
              <div className="text-blue-100">Average Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
