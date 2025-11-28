export interface ServiceItem {
  id: string;
  title: string;
  category: ServiceCategory;
  description: string;
  priceStart?: string;
  imageUrl: string;
}

export enum ServiceCategory {
  ALL = 'Zote',
  GRAPHICS = 'Graphics & Design',
  WEB_DESIGN = 'Website Design',
  SYSTEMS = 'System Development',
  CARDS = 'Kadi & Mialiko',
  MARKETING = 'Matangazo'
}

export interface NavItem {
  label: string;
  href: string;
}