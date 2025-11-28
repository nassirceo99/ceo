import React from 'react';
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../constants';

const Footer: React.FC = () => {
  const openSocial = (platform: string) => {
    // Kwa sasa tunaelekeza social zote WhatsApp kwa sababu hatuna link halisi,
    // hii inazuia "Page Not Found"
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=Habari, nimekutafuta kupitia ${platform}`, '_blank');
  };

  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* About */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">CEO Store</h3>
            <p className="text-sm leading-relaxed mb-4">
              Sisi ni wataalamu wa kutatua changamoto za kidijitali. Tunatengeneza posters, websites, na mifumo inayorahisisha kazi zako za kila siku.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Viungo vya Haraka</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="hover:text-brand-400 transition-colors">Nyumbani</a></li>
              <li><a href="#services" className="hover:text-brand-400 transition-colors">Huduma Zetu</a></li>
              <li><a href="#portfolio" className="hover:text-brand-400 transition-colors">Portfolio</a></li>
              <li><a href="#about" className="hover:text-brand-400 transition-colors">Kuhusu Sisi</a></li>
              <li><a href="#contact" className="hover:text-brand-400 transition-colors">Mawasiliano</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Mawasiliano</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-brand-500" />
                <span>+255 692 060 499</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-brand-500" />
                <span>info@ceostore.co.tz</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={18} className="text-brand-500" />
                <span>Makomeni, Zanzibar</span>
              </li>
            </ul>
            <div className="flex gap-4 mt-6">
              <button onClick={() => openSocial('Instagram')} className="text-gray-400 hover:text-white transition-colors" aria-label="Instagram"><Instagram size={20} /></button>
              <button onClick={() => openSocial('Facebook')} className="text-gray-400 hover:text-white transition-colors" aria-label="Facebook"><Facebook size={20} /></button>
              <button onClick={() => openSocial('Twitter')} className="text-gray-400 hover:text-white transition-colors" aria-label="Twitter"><Twitter size={20} /></button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-xs text-slate-500">
          &copy; {new Date().getFullYear()} CEO Store. Haki zote zimehifadhiwa.
        </div>
      </div>
    </footer>
  );
};

export default Footer;