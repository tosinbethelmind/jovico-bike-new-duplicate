import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart, Zap, Phone } from 'lucide-react';
import Button from './Button';
import { useData } from '../context/DataContext';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { cart } = useData();

  const toggleMenu = () => setIsOpen(!isOpen);

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Bikes & Parts', path: '/catalog' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 border-b border-gray-100 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-md' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2 group">
              <div className="bg-jovico-green p-2 rounded-lg transition-transform duration-300 group-hover:scale-110">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-2xl tracking-tight text-jovico-black">
                JOVICO<span className="text-jovico-green">BIKES</span>
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex space-x-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative text-sm font-medium transition-colors duration-200 py-2 group ${
                    isActive(link.path) ? 'text-jovico-green' : 'text-gray-600 hover:text-jovico-green'
                  }`}
                >
                  {link.name}
                  {/* Animated underline */}
                  <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-jovico-green transform origin-left transition-transform duration-300 ${isActive(link.path) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
                </Link>
              ))}
            </div>
            
            <div className="flex items-center gap-4 pl-4 border-l border-gray-200">
               <a href="tel:08033139171" className="text-gray-600 hover:text-jovico-orange flex items-center gap-1 text-sm font-medium transition-colors">
                <Phone className="w-4 h-4" />
                <span className="hidden lg:inline">0803-313-9171</span>
               </a>
               <Link to="/checkout">
                 <Button variant="accent" size="sm" className="flex items-center gap-2 !rounded-full !px-4">
                   <ShoppingCart className="w-4 h-4" />
                   <span>Cart ({cartCount})</span>
                 </Button>
               </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-jovico-green focus:outline-none hover:bg-gray-100 transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 absolute w-full shadow-xl animate-fade-in-up">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                  isActive(link.path)
                    ? 'bg-green-50 text-jovico-green'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-jovico-green'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="mt-6 pt-4 border-t border-gray-100">
              <Link to="/checkout" onClick={() => setIsOpen(false)}>
                <Button fullWidth variant="accent" size="md" className="flex items-center justify-center gap-2">
                   <ShoppingCart className="w-5 h-5" />
                   <span>Cart ({cartCount})</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;