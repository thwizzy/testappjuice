
import React from 'react';
// Re-importing useLocation from react-router-dom
import { useLocation } from 'react-router-dom';
import { JUICES } from '../constants';
import { Product } from '../types';
import { ShoppingCart, Info, Search } from 'lucide-react';
import { formatUGX } from '../utils/currency';

interface ShopProps {
  onAddToCart: (product: Product) => void;
}

const Shop: React.FC<ShopProps> = ({ onAddToCart }) => {
  const [filter, setFilter] = React.useState<string>('All');
  const location = useLocation();
  
  // Get search from global navbar query
  const queryParams = new URLSearchParams(location.search);
  const search = queryParams.get('search') || '';

  const categories = ['All', 'Bundle', 'Green', 'Citrus', 'Roots', 'Sweet'];

  const filteredJuices = JUICES.filter(juice => {
    const matchesCategory = filter === 'All' || juice.category === filter;
    const matchesSearch = !search || 
                         juice.name.toLowerCase().includes(search.toLowerCase()) || 
                         juice.ingredients.some(i => i.toLowerCase().includes(search.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-up">
      <div className="mb-12 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-5xl font-serif italic font-bold text-emerald-900">
              {search ? `Searching for "${search}"` : 'The Fresh Menu'}
            </h1>
            <p className="text-stone-500 max-w-xl">
              Artisanal blends, cold-pressed daily and delivered to your doorstep.
            </p>
          </div>
          <div className="flex items-center gap-2 bg-emerald-50 text-emerald-800 px-4 py-2 rounded-2xl border border-emerald-100 text-xs font-semibold">
            <Info className="w-4 h-4" /> All orders delivered cold within 2 hours of pressing.
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2 pt-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                filter === cat 
                  ? 'bg-emerald-900 text-white shadow-lg shadow-emerald-900/20' 
                  : 'bg-white text-stone-600 border border-stone-200 hover:border-emerald-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filteredJuices.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredJuices.map((juice) => (
            <div key={juice.id} className={`group flex flex-col h-full bg-white border ${juice.isOffer ? 'border-amber-200 shadow-amber-900/5 shadow-xl' : 'border-stone-100'} rounded-[2.5rem] overflow-hidden hover:shadow-2xl transition-all duration-500`}>
              <div className="relative h-72 overflow-hidden bg-stone-100">
                <img src={juice.image} alt={juice.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                {juice.isOffer && (
                  <div className="absolute top-6 left-6 flex items-center gap-2">
                    <span className="bg-amber-500 text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg">
                      Best Value
                    </span>
                  </div>
                )}
                <div className="absolute top-6 right-6">
                   <span className={`text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full text-white ${juice.color}`}>
                    {juice.category}
                  </span>
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-emerald-950 leading-tight">{juice.name}</h3>
                  <div className="text-right">
                    <span className="text-xl font-bold text-emerald-800">{formatUGX(juice.price)}</span>
                  </div>
                </div>
                <p className="text-stone-500 text-sm mb-6 leading-relaxed line-clamp-2">{juice.description}</p>
                
                <div className="flex flex-wrap gap-1.5 mb-8">
                  {juice.ingredients.slice(0, 3).map(ing => (
                    <span key={ing} className="text-[10px] font-bold uppercase text-stone-400 bg-stone-50 px-2.5 py-1 rounded-lg">
                      {ing}
                    </span>
                  ))}
                </div>

                <div className="mt-auto">
                  <button 
                    onClick={() => onAddToCart(juice)}
                    className={`w-full flex items-center justify-center py-4 ${juice.isOffer ? 'bg-amber-500 hover:bg-amber-600' : 'bg-emerald-900 hover:bg-emerald-800'} text-white rounded-[1.25rem] transition-all group font-bold shadow-lg shadow-black/5 active:scale-95`}
                  >
                    <ShoppingCart className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                    Add to Delivery
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-32 bg-stone-100/50 rounded-[3rem] border border-dashed border-stone-200">
          <div className="inline-flex items-center justify-center p-4 bg-stone-200 text-stone-400 rounded-full mb-4">
            <Search className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-stone-700">No juices found</h3>
          <p className="text-stone-500 mt-2">Try adjusting your search or filters.</p>
          <button 
            onClick={() => {setFilter('All'); window.history.replaceState({}, '', '/shop');}} 
            className="mt-6 text-emerald-800 font-bold hover:underline"
          >
            Clear everything
          </button>
        </div>
      )}
    </div>
  );
};

export default Shop;
