export interface Vehicle {
  id: number;
  name: string;
  brand: string;
  price: number;
  type: 'bike' | 'car';
  category: string;
  rating: number;
  mileage: string;
  engine: string;
  fuel?: string;
  colors: string[];
  transmission: string;
  seating: number;
  gallery: string[];
  features: string[];
  description: string;
  specs: string;
  imageUrl?: string;
  images?: string[];
}