import { Link } from 'react-router-dom';
import logoImage from '../assets/Logo.png';
const Navbar = () => {
  return (
    <nav className="w-full bg-white border-b border-gray-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 no-underline">
          <div className="w-12 h-12 bg-primary-lighter rounded-full flex items-center justify-center">
            <img src={logoImage} alt="logo" className="w-full h-full object-contain p-1" />
          </div>
          <span className="text-xl font-bold text-dark tracking-tight">
            Guardian<span className="text-dark">Vault</span>
          </span>
        </Link>

        {/* Nav Actions */}
        <div className="flex items-center gap-6">
          <Link
            to="/login"
            className="text-dark font-medium text-sm hover:text-primary transition-colors duration-200 no-underline"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="bg-primary hover:bg-primary-dark text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-primary/25 no-underline"
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
