import { useEffect, useState } from 'react';
import { ChevronLeft, PackageOpen } from 'lucide-react';
import type { Category, Product } from '@/lib/types';
import { supabase } from '@/lib/supabase';
import { navigate } from '@/lib/router';
import ProductCard from '@/components/ProductCard';
import Lightbox from '@/components/Lightbox';

interface Props {
  slug: string;
}

export default function CategoryPage({ slug }: Props) {
  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      setProducts([]);
      setLightboxIndex(null);
      const { data: catData } = await supabase
        .from('categories')
        .select('*')
        .eq('slug', slug)
        .maybeSingle();
      if (cancelled) return;
      setCategory(catData);
      if (catData) {
        const { data: prodData } = await supabase
          .from('products')
          .select('*')
          .eq('category_id', catData.id)
          .order('sort_order')
          .order('created_at', { ascending: false });
        if (cancelled) return;
        setProducts(prodData || []);
      }
      setLoading(false);
    })();
    return () => { cancelled = true; };
  }, [slug]);

  const isSecondHand = slug === 'second-hand-mobiles';

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <button
        onClick={() => navigate('/')}
        className="mb-4 inline-flex items-center gap-1 text-sm text-gray-500 transition hover:text-orange-500"
      >
        <ChevronLeft className="h-4 w-4" /> Back to Home
      </button>

      {loading ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="aspect-square animate-pulse rounded-xl bg-gray-200" />
          ))}
        </div>
      ) : !category ? (
        <div className="rounded-xl bg-gray-50 p-12 text-center">
          <p className="text-sm text-gray-500">Category not found.</p>
        </div>
      ) : (
        <>
          <div className="mb-8 overflow-hidden rounded-2xl bg-gradient-to-r from-[#0a1733] to-[#15264d] p-6 text-white sm:p-8">
            <h1 className="text-xl font-bold sm:text-3xl">{category.name}</h1>
            <p className="mt-1 text-sm text-gray-300">
              {products.length > 0
                ? `${products.length} item${products.length > 1 ? 's' : ''} in stock — tap any photo to enlarge`
                : 'Items will be added soon'}
            </p>
          </div>

          {products.length === 0 ? (
            <div className="rounded-xl bg-gray-50 p-16 text-center">
              <PackageOpen className="mx-auto h-12 w-12 text-gray-300" />
              <p className="mt-4 text-sm text-gray-500">
                No items in this category yet. Please check back soon — new stock arrives regularly!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {products.map((p, i) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  showSpecs={isSecondHand}
                  onOpen={() => setLightboxIndex(i)}
                />
              ))}
            </div>
          )}
        </>
      )}

      <Lightbox
        products={products}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
        showSpecs={isSecondHand}
      />
    </div>
  );
}
