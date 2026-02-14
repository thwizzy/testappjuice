import React from 'react';
import { Instagram, Twitter, Facebook, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="mt-20 rounded-t-[3rem] border-t border-white/40 bg-slate-950 px-4 py-16 text-slate-300 sm:mt-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-4">
        <div className="space-y-6 md:col-span-2">
          <div className="space-y-3">
            <h2 className="font-serif text-3xl font-bold italic text-white">Zest & Bloom</h2>
            <p className="max-w-md text-sm leading-relaxed text-slate-400">
              Cold-pressed juices designed for campus life: clean ingredients, reliable delivery,
              and a menu that keeps up with your busiest weeks.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a href="#" className="rounded-xl border border-slate-700 p-2.5 transition hover:border-cyan-400 hover:text-white">
              <Instagram className="h-4 w-4" />
            </a>
            <a href="#" className="rounded-xl border border-slate-700 p-2.5 transition hover:border-cyan-400 hover:text-white">
              <Twitter className="h-4 w-4" />
            </a>
            <a href="#" className="rounded-xl border border-slate-700 p-2.5 transition hover:border-cyan-400 hover:text-white">
              <Facebook className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Navigate</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <Link to="/" className="group inline-flex items-center gap-1.5 transition hover:text-white">
                Home
                <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
              </Link>
            </li>
            <li>
              <Link to="/shop" className="group inline-flex items-center gap-1.5 transition hover:text-white">
                Shop
                <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
              </Link>
            </li>
            <li>
              <Link to="/offers" className="group inline-flex items-center gap-1.5 transition hover:text-white">
                Offers
                <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
              </Link>
            </li>
            <li>
              <Link to="/contact" className="group inline-flex items-center gap-1.5 transition hover:text-white">
                Contact
                <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Support</h3>
          <ul className="space-y-3 text-sm text-slate-400">
            <li>
              <Link to="/about" className="transition hover:text-white">
                Our Story
              </Link>
            </li>
            <li>
              <a href="#" className="transition hover:text-white">
                Delivery Zones
              </a>
            </li>
            <li>
              <a href="#" className="transition hover:text-white">
                Campus Partners
              </a>
            </li>
            <li>
              <a href="#" className="transition hover:text-white">
                Freshness Policy
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-slate-800 pt-8 text-xs text-slate-500 sm:flex-row">
        <p>&copy; {new Date().getFullYear()} Zest & Bloom Co. All rights reserved.</p>
        <p className="text-slate-400">Built for fast campus delivery.</p>
      </div>
    </footer>
  );
};

export default Footer;
