import { useState } from "react";
import {
  FaHeart,
  FaStar,
  FaShoppingBag,
  FaTshirt,
  FaFire,
  FaSeedling,
  FaEye,
  FaShippingFast,
  FaCalendar,
  FaCheckCircle
} from 'react-icons/fa';
import { useStore } from "../context/StoreContext";

export default function ProductCard({ product }) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const { addToCart, addInWishList, removeInWishList } = useStore();

  const toggleWishlist = (e) => {
    e.stopPropagation(); // Prevent triggering parent click events
    isWishlisted ? removeInWishList(product.id) : addInWishList(product.id)
    setIsWishlisted(!isWishlisted);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    const item = {
      ...product,
      quantity: 1
    }
    addToCart(item);
  };

  const handleRentNow = (e) => {
    e.stopPropagation();
    // Handle rent now action
    console.log('Renting product:', product.id);
  };

  const handleQuickView = (e) => {
    e.stopPropagation();
    // Handle quick view action
    console.log('Quick view product:', product.id);
  };

  const savingsPercentage = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <div
      className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden cursor-pointer"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onClick={() => console.log('Navigate to product:', product.id)}
    >
      {/* Image Section */}
      <div className="relative overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Badges - Top Left */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.featured && (
            <span className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center shadow-lg">
              <FaFire className="mr-1.5" /> Featured
            </span>
          )}
          {product.sustainable && (
            <span className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center shadow-lg">
              <FaSeedling className="mr-1.5" /> Eco-Friendly
            </span>
          )}
          <span className="bg-gradient-to-r from-red-500 to-pink-600 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg">
            {savingsPercentage}% OFF
          </span>
        </div>

        {/* Action Buttons - Top Right */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {/* Wishlist Button - Separate from quick view */}
          <button
            onClick={toggleWishlist}
            className={`w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-sm transition-all transform ${isWishlisted
              ? 'bg-red-500 text-white scale-110'
              : 'bg-white/90 text-gray-600 hover:bg-white hover:scale-110'
              }`}
            title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          >
            <FaHeart className={isWishlisted ? 'fill-current' : ''} />
          </button>

          {/* Quick View Button - Always visible, no hover required */}
          <button
            onClick={handleQuickView}
            className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-600 hover:bg-white hover:scale-110 hover:text-primary transition-all"
            title="Quick view"
          >
            <FaEye />
          </button>
        </div>

        {/* Quick Stats Overlay - Bottom of Image */}
        {isHovering && (
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-white">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center">
                <FaCalendar className="mr-2" />
                <span>Min: {product.minRentalDays || 1} day</span>
              </div>
              <div className="flex items-center">
                <FaCheckCircle className="mr-2" />
                <span>Insured</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-5">
        {/* Brand and Category */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center">
            <span className="text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
              {product.brand}
            </span>
          </div>
          <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1.5 rounded-full">
            {product.category}
          </span>
        </div>

        {/* Product Name */}
        <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 h-12 leading-tight">
          {product.name}
        </h3>

        {/* Rating and Reviews */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  className={`text-sm ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                />
              ))}
            </div>
            <span className="ml-2 text-sm font-medium text-gray-700">
              {product.rating}
            </span>
            <span className="ml-1 text-sm text-gray-500">
              ({product.reviewCount})
            </span>
          </div>
          <span className="text-xs text-gray-500">
            {product.condition || 'Excellent'}
          </span>
        </div>

        {/* Price Section */}
        <div className="mb-5 bg-gray-50 p-4 rounded-xl">
          <div className="flex items-end justify-between mb-2">
            <div>
              <div className="text-2xl font-bold text-gray-900">₹{product.price}</div>
              <div className="text-sm text-gray-500 line-through">₹{product.originalPrice}</div>
            </div>
            <div className="text-right">
              <div className="text-sm font-semibold text-gray-900">₹{product.dailyRate}/day</div>
              <div className="text-xs text-gray-500">Daily rate</div>
            </div>
          </div>
          <div className="flex items-center justify-between text-sm text-gray-600">
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: product.color.toLowerCase() }} />
              {product.color}
            </div>
            <div className="flex items-center">
              <FaTshirt className="mr-2" />
              {product.size.join(', ')}
            </div>
          </div>
        </div>

        {/* Security Deposit & Delivery */}
        <div className="flex items-center justify-between mb-5 text-sm">
          <div className="flex items-center text-gray-600">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
            Security: ₹{product.securityDeposit}
          </div>
          <div className="flex items-center text-gray-600">
            <FaShippingFast className="mr-2" />
            {product.deliveryTime}
          </div>
        </div>

        {/* Lister Info - Compact */}
        <div className="flex items-center mb-5 pb-4 border-b border-gray-100">
          <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center text-white text-xs font-bold mr-3">
            {product.lister.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="flex-1">
            <div className="text-xs font-medium text-gray-900">{product.lister.name}</div>
            <div className="flex items-center text-xs text-gray-500">
              <FaStar className="text-yellow-400 mr-1" />
              {product.lister.rating}
              {product.lister.verified && (
                <span className="ml-2 inline-flex items-center text-green-600">
                  <FaCheckCircle className="mr-1" /> Verified
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={handleRentNow}
            className="flex-1 bg-gradient-to-r from-primary to-accent text-white py-3.5 rounded-xl font-bold hover:shadow-lg hover:shadow-primary/25 transition-all duration-300"
          >
            Rent Now
          </button>
          <button
            onClick={handleAddToCart}
            className="w-12 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 hover:text-primary transition-colors duration-300 flex items-center justify-center"
            title="Add to cart"
          >
            <FaShoppingBag />
          </button>
        </div>
      </div>

      {/* Savings Badge - Corner */}
      <div className="absolute top-0 right-0">
        <div className="bg-gradient-to-r from-red-500 to-pink-600 text-white px-4 py-1 rounded-bl-xl rounded-tr-xl text-sm font-bold">
          Save ₹{product.originalPrice - product.price}
        </div>
      </div>
    </div>
  );
}
