import { useState, useEffect, useMemo } from 'react';
import {
  FaShoppingCart, FaTrash, FaHeart, FaShareAlt,
  FaTag, FaShieldAlt, FaTruck, FaUndo, FaLock,
  FaPlus, FaMinus, FaClock, FaCalendarAlt,
  FaCreditCard, FaPaypal, FaApple, FaGoogle,
  FaCheckCircle, FaTimesCircle, FaExclamationTriangle,
  FaStore, FaBox, FaGift, FaPercentage
} from 'react-icons/fa';
import { Link, useNavigate } from 'react-router';
import { useStore } from '../context/StoreContext';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { mockProducts } from '../assets/mockData';


const CartPage = () => {
  const {
    cart,
    wishList,
    updateCartItem,
    removeFromCart,
    moveToWishlist,
    user,
    clearCart
  } = useStore();

  const navigate = useNavigate();
  const [selectedItems, setSelectedItems] = useState([]);
  const [shippingMethod, setShippingMethod] = useState('standard');
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [rentalDates, setRentalDates] = useState({});
  const [deliveryInstructions, setDeliveryInstructions] = useState('');
  const [giftWrap, setGiftWrap] = useState(false);
  const [insurance, setInsurance] = useState(false);


  // Initialize rental dates for rental items
  useEffect(() => {
    const initialDates = {};
    cart.forEach(item => {
      if (item.type === 'rental') {
        initialDates[item.id] = {
          start: new Date(),
          end: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days from now
        };
      }
    });
    setRentalDates(initialDates);
  }, [cart]);

  // Calculate cart totals
  const cartSummary = useMemo(() => {
    const subtotal = cart.reduce((sum, item) => {
      let itemTotal = item.price * item.quantity;

      // Calculate rental price if it's a rental
      if (item.type === 'rental' && rentalDates[item.id]) {
        const days = Math.ceil(
          (rentalDates[item.id].end - rentalDates[item.id].start) /
          (1000 * 60 * 60 * 24)
        );
        itemTotal = item.price * days * item.quantity;
      }

      return sum + itemTotal;
    }, 0);

    const shippingCost = shippingMethod === 'express' ? 12.99 :
      shippingMethod === 'next-day' ? 24.99 : 0;

    const giftWrapCost = giftWrap ? 5.99 : 0;
    const insuranceCost = insurance ? subtotal * 0.05 : 0; // 5% insurance

    let discount = 0;
    if (appliedCoupon) {
      if (appliedCoupon.type === 'percentage') {
        discount = subtotal * (appliedCoupon.value / 100);
      } else {
        discount = appliedCoupon.value;
      }
      discount = Math.min(discount, appliedCoupon.maxDiscount || Infinity);
    }

    const tax = (subtotal + shippingCost + giftWrapCost + insuranceCost - discount) * 0.08; // 8% tax
    const total = subtotal + shippingCost + giftWrapCost + insuranceCost + tax - discount;

    return {
      subtotal,
      shippingCost,
      giftWrapCost,
      insuranceCost,
      discount,
      tax,
      total,
      itemCount: cart.reduce((sum, item) => sum + item.quantity, 0)
    };
  }, [cart, shippingMethod, rentalDates, appliedCoupon, giftWrap, insurance]);

  // Available shipping methods
  const shippingMethods = [
    { id: 'free', name: 'Free Shipping', price: 0, days: '5-7 business days', icon: <FaTruck /> },
    { id: 'standard', name: 'Standard Shipping', price: 4.99, days: '3-5 business days', icon: <FaTruck /> },
    { id: 'express', name: 'Express Shipping', price: 12.99, days: '1-2 business days', icon: <FaClock /> },
    { id: 'next-day', name: 'Next Day Delivery', price: 24.99, days: 'Next business day', icon: <FaCalendarAlt /> }
  ];

  // Available coupons
  const availableCoupons = [
    { code: 'WELCOME10', description: '10% off first order', type: 'percentage', value: 10, minPurchase: 50 },
    { code: 'STYLESHIFT20', description: '$20 off orders over $150', type: 'fixed', value: 20, minPurchase: 150 },
    { code: 'RENTAL15', description: '15% off rentals', type: 'percentage', value: 15, category: 'rental' },
    { code: 'FREESHIP', description: 'Free shipping', type: 'freeShipping' }
  ];

  // Payment methods
  const paymentMethods = [
    { id: 'credit-card', name: 'Credit Card', icon: <FaCreditCard />, color: 'text-blue-600' },
    { id: 'paypal', name: 'PayPal', icon: <FaPaypal />, color: 'text-blue-500' },
    { id: 'apple-pay', name: 'Apple Pay', icon: <FaApple />, color: 'text-gray-900' },
    { id: 'google-pay', name: 'Google Pay', icon: <FaGoogle />, color: 'text-green-600' }
  ];

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    updateCartItem(itemId, { quantity: newQuantity });
  };

  const handleRemoveItem = (itemId) => {
    removeFromCart(itemId);
    setSelectedItems(prev => prev.filter(id => id !== itemId));
  };

  const handleMoveToWishlist = (item) => {
    moveToWishlist(item);
    removeFromCart(item.id);
  };

  const handleSelectAll = () => {
    if (selectedItems.length === cart.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(cart.map(item => item.id));
    }
  };

  const handleSelectItem = (itemId) => {
    setSelectedItems(prev =>
      prev.includes(itemId)
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleApplyCoupon = () => {
    if (!couponCode.trim()) return;

    const coupon = availableCoupons.find(c =>
      c.code.toLowerCase() === couponCode.toLowerCase().trim()
    );

    if (coupon) {
      // Check if minimum purchase requirement is met
      if (coupon.minPurchase && cartSummary.subtotal < coupon.minPurchase) {
        alert(`Minimum purchase of $${coupon.minPurchase} required for this coupon`);
        return;
      }

      setAppliedCoupon(coupon);
      alert(`Coupon "${coupon.code}" applied successfully!`);
    } else {
      alert('Invalid coupon code');
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode('');
  };

  const handleCheckout = async () => {
    if (selectedItems.length === 0) {
      alert('Please select items to checkout');
      return;
    }

    setIsLoading(true);
    try {
      // Here you would typically integrate with your payment processor
      // For now, we'll simulate a successful checkout
      setTimeout(() => {
        setIsLoading(false);
        navigate('/checkout/success');
        // Remove selected items from cart
        selectedItems.forEach(itemId => removeFromCart(itemId));
        clearCart();
      }, 1500);
    } catch (error) {
      setIsLoading(false);
      alert('Checkout failed. Please try again.');
    }
  };

  const handleRentalDateChange = (itemId, type, date) => {
    setRentalDates(prev => ({
      ...prev,
      [itemId]: {
        ...prev[itemId],
        [type]: date
      }
    }));
  };

  const calculateRentalDays = (itemId) => {
    if (!rentalDates[itemId]) return 0;
    const days = Math.ceil(
      (rentalDates[itemId].end - rentalDates[itemId].start) /
      (1000 * 60 * 60 * 24)
    );
    return Math.max(1, days);
  };

  const isRentalValid = (itemId) => {
    if (!rentalDates[itemId]) return true;
    return rentalDates[itemId].end > rentalDates[itemId].start;
  };

  // Get frequently bought together items
  const frequentlyBoughtTogether = useMemo(() => {
    // Mock data - in real app, this would come from your backend
    return [
      { id: '101', name: 'Casual Sneakers', price: 89.99, image: '👟' },
      { id: '102', name: 'Designer Socks', price: 24.99, image: '🧦' },
      { id: '103', name: 'Leather Belt', price: 45.99, image: '🧵' }
    ];
  }, []);

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          {/* Empty Cart State */}
          <div className="bg-white rounded-2xl p-8 md:p-12 text-center shadow-sm border border-gray-200">
            <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full flex items-center justify-center">
              <FaShoppingCart className="text-4xl text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h1>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Looks like you haven't added any items to your cart yet. Start shopping to discover amazing fashion pieces!
            </p>

            <div className="space-y-4 max-w-sm mx-auto">
              <Link
                to="/"
                className="block w-full py-3.5 bg-gradient-to-r from-primary to-accent text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
              >
                Start Shopping
              </Link>

              {wishList.length > 0 && (
                <Link
                  to="/wishlist"
                  className="block w-full py-3.5 border-2 border-primary text-primary rounded-xl font-semibold hover:bg-primary/5 transition-colors"
                >
                  View Wishlist ({wishList.length} items)
                </Link>
              )}
            </div>

            {/* Recently Viewed */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Continue Shopping</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {mockProducts.map((item) => (
                  <div key={item.id} className="group cursor-pointer">
                    <div className="aspect-square bg-gray-100 rounded-lg mb-2 overflow-hidden">
                      <img src={item.images[0]} className="w-full h-full flex items-center justify-center text-2xl" />
                    </div>
                    <p className="text-sm font-medium text-gray-900 group-hover:text-primary transition-colors">
                      {item.name}
                    </p>
                    <p className="text-sm text-gray-600">&#8377;{item.price}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
          <div className="flex items-center text-gray-600 mt-2">
            <FaShoppingCart className="mr-2" />
            <span>{cartSummary.itemCount} {cartSummary.itemCount === 1 ? 'item' : 'items'}</span>
            <span className="mx-2">•</span>
            <span className="font-semibold text-primary">${cartSummary.subtotal.toFixed(2)}</span>
          </div>
        </div>

        <div className="lg:grid lg:grid-cols-3 lg:gap-8">
          {/* Left Column - Cart Items */}
          <div className="lg:col-span-2">
            {/* Cart Actions */}
            <div className="bg-white rounded-xl p-4 mb-4 shadow-sm border border-gray-200">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="select-all"
                    checked={selectedItems.length === cart.length}
                    onChange={handleSelectAll}
                    className="h-5 w-5 text-primary rounded focus:ring-primary"
                  />
                  <label htmlFor="select-all" className="ml-2 font-medium text-gray-900">
                    Select all ({cart.length} items)
                  </label>
                </div>

                <div className="flex items-center space-x-4">
                  {selectedItems.length > 0 && (
                    <button
                      onClick={() => {
                        selectedItems.forEach(handleRemoveItem);
                        setSelectedItems([]);
                      }}
                      className="flex items-center text-red-600 hover:text-red-700 transition-colors"
                    >
                      <FaTrash className="mr-1" />
                      Remove Selected
                    </button>
                  )}

                  <button
                    onClick={() => {
                      if (selectedItems.length === 0) {
                        alert('Please select items to move');
                        return;
                      }
                      selectedItems.forEach(itemId => {
                        const item = cart.find(i => i.id === itemId);
                        if (item) handleMoveToWishlist(item);
                      });
                      setSelectedItems([]);
                    }}
                    className="flex items-center text-primary hover:text-primary/80 transition-colors"
                  >
                    <FaHeart className="mr-1" />
                    Move to Wishlist
                  </button>
                </div>
              </div>
            </div>

            {/* Cart Items List */}
            <div className="space-y-4">
              {cart.map((item) => {
                const isSelected = selectedItems.includes(item.id);
                const rentalDays = calculateRentalDays(item.id);
                const isValidRental = isRentalValid(item.id);

                return (
                  <div
                    key={item.id}
                    className={`bg-white rounded-xl p-4 shadow-sm border transition-all duration-300 ${isSelected
                      ? 'border-primary border-2'
                      : 'border-gray-200 hover:border-gray-300'
                      }`}
                  >
                    <div className="flex">
                      {/* Checkbox */}
                      <div className="flex items-start mr-4">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleSelectItem(item.id)}
                          className="h-5 w-5 text-primary rounded focus:ring-primary mt-1"
                        />
                      </div>

                      {/* Product Image */}
                      <div className="w-24 h-24 md:w-32 md:h-32 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0 mr-4">
                        <div className="w-full h-full flex items-center justify-center text-3xl">
                          {item.image || '👕'}
                        </div>
                        {item.type === 'rental' && (
                          <div className="absolute -top-1 -right-1 bg-accent text-white text-xs px-2 py-1 rounded">
                            Rent
                          </div>
                        )}
                      </div>

                      {/* Product Details */}
                      <div className="flex-1">
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between">
                          <div className="flex-1">
                            <div className="flex items-start justify-between">
                              <div>
                                <h3 className="font-semibold text-gray-900 hover:text-primary transition-colors">
                                  <Link to={`/product/${item.id}`}>
                                    {item.name}
                                  </Link>
                                </h3>
                                <p className="text-sm text-gray-600 mt-1">{item.brand}</p>
                                <p className="text-sm text-gray-600">Size: {item.size} • Color: {item.color}</p>
                              </div>

                              {/* Desktop Price */}
                              <div className="hidden md:block text-right">
                                <p className="text-lg font-bold text-gray-900">
                                  {item.type === 'rental' ? (
                                    <>
                                      ${(item.rentalPrice * rentalDays).toFixed(2)}
                                      <span className="text-sm font-normal text-gray-600 ml-1">
                                        for {rentalDays} {rentalDays === 1 ? 'day' : 'days'}
                                      </span>
                                    </>
                                  ) : (
                                    `$${(item.price * item.quantity).toFixed(2)}`
                                  )}
                                </p>
                                {item.type === 'rental' ? (
                                  <p className="text-sm text-gray-600">${item.rentalPrice}/day</p>
                                ) : (
                                  <p className="text-sm text-gray-600">${item.price} each</p>
                                )}
                              </div>
                            </div>

                            {/* Rental Date Picker */}
                            {item.type === 'rental' && rentalDates[item.id] && (
                              <div className="mt-4 p-3 bg-primary/5 rounded-lg">
                                <div className="flex flex-col md:flex-row md:items-center gap-4">
                                  <div className="flex-1">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                      Rental Period
                                    </label>
                                    <div className="flex flex-col sm:flex-row gap-2">
                                      <div className="flex-1">
                                        <DatePicker
                                          selected={rentalDates[item.id].start}
                                          onChange={(date) => handleRentalDateChange(item.id, 'start', date)}
                                          minDate={new Date()}
                                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                                          placeholderText="Start date"
                                        />
                                      </div>
                                      <div className="flex-1">
                                        <DatePicker
                                          selected={rentalDates[item.id].end}
                                          onChange={(date) => handleRentalDateChange(item.id, 'end', date)}
                                          minDate={rentalDates[item.id].start}
                                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                                          placeholderText="End date"
                                        />
                                      </div>
                                    </div>
                                    {!isValidRental && (
                                      <p className="text-red-600 text-xs mt-1">
                                        End date must be after start date
                                      </p>
                                    )}
                                  </div>
                                  <div className="text-right">
                                    <p className="text-sm font-semibold text-gray-900">
                                      {rentalDays} {rentalDays === 1 ? 'day' : 'days'}
                                    </p>
                                    <p className="text-xs text-gray-600">Total: ${(item.rentalPrice * rentalDays).toFixed(2)}</p>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Mobile Price and Actions */}
                        <div className="mt-4 flex items-center justify-between md:hidden">
                          <div className="text-left">
                            <p className="text-lg font-bold text-gray-900">
                              {item.type === 'rental' ? (
                                <>
                                  ${(item.rentalPrice * rentalDays).toFixed(2)}
                                  <span className="text-sm font-normal text-gray-600 ml-1">
                                    for {rentalDays} days
                                  </span>
                                </>
                              ) : (
                                `$${(item.price * item.quantity).toFixed(2)}`
                              )}
                            </p>
                          </div>
                        </div>

                        {/* Actions and Quantity */}
                        <div className="mt-4 flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            {/* Quantity Selector */}
                            <div className="flex items-center border border-gray-300 rounded-lg">
                              <button
                                onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                                className="px-3 py-1.5 hover:bg-gray-100 transition-colors"
                                disabled={item.quantity <= 1}
                              >
                                <FaMinus className="text-gray-600" />
                              </button>
                              <span className="px-4 py-1.5 font-medium">{item.quantity}</span>
                              <button
                                onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                                className="px-3 py-1.5 hover:bg-gray-100 transition-colors"
                              >
                                <FaPlus className="text-gray-600" />
                              </button>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex items-center space-x-3">
                              <button
                                onClick={() => handleMoveToWishlist(item)}
                                className="p-2 text-gray-400 hover:text-primary transition-colors"
                                title="Move to wishlist"
                              >
                                <FaHeart />
                              </button>
                              <button
                                onClick={() => handleRemoveItem(item.id)}
                                className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                                title="Remove item"
                              >
                                <FaTrash />
                              </button>
                              <button
                                className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                                title="Share"
                              >
                                <FaShareAlt />
                              </button>
                            </div>
                          </div>

                          {/* Stock Status */}
                          <div className="flex items-center">
                            {item.inStock ? (
                              <div className="flex items-center text-green-600">
                                <FaCheckCircle className="mr-1" />
                                <span className="text-sm">In Stock</span>
                              </div>
                            ) : (
                              <div className="flex items-center text-amber-600">
                                <FaExclamationTriangle className="mr-1" />
                                <span className="text-sm">Low Stock</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Security Badges */}
            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-xl border border-gray-200 text-center">
                <FaLock className="text-green-600 text-xl mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-900">Secure Checkout</p>
              </div>
              <div className="bg-white p-4 rounded-xl border border-gray-200 text-center">
                <FaShieldAlt className="text-blue-600 text-xl mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-900">Buyer Protection</p>
              </div>
              <div className="bg-white p-4 rounded-xl border border-gray-200 text-center">
                <FaUndo className="text-purple-600 text-xl mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-900">Easy Returns</p>
              </div>
              <div className="bg-white p-4 rounded-xl border border-gray-200 text-center">
                <FaStore className="text-orange-600 text-xl mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-900">Authentic Products</p>
              </div>
            </div>

            {/* Frequently Bought Together */}
            <div className="mt-8 bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Frequently bought together</h3>
              <div className="space-y-4">
                {frequentlyBoughtTogether.map((product) => (
                  <div key={product.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                    <div className="flex items-center">
                      <input type="checkbox" className="h-5 w-5 text-primary rounded mr-3" />
                      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-xl mr-3">
                        {product.image}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{product.name}</p>
                        <p className="text-sm text-gray-600">${product.price}</p>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors text-sm">
                      Add to Cart
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1 mt-8 lg:mt-0">
            <div className="sticky top-24">
              {/* Order Summary */}
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h3>

                {/* Summary Items */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal ({cartSummary.itemCount} items)</span>
                    <span className="font-medium">${cartSummary.subtotal.toFixed(2)}</span>
                  </div>

                  {/* Shipping */}
                  <div className="pt-3 border-t border-gray-200">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">Shipping</span>
                      <span className="font-medium">
                        {cartSummary.shippingCost === 0 ? 'FREE' : `$${cartSummary.shippingCost.toFixed(2)}`}
                      </span>
                    </div>

                    {/* Shipping Options */}
                    <div className="space-y-2 mt-3">
                      {shippingMethods.map((method) => (
                        <label
                          key={method.id}
                          className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-all ${shippingMethod === method.id
                            ? 'border-primary bg-primary/5'
                            : 'border-gray-200 hover:border-gray-300'
                            }`}
                        >
                          <div className="flex items-center">
                            <input
                              type="radio"
                              name="shipping"
                              value={method.id}
                              checked={shippingMethod === method.id}
                              onChange={(e) => setShippingMethod(e.target.value)}
                              className="h-4 w-4 text-primary"
                            />
                            <div className="ml-3">
                              <div className="flex items-center">
                                <span className={`mr-2 ${shippingMethod === method.id ? 'text-primary' : 'text-gray-500'}`}>
                                  {method.icon}
                                </span>
                                <span className="font-medium">{method.name}</span>
                              </div>
                              <p className="text-sm text-gray-600">{method.days}</p>
                            </div>
                          </div>
                          <span className="font-semibold">
                            {method.price === 0 ? 'FREE' : `$${method.price.toFixed(2)}`}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Additional Services */}
                  <div className="pt-3 border-t border-gray-200 space-y-3">
                    <label className="flex items-center justify-between cursor-pointer">
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          checked={giftWrap}
                          onChange={(e) => setGiftWrap(e.target.checked)}
                          className="h-4 w-4 text-primary rounded"
                        />
                        <div className="ml-3">
                          <span className="font-medium">Gift Wrap</span>
                          <p className="text-sm text-gray-600">Premium packaging + $5.99</p>
                        </div>
                      </div>
                      <span className="font-semibold">$5.99</span>
                    </label>

                    <label className="flex items-center justify-between cursor-pointer">
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          checked={insurance}
                          onChange={(e) => setInsurance(e.target.checked)}
                          className="h-4 w-4 text-primary rounded"
                        />
                        <div className="ml-3">
                          <span className="font-medium">Damage Insurance</span>
                          <p className="text-sm text-gray-600">5% of subtotal</p>
                        </div>
                      </div>
                      <span className="font-semibold">${cartSummary.insuranceCost.toFixed(2)}</span>
                    </label>
                  </div>

                  {/* Delivery Instructions */}
                  <div className="pt-3 border-t border-gray-200">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Delivery Instructions
                    </label>
                    <textarea
                      value={deliveryInstructions}
                      onChange={(e) => setDeliveryInstructions(e.target.value)}
                      placeholder="Add special delivery instructions..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      rows="2"
                    />
                  </div>

                  {/* Coupon Code */}
                  <div className="pt-3 border-t border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-600">Coupon Code</span>
                      {appliedCoupon && (
                        <span className="text-green-600 font-medium flex items-center">
                          <FaCheckCircle className="mr-1" />
                          Applied!
                        </span>
                      )}
                    </div>

                    {appliedCoupon ? (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3 flex justify-between items-center">
                        <div>
                          <p className="font-medium text-green-800">{appliedCoupon.code}</p>
                          <p className="text-sm text-green-600">{appliedCoupon.description}</p>
                        </div>
                        <button
                          onClick={handleRemoveCoupon}
                          className="text-red-600 hover:text-red-700"
                        >
                          <FaTimesCircle />
                        </button>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                          placeholder="Enter coupon code"
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                        <button
                          onClick={handleApplyCoupon}
                          className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors whitespace-nowrap"
                        >
                          Apply
                        </button>
                      </div>
                    )}

                    {/* Available Coupons */}
                    <div className="mt-3 space-y-2">
                      {availableCoupons.map((coupon) => (
                        <div
                          key={coupon.code}
                          className="flex items-center justify-between p-2 bg-gray-50 rounded-lg"
                        >
                          <div>
                            <p className="text-sm font-medium text-gray-900">{coupon.code}</p>
                            <p className="text-xs text-gray-600">{coupon.description}</p>
                          </div>
                          <button
                            onClick={() => {
                              setCouponCode(coupon.code);
                              handleApplyCoupon();
                            }}
                            className="text-primary hover:text-primary/80 text-sm font-medium"
                          >
                            Apply
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tax */}
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tax (8%)</span>
                    <span className="font-medium">${cartSummary.tax.toFixed(2)}</span>
                  </div>

                  {/* Discount */}
                  {appliedCoupon && cartSummary.discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount ({appliedCoupon.code})</span>
                      <span className="font-bold">-${cartSummary.discount.toFixed(2)}</span>
                    </div>
                  )}

                  {/* Total */}
                  <div className="pt-4 border-t border-gray-200 flex justify-between">
                    <span className="text-lg font-bold text-gray-900">Total</span>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-gray-900">
                        ${cartSummary.total.toFixed(2)}
                      </div>
                      <p className="text-sm text-gray-600">
                        {cartSummary.shippingCost === 0 ? 'Free shipping' : 'Shipping included'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Checkout Button */}
                <button
                  onClick={handleCheckout}
                  disabled={isLoading || selectedItems.length === 0}
                  className={`w-full py-4 rounded-xl font-bold text-white transition-all duration-300 transform hover:-translate-y-0.5 ${isLoading || selectedItems.length === 0
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-primary to-accent hover:shadow-xl'
                    }`}
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Processing...
                    </span>
                  ) : (
                    `Proceed to Checkout (${selectedItems.length} items)`
                  )}
                </button>

                {/* Payment Methods */}
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-600 mb-3">We accept</p>
                  <div className="flex justify-center space-x-4">
                    {paymentMethods.map((method) => (
                      <div
                        key={method.id}
                        className={`p-2 rounded-lg ${method.color}`}
                        title={method.name}
                      >
                        {method.icon}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Security Notice */}
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center text-sm text-gray-600">
                    <FaLock className="mr-2 text-green-600" />
                    <span>Your payment is secure and encrypted</span>
                  </div>
                </div>
              </div>

              {/* Need Help */}
              <div className="mt-4 bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl p-4 border border-primary/20">
                <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                  <FaGift className="mr-2 text-primary" />
                  Need Help?
                </h4>
                <p className="text-sm text-gray-600 mb-3">
                  Have questions about your order or need assistance?
                </p>
                <div className="space-y-2">
                  <button className="w-full text-left p-2 hover:bg-white rounded-lg transition-colors text-sm">
                    📞 Contact Customer Support
                  </button>
                  <button className="w-full text-left p-2 hover:bg-white rounded-lg transition-colors text-sm">
                    ❓ View FAQs
                  </button>
                  <button className="w-full text-left p-2 hover:bg-white rounded-lg transition-colors text-sm">
                    📦 Return Policy
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Continue Shopping */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Continue Shopping</h3>
              <p className="text-gray-600">Discover more amazing products</p>
            </div>
            <div className="flex space-x-3">
              <Link
                to="/"
                className="px-6 py-3 border-2 border-primary text-primary rounded-xl font-semibold hover:bg-primary/5 transition-colors"
              >
                Continue Shopping
              </Link>
              <button
                onClick={clearCart}
                className="px-6 py-3 border-2 border-red-500 text-red-500 rounded-xl font-semibold hover:bg-red-50 transition-colors"
              >
                Clear Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
