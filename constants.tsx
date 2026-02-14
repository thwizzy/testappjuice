
import { Product } from './types';

export const JUICES: Product[] = [
  {
    id: 'exam-survival-kit',
    name: 'Exam Survival Kit',
    description: 'A 3-pack bundle for long study nights: 1 Emerald Glow, 1 Solar Flare, 1 Ruby Roots.',
    price: 21.00,
    category: 'Bundle',
    isOffer: true,
    image: 'https://images.unsplash.com/photo-1540331547168-8b63109225b7?auto=format&fit=crop&q=80&w=800',
    color: 'bg-emerald-900',
    ingredients: ['Mixed Blends', 'Natural Caffeine', 'Vitamins'],
    nutrients: { calories: 410, vitaminC: '150%', energy: 'Ultimate' }
  },
  {
    id: 'emerald-glow',
    name: 'Emerald Glow',
    description: 'A crisp, detoxifying blend. Perfect for a morning post-party reset.',
    price: 8.50,
    category: 'Green',
    image: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?auto=format&fit=crop&q=80&w=800',
    color: 'bg-emerald-500',
    ingredients: ['Organic Kale', 'Green Apple', 'Cucumber', 'Lemon', 'Ginger'],
    nutrients: { calories: 120, vitaminC: '45%', energy: 'Steady' }
  },
  {
    id: 'solar-flare',
    name: 'Solar Flare',
    description: 'Vibrant orange and turmeric. Better than a caffeine crash before a 9AM lecture.',
    price: 7.50,
    category: 'Citrus',
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&q=80&w=800',
    color: 'bg-orange-500',
    ingredients: ['Navel Orange', 'Turmeric', 'Black Pepper', 'Carrot'],
    nutrients: { calories: 150, vitaminC: '120%', energy: 'High' }
  },
  {
    id: 'ruby-roots',
    name: 'Ruby Roots',
    description: 'Earthy beet meets ginger. Natural stamina for the gym or late nights.',
    price: 8.00,
    category: 'Roots',
    image: 'https://images.unsplash.com/photo-1622597467836-f3285f2131b3?auto=format&fit=crop&q=80&w=800',
    color: 'bg-rose-600',
    ingredients: ['Red Beet', 'Carrot', 'Ginger', 'Apple'],
    nutrients: { calories: 140, vitaminC: '25%', energy: 'Long-lasting' }
  },
  {
    id: 'crimson-berry',
    name: 'Crimson Berry',
    description: 'Antioxidant-rich pomegranate and raspberry. The ultimate brain-food treat.',
    price: 9.00,
    category: 'Sweet',
    image: 'https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?auto=format&fit=crop&q=80&w=800',
    color: 'bg-red-500',
    ingredients: ['Pomegranate', 'Raspberry', 'Mint', 'Coconut Water'],
    nutrients: { calories: 180, vitaminC: '60%', energy: 'Quick Boost' }
  },
  {
    id: 'citrus-zen',
    name: 'Citrus Zen',
    description: 'Smooth grapefruit and honey. Keeps your immunity strong in cramped dorms.',
    price: 7.00,
    category: 'Citrus',
    image: 'https://images.unsplash.com/photo-1543233604-3b4233cd672b?auto=format&fit=crop&q=80&w=800',
    color: 'bg-yellow-400',
    ingredients: ['Grapefruit', 'Lime', 'Raw Honey', 'Filtered Water'],
    nutrients: { calories: 90, vitaminC: '85%', energy: 'Refreshing' }
  }
];
