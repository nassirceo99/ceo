import { ServiceCategory, ServiceItem } from './types';

export const WHATSAPP_NUMBER = "255692060499";

export const SERVICES: ServiceItem[] = [
  {
    id: '1',
    title: 'Kadi za Harusi (Wedding Cards)',
    category: ServiceCategory.CARDS,
    description: 'Kadi za kisasa za harusi, send-off, na kitchen party. Tunabuni kulingana na rangi ya sherehe yako.',
    priceStart: 'Tsh 50,000',
    imageUrl: 'https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    title: 'Biashara Poster Design',
    category: ServiceCategory.GRAPHICS,
    description: 'Mabango ya kuvutia kwa ajili ya kutangaza biashara yako mtandaoni (Instagram/Facebook).',
    priceStart: 'Tsh 15,000',
    imageUrl: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    title: 'Corporate Website Design',
    category: ServiceCategory.WEB_DESIGN,
    description: 'Tovuti za kisasa kwa ajili ya kampuni au taasisi. Responsive na SEO friendly.',
    priceStart: 'Tsh 350,000',
    imageUrl: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '4',
    title: 'Inventory Management System',
    category: ServiceCategory.SYSTEMS,
    description: 'Mfumo wa kusimamia stoo na mauzo kwa ajili ya maduka na supermarkets.',
    priceStart: 'Maelewano',
    imageUrl: 'https://images.unsplash.com/photo-1586880244406-556ebe35f282?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '5',
    title: 'Logo Design & Branding',
    category: ServiceCategory.GRAPHICS,
    description: 'Nembo (Logo) ya kipekee kwa ajili ya utambulisho wa biashara yako.',
    priceStart: 'Tsh 30,000',
    imageUrl: 'https://images.unsplash.com/photo-1629752187687-3d3c7ea3a21b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '6',
    title: 'School Management System',
    category: ServiceCategory.SYSTEMS,
    description: 'Mfumo wa kusimamia shule: wanafunzi, ada, matokeo na walimu.',
    priceStart: 'Maelewano',
    imageUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '7',
    title: 'E-commerce Website',
    category: ServiceCategory.WEB_DESIGN,
    description: 'Duka la mtandaoni lenye uwezo wa kupokea malipo kwa simu na kadi.',
    priceStart: 'Tsh 500,000',
    imageUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '8',
    title: 'Video Ads & Motion Graphics',
    category: ServiceCategory.MARKETING,
    description: 'Video fupi za matangazo kwa ajili ya Status na Reels.',
    priceStart: 'Tsh 40,000',
    imageUrl: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=800'
  }
];