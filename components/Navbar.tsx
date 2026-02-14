import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, Menu, X, Search } from 'lucide-react';
import { JUICES } from '../constants';
import { formatUGX } from '../utils/currency';

interface NavbarProps {
  cartCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSearchInput, setActiveSearchInput] = useState<'desktop' | 'mobile' | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = params.get('search');
    if (location.pathname === '/shop' && q) {
      setSearchQuery(q);
    } else if (location.pathname !== '/shop') {
      setSearchQuery('');
    }
  }, [location.pathname, location.search]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!normalizedQuery) {
      return [];
    }

    return JUICES.filter((juice) => {
      return (
        juice.name.toLowerCase().includes(normalizedQuery) ||
        juice.ingredients.some((ingredient) => ingredient.toLowerCase().includes(normalizedQuery))
      );
    }).slice(0, 6);
  }, [normalizedQuery]);

  const runSearch = (value: string, replace = false) => {
    const next = value.trim();
    if (!next) {
      if (location.pathname === '/shop') {
        navigate('/shop', replace ? { replace: true } : undefined);
      }
      return;
    }
    navigate(`/shop?search=${encodeURIComponent(next)}`, replace ? { replace: true } : undefined);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    runSearch(searchQuery);
    setActiveSearchInput(null);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    if (location.pathname === '/shop') {
      runSearch(value, true);
    }
  };

  const handleSearchPick = (value: string) => {
    setSearchQuery(value);
    runSearch(value);
    setActiveSearchInput(null);
    setIsOpen(false);
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Offers', path: '/offers' },
    { name: 'Contact', path: '/contact' },
    { name: 'About', path: '/about' },
  ];

  const isActive = (path: string) => location.pathname === path;

  const showDesktopPopup = activeSearchInput === 'desktop' && normalizedQuery.length > 0;
  const showMobilePopup = activeSearchInput === 'mobile' && normalizedQuery.length > 0;

  const renderSearchField = (variant: 'desktop' | 'mobile') => {
    const isDesktop = variant === 'desktop';
    const showPopup = isDesktop ? showDesktopPopup : showMobilePopup;
    const formClass = isDesktop ? 'relative flex items-center w-full' : 'relative w-full';
    const inputClass = `w-full rounded-3xl border border-white/70 bg-white/90 py-3 pl-11 pr-4 text-sm text-slate-700 shadow-lg shadow-slate-900/5 transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-500/30 outline-none ${isDesktop ? 'sm:py-3.5' : 'py-3'}`;

    return (
      <div className={`relative ${isDesktop ? 'max-w-2xl' : ''}`}>
        <form onSubmit={handleSearch} className={formClass}>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search blends or ingredients"
            value={searchQuery}
            onFocus={() => setActiveSearchInput(variant)}
            onBlur={() => setTimeout(() => setActiveSearchInput((prev) => (prev === variant ? null : prev)), 120)}
            onChange={(e) => handleSearchChange(e.target.value)}
            className={inputClass}
            aria-label="Search juices"
          />
        </form>

        {showPopup && (
          <div className="absolute left-0 right-0 top-full z-40 mt-3 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">
            {searchResults.length > 0 ? (
              <ul className="max-h-80 overflow-y-auto py-1">
                {searchResults.map((result) => (
                  <li key={`${variant}-${result.id}`}>
                    <button
                      type="button"
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => handleSearchPick(result.name)}
                      className="flex w-full items-start justify-between gap-3 px-3 py-2.5 text-left transition hover:bg-cyan-50"
                    >
                      <span>
                        <span className="block text-sm font-semibold text-slate-800">{result.name}</span>
                        <span className="block text-xs text-slate-500">{result.ingredients.slice(0, 2).join(', ')}</span>
                      </span>
                      <span className="text-xs font-bold text-cyan-900">{formatUGX(result.price)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-3 py-3 text-sm text-slate-500">No matching juices. Press Enter to view the full menu.</p>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <header className={`sticky top-4 z-50 px-2 sm:px-4 transition-all duration-300 ${isScrolled ? 'blurred-header' : ''}`}>
      <div className="mx-auto max-w-7xl">
        <div
          className={`surface-glass w-full rounded-[2rem] border border-white/40 px-4 py-3 shadow-2xl transition-all duration-300 ${
            isScrolled ? 'shadow-cyan-900/20 bg-white/80 backdrop-blur-xl' : 'shadow-cyan-900/10 bg-white/70 backdrop-blur-xl'
          }`}
        >
          <div className="flex w-full flex-col gap-3 md:flex-row md:items-center">
            <div className="flex items-center gap-2">
              <Link
                to="/"
                className="shrink-0 rounded-2xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-white shadow-lg transition hover:brightness-105 sm:text-sm sm:px-5"
              >
                Zest & Bloom
              </Link>
              <span className="hidden text-xs font-semibold uppercase tracking-[0.24em] text-stone-500 md:inline">Fresh Campus Fuel</span>
            </div>

            <div className="hidden flex-1 md:block">
              {renderSearchField('desktop')}
            </div>

            <nav className="hidden items-center gap-2 md:ml-auto lg:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`rounded-2xl px-4 py-2 text-sm font-semibold transition-all ${
                    isActive(link.path)
                      ? 'bg-cyan-900 text-white shadow-lg shadow-cyan-900/30'
                      : 'text-slate-600 hover:bg-white hover:text-cyan-900'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            <div className="ml-auto flex items-center gap-2 md:ml-0">
              <Link
                to="/cart"
                className="relative flex items-center gap-1 rounded-2xl bg-white/70 px-3 py-2 text-cyan-900 shadow-md shadow-cyan-900/10 transition hover:shadow-cyan-900/30"
                aria-label="View cart"
              >
                <ShoppingBag className="h-5 w-5" />
                <span className="text-sm font-semibold">{cartCount || 0}</span>
                {cartCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-white shadow">
                    {cartCount}
                  </span>
                )}
              </Link>
              <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                className="rounded-2xl border border-white/50 bg-white/80 p-2 text-slate-700 shadow-lg shadow-slate-900/10 transition hover:border-cyan-300 lg:hidden"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <div className="mt-3 md:hidden">
            {renderSearchField('mobile')}
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="mx-auto mt-3 max-w-7xl px-2 sm:px-4">
          <div className="surface-glass rounded-[2rem] border border-white/40 p-4 shadow-2xl shadow-cyan-900/10">
            <nav className="grid grid-cols-1 gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                    isActive(link.path)
                      ? 'bg-cyan-900 text-white shadow-lg shadow-cyan-900/20'
                      : 'text-slate-700 hover:bg-white/80 hover:text-cyan-900'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
