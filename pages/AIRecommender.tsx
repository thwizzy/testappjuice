
import React from 'react';
import { Sparkles, Loader2, RefreshCw, ShoppingCart, ArrowLeft } from 'lucide-react';
import { getJuiceRecommendation } from '../services/geminiService';
import { JUICES } from '../constants';
import { Product, RecommendationResponse } from '../types';
// Re-importing Link from react-router-dom
import { Link } from 'react-router-dom';

interface AIRecommenderProps {
  onAddToCart: (product: Product) => void;
}

const AIRecommender: React.FC<AIRecommenderProps> = ({ onAddToCart }) => {
  const [userInput, setUserInput] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [recommendation, setRecommendation] = React.useState<RecommendationResponse | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const handleRecommend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    setLoading(true);
    setError(null);
    const result = await getJuiceRecommendation(userInput);
    
    if (result) {
      setRecommendation(result);
    } else {
      setError("I couldn't find the perfect match right now. Please try again with a different description!");
    }
    setLoading(false);
  };

  const recommendedJuice = recommendation 
    ? JUICES.find(j => j.id === recommendation.recommendedJuiceId) 
    : null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="text-center mb-12 space-y-4">
        <div className="inline-flex items-center justify-center p-3 bg-amber-100 text-amber-600 rounded-full mb-4">
          <Sparkles className="w-8 h-8" />
        </div>
        <h1 className="text-4xl md:text-5xl font-serif italic font-bold">Meet Your Juice Sommelier</h1>
        <p className="text-stone-600 text-lg max-w-xl mx-auto">
          Tell me how you're feeling, what your health goals are, or what flavors you crave, 
          and I'll recommend the perfect blend for you.
        </p>
      </div>

      {!recommendation ? (
        <form onSubmit={handleRecommend} className="bg-white p-8 rounded-3xl shadow-sm border border-stone-200 space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-stone-700">What's your mood or goal today?</label>
            <textarea
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="e.g. 'I woke up feeling really tired and need a natural energy boost that isn't caffeine...'"
              className="w-full h-32 p-4 bg-stone-50 border border-stone-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none resize-none text-stone-800"
            />
          </div>
          <button
            type="submit"
            disabled={loading || !userInput.trim()}
            className="w-full py-4 bg-emerald-600 text-white font-bold rounded-2xl hover:bg-emerald-700 disabled:opacity-50 transition-all flex items-center justify-center"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Asking the Sommelier...
              </>
            ) : (
              'Get Recommendation'
            )}
          </button>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {['Energetic', 'Detox', 'Calm', 'Immunity'].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setUserInput(`I want to focus on ${tag.toLowerCase()} today.`)}
                className="py-2 text-xs font-semibold bg-stone-100 text-stone-600 rounded-full hover:bg-emerald-50 transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>
        </form>
      ) : (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-emerald-100">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="relative h-64 md:h-full min-h-[300px]">
                <img 
                  src={recommendedJuice?.image} 
                  alt={recommendedJuice?.name} 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute top-6 left-6">
                   <div className="bg-emerald-600 text-white px-4 py-1 rounded-full text-xs font-bold shadow-lg">
                    Perfect Match
                   </div>
                </div>
              </div>
              <div className="p-8 space-y-6">
                <div>
                  <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-1">Recommended for You</h2>
                  <h3 className="text-3xl font-bold">{recommendedJuice?.name}</h3>
                </div>
                
                <div className="space-y-2">
                  <p className="text-stone-800 font-medium italic">" {recommendation.personalizedReason} "</p>
                  <p className="text-stone-600 text-sm">{recommendedJuice?.description}</p>
                </div>

                <div className="bg-amber-50 p-4 rounded-xl border border-amber-100">
                  <p className="text-xs font-bold text-amber-700 uppercase mb-1 flex items-center">
                    <Sparkles className="w-3 h-3 mr-1" /> Sommelier Tip
                  </p>
                  <p className="text-sm text-stone-700">{recommendation.healthTip}</p>
                </div>

                <div className="pt-4 flex gap-4">
                  <button 
                    onClick={() => recommendedJuice && onAddToCart(recommendedJuice)}
                    className="flex-1 py-4 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-colors flex items-center justify-center"
                  >
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    Add to Cart
                  </button>
                  <button 
                    onClick={() => setRecommendation(null)}
                    className="p-4 bg-stone-100 text-stone-600 rounded-xl hover:bg-stone-200 transition-colors"
                    title="Try another"
                  >
                    <RefreshCw className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="text-center">
            <Link to="/shop" className="inline-flex items-center text-stone-500 hover:text-emerald-600 font-medium">
              <ArrowLeft className="w-4 h-4 mr-2" />
              View other options
            </Link>
          </div>
        </div>
      )}

      {error && (
        <div className="mt-8 p-4 bg-red-50 text-red-600 rounded-2xl text-center border border-red-100">
          {error}
        </div>
      )}
    </div>
  );
};

export default AIRecommender;
