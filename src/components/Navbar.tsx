import { useState } from 'react';
import { Smartphone, Menu, X, Search, Phone, LogIn } from 'lucide-react';
import { SHOP, telLink, whatsappLink } from '@/lib/shop';
import { navigate } from '@/lib/router';

const CATEGORIES = [
  { slug: 'mobile-covers', name: 'Mobile Covers' },
  { slug: 'tempered-glass', name: 'Tempered Glass' },
  { slug: 'second-hand-mobiles', name: 'Second Hand Mobiles' },
  { slug: 'chargers-cables', name: 'Chargers & Cables' },
  { slug: 'earphones-headphones', name: 'Earphones & Headphones' },
  { slug: 'power-banks', name: 'Power Banks' },
  { slug: 'holders-stands', name: 'Holders & Stands' },
  { slug: 'bluetooth-speakers', name: 'Bluetooth Speakers' },
  { slug: 'smart-watches', name: 'Smart Watches' },
  { slug: 'skins-stickers', name: 'Skins & Stickers' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = search.trim();
    if (q) {
      navigate(`/search?q=${encodeURIComponent(q)}`);
      setOpen(false);
    }
  };

  const go = (path: string) => {
    navigate(path);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0a1733] text-white shadow-lg">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          <button
            onClick={() => go('/')}
            className="flex shrink-0 items-center gap-2"
            aria-label={SHOP.name}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500">
              <Smartphone className="h-5 w-5" />
            </span>
            <span className="hidden text-sm font-bold leading-tight sm:block md:text-base">
              Rajeshwar
              <br />
              Mobile Accessories
            </span>
            <span className="text-base font-bold sm:hidden">RMA</span>
          </button>

          <form onSubmit={submitSearch} className="hidden flex-1 md:block">
            <div className="relative mx-auto max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full rounded-full bg-white/10 py-2 pl-9 pr-4 text-sm text-white placeholder-gray-300 outline-none ring-orange-400 transition focus:bg-white/20 focus:ring-2"
              />
            </div>
          </form>

          <nav className="hidden items-center gap-1 lg:flex">
            <button onClick={() => go('/')} className="rounded-md px-3 py-2 text-sm font-medium hover:bg-white/10">
              Home
            </button>
            <button onClick={() => go('/about')} className="rounded-md px-3 py-2 text-sm font-medium hover:bg-white/10">
              About
            </button>
            <button onClick={() => go('/contact')} className="rounded-md px-3 py-2 text-sm font-medium hover:bg-white/10">
              Contact
            </button>
            <button
              onClick={() => go('/login')}
              className="flex items-center gap-1 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              <LogIn className="h-4 w-4" /> Login
            </button>
            <a
              href={telLink()}
              className="ml-1 flex items-center gap-1 rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-600"
            >
              <Phone className="h-4 w-4" /> Call
            </a>
          </nav>

          <button
            onClick={() => setOpen(!open)}
            className="rounded-md p-2 hover:bg-white/10 lg:hidden"
            aria-label="Menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#0a1733] px-4 pb-4 lg:hidden">
          <form onSubmit={submitSearch} className="mb-3 mt-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full rounded-full bg-white/10 py-2 pl-9 pr-4 text-sm text-white placeholder-gray-300 outline-none ring-orange-400 focus:bg-white/20 focus:ring-2"
              />
            </div>
          </form>
          <button onClick={() => go('/')} className="block w-full rounded-md px-3 py-2 text-left text-sm hover:bg-white/10">
            Home
          </button>
          <div className="px-3 pt-2 pb-1 text-xs font-semibold uppercase tracking-wide text-orange-400">Categories</div>
          <div className="max-h-60 overflow-y-auto">
            {CATEGORIES.map((c) => (
              <button
                key={c.slug}
                onClick={() => go(`/category/${c.slug}`)}
                className="block w-full rounded-md px-3 py-2 text-left text-sm hover:bg-white/10"
              >
                {c.name}
              </button>
            ))}
          </div>
          <button onClick={() => go('/about')} className="mt-1 block w-full rounded-md px-3 py-2 text-left text-sm hover:bg-white/10">
            About
          </button>
          <button onClick={() => go('/contact')} className="block w-full rounded-md px-3 py-2 text-left text-sm hover:bg-white/10">
            Contact
          </button>
          <button onClick={() => go('/login')} className="flex w-full items-center gap-1.5 rounded-md px-3 py-2 text-left text-sm hover:bg-white/10">
            <LogIn className="h-4 w-4" /> Admin Login
          </button>
          <div className="mt-3 flex gap-2">
            <a
              href={telLink()}
              className="flex flex-1 items-center justify-center gap-1 rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white"
            >
              <Phone className="h-4 w-4" /> Call Now
            </a>
            <a
              href={whatsappLink('Hi, I would like to know about your products.')}
              target="_blank"
              rel="noreferrer"
              className="flex flex-1 items-center justify-center gap-1 rounded-full bg-green-600 px-4 py-2 text-sm font-semibold text-white"
            >
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
