import React from 'react';
import { MessageCircle } from 'lucide-react';
import { ServiceItem } from '../types';
import { WHATSAPP_NUMBER } from '../constants';

interface ServiceCardProps {
  service: ServiceItem;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const handleOrder = () => {
    const message = `Habari CEO Store, nimevutiwa na huduma ya *${service.title}*. Naomba kufahamu bei na maelezo zaidi.`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col h-full">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={service.imageUrl} 
          alt={service.title} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-semibold text-brand-700 shadow-sm">
          {service.category}
        </div>
      </div>
      
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-brand-600 transition-colors">
          {service.title}
        </h3>
        <p className="text-gray-600 text-sm mb-4 flex-1">
          {service.description}
        </p>
        
        <div className="mt-auto pt-4 border-t border-gray-100">
          <button
            onClick={handleOrder}
            className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg text-sm font-medium transition-colors shadow-sm"
          >
            <MessageCircle size={18} />
            Ulizia Huduma
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;