import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Phone, MessageCircle } from 'lucide-react';
import type { Product } from '@/lib/types';
import { telLink, whatsappLink } from '@/lib/shop';

interface Props {
  products: Product[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
  showSpecs?: boolean;
}

export default function Lightbox({ products, index, onClose, onNavigate, showSpecs }: Props) {
  const open = index !== null;

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((Math.min(index! + 1, products.length - 1)));
      if (e.key === 'ArrowLeft') onNavigate((Math.max(index! - 1, 0)));
    };
    window.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [open, index, products.length, onClose, onNavigate]);

  if (!open || index === null) return null;
  const product = products[index];
  if (!product) return null;

  const hasSpecs = showSpecs && (product.brand || product.ram || product.storage || product.condition);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4" onClick={onClose}>
      <button className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20" onClick={onClose} aria-label="Close">
        <X className="h-6 w-6" />
      </button>

      {index > 0 && (
        <button
          className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20 sm:left-4"
          onClick={(e) => { e.stopPropagation(); onNavigate(index - 1); }}
          aria-label="Previous"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
      )}
      {index < products.length - 1 && (
        <button
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20 sm:right-4"
          onClick={(e) => { e.stopPropagation(); onNavigate(index + 1); }}
          aria-label="Next"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      )}

      <div
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid md:grid-cols-2">
          <div className="flex items-center justify-center bg-gray-900 p-4">
            <img
              src={product.image_url}
              alt={product.name}
              className="max-h-[50vh] w-full rounded-lg object-contain md:max-h-[70vh]"
            />
          </div>
          <div className="p-6">
            <h3 className="text-lg font-bold text-[#0a1733]">{product.name}</h3>
            {product.price && (
              <p className="mt-1 text-xl font-bold text-orange-500">{product.price}</p>
            )}
            {product.description && (
              <p className="mt-3 text-sm leading-relaxed text-gray-600">{product.description}</p>
            )}

            {hasSpecs && (
              <div className="mt-4 space-y-2 rounded-lg bg-gray-50 p-4">
                {product.condition && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Condition</span>
                    <span className="font-semibold text-[#0a1733]">{product.condition}</span>
                  </div>
                )}
                {product.brand && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Brand</span>
                    <span className="font-semibold text-[#0a1733]">{product.brand}</span>
                  </div>
                )}
                {product.ram && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">RAM</span>
                    <span className="font-semibold text-[#0a1733]">{product.ram}</span>
                  </div>
                )}
                {product.storage && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Storage</span>
                    <span className="font-semibold text-[#0a1733]">{product.storage}</span>
                  </div>
                )}
              </div>
            )}

            <div className="mt-6 flex flex-col gap-2">
              <a
                href={whatsappLink(`Hi, I'm interested in: ${product.name}${product.price ? ` (${product.price})` : ''}. Is it available?`)}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-green-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
              >
                <MessageCircle className="h-5 w-5" /> Message on WhatsApp
              </a>
              <a
                href={telLink()}
                className="flex items-center justify-center gap-2 rounded-full border-2 border-orange-500 px-4 py-3 text-sm font-semibold text-orange-500 transition hover:bg-orange-500 hover:text-white"
              >
                <Phone className="h-5 w-5" /> Call Now
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-100 px-6 py-2 text-center text-xs text-gray-400">
          {index + 1} of {products.length}
        </div>
      </div>
    </div>
  );
}
