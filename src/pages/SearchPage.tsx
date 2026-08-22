import { useEffect, useState } from 'react';
import { Search as SearchIcon, ChevronLeft } from 'lucide-react';
import type { ProductWithCategory } from '@/lib/types';
import { supabase } from '@/lib/supabase';
import { navigate } from '@/lib/router';
import ProductCard from '@/components/ProductCard';
import Lightbox from '@/components/Lightbox';

interface Props {
  query: string;
}

export default function SearchPage({ query }: Props) {
  const [results, setResults] = useState<ProductWithCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      setLightboxIndex(null);
      const { data } = await supabase
        .from('products')
        .select('*, category:categories(*)')
        .ilike('name', `%${query}%`)
        .order('created_at', { ascending: false })
        .limit(50);
      if (cancelled) return;
      setResults((data as unknown as ProductWithCategory[]) || []);
      setLoading(false);
    })();
    return () => { cancelled = true; };
  }, [query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <button onClick={() => navigate('/')} className="mb-4 inline-flex items-center gap-1 text-sm text-gray-500 transition hover:text-orange-500">
        <ChevronLeft className="h-4 w-4" /> Back to Home
      </button>

      <div className="mb-8">
        <h1 className="flex items-center gap-2 text-xl font-bold text-[#0a1733] sm:text-2xl">
          <SearchIcon className="h-5 w-5" /> Search Results
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          {loading ? 'Searching...' : `${results.length} result${results.length !== 1 ? 's' : ''} for "${query}"`}
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="aspect-square animate-pulse rounded-xl bg-gray-200" />
          ))}
        </div>
      ) : results.length === 0 ? (
        <div className="rounded-xl bg-gray-50 p-16 text-center">
          <p className="text-sm text-gray-500">No products found. Try a different search term.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {results.map((p, i) => {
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

      <Lightbox
        products={results}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
        showSpecs={results[lightboxIndex ?? -1]?.category?.slug === 'second-hand-mobiles'}
      />
    </div>
  );
}
