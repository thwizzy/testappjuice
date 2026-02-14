
import React from 'react';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20 space-y-24 animate-fade-up">
      <section className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <h1 className="text-5xl font-serif italic font-bold">Rooted in <br /> Purity.</h1>
          <p className="text-stone-600 text-lg leading-relaxed">
            Zest & Bloom began in a small kitchen with a big mission: to make high-vibrancy nutrition accessible without compromising on taste or ethics.
          </p>
          <p className="text-stone-600 leading-relaxed">
            We saw a world of "healthy" drinks packed with hidden sugars, preservatives, and pasteurized shells of fruit. We decided to do things differently. By using cold-press technology, we ensure that every bottle delivered to you contains the maximum amount of vitamins, minerals, and enzymes.
          </p>
        </div>
        <div className="relative">
          <img src="https://images.unsplash.com/photo-1576085898323-218158fd4827?auto=format&fit=crop&q=80&w=1000" className="rounded-3xl shadow-2xl" alt="Juice being poured" />
          <div className="absolute -bottom-8 -left-8 bg-emerald-600 p-8 rounded-2xl text-white shadow-xl hidden lg:block">
            <p className="text-4xl font-serif italic font-bold mb-1">0%</p>
            <p className="text-sm font-semibold opacity-80">Preservatives used since 2018</p>
          </div>
        </div>
      </section>

      <section className="bg-emerald-900 rounded-[3rem] p-12 md:p-24 text-white">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h2 className="text-4xl font-serif italic font-bold">Our Three Core Beliefs</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-8">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-emerald-400">Honesty</h3>
              <p className="text-emerald-100/70 text-sm">Every ingredient is on the label. We never use "natural flavors" or fillers.</p>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-emerald-400">Earth First</h3>
              <p className="text-emerald-100/70 text-sm">From composting our pulp to using glass bottles, our footprint stays small.</p>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-emerald-400">Wellness</h3>
              <p className="text-emerald-100/70 text-sm">We believe nutrition is the foundation of a joyful, active life.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
         <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1000" className="rounded-3xl shadow-xl order-2 md:order-1" alt="Farmer" />
        <div className="space-y-6 order-1 md:order-2">
          <h2 className="text-4xl font-serif italic font-bold">Farm-to-Fridge</h2>
          <p className="text-stone-600 leading-relaxed">
            Our relationships with local farmers allow us to pick produce at peak ripeness. By reducing the time from soil to bottle, we preserve the life-force of the plants. Most of our juices are pressed and delivered within 24 hours of harvest.
          </p>
          <div className="pt-4">
            <Link to="/shop" className="inline-block py-3 px-8 bg-emerald-700 text-white font-bold rounded-full hover:bg-emerald-800 transition-colors">
              Taste the Difference
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
