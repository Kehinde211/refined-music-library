import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-8">
        
        {/* Brand Description */}
        <div className="md:w-1/3">
          <h3 className="text-xl font-bold mb-2">Melodia</h3>
          <p className="text-gray-300 text-sm leading-relaxed">
            Melodia is a premium music management platform designed for the modern listener. 
            We believe music discovery should be an experience, not just a service.
          </p>
        </div>

        {/* Product Navigation */}
        <div>
          <h4 className="font-semibold text-lg mb-3">Product</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><Link to="/features" className="hover:text-white transition-colors">Features</Link></li>
            <li><Link to="/library" className="hover:text-white transition-colors">Music Library</Link></li>
            <li><Link to="/" className="hover:text-white transition-colors">Hi-Fi Quality</Link></li>
          </ul>
        </div>

        {/* Company Navigation */}
        <div>
          <h4 className="font-semibold text-lg mb-3">Company</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><Link to="/" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/" className="hover:text-white transition-colors">Careers</Link></li>
            <li><Link to="/" className="hover:text-white transition-colors">Press Kit</Link></li>
            <li><Link to="/" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Support Navigation */}
        <div>
          <h4 className="font-semibold text-lg mb-3">Support</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><Link to="/contact" className="hover:text-white transition-colors">Help Center</Link></li>
            <li><Link to="/faq" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
            <li><Link to="/" className="hover:text-white transition-colors">Cookie Policy</Link></li>
          </ul>
        </div>

      </div>

      {/* Copyright Bar */}
      <div className="mt-8 pt-4 border-t border-gray-700 text-center text-xs text-gray-400">
        <p>&copy; {new Date().getFullYear()} Melodia. All rights reserved.</p>
      </div>
    </footer>
  );
};