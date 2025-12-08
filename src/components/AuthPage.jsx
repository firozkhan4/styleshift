import React, { useState } from 'react';
import {
  FaEnvelope,
  FaLock,
  FaUser,
  FaGoogle,
  FaFacebookF,
  FaApple,
  FaEye,
  FaEyeSlash,
  FaTshirt,
  FaCheckCircle,
  FaArrowLeft
} from 'react-icons/fa';
import { MdPhone, MdEmail, MdPassword } from 'react-icons/md';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    fullName: '',
    phone: '',
    confirmPassword: '',
    agreeTerms: false,
    newsletter: true
  });
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      console.log(isLogin ? 'Login' : 'Signup', 'data:', formData);
      setIsLoading(false);
      // Here you would handle actual authentication
    }, 1500);
  };

  const handleSocialLogin = (provider) => {
    console.log(`Login with ${provider}`);
    // Implement social login logic
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const features = [
    { icon: "👕", title: "Rent Designer Clothing", desc: "Access 1000+ designer pieces" },
    { icon: "💰", title: "Earn Money", desc: "List your clothes & earn passive income" },
    { icon: "🌱", title: "Sustainable Fashion", desc: "Reduce fashion waste by 80%" },
    { icon: "🛡️", title: "Item Protection", desc: "All items insured up to $500" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="fixed top-4 left-4 z-10">
        <a
          href="/"
          className="flex items-center text-gray-700 hover:text-primary transition-colors"
        >
          <FaArrowLeft className="mr-2" />
          Back to Home
        </a>
      </div>

      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="flex flex-col lg:flex-row">
          {/* Left Side - Illustration & Features */}
          <div className="lg:w-2/5 bg-gradient-to-br from-primary to-accent text-white p-8 lg:p-12">
            <div className="flex items-center mb-8">
              <div className="p-3 bg-white/20 rounded-2xl mr-4">
                <FaTshirt className="text-3xl" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">Styleshift</h1>
                <p className="text-white/80">Sustainable Fashion Marketplace</p>
              </div>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-6">
                {isLogin ? 'Welcome Back!' : 'Join Our Fashion Community'}
              </h2>
              <p className="text-white/90 mb-8">
                {isLogin
                  ? 'Sign in to continue renting designer clothing or manage your listings.'
                  : 'Create an account to start renting designer pieces or list your own items for rent.'
                }
              </p>
            </div>

            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center bg-white/10 p-4 rounded-2xl">
                  <span className="text-2xl mr-4">{feature.icon}</span>
                  <div>
                    <h3 className="font-bold">{feature.title}</h3>
                    <p className="text-sm text-white/80">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="mt-12 pt-8 border-t border-white/20">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold">10K+</div>
                  <div className="text-sm text-white/80">Active Users</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">5K+</div>
                  <div className="text-sm text-white/80">Designer Items</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">4.8★</div>
                  <div className="text-sm text-white/80">Rating</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Auth Form */}
          <div className="lg:w-3/5 p-8 lg:p-12">
            <div className="max-w-md mx-auto">
              {/* Toggle Switch */}
              <div className="flex items-center justify-between mb-10">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">
                    {isLogin ? 'Sign In' : 'Create Account'}
                  </h2>
                  <p className="text-gray-600 mt-2">
                    {isLogin
                      ? "Don't have an account? "
                      : "Already have an account? "
                    }
                    <button
                      onClick={() => setIsLogin(!isLogin)}
                      className="text-primary font-semibold hover:underline"
                    >
                      {isLogin ? 'Sign up' : 'Sign in'}
                    </button>
                  </p>
                </div>

                {/* Toggle Switch */}
                <div className="flex items-center">
                  <span className={`mr-3 ${!isLogin ? 'text-gray-400' : 'text-gray-900'}`}>
                    Login
                  </span>
                  <button
                    onClick={() => setIsLogin(!isLogin)}
                    className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${isLogin ? 'bg-primary' : 'bg-gray-300'
                      }`}
                  >
                    <span className={`absolute top-1 w-5 h-5 rounded-full bg-white transition-transform duration-300 ${isLogin ? 'left-8' : 'left-1'
                      }`} />
                  </button>
                  <span className={`ml-3 ${isLogin ? 'text-gray-400' : 'text-gray-900'}`}>
                    Signup
                  </span>
                </div>
              </div>

              {/* Social Login */}
              <div className="mb-8">
                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={() => handleSocialLogin('google')}
                    className="flex items-center justify-center p-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors group"
                  >
                    <FaGoogle className="text-red-500 text-xl group-hover:scale-110 transition-transform" />
                  </button>
                  <button
                    onClick={() => handleSocialLogin('facebook')}
                    className="flex items-center justify-center p-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors group"
                  >
                    <FaFacebookF className="text-blue-600 text-xl group-hover:scale-110 transition-transform" />
                  </button>
                  <button
                    onClick={() => handleSocialLogin('apple')}
                    className="flex items-center justify-center p-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors group"
                  >
                    <FaApple className="text-gray-900 text-xl group-hover:scale-110 transition-transform" />
                  </button>
                </div>
                <div className="relative my-8">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white text-gray-500">Or continue with</span>
                  </div>
                </div>
              </div>

              {/* Auth Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {!isLogin && (
                  <div className="space-y-4">
                    <div className="relative">
                      <FaUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="Full Name"
                        className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                        required={!isLogin}
                      />
                    </div>

                    <div className="relative">
                      <MdPhone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="Phone Number"
                        className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                        required={!isLogin}
                      />
                    </div>
                  </div>
                )}

                <div className="relative">
                  <MdEmail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Email Address"
                    className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    required
                  />
                </div>

                <div className="relative">
                  <MdPassword className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="Password"
                    className="w-full pl-12 pr-12 py-4 border border-gray-300 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>

                {!isLogin && (
                  <div className="relative">
                    <MdPassword className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type={showPassword ? "text" : "password"}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      placeholder="Confirm Password"
                      className="w-full pl-12 pr-12 py-4 border border-gray-300 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                      required={!isLogin}
                    />
                  </div>
                )}

                {isLogin && (
                  <div className="flex items-center justify-between">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={() => setRememberMe(!rememberMe)}
                        className="w-4 h-4 text-primary rounded focus:ring-primary border-gray-300"
                      />
                      <span className="ml-2 text-gray-700">Remember me</span>
                    </label>
                    <a href="#" className="text-primary hover:underline">
                      Forgot password?
                    </a>
                  </div>
                )}

                {!isLogin && (
                  <div className="space-y-4">
                    <label className="flex items-start">
                      <input
                        type="checkbox"
                        name="agreeTerms"
                        checked={formData.agreeTerms}
                        onChange={handleInputChange}
                        className="w-4 h-4 text-primary rounded focus:ring-primary border-gray-300 mt-1"
                        required
                      />
                      <span className="ml-2 text-gray-700 text-sm">
                        I agree to the{' '}
                        <a href="#" className="text-primary hover:underline">Terms of Service</a>
                        {' '}and{' '}
                        <a href="#" className="text-primary hover:underline">Privacy Policy</a>
                      </span>
                    </label>

                    <label className="flex items-start">
                      <input
                        type="checkbox"
                        name="newsletter"
                        checked={formData.newsletter}
                        onChange={handleInputChange}
                        className="w-4 h-4 text-primary rounded focus:ring-primary border-gray-300 mt-1"
                      />
                      <span className="ml-2 text-gray-700 text-sm">
                        Send me style tips, exclusive offers, and sustainable fashion news
                      </span>
                    </label>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading || (!isLogin && !formData.agreeTerms)}
                  className={`w-full py-4 rounded-xl font-bold text-white transition-all duration-300 ${isLoading || (!isLogin && !formData.agreeTerms)
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 hover:shadow-lg'
                    }`}
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      {isLogin ? 'Signing in...' : 'Creating account...'}
                    </span>
                  ) : (
                    isLogin ? 'Sign In' : 'Create Account'
                  )}
                </button>
              </form>

              {/* Additional Links */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                {isLogin ? (
                  <div className="text-center text-gray-600">
                    <p>New to Styleshift?{' '}
                      <button
                        onClick={() => setIsLogin(false)}
                        className="text-primary font-semibold hover:underline"
                      >
                        Create an account
                      </button>
                    </p>
                    <p className="text-sm mt-4">
                      By signing in, you agree to our{' '}
                      <a href="#" className="text-primary hover:underline">Terms</a>
                      {' '}and{' '}
                      <a href="#" className="text-primary hover:underline">Privacy Policy</a>
                    </p>
                  </div>
                ) : (
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-2 text-sm text-gray-600 mb-4">
                      <FaCheckCircle className="text-green-500" />
                      <span>Free 7-day trial on all rentals</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
                      <FaCheckCircle className="text-green-500" />
                      <span>No listing fees for 30 days</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal (would be triggered on successful auth) */}
      {/* <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white rounded-3xl p-8 max-w-md text-center">
          <FaCheckCircle className="text-green-500 text-5xl mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-2">Welcome to Styleshift!</h3>
          <p className="text-gray-600 mb-6">Your account has been created successfully.</p>
          <button className="w-full py-3 bg-primary text-white rounded-xl font-bold">
            Continue to Dashboard
          </button>
        </div>
      </div> */}
    </div>
  );
};

export default AuthPage;
