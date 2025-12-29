export enum ProductCategory {
  BIKES = 'Electric Motorcycles',
  BATTERIES = 'Batteries',
  MOTORS = 'Motors',
  CONTROLLERS = 'Controllers',
  ACCESSORIES = 'Accessories'
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  image: string;
  specs: {
    power?: string;
    battery?: string;
    voltage?: string;
    range?: string;
    speed?: string;
  };
  description: string;
  inStock: boolean;
  isNew?: boolean;
}

export interface ServicePackage {
  id: string;
  title: string;
  price: string;
  description: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  text: string;
  role: string;
  rating: number;
}

export interface CartItem extends Product {
  quantity: number;
}