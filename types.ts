
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Green' | 'Citrus' | 'Roots' | 'Sweet' | 'Bundle';
  image: string;
  color: string;
  ingredients: string[];
  isOffer?: boolean;
  nutrients: {
    calories: number;
    vitaminC: string;
    energy: string;
  };
}

export interface CartItem extends Product {
  quantity: number;
}

export interface RecommendationResponse {
  recommendedJuiceId: string;
  personalizedReason: string;
  healthTip: string;
}

export interface DeliveryDetails {
  hostel: string;
  roomNumber: string;
  phoneNumber: string;
  notes: string;
}

export const HOSTELS = [
  'Main Campus Hall',
  'East Wing Residence',
  'Riverside Apartments',
  'The Scholar Inn',
  'North Plaza Hostel',
  'University Suites'
] as const;
