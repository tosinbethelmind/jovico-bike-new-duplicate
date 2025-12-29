import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, MapPin, Phone, Mail, Facebook, Instagram, Twitter, Lock } from 'lucide-react';
import { COMPANY_ADDRESS, COMPANY_PHONE } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-jovico-black text-white pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-jovico-green p-1.5 rounded">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight">JOVICO BIKES</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Premium electric motorcycle assembly and importation. 5+ years of driving the electric mobility revolution in Nigeria.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-gray-400 hover:text-jovico-orange transition-colors transform hover:-translate-y-1 duration-200">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-jovico-orange transition-colors transform hover:-translate-y-1 duration-200">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-jovico-orange transition-colors transform hover:-translate-y-1 duration-200">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 border-l-4 border-jovico-orange pl-3">Shop</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link to="/catalog" className="hover:text-white transition-colors hover:translate-x-1 inline-block duration-200">Complete Bikes</Link></li>
              <li><Link to="/catalog" className="hover:text-white transition-colors hover:translate-x-1 inline-block duration-200">Batteries & Power</Link></li>
              <li><Link to="/catalog" className="hover:text-white transition-colors hover:translate-x-1 inline-block duration-200">Motors & Kits</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors hover:translate-x-1 inline-block duration-200">Spare Parts</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-4 border-l-4 border-jovico-orange pl-3">Support</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link to="/services" className="hover:text-white transition-colors hover:translate-x-1 inline-block duration-200">Book a Repair</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors hover:translate-x-1 inline-block duration-200">Maintenance Plans</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors hover:translate-x-1 inline-block duration-200">Warranty Policy</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors hover:translate-x-1 inline-block duration-200">Commercial Financing</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4 border-l-4 border-jovico-orange pl-3">Contact Us</h3>
            <ul className="space-y-4 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-jovico-green shrink-0 mt-0.5" />
                <span>{COMPANY_ADDRESS}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-jovico-green shrink-0" />
                <a href={`tel:${COMPANY_PHONE}`} className="hover:text-white">{COMPANY_PHONE}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-jovico-green shrink-0" />
                <a href="mailto:sales@jovicobikes.com" className="hover:text-white">sales@jovicobikes.com</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Jovico Bikes. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0 items-center">
            <Link to="/privacy" className="hover:text-gray-300">Privacy Policy</Link>
            <Link to="/admin" className="flex items-center gap-1 hover:text-white transition-colors">
               <Lock className="w-3 h-3" /> Staff Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;