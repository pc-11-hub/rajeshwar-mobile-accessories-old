import { Smartphone, ShieldCheck, Tag, Users, MapPin, Clock, MessageCircle, Phone } from 'lucide-react';
import { SHOP, telLink, whatsappLink } from '@/lib/shop';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-8 text-center">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500 text-white">
          <Smartphone className="h-7 w-7" />
        </span>
        <h1 className="mt-4 text-2xl font-bold text-[#0a1733] sm:text-3xl">About {SHOP.name}</h1>
      </div>

      <div className="prose max-w-none space-y-6">
        <p className="text-sm leading-relaxed text-gray-600 sm:text-base">
          {SHOP.name} is your trusted neighbourhood mobile accessories shop. We stock a wide range
          of products — from the latest mobile covers and tempered glass to chargers, earphones,
          power banks, Bluetooth speakers, smart watches, and quality second-hand mobile phones.
        </p>
        <p className="text-sm leading-relaxed text-gray-600 sm:text-base">
          This website lets you browse our newest arrivals from the comfort of your home. When you
          see something you like, simply message us on WhatsApp or call the shop to check
          availability and reserve it. No online payment needed — you pay when you visit the shop.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl bg-white p-6 text-center shadow-md ring-1 ring-gray-100">
          <ShieldCheck className="mx-auto h-8 w-8 text-orange-500" />
          <h3 className="mt-3 text-sm font-bold text-[#0a1733]">Quality Products</h3>
          <p className="mt-1 text-xs text-gray-500">Only genuine, tested accessories you can trust.</p>
        </div>
        <div className="rounded-xl bg-white p-6 text-center shadow-md ring-1 ring-gray-100">
          <Tag className="mx-auto h-8 w-8 text-orange-500" />
          <h3 className="mt-3 text-sm font-bold text-[#0a1733]">Best Prices</h3>
          <p className="mt-1 text-xs text-gray-500">Competitive local prices with honest advice.</p>
        </div>
        <div className="rounded-xl bg-white p-6 text-center shadow-md ring-1 ring-gray-100">
          <Users className="mx-auto h-8 w-8 text-orange-500" />
          <h3 className="mt-3 text-sm font-bold text-[#0a1733]">Friendly Service</h3>
          <p className="mt-1 text-xs text-gray-500">Personal help finding the right accessory.</p>
        </div>
      </div>

      <div className="mt-10 rounded-2xl bg-gradient-to-r from-[#0a1733] to-[#15264d] p-8 text-white">
        <h2 className="text-lg font-bold sm:text-xl">Visit Our Shop</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-orange-400" />
            <span className="text-sm text-gray-300">{SHOP.address}</span>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-orange-400" />
            <span className="text-sm text-gray-300">{SHOP.timings}</span>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={whatsappLink('Hi, I would like to know more about your shop.')} target="_blank" rel="noreferrer"
            className="flex items-center gap-2 rounded-full bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700">
            <MessageCircle className="h-5 w-5" /> WhatsApp
          </a>
          <a href={telLink()}
            className="flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600">
            <Phone className="h-5 w-5" /> Call
          </a>
        </div>
      </div>
    </div>
  );
}
