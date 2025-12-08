import React, { useState, useCallback } from 'react';
import {
  FaUpload,
  FaCamera,
  FaTag,
  FaInfoCircle,
  FaCalendar,
  FaTshirt,
  FaShoePrints,
  FaRing,
  FaMoneyBillWave,
  FaShippingFast,
  FaShieldAlt,
  FaArrowLeft,
  FaCheckCircle,
  FaTrash,
  FaEdit,
  FaTimes,
  FaPlus
} from 'react-icons/fa';
import { MdCategory, MdDescription, MdLocalOffer, MdCheckCircle } from 'react-icons/md';
import { GiNecklace, GiArmoredPants, GiMonclerJacket } from 'react-icons/gi';
import { useDropzone } from 'react-dropzone';

const UploadListingPage = () => {
  const [step, setStep] = useState(1);
  const [images, setImages] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [preview, setPreview] = useState(null);

  const [formData, setFormData] = useState({
    // Step 1: Basic Info
    title: '',
    category: '',
    subcategory: '',
    brand: '',
    condition: 'excellent',

    // Step 2: Details
    description: '',
    size: '',
    color: '',
    material: '',
    tags: [],

    // Step 3: Pricing
    dailyRate: '',
    weeklyRate: '',
    monthlyRate: '',
    securityDeposit: '',
    cleaningFee: '',

    // Step 4: Rental Settings
    minRentalDays: 1,
    maxRentalDays: 30,
    availabilityStart: '',
    availabilityEnd: '',
    deliveryOption: 'pickup',

    // Step 5: Location & Pickup
    location: '',
    pickupAddress: '',
    returnPolicy: 'standard',
    careInstructions: ''
  });

  const categories = [
    {
      id: 'western',
      name: 'Western Wear',
      icon: <FaTshirt />,
      subcategories: ['Casual', 'Formal', 'Party', 'Sports']
    },
    {
      id: 'ethnic',
      name: 'Ethnic Wear',
      icon: <GiMonclerJacket />,
      subcategories: ['Traditional', 'Festive', 'Wedding', 'Regional']
    },
    {
      id: 'accessories',
      name: 'Accessories',
      icon: <FaRing />,
      subcategories: ['Jewelry', 'Bags', 'Watches', 'Eyewear']
    },
    {
      id: 'footwear',
      name: 'Footwear',
      icon: <FaShoePrints />,
      subcategories: ['Shoes', 'Sandals', 'Boots', 'Sneakers']
    }
  ];

  const conditions = [
    { value: 'new', label: 'New with tags', description: 'Never worn, original tags attached' },
    { value: 'excellent', label: 'Excellent', description: 'Like new, minimal signs of wear' },
    { value: 'good', label: 'Good', description: 'Light wear, well maintained' },
    { value: 'fair', label: 'Fair', description: 'Visible wear but fully functional' }
  ];

  const onDrop = useCallback((acceptedFiles) => {
    setIsUploading(true);
    // Simulate upload
    setTimeout(() => {
      const newImages = acceptedFiles.map(file => ({
        file,
        preview: URL.createObjectURL(file),
        id: Math.random().toString(36).substr(2, 9)
      }));
      setImages(prev => [...prev, ...newImages]);
      setIsUploading(false);
    }, 1000);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    maxFiles: 8,
    maxSize: 5242880 // 5MB
  });

  const removeImage = (id) => {
    setImages(prev => prev.filter(img => img.id !== id));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const addTag = (tag) => {
    if (tag && !formData.tags.includes(tag)) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tag]
      }));
    }
  };

  const removeTag = (tagToRemove) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Submit form data
    console.log('Form submitted:', formData, images);
  };

  const stepComponents = {
    1: (
      <div className="space-y-8">
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Item Photos</h3>
          <p className="text-gray-600 mb-6">Upload clear photos from different angles. First image will be the cover photo.</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {images.map((image, index) => (
              <div key={image.id} className="relative group">
                <img
                  src={image.preview}
                  alt={`Upload ${index + 1}`}
                  className="w-full h-40 object-cover rounded-xl border border-gray-200"
                />
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => removeImage(image.id)}
                    className="p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                  >
                    <FaTimes />
                  </button>
                </div>
                {index === 0 && (
                  <div className="absolute bottom-2 left-2 bg-primary text-white px-2 py-1 rounded-lg text-xs">
                    Cover
                  </div>
                )}
              </div>
            ))}

            {images.length < 8 && (
              <div
                {...getRootProps()}
                className={`border-2 border-dashed rounded-xl flex flex-col items-center justify-center h-40 cursor-pointer transition-all ${isDragActive
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-300 hover:border-primary hover:bg-gray-50'
                  } ${isUploading ? 'opacity-50' : ''}`}
              >
                <input {...getInputProps()} />
                {isUploading ? (
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
                    <p className="text-sm text-gray-600">Uploading...</p>
                  </div>
                ) : (
                  <>
                    <FaUpload className="text-3xl text-gray-400 mb-3" />
                    <p className="text-sm text-gray-600 text-center px-4">
                      {isDragActive ? 'Drop images here' : 'Drag & drop or click to upload'}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">Up to 8 images, 5MB each</p>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Item Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="e.g., Designer Silk Saree with Zari Work"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Category *
              </label>
              <div className="grid grid-cols-2 gap-3">
                {categories.map(category => (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, category: category.id }))}
                    className={`p-4 rounded-xl border-2 flex flex-col items-center transition-all ${formData.category === category.id
                        ? 'border-primary bg-primary/5'
                        : 'border-gray-200 hover:border-gray-300'
                      }`}
                  >
                    <span className="text-2xl text-gray-700 mb-2">{category.icon}</span>
                    <span className="font-medium">{category.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Condition *
              </label>
              <div className="space-y-3">
                {conditions.map(condition => (
                  <label
                    key={condition.value}
                    className={`flex items-start p-4 rounded-xl border-2 cursor-pointer transition-all ${formData.condition === condition.value
                        ? 'border-primary bg-primary/5'
                        : 'border-gray-200 hover:border-gray-300'
                      }`}
                  >
                    <input
                      type="radio"
                      name="condition"
                      value={condition.value}
                      checked={formData.condition === condition.value}
                      onChange={handleInputChange}
                      className="mt-1 mr-3"
                    />
                    <div>
                      <div className="font-medium">{condition.label}</div>
                      <div className="text-sm text-gray-600">{condition.description}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Brand (Optional)
            </label>
            <input
              type="text"
              name="brand"
              value={formData.brand}
              onChange={handleInputChange}
              placeholder="e.g., Sabyasachi, Manish Malhotra, Zara"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>
      </div>
    ),

    2: (
      <div className="space-y-8">
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Item Details</h3>
          <p className="text-gray-600 mb-6">Provide detailed information to help renters make decisions.</p>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows={6}
              placeholder="Describe your item in detail. Include any special features, measurements, or unique aspects..."
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Size *
              </label>
              <select
                name="size"
                value={formData.size}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                required
              >
                <option value="">Select size</option>
                <option value="xs">XS</option>
                <option value="s">S</option>
                <option value="m">M</option>
                <option value="l">L</option>
                <option value="xl">XL</option>
                <option value="custom">Custom</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Color *
              </label>
              <input
                type="text"
                name="color"
                value={formData.color}
                onChange={handleInputChange}
                placeholder="e.g., Red, Navy Blue, Multicolor"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Material *
              </label>
              <input
                type="text"
                name="material"
                value={formData.material}
                onChange={handleInputChange}
                placeholder="e.g., Silk, Cotton, Wool"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Tags
            </label>
            <div className="flex flex-wrap gap-2 mb-3">
              {formData.tags.map(tag => (
                <span
                  key={tag}
                  className="inline-flex items-center bg-gray-100 text-gray-800 px-3 py-1.5 rounded-full text-sm"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => removeTag(tag)}
                    className="ml-2 text-gray-500 hover:text-gray-700"
                  >
                    <FaTimes className="text-xs" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Add tags (e.g., wedding, designer, summer)"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addTag(e.target.value);
                    e.target.value = '';
                  }
                }}
              />
              <button
                type="button"
                onClick={(e) => {
                  const input = e.target.previousSibling;
                  addTag(input.value);
                  input.value = '';
                }}
                className="px-4 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors"
              >
                <FaPlus />
              </button>
            </div>
          </div>
        </div>
      </div>
    ),

    3: (
      <div className="space-y-8">
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Pricing & Fees</h3>
          <p className="text-gray-600 mb-6">Set competitive prices for different rental periods.</p>
        </div>

        <div className="space-y-6">
          <div className="bg-blue-50 p-6 rounded-2xl mb-6">
            <div className="flex items-center mb-4">
              <FaMoneyBillWave className="text-blue-600 text-2xl mr-3" />
              <h4 className="text-lg font-bold text-gray-900">Earnings Calculator</h4>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-white rounded-xl">
                <div className="text-2xl font-bold text-primary">
                  ₹{formData.dailyRate ? parseInt(formData.dailyRate) * 10 : '0'}
                </div>
                <div className="text-sm text-gray-600">Monthly Potential</div>
              </div>
              <div className="text-center p-4 bg-white rounded-xl">
                <div className="text-2xl font-bold text-primary">
                  ₹{formData.dailyRate ? parseInt(formData.dailyRate) * 20 : '0'}
                </div>
                <div className="text-sm text-gray-600">Quarterly Potential</div>
              </div>
              <div className="text-center p-4 bg-white rounded-xl">
                <div className="text-2xl font-bold text-primary">
                  ₹{formData.dailyRate ? parseInt(formData.dailyRate) * 100 : '0'}
                </div>
                <div className="text-sm text-gray-600">Yearly Potential</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Daily Rate (₹) *
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">₹</span>
                <input
                  type="number"
                  name="dailyRate"
                  value={formData.dailyRate}
                  onChange={handleInputChange}
                  min="0"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Weekly Rate (₹)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">₹</span>
                <input
                  type="number"
                  name="weeklyRate"
                  value={formData.weeklyRate}
                  onChange={handleInputChange}
                  min="0"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
                <div className="text-xs text-gray-500 mt-1">
                  {formData.dailyRate && formData.weeklyRate &&
                    `Save ${Math.round((1 - (parseInt(formData.weeklyRate) / (parseInt(formData.dailyRate) * 7))) * 100)}%`
                  }
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Monthly Rate (₹)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">₹</span>
                <input
                  type="number"
                  name="monthlyRate"
                  value={formData.monthlyRate}
                  onChange={handleInputChange}
                  min="0"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Security Deposit (₹)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">₹</span>
                <input
                  type="number"
                  name="securityDeposit"
                  value={formData.securityDeposit}
                  onChange={handleInputChange}
                  min="0"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
                <div className="text-xs text-gray-500 mt-1">Refundable after return</div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Cleaning Fee (₹)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">₹</span>
                <input
                  type="number"
                  name="cleaningFee"
                  value={formData.cleaningFee}
                  onChange={handleInputChange}
                  min="0"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    ),

    4: (
      <div className="space-y-8">
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Rental Settings</h3>
          <p className="text-gray-600 mb-6">Configure availability and rental rules.</p>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Minimum Rental (Days) *
              </label>
              <input
                type="number"
                name="minRentalDays"
                value={formData.minRentalDays}
                onChange={handleInputChange}
                min="1"
                max="30"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Maximum Rental (Days)
              </label>
              <input
                type="number"
                name="maxRentalDays"
                value={formData.maxRentalDays}
                onChange={handleInputChange}
                min="1"
                max="90"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Available From *
              </label>
              <input
                type="date"
                name="availabilityStart"
                value={formData.availabilityStart}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Available Until
              </label>
              <input
                type="date"
                name="availabilityEnd"
                value={formData.availabilityEnd}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Delivery Options *
            </label>
            <div className="grid grid-cols-3 gap-4">
              {[
                { value: 'pickup', label: 'Pickup Only', icon: '🏠' },
                { value: 'delivery', label: 'Delivery', icon: '🚚', fee: '+₹100' },
                { value: 'both', label: 'Both', icon: '🔄' }
              ].map(option => (
                <label
                  key={option.value}
                  className={`p-4 rounded-xl border-2 flex flex-col items-center cursor-pointer transition-all ${formData.deliveryOption === option.value
                      ? 'border-primary bg-primary/5'
                      : 'border-gray-200 hover:border-gray-300'
                    }`}
                >
                  <input
                    type="radio"
                    name="deliveryOption"
                    value={option.value}
                    checked={formData.deliveryOption === option.value}
                    onChange={handleInputChange}
                    className="sr-only"
                  />
                  <span className="text-2xl mb-2">{option.icon}</span>
                  <span className="font-medium text-center">{option.label}</span>
                  {option.fee && <span className="text-sm text-gray-600 mt-1">{option.fee}</span>}
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),

    5: (
      <div className="space-y-8">
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Final Details</h3>
          <p className="text-gray-600 mb-6">Review and submit your listing.</p>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Location (City) *
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              placeholder="e.g., Mumbai, Delhi, Bangalore"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              required
            />
          </div>

          {formData.deliveryOption !== 'pickup' && (
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Pickup/Delivery Address
              </label>
              <textarea
                name="pickupAddress"
                value={formData.pickupAddress}
                onChange={handleInputChange}
                rows={3}
                placeholder="Full address for pickup/delivery"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Return Policy *
            </label>
            <select
              name="returnPolicy"
              value={formData.returnPolicy}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              required
            >
              <option value="standard">Standard (3-day return)</option>
              <option value="flexible">Flexible (7-day return)</option>
              <option value="strict">Strict (No returns)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Care Instructions
            </label>
            <textarea
              name="careInstructions"
              value={formData.careInstructions}
              onChange={handleInputChange}
              rows={4}
              placeholder="How should renters care for your item? e.g., Dry clean only, Hand wash, Iron on low heat..."
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none"
            />
          </div>

          {/* Terms & Conditions */}
          <div className="bg-gray-50 p-6 rounded-2xl">
            <h4 className="font-bold text-gray-900 mb-4">Before You Submit</h4>
            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex items-start">
                <FaCheckCircle className="text-green-500 mt-1 mr-3 flex-shrink-0" />
                <span>Your item will be protected up to ₹10,000</span>
              </div>
              <div className="flex items-start">
                <FaCheckCircle className="text-green-500 mt-1 mr-3 flex-shrink-0" />
                <span>You'll receive 80% of the rental fee (20% platform fee)</span>
              </div>
              <div className="flex items-start">
                <FaCheckCircle className="text-green-500 mt=1 mr-3 flex-shrink-0" />
                <span>We handle payment processing and customer support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="container-custom py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <a href="/" className="flex items-center text-gray-700 hover:text-primary transition-colors mr-8">
                <FaArrowLeft className="mr-2" />
                Back
              </a>
              <h1 className="text-2xl font-bold text-gray-900">List Item for Rent</h1>
            </div>
            <div className="flex items-center">
              <div className="text-sm text-gray-600 mr-4">
                Step {step} of 5
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-custom py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-8">
              {/* Progress Steps */}
              <div className="space-y-8">
                {[
                  { number: 1, title: 'Basic Info', icon: <FaCamera /> },
                  { number: 2, title: 'Details', icon: <MdDescription /> },
                  { number: 3, title: 'Pricing', icon: <FaMoneyBillWave /> },
                  { number: 4, title: 'Rental Settings', icon: <FaCalendar /> },
                  { number: 5, title: 'Final Details', icon: <FaCheckCircle /> }
                ].map((stepItem) => (
                  <div key={stepItem.number} className="flex items-center">
                    <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${step > stepItem.number
                        ? 'bg-green-100 text-green-600'
                        : step === stepItem.number
                          ? 'bg-primary text-white'
                          : 'bg-gray-100 text-gray-400'
                      }`}>
                      {step > stepItem.number ? <FaCheckCircle /> : stepItem.number}
                    </div>
                    <div className="ml-4">
                      <div className={`font-medium ${step >= stepItem.number ? 'text-gray-900' : 'text-gray-500'
                        }`}>
                        {stepItem.title}
                      </div>
                      <div className="text-sm text-gray-500">
                        {step > stepItem.number ? 'Completed' : step === stepItem.number ? 'In progress' : 'Upcoming'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Stats Card */}
              <div className="mt-12 p-6 bg-gradient-to-r from-primary to-accent rounded-2xl text-white">
                <h3 className="font-bold text-lg mb-4">Quick Stats</h3>
                <div className="space-y-3">
                  <div>
                    <div className="text-2xl font-bold">₹{formData.dailyRate ? parseInt(formData.dailyRate) * 20 : '0'}</div>
                    <div className="text-sm opacity-90">Estimated Monthly Earnings</div>
                  </div>
                  <div className="pt-3 border-t border-white/20">
                    <div className="text-lg font-bold">{images.length}/8</div>
                    <div className="text-sm opacity-90">Photos Uploaded</div>
                  </div>
                </div>
              </div>

              {/* Tips */}
              <div className="mt-8">
                <h4 className="font-bold text-gray-900 mb-4">Tips for Success</h4>
                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex items-start">
                    <FaInfoCircle className="text-primary mt-1 mr-2 flex-shrink-0" />
                    <span>High-quality photos increase bookings by 40%</span>
                  </div>
                  <div className="flex items-start">
                    <FaInfoCircle className="text-primary mt=1 mr=2 flex-shrink-0" />
                    <span>Complete listings get 3x more views</span>
                  </div>
                  <div className="flex items-start">
                    <FaInfoCircle className="text-primary mt=1 mr=2 flex-shrink-0" />
                    <span>Flexible rental periods attract more renters</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Form */}
          <div className="lg:w-3/4">
            <div className="bg-white rounded-2xl shadow-sm p-8">
              {/* Step Content */}
              {stepComponents[step]}

              {/* Navigation Buttons */}
              <div className="flex justify-between pt-8 mt-8 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setStep(prev => Math.max(1, prev - 1))}
                  className={`px-6 py-3 rounded-xl font-medium transition-colors ${step === 1
                      ? 'text-gray-400 cursor-not-allowed'
                      : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  disabled={step === 1}
                >
                  Previous
                </button>

                {step < 5 ? (
                  <button
                    type="button"
                    onClick={() => setStep(prev => Math.min(5, prev + 1))}
                    className="px-8 py-3 bg-gradient-to-r from-primary to-accent text-white rounded-xl font-bold hover:shadow-lg transition-all"
                  >
                    Continue
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="px-8 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl font-bold hover:shadow-lg transition-all flex items-center"
                  >
                    <FaCheckCircle className="mr-2" />
                    Submit Listing
                  </button>
                )}
              </div>
            </div>

            {/* Preview Card */}
            <div className="mt-8 bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Listing Preview</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Image Preview */}
                <div className="md:col-span-1">
                  {images[0] ? (
                    <img
                      src={images[0].preview}
                      alt="Preview"
                      className="w-full h-48 object-cover rounded-xl"
                    />
                  ) : (
                    <div className="w-full h-48 bg-gray-100 rounded-xl flex items-center justify-center">
                      <FaCamera className="text-3xl text-gray-400" />
                    </div>
                  )}
                </div>

                {/* Details Preview */}
                <div className="md:col-span-2">
                  <h4 className="text-xl font-bold text-gray-900 mb-2">
                    {formData.title || 'Your item title will appear here'}
                  </h4>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {formData.category && (
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                        {categories.find(c => c.id === formData.category)?.name}
                      </span>
                    )}
                    {formData.condition && (
                      <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                        {conditions.find(c => c.value === formData.condition)?.label}
                      </span>
                    )}
                    {formData.dailyRate && (
                      <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">
                        ₹{formData.dailyRate}/day
                      </span>
                    )}
                  </div>
                  <p className="text-gray-600 text-sm">
                    {formData.description
                      ? (formData.description.length > 150
                        ? formData.description.substring(0, 150) + '...'
                        : formData.description)
                      : 'Description will appear here'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadListingPage;
