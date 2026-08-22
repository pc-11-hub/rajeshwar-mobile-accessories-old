import { MapPin, Phone, Clock, MessageCircle, Mail, Navigation } from 'lucide-react';
import { SHOP, telLink, whatsappLink } from '@/lib/shop';

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-bold text-[#0a1733] sm:text-3xl">Contact Us</h1>
        <p className="mt-2 text-sm text-gray-500">We're here to help — reach out any time</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <div className="rounded-xl bg-white p-6 shadow-md ring-1 ring-gray-100">
            <div className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-orange-50 text-orange-500">
                <MapPin className="h-6 w-6" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-[#0a1733]">Shop Address</h3>
                <p className="mt-1 text-sm text-gray-600">{SHOP.address}</p>
                <a href={SHOP.mapLink} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-orange-500 hover:underline">
                  <Navigation className="h-3 w-3" /> Get Directions
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-md ring-1 ring-gray-100">
            <div className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-orange-50 text-orange-500">
                <Phone className="h-6 w-6" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-[#0a1733]">Phone</h3>
                <a href={telLink()} className="mt-1 block text-sm text-gray-600 hover:text-orange-500">{SHOP.phoneDisplay}</a>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-md ring-1 ring-gray-100">
            <div className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-orange-50 text-orange-500">
                <Mail className="h-6 w-6" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-[#0a1733]">Email</h3>
                <a href={`mailto:${SHOP.email}`} className="mt-1 block text-sm text-gray-600 hover:text-orange-500">{SHOP.email}</a>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-md ring-1 ring-gray-100">
            <div className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-orange-50 text-orange-500">
                <Clock className="h-6 w-6" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-[#0a1733]">Shop Timings</h3>
                <p className="mt-1 text-sm text-gray-600">{SHOP.timings}</p>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <a
              href={whatsappLink('Hi, I would like to enquire about your products.')}
              target="_blank"
              rel="noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
            >
              <MessageCircle className="h-5 w-5" /> WhatsApp
            </a>
            <a
              href={telLink()}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
            >
              <Phone className="h-5 w-5" /> Call Now
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl shadow-md ring-1 ring-gray-100">
          <iframe
            title="Shop Location"
            src={SHOP.mapEmbed}
            className="h-full min-h-[400px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}
