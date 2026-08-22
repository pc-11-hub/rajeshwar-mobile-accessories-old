import { useEffect, useState } from 'react';
import { ArrowRight, Sparkles, Search as SearchIcon, MapPin, Phone, MessageCircle } from 'lucide-react';
import type { Category, ProductWithCategory } from '@/lib/types';
import { supabase } from '@/lib/supabase';
import { SHOP, telLink, whatsappLink } from '@/lib/shop';
import { navigate } from '@/lib/router';
import ProductCard from '@/components/ProductCard';

export default function HomePage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [arrivals, setArrivals] = useState<ProductWithCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    (async () => {
      const [catRes, prodRes] = await Promise.all([
        supabase.from('categories').select('*').order('sort_order'),
        supabase
          .from('products')
          .select('*, category:categories(*)')
          .order('created_at', { ascending: false })
          .limit(12),
      ]);
      setCategories(catRes.data || []);
      setArrivals((prodRes.data as unknown as ProductWithCategory[]) || []);
      setLoading(false);
    })();
  }, []);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = search.trim();
    if (q) navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0a1733] via-[#102046] to-[#0a1733] text-white">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #f97316 0, transparent 50%), radial-gradient(circle at 80% 20%, #3b82f6 0, transparent 50%)' }} />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:py-24">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/20 px-4 py-1.5 text-xs font-semibold text-orange-300">
              <Sparkles className="h-3.5 w-3.5" /> New Arrivals Updated Regularly
            </span>
            <h1 className="mt-5 text-3xl font-extrabold leading-tight sm:text-5xl">
              Rajeshwar Mobile
              <span className="block text-orange-400">Accessories</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-sm text-gray-300 sm:text-base">
              Browse the latest mobile accessories in stock. See what's new, then visit our shop
              or message us on WhatsApp to buy.
            </p>

            <form onSubmit={submitSearch} className="mx-auto mt-8 max-w-md">
              <div className="relative">
                <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search covers, chargers, earphones..."
                  className="w-full rounded-full bg-white py-3 pl-12 pr-28 text-sm text-gray-800 shadow-lg outline-none ring-orange-400 focus:ring-2"
                />
                <button type="submit" className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600">
                  Search
                </button>
              </div>
            </form>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href={whatsappLink('Hi, I would like to know about your latest arrivals.')} target="_blank" rel="noreferrer"
                className="flex items-center gap-2 rounded-full bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700">
                <MessageCircle className="h-5 w-5" /> WhatsApp Us
              </a>
              <a href={telLink()}
                className="flex items-center gap-2 rounded-full border-2 border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                <Phone className="h-5 w-5" /> Call Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-[#0a1733] sm:text-2xl">New Arrivals</h2>
            <p className="text-sm text-gray-500">Recently added items — fresh stock just in</p>
          </div>
        </div>
        {loading ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="aspect-square animate-pulse rounded-xl bg-gray-200" />
            ))}
          </div>
        ) : arrivals.length === 0 ? (
          <div className="rounded-xl bg-gray-50 p-12 text-center">
            <p className="text-sm text-gray-500">No new arrivals yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {arrivals.map((p, i) => {
              const isSecondHand = p.category?.slug === 'second-hand-mobiles';
              return (
                <ProductCard
                  key={p.id}
                  product={p}
                  showSpecs={isSecondHand}
                  onOpen={() => setLightboxIndex(i)}
                />
              );
            })}
          </div>
        )}
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-[#0a1733] sm:text-2xl">Browse by Category</h2>
          <p className="text-sm text-gray-500">10 categories of mobile accessories to explore</p>
        </div>
        {loading ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="aspect-[4/3] animate-pulse rounded-xl bg-gray-200" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => navigate(`/category/${cat.slug}`)}
                className="group relative overflow-hidden rounded-xl shadow-md ring-1 ring-gray-100 transition hover:shadow-xl"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-gray-100">
                  <img
                    src={cat.cover_image_url}
                    alt={cat.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1733]/90 via-[#0a1733]/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3 text-left">
                  <p className="text-xs font-semibold leading-tight text-white sm:text-sm">{cat.name}</p>
                  <span className="mt-1 inline-flex items-center gap-1 text-[10px] text-orange-400 transition group-hover:gap-2 sm:text-xs">
                    View Gallery <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Contact strip */}
      <section className="mx-auto max-w-7xl px-4 pb-12">
        <div className="overflow-hidden rounded-2xl bg-gradient-to-r from-[#0a1733] to-[#15264d] p-8 text-white sm:p-10">
          <div className="grid items-center gap-6 md:grid-cols-2">
            <div>
              <h2 className="text-xl font-bold sm:text-2xl">Visit Our Shop Today</h2>
              <p className="mt-2 flex items-start gap-2 text-sm text-gray-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" />
                {SHOP.address}
              </p>
              <p className="mt-2 flex items-center gap-2 text-sm text-gray-300">
                <Phone className="h-4 w-4 shrink-0 text-orange-400" />
                {SHOP.phoneDisplay}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <a href={whatsappLink('Hi, I would like to visit your shop. Where are you located?')} target="_blank" rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700">
                <MessageCircle className="h-5 w-5" /> WhatsApp
              </a>
              <button onClick={() => navigate('/contact')}
                className="flex items-center justify-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600">
                Get Directions <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
