import {
  FaTshirt, FaFacebookF, FaInstagram, FaTwitter, FaPinterest,
  FaApple, FaGooglePlay, FaCcVisa, FaCcMastercard, FaCcPaypal,
  FaCcAmex, FaLock, FaLeaf, FaRecycle, FaAward
} from 'react-icons/fa';
import { MdEmail, MdLocationOn, MdPhone } from 'react-icons/md';

const Footer = () => {
  const footerLinks = {
    "For Renters": [
      "Browse Clothing", "How Renting Works", "Size Guide", "Pricing Calculator",
      "Help Center", "Style Quiz"
    ],
    "For Listers": [
      "Start Listing", "Lister Dashboard", "Pricing Guide", "Item Protection",
      "Lister Resources", "Success Stories"
    ],
    "Company": [
      "About Us", "Careers", "Sustainability", "Press",
      "Contact", "Blog"
    ],
    "Support": [
      "FAQs", "Shipping Info", "Returns & Exchanges", "Size Help",
      "Contact Support", "Community"
    ]
  };

  const sustainabilityFeatures = [
    { icon: <FaLeaf />, label: "Carbon Neutral" },
    { icon: <FaRecycle />, label: "Circular Fashion" },
    { icon: <FaAward />, label: "Ethical Sourcing" }
  ];

  const paymentMethods = [
    <FaCcVisa />, <FaCcMastercard />, <FaCcPaypal />,
    <FaCcAmex />, <FaApple />, <FaGooglePlay />
  ];

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-gray-300 border-t border-white/5">
      <div className="container mx-auto px-6 lg:px-12 py-16">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-14">

          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-6">
              <div className="p-3 bg-gradient-to-r from-primary to-accent rounded-2xl">
                <FaTshirt className="text-2xl text-white" />
              </div>
              <div className="ml-4">
                <h2 className="text-3xl font-bold text-white">Styleshift</h2>
                <p className="text-primary text-sm">Sustainable Fashion Marketplace</p>
              </div>
            </div>

            <p className="text-gray-400 leading-relaxed mb-8">
              We make designer clothing accessible through rentals while reducing global fashion waste.
              Look good. Feel sustainable.
            </p>

            {/* Sustainability */}
            <h4 className="font-semibold text-lg mb-4 text-white">Our Commitment</h4>
            <div className="flex flex-wrap gap-3 mb-8">
              {sustainabilityFeatures.map((f, i) => (
                <div
                  key={i}
                  className="flex items-center px-3 py-2 bg-gray-800/40 rounded-xl hover:bg-gray-800 transition-colors"
                >
                  <span className="text-green-400 text-lg mr-2">{f.icon}</span>
                  <span className="text-sm">{f.label}</span>
                </div>
              ))}
            </div>

            {/* Contact */}
            <div className="space-y-3 text-gray-400">
              <p className="flex items-center">
                <MdLocationOn className="text-primary mr-3" /> 123 Fashion Street, Style City, 10001
              </p>
              <p className="flex items-center">
                <MdPhone className="text-primary mr-3" /> +1 (555) 123-4567
              </p>
              <p className="flex items-center">
                <MdEmail className="text-primary mr-3" /> hello@styleshift.com
              </p>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, items]) => (
            <div key={title}>
              <h3 className="text-xl font-semibold text-white mb-5 pb-2 border-b border-white/10">
                {title}
              </h3>
              <ul className="space-y-3">
                {items.map((item, idx) => (
                  <li key={idx}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-white transition-all duration-300 hover:translate-x-2 block"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        {/* Middle Section */}
        <div className="mt-14 pt-10 border-t border-white/10 flex flex-col lg:flex-row items-center justify-between gap-10">

          {/* App Download */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Download Our App</h4>
            <div className="flex gap-4 flex-wrap">
              {[
                { icon: <FaApple />, label1: "Download on the", label2: "App Store" },
                { icon: <FaGooglePlay />, label1: "Get it on", label2: "Google Play" }
              ].map((btn, i) => (
                <button
                  key={i}
                  className="flex items-center bg-black/60 border border-white/10 px-5 py-3 rounded-xl hover:bg-black transition"
                >
                  <span className="text-2xl mr-3">{btn.icon}</span>
                  <span className="text-left text-sm">
                    <p className="text-gray-400">{btn.label1}</p>
                    <p className="font-semibold text-white">{btn.label2}</p>
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Social */}
          <div className="text-center lg:text-left">
            <h4 className="text-lg font-semibold text-white mb-4">Follow Us</h4>
            <div className="flex gap-4">
              {[FaFacebookF, FaInstagram, FaTwitter, FaPinterest].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-12 h-12 flex items-center justify-center bg-gray-800 rounded-full hover:bg-primary hover:scale-110 transition-all"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Bottom Bar */}
      <div className="bg-black/80 border-t border-white/10 py-5">
        <div className="container mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6 text-sm">

          <p className="flex items-center text-gray-500">
            <FaLock className="mr-2 text-green-400" />
            © {new Date().getFullYear()} Styleshift — All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            <span className="text-gray-500">We accept:</span>
            {paymentMethods.map((pm, i) => (
              <span key={i} className="text-xl text-gray-400 hover:text-white transition">{pm}</span>
            ))}
          </div>

          <div className="flex gap-6 text-gray-500">
            {["Privacy Policy", "Terms", "Cookies", "Accessibility"].map((l, i) => (
              <a key={i} href="#" className="hover:text-white transition">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Back To Top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-gradient-to-r from-primary to-accent shadow-xl flex items-center justify-center hover:scale-110 transition z-50"
      >
        ↑
      </button>
    </footer>
  );
};

export default Footer;
