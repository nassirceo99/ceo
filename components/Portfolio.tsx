import React from 'react';

const projects = [
  {
    id: 1,
    title: 'Harusi ya Juma & Neema',
    category: 'Wedding Card',
    imageUrl: 'https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 2,
    title: 'Zanzibar Spices Web',
    category: 'Website Design',
    imageUrl: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 3,
    title: 'Afya Kwanza Clinic',
    category: 'System Development',
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 4,
    title: 'Music Festival 2024',
    category: 'Poster Design',
    imageUrl: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 5,
    title: 'Luxury Hotel Branding',
    category: 'Logo & Branding',
    imageUrl: 'https://images.unsplash.com/photo-1629752187687-3d3c7ea3a21b?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 6,
    title: 'Supermarket POS',
    category: 'System Dashboard',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
  }
];

const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Kazi Zetu (Portfolio)
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            Hizi ni baadhi ya kazi ambazo tumewafanyia wateja wetu na wamefurahia huduma zetu.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="group relative overflow-hidden rounded-xl shadow-lg cursor-pointer h-72">
              <img 
                src={project.imageUrl} 
                alt={project.title} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-brand-400 text-sm font-medium mb-1 uppercase tracking-wider">{project.category}</span>
                <h3 className="text-white text-xl font-bold">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <a href="#contact" className="inline-block px-8 py-3 border border-brand-600 text-brand-600 font-medium rounded-full hover:bg-brand-600 hover:text-white transition-colors">
            Unahitaji Kazi Kama Hizi? Wasiliana Nasi
          </a>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;