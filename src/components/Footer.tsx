import { Smartphone, MapPin, Clock, Phone, Facebook, Instagram, Youtube } from 'lucide-react';
import { SHOP } from '@/lib/shop';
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

export default function Footer() {
  return (
    <footer className="mt-16 bg-[#0a1733] text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500 text-white">
                <Smartphone className="h-5 w-5" />
              </span>
              <span className="text-base font-bold text-white">{SHOP.name}</span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Your trusted neighbourhood shop for mobile accessories, covers, and second-hand phones.
              Browse our latest arrivals from the comfort of your home.
            </p>
            <div className="mt-4 flex gap-3">
              <a href={SHOP.social.facebook} target="_blank" rel="noreferrer" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-orange-500 hover:text-white" aria-label="Facebook">
                <Facebook className="h-4 w-4" />
              </a>
              <a href={SHOP.social.instagram} target="_blank" rel="noreferrer" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-orange-500 hover:text-white" aria-label="Instagram">
                <Instagram className="h-4 w-4" />
              </a>
              <a href={SHOP.social.youtube} target="_blank" rel="noreferrer" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-orange-500 hover:text-white" aria-label="YouTube">
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">Categories</h3>
            <ul className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
              {CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <button onClick={() => navigate(`/category/${c.slug}`)} className="text-gray-400 transition hover:text-orange-400">
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">Visit Our Shop</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-orange-400" />
                <span className="text-gray-400">{SHOP.address}</span>
              </li>
              <li className="flex gap-2">
                <Phone className="h-4 w-4 shrink-0 text-orange-400" />
                <a href={`tel:${SHOP.phone}`} className="text-gray-400 transition hover:text-orange-400">{SHOP.phoneDisplay}</a>
              </li>
              <li className="flex gap-2">
                <Clock className="h-4 w-4 shrink-0 text-orange-400" />
                <span className="text-gray-400">{SHOP.timings}</span>
              </li>
            </ul>
            <button
              onClick={() => navigate('/contact')}
              className="mt-4 rounded-full bg-orange-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-orange-600"
            >
              Contact Us
            </button>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} {SHOP.name}. All rights reserved.</p>
          <button
            onClick={() => navigate('/admin')}
            className="mt-2 text-gray-600 transition hover:text-orange-400"
          >
            Admin Login
          </button>
        </div>
      </div>
    </footer>
  );
}
