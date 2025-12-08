import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  FaTshirt, FaBars, FaTimes, FaSearch, FaHeart,
  FaShoppingCart, FaUser, FaChevronDown, FaMapMarkerAlt,
  FaRegHeart, FaRegUser, FaSignOutAlt, FaBox, FaCog,
  FaHistory, FaTag, FaHome, FaQuestionCircle, FaShieldAlt
} from 'react-icons/fa';
import { Link, useNavigate, useLocation } from 'react-router';
import { useStore } from '../context/StoreContext';
import debounce from 'lodash/debounce';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState('New York');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showCityDropdown, setShowCityDropdown] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [searchSuggestions, setSearchSuggestions] = useState([]);

  const navigate = useNavigate();
  const location = useLocation();

  const {
    wishList,
    cart,
    isAuthenticated,
    user,
    logout,
    searchProducts
  } = useStore();

  const cityDropdownRef = useRef(null);
  const userDropdownRef = useRef(null);
  const searchInputRef = useRef(null);
  const mobileMenuRef = useRef(null);

  // Memoized data
  const cities = useMemo(() => [
    { name: 'New York', delivery: '1-2 days', code: 'NY' },
    { name: 'Los Angeles', delivery: '2-3 days', code: 'LA' },
    { name: 'Chicago', delivery: '1-2 days', code: 'CHI' },
    { name: 'Miami', delivery: '3-4 days', code: 'MIA' },
    { name: 'Houston', delivery: '2-3 days', code: 'HOU' },
    { name: 'Phoenix', delivery: '3-5 days', code: 'PHX' }
  ], []);

  const mobileNavItems = useMemo(() => [
    { id: 'home', label: 'Home', icon: <FaHome />, path: '/' },
    { id: 'wishlist', label: 'Wishlist', icon: <FaRegHeart />, path: '/wishlist' },
    { id: 'cart', label: 'Cart', icon: <FaShoppingCart />, path: '/cart' },
    { id: 'account', label: 'Account', icon: <FaRegUser />, path: '/account' }
  ], []);

  // Debounced search function
  const debouncedSearch = useCallback(
    debounce(async (query) => {
      if (query.length > 1) {
        const results = await searchProducts(query);
        setSearchSuggestions(results.slice(0, 5));
      } else {
        setSearchSuggestions([]);
      }
    }, 300),
    [searchProducts]
  );

  // Effects
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    const handleClickOutside = (event) => {
      if (cityDropdownRef.current && !cityDropdownRef.current.contains(event.target)) {
        setShowCityDropdown(false);
      }
      if (userDropdownRef.current && !userDropdownRef.current.contains(event.target)) {
        setShowUserDropdown(false);
      }
      if (searchInputRef.current && !searchInputRef.current.contains(event.target)) {
        setSearchSuggestions([]);
      }
    };

    const handleEscapeKey = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        setShowCityDropdown(false);
        setShowUserDropdown(false);
        setSearchSuggestions([]);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscapeKey);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscapeKey);
      debouncedSearch.cancel();
    };
  }, [debouncedSearch]);

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
    setShowUserDropdown(false);
  }, [location.pathname]);

  // Handle search input
  useEffect(() => {
    debouncedSearch(searchQuery);
  }, [searchQuery, debouncedSearch]);

  // Helper functions
  const getUserInitials = useCallback(() => {
    if (!user?.name) return 'U';
    return user.name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  }, [user]);

  const getGreeting = useCallback(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  }, []);

  const handleLogout = useCallback(() => {
    logout();
    setShowUserDropdown(false);
    navigate('/');
  }, [logout, navigate]);

  const handleSearchSubmit = useCallback((e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setSearchSuggestions([]);
      setIsSearchFocused(false);
    }
  }, [searchQuery, navigate]);

  const handleCitySelect = useCallback((city) => {
    setSelectedCity(city);
    setShowCityDropdown(false);
    // You could also update the city in the global store here
  }, []);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen(prev => !prev);
  }, []);

  // Render functions for better organization
  const renderLogo = () => (
    <Link
      to="/"
      className="logo flex items-center text-xl font-bold text-gray-900 hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 rounded-lg p-1"
      aria-label="StyleShift Home"
    >
      <div className="relative">
        <FaTshirt className="mr-2 text-primary text-2xl" />
        <div className="absolute -top-1 -right-1 w-2 h-2 bg-accent rounded-full animate-pulse"></div>
      </div>
      <span className="font-bold text-2xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
        StyleShift
      </span>
    </Link>
  );

  const renderCityDropdown = () => (
    <div className="hidden md:flex items-center relative" ref={cityDropdownRef}>
      <button
        onClick={() => setShowCityDropdown(!showCityDropdown)}
        className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors group focus:outline-none focus:ring-2 focus:ring-primary/50"
        aria-label="Select delivery city"
        aria-expanded={showCityDropdown}
      >
        <FaMapMarkerAlt className="text-primary text-sm" />
        <div className="text-left">
          <p className="text-xs text-gray-500">Deliver to</p>
          <div className="flex items-center space-x-1">
            <span className="font-semibold text-sm">{selectedCity}</span>
            <FaChevronDown className={`ml-1 text-gray-400 text-xs transition-transform duration-200 ${showCityDropdown ? 'rotate-180' : ''
              }`} />
          </div>
        </div>
      </button>

      {showCityDropdown && (
        <div className="absolute top-full left-0 mt-1 w-64 bg-white shadow-xl rounded-xl py-2 z-50 border border-gray-100 animate-fadeIn">
          <div className="px-4 py-2 border-b border-gray-100">
            <h3 className="font-semibold text-sm text-gray-700">Select your city</h3>
            <p className="text-xs text-gray-500 mt-1">Free delivery over $50</p>
          </div>
          <div className="max-h-60 overflow-y-auto">
            {cities.map(city => (
              <button
                key={city.code}
                onClick={() => handleCitySelect(city.name)}
                className={`w-full text-left px-4 py-3 hover:bg-primary/5 transition-colors flex justify-between items-center focus:outline-none focus:bg-primary/10 ${selectedCity === city.name ? 'bg-primary/10' : ''
                  }`}
                aria-label={`Select ${city.name}, delivery in ${city.delivery}`}
              >
                <div>
                  <span className={`font-medium ${selectedCity === city.name ? 'text-primary' : 'text-gray-800'
                    }`}>
                    {city.name}
                  </span>
                  <p className="text-xs text-gray-500 mt-0.5">{city.delivery} delivery</p>
                </div>
                {selectedCity === city.name && (
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderDesktopSearch = () => (
    <div className="hidden md:flex flex-1 max-w-xl mx-8" ref={searchInputRef}>
      <form onSubmit={handleSearchSubmit} className="relative w-full">
        <div className={`relative transition-all duration-300 ${isSearchFocused ? 'scale-[1.02]' : ''
          }`}>
          <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search for clothes, brands, or styles..."
            className="w-full pl-12 pr-10 py-2.5 border border-gray-200 rounded-full focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-300"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
            aria-label="Search products"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-10 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Clear search"
            >
              <FaTimes />
            </button>
          )}
          <button
            type="submit"
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-primary transition-colors"
            aria-label="Submit search"
          >
            <FaSearch />
          </button>
        </div>

        {/* Search Suggestions */}
        {searchSuggestions.length > 0 && (
          <div className="absolute top-full mt-1 w-full bg-white shadow-xl rounded-xl py-2 z-50 border border-gray-100 animate-fadeIn">
            {searchSuggestions.map((item, index) => (
              <button
                key={item.id}
                onClick={() => {
                  navigate(`/product/${item.id}`);
                  setSearchQuery('');
                  setSearchSuggestions([]);
                }}
                className="w-full text-left px-4 py-3 hover:bg-primary/5 transition-colors flex items-center focus:outline-none focus:bg-primary/10"
                aria-label={`View ${item.name}`}
              >
                <div className="w-8 h-8 bg-gray-100 rounded-lg mr-3 flex items-center justify-center">
                  <FaTshirt className="text-gray-400" />
                </div>
                <div>
                  <p className="font-medium text-gray-800">{item.name}</p>
                  <p className="text-xs text-gray-500">{item.category}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </form>
    </div>
  );

  const renderUserDropdown = () => (
    <div className="relative z-70" ref={userDropdownRef}>
      <button
        onClick={() => setShowUserDropdown(!showUserDropdown)}
        className="flex items-center space-x-2 p-2.5 rounded-lg hover:bg-gray-50 transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-primary/50"
        aria-label={isAuthenticated ? "Account menu" : "Login or create account"}
        aria-expanded={showUserDropdown}
      >
        {isAuthenticated ? (
          <>
            <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center text-white font-semibold text-sm ring-2 ring-white ring-offset-1">
              {getUserInitials()}
            </div>
            <div className="text-left hidden lg:block">
              <p className="text-xs text-gray-500">{getGreeting()}</p>
              <div className="flex items-center space-x-1">
                <span className="font-medium text-sm text-gray-800 truncate max-w-[100px]">
                  {user?.name?.split(' ')[0]}
                </span>
                <FaChevronDown className={`text-gray-400 text-xs transition-transform duration-200 ${showUserDropdown ? 'rotate-180' : ''
                  }`} />
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="relative">
              <FaUser className="text-xl text-gray-600 group-hover:text-primary transition-colors" />
              <div className="absolute -bottom-0.5 -right-0.5 w-1.5 h-1.5 bg-green-500 rounded-full border border-white"></div>
            </div>
            <div className="flex items-center space-x-1 hidden lg:flex">
              <span className="font-medium text-sm">Login</span>
              <FaChevronDown className={`text-gray-400 text-xs transition-transform duration-200 ${showUserDropdown ? 'rotate-180' : ''
                }`} />
            </div>
          </>
        )}
      </button>

      {showUserDropdown && (
        <div className="absolute right-0 top-full mt-1 w-56 bg-white shadow-xl rounded-xl py-2 z-50 border border-gray-100 animate-fadeIn">
          {isAuthenticated ? (
            <>
              <div className="px-4 py-3 border-b border-gray-100">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center text-white font-semibold ring-2 ring-primary/20">
                    {getUserInitials()}
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-gray-800 truncate">{user?.name}</p>
                    <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                  </div>
                </div>
              </div>

              <div className="py-1">
                {[
                  { path: '/profile', icon: <FaUser />, label: 'My Profile' },
                  { path: '/orders', icon: <FaBox />, label: 'My Orders' },
                  { path: '/wishlist', icon: <FaHeart />, label: `My Wishlist (${wishList.length})` },
                  { path: '/rentals', icon: <FaHistory />, label: 'My Rentals' },
                  { path: '/listings', icon: <FaTag />, label: 'My Listings' },
                  { path: '/settings', icon: <FaCog />, label: 'Settings' }
                ].map((item) => (
                  <button
                    key={item.path}
                    onClick={() => { navigate(item.path); setShowUserDropdown(false); }}
                    className="w-full text-left px-4 py-2.5 hover:bg-primary/5 transition-colors flex items-center text-gray-700 focus:outline-none focus:bg-primary/10"
                  >
                    <span className="mr-3 text-gray-500">{item.icon}</span>
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="border-t border-gray-100 my-1"></div>

              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2.5 hover:bg-red-50 transition-colors flex items-center text-red-600 focus:outline-none focus:bg-red-100"
              >
                <FaSignOutAlt className="mr-3" />
                Logout
              </button>
            </>
          ) : (
            <>
              <div className="px-4 py-3 border-b border-gray-100">
                <p className="font-medium text-gray-800">Welcome!</p>
                <p className="text-xs text-gray-500">Sign in to your account</p>
              </div>
              <div className="py-1">
                <button
                  onClick={() => { navigate('/login'); setShowUserDropdown(false); }}
                  className="w-full text-left px-4 py-2.5 hover:bg-primary/5 transition-colors text-gray-700 font-medium focus:outline-none focus:bg-primary/10"
                >
                  Sign In
                </button>
                <button
                  onClick={() => { navigate('/signup'); setShowUserDropdown(false); }}
                  className="w-full text-left px-4 py-2.5 hover:bg-primary/5 transition-colors text-primary font-medium focus:outline-none focus:bg-primary/10"
                >
                  Create Account
                </button>
              </div>
              <div className="border-t border-gray-100 my-1"></div>
              <div className="py-1">
                {[
                  { path: '/how-it-works', icon: <FaQuestionCircle />, label: 'How it Works' },
                  { path: '/help', icon: <FaShieldAlt />, label: 'Help & Support' }
                ].map((item) => (
                  <button
                    key={item.path}
                    onClick={() => { navigate(item.path); setShowUserDropdown(false); }}
                    className="w-full text-left px-4 py-2.5 hover:bg-primary/5 transition-colors text-gray-700 focus:outline-none focus:bg-primary/10"
                  >
                    <span className="mr-3 text-gray-500">{item.icon}</span>
                    {item.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );

  return (
    <>
      <header className={`sticky w-full top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white shadow-sm'
        }`}>
        <div className="container-custom mx-auto px-4">
          <div className="flex justify-between items-center py-3">
            {/* Left Section */}
            <div className="flex items-center space-x-6">
              {renderLogo()}
              {renderCityDropdown()}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-xl text-gray-700 p-2 rounded-lg hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/50"
              onClick={toggleMenu}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <FaTimes /> : <FaBars />}
            </button>

            {/* Middle Section - Search */}
            {renderDesktopSearch()}

            {/* Right Section - Icons */}
            <div className="hidden md:flex items-center space-x-1">
              <Link
                to="/wishlist"
                className="relative p-2.5 rounded-lg hover:bg-gray-50 transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-primary/50"
                aria-label={`Wishlist ${wishList.length > 0 ? `(${wishList.length} items)` : ''}`}
              >
                <FaHeart className="text-xl text-gray-600 group-hover:text-primary transition-colors" />
                {wishList.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-primary text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center shadow-sm animate-bounce">
                    {wishList.length > 9 ? '9+' : wishList.length}
                  </span>
                )}
              </Link>

              <Link
                to="/cart"
                className="relative p-2.5 rounded-lg hover:bg-gray-50 transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-primary/50"
                aria-label={`Shopping cart ${cart.length > 0 ? `(${cart.length} items)` : ''}`}
              >
                <FaShoppingCart className="text-xl text-gray-600 group-hover:text-primary transition-colors" />
                {cart.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-accent text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center shadow-sm animate-bounce">
                    {cart.length > 9 ? '9+' : cart.length}
                  </span>
                )}
              </Link>

              {renderUserDropdown()}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black/50 z-40 animate-fadeIn backdrop-blur-sm"
            onClick={() => setIsMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Menu Panel */}
          <div
            ref={mobileMenuRef}
            className="fixed right-0 top-0 h-full w-full max-w-sm bg-white z-50 animate-slideIn overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <div className="p-6">
              {/* Header */}
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-xl font-bold text-gray-900">Menu</h2>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="text-gray-500 p-2 rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/50"
                  aria-label="Close menu"
                >
                  <FaTimes className="text-xl" />
                </button>
              </div>

              {/* User Info */}
              {isAuthenticated && (
                <div className="mb-6 p-4 bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center text-white font-semibold text-lg mr-4 ring-2 ring-primary/20">
                      {getUserInitials()}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-gray-900 truncate">{user?.name}</h3>
                      <p className="text-sm text-gray-600 truncate">{user?.email}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Mobile Search */}
              <form onSubmit={handleSearchSubmit} className="mb-6">
                <div className="relative">
                  <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    className="w-full pl-12 pr-10 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    ref={searchInputRef}
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      aria-label="Clear search"
                    >
                      <FaTimes />
                    </button>
                  )}
                </div>
              </form>

              {/* Mobile Navigation */}
              <nav className="mb-8">
                <ul className="space-y-2">
                  {isAuthenticated ? (
                    <>
                      {[
                        { path: '/profile', icon: <FaUser />, label: 'My Profile' },
                        { path: '/orders', icon: <FaBox />, label: 'My Orders' },
                        { path: '/wishlist', icon: <FaHeart />, label: `Wishlist (${wishList.length})` },
                        { path: '/rentals', icon: <FaHistory />, label: 'My Rentals' },
                        { path: '/listings', icon: <FaTag />, label: 'My Listings' },
                        { path: '/settings', icon: <FaCog />, label: 'Settings' }
                      ].map((item) => (
                        <li key={item.path}>
                          <Link
                            to={item.path}
                            className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl font-medium text-gray-700 transition-colors"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            <div className="flex items-center">
                              <span className="mr-3 text-gray-500">{item.icon}</span>
                              {item.label}
                            </div>
                            <FaChevronDown className="text-gray-400 text-xs rotate-270" />
                          </Link>
                        </li>
                      ))}
                    </>
                  ) : (
                    <li>
                      <Link
                        to="/login"
                        className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl font-medium text-gray-700 transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <div className="flex items-center">
                          <FaUser className="mr-3 text-gray-500" />
                          Sign In / Create Account
                        </div>
                        <FaChevronDown className="text-gray-400 text-xs" />
                      </Link>
                    </li>
                  )}

                  <li>
                    <Link
                      to="/how-it-works"
                      className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl font-medium text-gray-700 transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <div className="flex items-center">
                        <FaQuestionCircle className="mr-3 text-gray-500" />
                        How it Works
                      </div>
                      <FaChevronDown className="text-gray-400 text-xs" />
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/help"
                      className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl font-medium text-gray-700 transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <div className="flex items-center">
                        <FaShieldAlt className="mr-3 text-gray-500" />
                        Help & Support
                      </div>
                      <FaChevronDown className="text-gray-400 text-xs" />
                    </Link>
                  </li>
                </ul>
              </nav>

              {/* Quick Stats */}
              {isAuthenticated && (
                <div className="mb-8">
                  <h4 className="font-medium text-gray-700 mb-4">Your Stats</h4>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="text-center p-3 bg-gradient-to-b from-primary/5 to-transparent rounded-xl">
                      <p className="text-2xl font-bold text-primary">{wishList.length}</p>
                      <p className="text-xs text-gray-600 mt-1">Wishlist</p>
                    </div>
                    <div className="text-center p-3 bg-gradient-to-b from-accent/5 to-transparent rounded-xl">
                      <p className="text-2xl font-bold text-accent">{cart.length}</p>
                      <p className="text-xs text-gray-600 mt-1">Cart</p>
                    </div>
                    <div className="text-center p-3 bg-gradient-to-b from-green-500/5 to-transparent rounded-xl">
                      <p className="text-2xl font-bold text-green-500">{user?.orders || 0}</p>
                      <p className="text-xs text-gray-600 mt-1">Orders</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="space-y-3">
                {!isAuthenticated ? (
                  <>
                    <button
                      onClick={() => { navigate('/login'); setIsMenuOpen(false); }}
                      className="w-full py-3.5 bg-gradient-to-r from-primary to-accent text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                    >
                      Sign In
                    </button>
                    <button
                      onClick={() => { navigate('/signup'); setIsMenuOpen(false); }}
                      className="w-full py-3.5 border-2 border-primary text-primary rounded-xl font-semibold hover:bg-primary/5 transition-colors focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      Create Account
                    </button>
                  </>
                ) : (
                  <button
                    onClick={handleLogout}
                    className="w-full py-3.5 border-2 border-red-500 text-red-500 rounded-xl font-semibold hover:bg-red-50 transition-colors flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-red-500"
                  >
                    <FaSignOutAlt className="mr-2" />
                    Logout
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-100 py-2 px-4 flex justify-around items-center z-40 shadow-lg">
        {mobileNavItems.map((item) => (
          <Link
            key={item.id}
            to={item.path}
            className="flex flex-col items-center p-2 rounded-lg transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-primary/50"
            aria-label={item.label}
            aria-current={location.pathname === item.path ? 'page' : undefined}
          >
            <div className="relative">
              {item.icon}
              {item.id === 'wishlist' && wishList.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-[8px] rounded-full w-3 h-3 flex items-center justify-center animate-pulse">
                  {wishList.length > 9 ? '9+' : wishList.length}
                </span>
              )}
              {item.id === 'cart' && cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-white text-[8px] rounded-full w-3 h-3 flex items-center justify-center animate-pulse">
                  {cart.length > 9 ? '9+' : cart.length}
                </span>
              )}
            </div>
            <span className="text-xs mt-1 font-medium text-gray-600 group-focus:text-primary">
              {item.label}
            </span>
            {location.pathname === item.path && (
              <div className="w-6 h-0.5 bg-primary rounded-full mt-1 animate-grow"></div>
            )}
          </Link>
        ))}
      </nav>

      {/* Add these animations to your CSS */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        
        @keyframes grow {
          from { width: 0; }
          to { width: 24px; }
        }
        
        @keyframes bounce {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        
        .animate-slideIn {
          animation: slideIn 0.3s ease-out;
        }
        
        .animate-grow {
          animation: grow 0.3s ease-out;
        }
        
        .animate-bounce {
          animation: bounce 0.5s ease-in-out;
        }
        
        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        
        .rotate-270 {
          transform: rotate(-90deg);
        }
        
        /* Focus styles for better accessibility */
        *:focus {
          outline: 2px solid transparent;
        }
        
        /* Custom scrollbar for dropdowns */
        ::-webkit-scrollbar {
          width: 6px;
        }
        
        ::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 3px;
        }
        
        ::-webkit-scrollbar-thumb {
          background: #888;
          border-radius: 3px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: #555;
        }
      `}</style>
    </>
  );
};

export default Header;
