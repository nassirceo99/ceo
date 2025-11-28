import React, { useState } from 'react';
import { Menu, X, ShoppingBag, Phone } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const openWhatsApp = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}`, '_blank');
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <a href="#home" className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
              <div className="bg-brand-600 p-2 rounded-lg text-white">
                <ShoppingBag size={24} />
              </div>
              <span className="font-bold text-xl tracking-tight text-brand-900">CEO STORE</span>
            </a>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-600 hover:text-brand-600 transition-colors font-medium">Nyumbani</a>
            <a href="#services" className="text-gray-600 hover:text-brand-600 transition-colors font-medium">Huduma</a>
            <a href="#portfolio" className="text-gray-600 hover:text-brand-600 transition-colors font-medium">Portfolio</a>
            <a href="#about" className="text-gray-600 hover:text-brand-600 transition-colors font-medium">Kuhusu Sisi</a>
            <a href="#contact" className="text-gray-600 hover:text-brand-600 transition-colors font-medium">Mawasiliano</a>
            <button 
              onClick={openWhatsApp}
              className="bg-brand-600 text-white px-5 py-2 rounded-full font-medium hover:bg-brand-700 transition-colors flex items-center gap-2 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
            >
              <Phone size={18} />
              Wasiliana Nasi
            </button>
          </div>

          <div className="flex items-center md:hidden">
            <button
              onClick={toggleMenu}
              className="text-gray-600 hover:text-brand-600 focus:outline-none p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#home" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-brand-600 hover:bg-brand-50">Nyumbani</a>
            <a href="#services" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-brand-600 hover:bg-brand-50">Huduma</a>
            <a href="#portfolio" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-brand-600 hover:bg-brand-50">Portfolio</a>
            <a href="#about" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-brand-600 hover:bg-brand-50">Kuhusu Sisi</a>
            <a href="#contact" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-brand-600 hover:bg-brand-50">Mawasiliano</a>
            <button 
              onClick={openWhatsApp}
              className="w-full text-left mt-2 block px-3 py-3 rounded-md text-base font-medium bg-brand-600 text-white hover:bg-brand-700 shadow-sm"
            >
              Wasiliana Nasi WhatsApp
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;