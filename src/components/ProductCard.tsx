import { Phone, MessageCircle } from 'lucide-react';
import type { Product } from '@/lib/types';
import { telLink, whatsappLink } from '@/lib/shop';

interface Props {
  product: Product;
  onOpen: () => void;
  showSpecs?: boolean;
}

export default function ProductCard({ product, onOpen, showSpecs }: Props) {
  const hasSpecs = showSpecs && (product.brand || product.ram || product.storage || product.condition);

  return (
    <div className="group overflow-hidden rounded-xl bg-white shadow-md ring-1 ring-gray-100 transition hover:shadow-xl">
      <button onClick={onOpen} className="block w-full overflow-hidden" aria-label={`View ${product.name}`}>
        <div className="aspect-square w-full bg-gray-100">
          <img
            src={product.image_url}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        </div>
      </button>
      <div className="p-4">
        <h3 className="line-clamp-1 text-sm font-semibold text-[#0a1733]">{product.name}</h3>
        {product.price && (
          <p className="mt-1 text-base font-bold text-orange-500">{product.price}</p>
        )}
        {product.description && (
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-gray-500">{product.description}</p>
        )}

        {hasSpecs && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {product.condition && (
              <span className="rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-medium text-orange-600">
                {product.condition}
              </span>
            )}
            {product.brand && (
              <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-medium text-blue-700">
                {product.brand}
              </span>
            )}
            {product.ram && (
              <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-medium text-gray-600">
                {product.ram} RAM
              </span>
            )}
            {product.storage && (
              <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-medium text-gray-600">
                {product.storage}
              </span>
            )}
          </div>
        )}

        <div className="mt-3 flex gap-2">
          <a
            href={whatsappLink(`Hi, I'm interested in: ${product.name}${product.price ? ` (${product.price})` : ''}. Is it available?`)}
            target="_blank"
            rel="noreferrer"
            className="flex flex-1 items-center justify-center gap-1 rounded-full bg-green-600 px-2 py-2 text-xs font-semibold text-white transition hover:bg-green-700"
          >
            <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
          </a>
          <a
            href={telLink()}
            className="flex flex-1 items-center justify-center gap-1 rounded-full border border-orange-500 px-2 py-2 text-xs font-semibold text-orange-500 transition hover:bg-orange-500 hover:text-white"
          >
            <Phone className="h-3.5 w-3.5" /> Call
          </a>
        </div>
      </div>
    </div>
  );
}
