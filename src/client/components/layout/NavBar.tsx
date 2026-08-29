import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <nav className="bg-black flex items-center text-xs justify-between px-8 py-4">
      {/* Brand Logo */}
      <Link to="/" className="flex items-center space-x-2">
        <img src="/logo.png" alt="Logo" className="h-8 w-8 object-contain" />
      </Link>

      {/* Navigation Links */}
      <ul className="flex items-center space-x-6">
        <li>
          <Link to="/" className="text-white hover:text-gray-300 transition-colors">
            Home
          </Link>
        </li>
        <li>
          <Link to="/albums" className="text-white hover:text-gray-300 transition-colors">
            Albums
          </Link>
        </li>
        <li>
          <Link to="/artists" className="text-white hover:text-gray-300 transition-colors">
            Artists
          </Link>
        </li>
        <li>
          <Link to="/profile" className="text-white hover:text-gray-300 transition-colors">
            Profile
          </Link>
        </li>
      </ul>

      {/* Action Buttons */}
      <div className="flex items-center gap-4">
        <Link to="/login">
        <button className="text-white hover:text-gray-300 transition-colors px-3 py-2">
          Sign In
        </button>
        </Link>
        
        <button className="text-white bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-xl transition-colors font-medium">
          Get Started
        </button>
      </div>
    </nav>
  );
};

export default NavBar;