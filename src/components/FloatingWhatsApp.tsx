import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '@/lib/shop';

export default function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink('Hi, I would like to know about your products.')}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-white shadow-lg shadow-green-600/30 transition hover:scale-110 hover:bg-green-700"
    >
      <MessageCircle className="h-7 w-7" />
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-30" />
    </a>
  );
}
