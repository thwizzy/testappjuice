import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bike, Star, School, Sparkles, Timer } from 'lucide-react';
import { JUICES } from '../constants';
import { formatUGX } from '../utils/currency';

const Home: React.FC = () => {
  const featured = JUICES.filter((j) => j.isOffer || j.id === 'solar-flare').slice(0, 3);

  return (
    <div className="animate-fade-up space-y-16 pb-10 sm:space-y-24">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/60 shadow-2xl shadow-cyan-950/10">
          <img
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=2200"
            className="h-[75vh] w-full object-cover"
            alt="Students on campus"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/55 to-slate-900/15" />

          <div className="absolute inset-0 z-10 flex items-end p-8 sm:p-12 lg:p-16">
            <div className="max-w-3xl space-y-7 text-white">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 text-orange-300" />
                Free Hostel Delivery
              </div>

              <div className="space-y-4">
                <h1 className="font-serif text-5xl font-bold italic leading-[0.9] sm:text-7xl lg:text-8xl">
                  Stay Sharp. <br /> Stay Fresh.
                </h1>
                <p className="max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
                  Clean, cold-pressed nutrition for students who need reliable energy through classes,
                  training, and late-night deadlines.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  to="/shop"
                  className="btn-primary inline-flex items-center gap-2 rounded-2xl px-7 py-3.5 text-sm font-bold shadow-lg shadow-cyan-950/25"
                >
                  Explore Menu
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/offers"
                  className="btn-secondary inline-flex items-center gap-2 rounded-2xl px-7 py-3.5 text-sm font-bold"
                >
                  Student Offers
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-3 pt-3 sm:grid-cols-3 sm:gap-4">
                <div className="rounded-2xl border border-white/20 bg-black/15 px-4 py-3 backdrop-blur-sm">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-slate-300">Delivery Window</p>
                  <p className="mt-1 text-sm font-semibold">Under 35 minutes</p>
                </div>
                <div className="rounded-2xl border border-white/20 bg-black/15 px-4 py-3 backdrop-blur-sm">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-slate-300">Pressed Daily</p>
                  <p className="mt-1 text-sm font-semibold">Small-batch only</p>
                </div>
                <div className="rounded-2xl border border-white/20 bg-black/15 px-4 py-3 backdrop-blur-sm">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-slate-300">Campus Rating</p>
                  <p className="mt-1 text-sm font-semibold">4.9 / 5 avg</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
        <article className="surface-card p-7 transition-transform duration-300 hover:-translate-y-1">
          <div className="mb-5 inline-flex rounded-xl bg-cyan-50 p-3 text-cyan-800">
            <Bike className="h-5 w-5" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">Room-Door Delivery</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Share your hostel and room number and we deliver cold and sealed, right when you need it.
          </p>
        </article>

        <article className="surface-card p-7 transition-transform duration-300 hover:-translate-y-1">
          <div className="mb-5 inline-flex rounded-xl bg-orange-50 p-3 text-orange-700">
            <School className="h-5 w-5" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">Designed for Students</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Focus support, recovery blends, and practical pricing for regular ordering through the semester.
          </p>
        </article>

        <article className="surface-card p-7 transition-transform duration-300 hover:-translate-y-1">
          <div className="mb-5 inline-flex rounded-xl bg-violet-50 p-3 text-violet-700">
            <Star className="h-5 w-5" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">Premium Ingredients</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            No fillers, no shortcuts. Just ingredient-first recipes with transparent nutrition in every bottle.
          </p>
        </article>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2.5rem] border border-slate-200/70 bg-white/85 p-8 shadow-xl shadow-slate-900/5 sm:p-10 lg:p-12">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Top Picks</p>
              <h2 className="mt-2 font-serif text-4xl font-bold italic text-slate-900 sm:text-5xl">
                Campus Favorites
              </h2>
            </div>
            <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-900 hover:text-cyan-700">
              View full menu
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {featured.map((juice, idx) => (
              <article
                key={juice.id}
                className={`overflow-hidden rounded-[1.8rem] border border-slate-200 bg-white shadow-lg shadow-slate-900/5 transition duration-300 hover:-translate-y-1 ${
                  idx === 1 ? 'float-gentle' : ''
                }`}
              >
                <div className="relative h-64 overflow-hidden bg-slate-100">
                  <img
                    src={juice.image}
                    alt={juice.name}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute right-4 top-4 rounded-full bg-white/95 px-3 py-1 text-sm font-bold text-slate-900">
                    {formatUGX(juice.price)}
                  </div>
                  {juice.isOffer && (
                    <div className="absolute left-4 top-4 rounded-full bg-orange-500 px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-white">
                      Offer
                    </div>
                  )}
                </div>
                <div className="space-y-4 p-6">
                  <h3 className="text-2xl font-bold text-slate-900">{juice.name}</h3>
                  <p className="line-clamp-2 text-sm leading-relaxed text-slate-600">{juice.description}</p>
                  <Link
                    to="/shop"
                    className="btn-primary inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold"
                  >
                    Order now
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-slate-950 p-10 text-white sm:p-14 lg:p-16">
          <div className="absolute -right-24 -top-20 h-64 w-64 rounded-full bg-cyan-500/20 blur-3xl" />
          <div className="absolute -bottom-20 left-10 h-56 w-56 rounded-full bg-orange-500/20 blur-3xl" />

          <div className="relative z-10 max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-slate-200">
              <Timer className="h-4 w-4 text-cyan-300" />
              Weekly plans available
            </div>
            <h2 className="font-serif text-4xl font-bold italic sm:text-6xl">
              Build your smart weekly juice routine.
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Choose a bundle once, keep energy steady all week, and pause anytime during exam breaks.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/offers" className="btn-primary rounded-2xl px-6 py-3 text-sm font-bold">
                View Plans
              </Link>
              <Link to="/contact" className="btn-secondary rounded-2xl px-6 py-3 text-sm font-bold">
                Talk to us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
