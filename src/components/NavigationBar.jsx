import React, { useState, useEffect, useRef } from 'react';
import {
  FaChevronDown,
  FaChevronRight,
  FaChevronUp,
  FaTimes,
  FaFire,
  FaStar,
  FaTag,
  FaTshirt,
  FaFemale,
  FaMale,
  FaChild,
  FaRing,
  FaBolt,
  FaSeedling,
  FaSearch,
  FaFilter
} from 'react-icons/fa';
import { GiNecklace, GiArmoredPants, GiMonclerJacket } from 'react-icons/gi';

const NavigationBar = () => {
  const [activeCategory, setActiveCategory] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileCategory, setMobileCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);

  const dropdownRef = useRef(null);
  const mobileMenuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setActiveCategory(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const categories = {
    western: {
      name: 'Western',
      icon: <FaTshirt />,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      subcategories: [
        { name: 'Casual Wear', items: ['T-Shirts', 'Jeans', 'Sweatshirts', 'Hoodies'] },
        { name: 'Formal Wear', items: ['Suits', 'Blazers', 'Dress Shirts', 'Trousers'] },
        { name: 'Party Wear', items: ['Evening Gowns', 'Cocktail Dresses', 'Blazers'] },
        { name: 'Sports Wear', items: ['Activewear', 'Gym Clothes', 'Joggers', 'Shorts'] },
      ],
      featured: [
        { name: 'Summer Collection', tag: 'New', icon: <FaBolt /> },
        { name: 'Designer Brands', tag: 'Popular', icon: <FaStar /> },
        { name: 'Office Wear', tag: 'Trending', icon: <FaFire /> },
      ]
    },
    ethnic: {
      name: 'Ethnic',
      icon: <GiMonclerJacket />,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      subcategories: [
        { name: 'Traditional', items: ['Sarees', 'Kurtas', 'Lehengas', 'Salwar Suits'] },
        { name: 'Festive', items: ['Sherwanis', 'Anarkalis', 'Gowns', 'Kurtis'] },
        { name: 'Wedding', items: ['Bridal Wear', 'Groom Wear', 'Guest Wear'] },
        { name: 'Regional', items: ['Bandhani', 'Kanjeevaram', 'Banarasi', 'Chanderi'] },
      ],
      featured: [
        { name: 'Wedding Collection', tag: 'Exclusive', icon: <FaStar /> },
        { name: 'Festive Specials', tag: 'Limited', icon: <FaFire /> },
        { name: 'Handloom Sarees', tag: 'Artisanal', icon: <FaSeedling /> },
      ]
    },
    men: {
      name: 'Men',
      icon: <FaMale />,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      subcategories: [
        { name: 'Topwear', items: ['Shirts', 'T-Shirts', 'Sweaters', 'Jackets'] },
        { name: 'Bottomwear', items: ['Jeans', 'Trousers', 'Shorts', 'Chinos'] },
        { name: 'Footwear', items: ['Sneakers', 'Formal Shoes', 'Sandals', 'Boots'] },
        { name: 'Accessories', items: ['Watches', 'Belts', 'Wallets', 'Caps'] },
      ],
      featured: [
        { name: 'Premium Brands', tag: 'Luxury', icon: <FaStar /> },
        { name: 'Sports Collection', tag: 'Active', icon: <FaBolt /> },
        { name: 'Office Essentials', tag: 'Professional', icon: <FaFire /> },
      ]
    },
    women: {
      name: 'Women',
      icon: <FaFemale />,
      color: 'text-pink-600',
      bgColor: 'bg-pink-50',
      subcategories: [
        { name: 'Dresses', items: ['Casual Dresses', 'Evening Dresses', 'Summer Dresses'] },
        { name: 'Tops', items: ['Blouses', 'T-Shirts', 'Crop Tops', 'Shirts'] },
        { name: 'Bottoms', items: ['Jeans', 'Skirts', 'Leggings', 'Palazzos'] },
        { name: 'Lingerie', items: ['Bras', 'Panties', 'Shapewear', 'Nightwear'] },
      ],
      featured: [
        { name: 'Designer Boutique', tag: 'Elegant', icon: <FaStar /> },
        { name: 'Maternity Wear', tag: 'Comfort', icon: <FaSeedling /> },
        { name: 'Party Collection', tag: 'Glam', icon: <FaFire /> },
      ]
    },
    kids: {
      name: 'Kids',
      icon: <FaChild />,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
      subcategories: [
        { name: 'Boys (2-14)', items: ['T-Shirts', 'Shorts', 'School Uniforms', 'Jackets'] },
        { name: 'Girls (2-14)', items: ['Dresses', 'Skirts', 'Leotards', 'Tops'] },
        { name: 'Infants (0-2)', items: ['Rompers', 'Onesies', 'Sleepsuits', 'Bibs'] },
        { name: 'Accessories', items: ['Shoes', 'Hats', 'Backpacks', 'Socks'] },
      ],
      featured: [
        { name: 'Back to School', tag: 'Essential', icon: <FaBolt /> },
        { name: 'Character Wear', tag: 'Fun', icon: <FaStar /> },
        { name: 'Premium Baby', tag: 'Organic', icon: <FaSeedling /> },
      ]
    },
    accessories: {
      name: 'Accessories',
      icon: <FaRing />,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      subcategories: [
        { name: 'Jewelry', items: ['Necklaces', 'Earrings', 'Bracelets', 'Rings'] },
        { name: 'Bags', items: ['Handbags', 'Backpacks', 'Clutches', 'Totes'] },
        { name: 'Watches', items: ['Analog', 'Digital', 'Smart Watches'] },
        { name: 'Eyewear', items: ['Sunglasses', 'Eyeglasses', 'Frames'] },
      ],
      featured: [
        { name: 'Luxury Watches', tag: 'Premium', icon: <FaStar /> },
        { name: 'Designer Bags', tag: 'Chic', icon: <FaFire /> },
        { name: 'Fine Jewelry', tag: 'Elegant', icon: <FaSeedling /> },
      ]
    }
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav
        ref={dropdownRef}
        className={`hidden lg:block relative top-0 z-40 transition-all duration-300 ${isScrolled
          ? 'bg-white/95 backdrop-blur-lg shadow-lg border-b border-gray-100'
          : 'bg-white border-b border-gray-100'
          }`}
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            {/* Main Categories */}
            <div className="flex  space-x-1">
              {Object.entries(categories).map(([key, category]) => (
                <div
                  key={key}
                  className="relative"
                  onMouseEnter={() => {
                    setActiveCategory(key);
                    setIsDropdownVisible(true);
                  }}
                  onMouseLeave={() => {
                    setTimeout(() => {
                      if (dropdownRef.current && !dropdownRef.current.matches(':hover')) {
                        setActiveCategory(null);
                        setIsDropdownVisible(false);
                      }
                    }, 100);
                  }}
                >
                  <button
                    className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg transition-all duration-200 ${activeCategory === key
                      ? `${category.bgColor} ${category.color} font-semibold`
                      : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
                      }`}
                  >
                    <span className={`text-lg ${activeCategory === key ? category.color : 'text-gray-600'}`}>
                      {category.icon}
                    </span>
                    <span className="font-medium">{category.name}</span>
                    <FaChevronDown
                      className={`text-xs transition-transform duration-200 ${activeCategory === key ? 'rotate-180' : ''
                        }`}
                    />
                  </button>

                  {/* Mega Dropdown */}
                  {activeCategory === key && isDropdownVisible && (
                    <div
                      className="absolute left-0 top-full w-screen max-w-6xl bg-white shadow-2xl rounded-2xl border border-gray-100 p-8 animate-fadeIn"
                      onMouseEnter={() => setIsDropdownVisible(true)}
                      onMouseLeave={() => {
                        setIsDropdownVisible(false);
                        setActiveCategory(null);
                      }}
                    >
                      <div className="flex items-center mb-6">
                        <div className={`p-2 rounded-xl ${category.bgColor} mr-3`}>
                          <span className={`text-2xl ${category.color}`}>{category.icon}</span>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900">
                          Shop {category.name}
                        </h3>
                      </div>

                      <div className="grid grid-cols-3 gap-8">
                        {/* Subcategories */}
                        <div className="col-span-2">
                          <div className="grid grid-cols-2 gap-8">
                            {category.subcategories.map((subcat, index) => (
                              <div key={index} className="space-y-3">
                                <h4 className="font-bold text-gray-900 text-lg mb-3 flex items-center">
                                  <span className={`w-1.5 h-6 ${category.bgColor} rounded-full mr-3`}></span>
                                  {subcat.name}
                                </h4>
                                <ul className="space-y-2">
                                  {subcat.items.map((item, idx) => (
                                    <li key={idx}>
                                      <a
                                        href="#"
                                        className="group flex items-center text-gray-600 hover:text-gray-900 py-2 px-3 hover:bg-gray-50 rounded-xl transition-all duration-200"
                                      >
                                        <FaChevronRight className="text-gray-400 text-xs mr-3 group-hover:mr-4 transition-all" />
                                        <span className="text-sm">{item}</span>
                                        <span className="ml-auto text-xs text-gray-400 group-hover:text-gray-600">
                                          →
                                        </span>
                                      </a>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Featured & Quick Actions */}
                        <div className="space-y-8">
                          <div>
                            <h3 className="font-bold text-gray-900 text-lg mb-4 flex items-center">
                              <FaStar className="text-yellow-500 mr-2" />
                              Featured Collections
                            </h3>
                            <div className="space-y-3">
                              {category.featured.map((feature, idx) => (
                                <a
                                  key={idx}
                                  href="#"
                                  className="group flex items-center p-4 rounded-xl border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300"
                                >
                                  <div className={`p-2 rounded-lg ${category.bgColor} mr-3`}>
                                    <span className={category.color}>{feature.icon}</span>
                                  </div>
                                  <div className="flex-1">
                                    <div className="font-medium text-gray-800 group-hover:text-gray-900">
                                      {feature.name}
                                    </div>
                                    <div className="text-xs text-gray-500">Rent now</div>
                                  </div>
                                  <span className={`text-xs font-semibold ${category.color} bg-opacity-10 ${category.bgColor} px-3 py-1 rounded-full`}>
                                    {feature.tag}
                                  </span>
                                </a>
                              ))}
                            </div>
                          </div>

                          {/* Quick Stats */}
                          <div className={`p-4 rounded-xl ${category.bgColor}`}>
                            <h4 className="font-bold text-gray-900 mb-2">Quick Stats</h4>
                            <div className="grid grid-cols-2 gap-3">
                              <div className="text-center p-3 bg-white rounded-lg">
                                <div className={`font-bold text-lg ${category.color}`}>250+</div>
                                <div className="text-xs text-gray-600">Products</div>
                              </div>
                              <div className="text-center p-3 bg-white rounded-lg">
                                <div className={`font-bold text-lg ${category.color}`}>50+</div>
                                <div className="text-xs text-gray-600">Brands</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Banner at Bottom */}
                      <div className="mt-8 pt-8 border-t border-gray-100">
                        <div className="bg-gradient-to-r from-gray-900 to-gray-800 p-6 rounded-2xl flex items-center justify-between shadow-lg">
                          <div className="flex items-center">
                            <div className="p-3 bg-white/10 rounded-xl mr-4">
                              <FaBolt className="text-yellow-400 text-2xl" />
                            </div>
                            <div>
                              <h4 className="font-bold text-white text-lg">Flash Sale! 50% Off</h4>
                              <p className="text-gray-300 mt-1">Limited time offer on selected items</p>
                            </div>
                          </div>
                          <button className="px-6 py-3 bg-white text-gray-900 rounded-xl font-bold hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                            Rent Now →
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Active Category Indicator */}
        {activeCategory && (
          <div
            className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500 ease-out"
            style={{
              width: 'calc(100% / 6)',
              transform: `translateX(${Object.keys(categories).indexOf(activeCategory) * 100}%)`,
              opacity: isDropdownVisible ? 1 : 0
            }}
          />
        )}
      </nav>

      {/* Mobile Navigation */}
      <div className="lg:hidden sticky top-0 z-50 bg-white shadow-lg">
        {/* Main Mobile Header */}
        <div className="px-4 py-3 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2.5 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                {isMobileMenuOpen ? (
                  <FaTimes className="text-gray-700" />
                ) : (
                  <div className="flex flex-col space-y-1">
                    <span className="w-6 h-0.5 bg-gray-700 rounded"></span>
                    <span className="w-6 h-0.5 bg-gray-700 rounded"></span>
                    <span className="w-6 h-0.5 bg-gray-700 rounded"></span>
                  </div>
                )}
              </button>
              <h1 className="font-bold text-xl text-gray-900">RentNow</h1>
            </div>

            <div className="flex items-center space-x-2">
              <button className="p-2.5 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                <FaSearch className="text-gray-700" />
              </button>
            </div>
          </div>
        </div>

        {/* Scrollable Category Tabs */}
        <div className="px-4 py-3 bg-gradient-to-r from-gray-50 to-white">
          <div className="flex overflow-x-auto space-x-3 scrollbar-hide pb-2">
            {Object.entries(categories).map(([key, category]) => (
              <button
                key={key}
                onClick={() => setMobileCategory(mobileCategory === key ? null : key)}
                className={`flex flex-col items-center p-3 rounded-2xl min-w-[80px] transition-all duration-300 ${mobileCategory === key
                  ? `${category.bgColor} ${category.color} shadow-lg scale-105`
                  : 'bg-white text-gray-700 hover:bg-gray-50 shadow'
                  }`}
              >
                <span className={`text-2xl mb-2 ${mobileCategory === key ? category.color : 'text-gray-600'}`}>
                  {category.icon}
                </span>
                <span className="font-medium text-sm whitespace-nowrap">{category.name}</span>
                {mobileCategory === key && (
                  <div className="w-4 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-2"></div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Mega Menu */}
        {isMobileMenuOpen && (
          <div
            ref={mobileMenuRef}
            className="fixed inset-x-0 top-[84px] bottom-0 bg-white z-40 overflow-y-auto animate-slideUp shadow-2xl"
          >
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-gray-900">Browse Categories</h2>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 rounded-xl hover:bg-gray-100 transition-colors"
                >
                  <FaTimes className="text-gray-500 text-lg" />
                </button>
              </div>

              {/* Search in Menu */}
              <div className="relative mb-8">
                <input
                  type="text"
                  placeholder="Search in categories..."
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl border border-gray-200 focus:outline-none focus:border-blue-500"
                />
                <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>

              {/* Categories Grid */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                {Object.entries(categories).map(([key, category]) => (
                  <div
                    key={key}
                    onClick={() => {
                      setMobileCategory(key);
                      setIsMobileMenuOpen(false);
                    }}
                    className="group p-4 rounded-2xl border border-gray-200 hover:border-gray-300 hover:shadow-xl transition-all duration-300 cursor-pointer active:scale-95"
                  >
                    <div className={`p-3 rounded-xl ${category.bgColor} mb-3 w-fit`}>
                      <span className={`text-2xl ${category.color}`}>{category.icon}</span>
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2">{category.name}</h3>
                    <p className="text-sm text-gray-600 mb-3">
                      Browse {category.subcategories.length} collections
                    </p>
                    <div className="flex items-center text-sm text-gray-500 group-hover:text-gray-700">
                      <span>Explore</span>
                      <FaChevronRight className="ml-1 text-xs" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Links */}
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-5 mb-6">
                <h3 className="font-bold text-gray-900 text-lg mb-3">Quick Links</h3>
                <div className="grid grid-cols-2 gap-3">
                  <button className="p-3 bg-white rounded-xl text-center hover:shadow transition-all">
                    <div className="font-medium text-gray-900">New Arrivals</div>
                  </button>
                  <button className="p-3 bg-white rounded-xl text-center hover:shadow transition-all">
                    <div className="font-medium text-gray-900">Best Sellers</div>
                  </button>
                </div>
              </div>

              {/* Featured Banner */}
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 text-white text-center">
                <FaBolt className="text-3xl mx-auto mb-3" />
                <h3 className="text-xl font-bold mb-2">Summer Sale Live!</h3>
                <p className="text-blue-100 mb-4">Up to 60% off on all categories</p>
                <button className="w-full py-3 bg-white text-blue-600 rounded-xl font-bold hover:bg-gray-100 transition-colors shadow-lg">
                  Shop Now →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Category Details Panel */}
        {mobileCategory && categories[mobileCategory] && (
          <div className="fixed inset-x-0 top-[84px] bottom-0 bg-white z-40 overflow-y-auto animate-slideLeft">
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center mb-8 sticky top-0 bg-white pb-6 border-b border-gray-100">
                <button
                  onClick={() => setMobileCategory(null)}
                  className="p-2 rounded-xl hover:bg-gray-100 transition-colors mr-3"
                >
                  <FaChevronUp className="text-gray-500 rotate-90" />
                </button>
                <div className="flex items-center space-x-3">
                  <div className={`p-3 rounded-xl ${categories[mobileCategory].bgColor}`}>
                    <span className={`text-2xl ${categories[mobileCategory].color}`}>
                      {categories[mobileCategory].icon}
                    </span>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      {categories[mobileCategory].name}
                    </h2>
                    <p className="text-sm text-gray-600">Browse all collections</p>
                  </div>
                </div>
              </div>

              {/* Subcategories */}
              <div className="space-y-6 mb-8">
                <h3 className="font-bold text-gray-900 text-xl mb-4">Shop by Category</h3>
                {categories[mobileCategory].subcategories.map((subcat, idx) => (
                  <div key={idx} className="border border-gray-200 rounded-2xl p-5 hover:border-gray-300 hover:shadow-lg transition-all">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-bold text-gray-800 text-lg">{subcat.name}</h4>
                      <span className="text-xs text-gray-500">{subcat.items.length} items</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {subcat.items.map((item, itemIdx) => (
                        <a
                          key={itemIdx}
                          href="#"
                          className="px-4 py-2.5 bg-gray-50 hover:bg-gray-100 rounded-xl text-sm font-medium transition-all active:scale-95"
                        >
                          {item}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Featured */}
              <div className="mb-8">
                <h3 className="font-bold text-gray-900 text-xl mb-4 flex items-center">
                  <FaStar className="text-yellow-500 mr-2" />
                  Featured Collections
                </h3>
                <div className="space-y-3">
                  {categories[mobileCategory].featured.map((feature, idx) => (
                    <a
                      key={idx}
                      href="#"
                      className="flex items-center justify-between p-5 border border-gray-200 rounded-2xl hover:border-gray-300 hover:shadow-lg transition-all active:scale-[0.98]"
                    >
                      <div className="flex items-center">
                        <div className={`p-2 rounded-lg ${categories[mobileCategory].bgColor} mr-4`}>
                          <span className={categories[mobileCategory].color}>{feature.icon}</span>
                        </div>
                        <div>
                          <div className="font-bold text-gray-900">{feature.name}</div>
                          <div className="text-sm text-gray-600">Shop now</div>
                        </div>
                      </div>
                      <span className={`px-4 py-1.5 ${categories[mobileCategory].bgColor} ${categories[mobileCategory].color} text-sm font-bold rounded-full`}>
                        {feature.tag}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Bottom CTA */}
              <div className={`${categories[mobileCategory].bgColor} rounded-2xl p-6 text-center`}>
                <h4 className="font-bold text-gray-900 text-lg mb-2">
                  Can't find what you're looking for?
                </h4>
                <p className="text-gray-600 mb-4">Our team is here to help</p>
                <button className="px-6 py-3 bg-white text-gray-900 rounded-xl font-bold hover:shadow-lg transition-all shadow">
                  Contact Support
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Overlay for mobile menus */}
        {(isMobileMenuOpen || mobileCategory) && (
          <div
            className="fixed inset-0 top-[84px] bg-black/40 z-30 animate-fadeIn backdrop-blur-sm"
            onClick={() => {
              setIsMobileMenuOpen(false);
              setMobileCategory(null);
            }}
          />
        )}
      </div>

      {/* Add styles */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes slideUp {
          from {
            transform: translateY(20px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        
        @keyframes slideLeft {
          from {
            transform: translateX(20px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        
        .animate-slideUp {
          animation: slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        .animate-slideLeft {
          animation: slideLeft 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        
        /* Smooth transitions */
        * {
          transition: background-color 0.2s ease, transform 0.2s ease, opacity 0.2s ease;
        }
      `}</style>
    </>
  );
};

export default NavigationBar;
