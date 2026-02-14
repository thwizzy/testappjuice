
import React from 'react';
import { Link } from 'react-router-dom';
import { JUICES } from '../constants';
import { Product } from '../types';
import { ShoppingCart, Sparkles, Zap, Timer, ArrowRight } from 'lucide-react';
import { formatUGX } from '../utils/currency';

interface OffersProps {
  onAddToCart: (product: Product) => void;
}

const Offers: React.FC<OffersProps> = ({ onAddToCart }) => {
  const offers = JUICES.filter(j => j.isOffer);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-up">
      {/* Hero */}
      <div className="relative overflow-hidden bg-emerald-900 rounded-[3rem] p-12 mb-16 text-white shadow-2xl">
        <div className="relative z-10 max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur rounded-full text-xs font-bold uppercase tracking-widest border border-white/20">
            <Sparkles className="w-4 h-4 text-amber-400" /> Student Exclusives
          </div>
          <h1 className="text-5xl md:text-7xl font-serif italic font-bold leading-tight">
            Study Fuel <br /> for Less.
          </h1>
          <p className="text-emerald-100 text-lg max-w-md">
            We know the grind. Our student bundles are designed to keep you alert and healthy through the longest library sessions.
          </p>
          <div className="flex items-center gap-8 pt-4">
            <div className="flex items-center gap-2">
                <Timer className="w-5 h-5 text-amber-400" />
                <span className="text-sm font-semibold">Fast Hostel Delivery</span>
            </div>
            <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-400" />
                <span className="text-sm font-semibold">Weekly Refresh</span>
            </div>
          </div>
        </div>
        {/* Abstract shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-400/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-amber-500/10 rounded-full blur-2xl translate-y-1/2"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {offers.map((juice) => (
          <div key={juice.id} className="group bg-white rounded-[3rem] overflow-hidden border border-stone-100 shadow-xl hover:shadow-2xl transition-all flex flex-col md:flex-row h-full">
            <div className="w-full md:w-1/2 h-64 md:h-auto overflow-hidden">
              <img src={juice.image} alt={juice.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="w-full md:w-1/2 p-10 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <h3 className="text-3xl font-bold text-emerald-950">{juice.name}</h3>
                  <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-3 py-1 rounded-full uppercase">Deal</span>
                </div>
                <p className="text-stone-500 text-sm leading-relaxed">{juice.description}</p>
                <div className="pt-2">
                  <span className="text-3xl font-black text-emerald-900">{formatUGX(juice.price)}</span>
                  <span className="text-stone-400 text-sm ml-2 line-through">{formatUGX(juice.price * 1.25)}</span>
                </div>
              </div>
              <button 
                onClick={() => onAddToCart(juice)}
                className="mt-8 w-full py-4 bg-emerald-900 text-white rounded-2xl font-bold hover:bg-emerald-800 transition-all shadow-lg flex items-center justify-center gap-2 active:scale-95"
              >
                Claim Offer <ShoppingCart className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Subscription Teaser */}
      <div className="mt-20 bg-stone-100 rounded-[3rem] p-12 text-center space-y-6">
        <h2 className="text-3xl font-serif italic font-bold text-stone-900">Never Run Empty</h2>
        <p className="text-stone-600 max-w-xl mx-auto">Subscribe for weekly hostel delivery and get an extra 10% off your total. Pause or cancel anytime.</p>
        <Link to="/contact" className="inline-flex items-center gap-2 text-emerald-900 font-bold hover:underline">
            Inquire about weekly subscriptions <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};

export default Offers;
