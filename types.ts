export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  price: string;
  features: string[];
  image: string;
}

export interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  image: string;
  date: string;
  gallery?: string[];
}

export enum PaymentMethod {
  CARD = 'CARD',
  TRANSFER = 'TRANSFER',
  VIRTUAL_ACCOUNT = 'VIRTUAL_ACCOUNT'
}

export interface OrderForm {
  name: string;
  company: string;
  phone: string;
  email: string;
  serviceId: string;
  date: string;
  requirements: string;
}