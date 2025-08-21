import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, ShoppingCart } from 'lucide-react';
import MobileMenu from './MobileMenu';
import { NAV_LINKS } from '../utils/constants';

/**
 * Navbar component for site navigation.
 */
function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-40">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-primary hover:text-primary-dark transition-colors">
          Toko Celana Anak
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-8">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `text-neutral-800 hover:text-primary transition-colors duration-200 font-medium ${
                  isActive ? 'active-link' : ''
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <Link to="/cart" className="text-neutral-800 hover:text-primary transition-colors duration-200" aria-label="Shopping Cart">
            <ShoppingCart className="w-6 h-6" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center space-x-4">
          <Link to="/cart" className="text-neutral-800 hover:text-primary transition-colors duration-200" aria-label="Shopping Cart">
            <ShoppingCart className="w-6 h-6" />
          </Link>
          <button
            onClick={toggleMobileMenu}
            className="text-neutral-800 hover:text-primary p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            aria-label="Open menu"
          >
            <Menu className="w-7 h-7" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <MobileMenu isOpen={isMobileMenuOpen} onClose={toggleMobileMenu} />
    </header>
  );
}

export default Navbar;