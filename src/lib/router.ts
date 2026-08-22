import { useEffect, useState } from 'react';

export type Route =
  | { name: 'home' }
  | { name: 'category'; slug: string }
  | { name: 'contact' }
  | { name: 'about' }
  | { name: 'admin' }
  | { name: 'login' }
  | { name: 'search'; query: string };

function parseHash(): Route {
  const hash = window.location.hash.replace(/^#/, '') || '/';
  const [path, queryString] = hash.split('?');
  const parts = path.split('/').filter(Boolean);

  if (parts.length === 0) return { name: 'home' };
  if (parts[0] === 'contact') return { name: 'contact' };
  if (parts[0] === 'about') return { name: 'about' };
  if (parts[0] === 'admin') return { name: 'admin' };
  if (parts[0] === 'login') return { name: 'login' };
  if (parts[0] === 'search') {
    const params = new URLSearchParams(queryString || '');
    return { name: 'search', query: params.get('q') || '' };
  }
  if (parts[0] === 'category' && parts[1]) {
    return { name: 'category', slug: parts[1] };
  }
  return { name: 'home' };
}

export function useRouter() {
  const [route, setRoute] = useState<Route>(parseHash());

  useEffect(() => {
    const onChange = () => {
      setRoute(parseHash());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return route;
}

export function navigate(path: string) {
  window.location.hash = path;
}

export function buildPath(route: Route): string {
  switch (route.name) {
    case 'home':
      return '/';
    case 'category':
      return `/category/${route.slug}`;
    case 'contact':
      return '/contact';
    case 'about':
      return '/about';
    case 'admin':
      return '/admin';
    case 'login':
      return '/login';
    case 'search':
      return `/search?q=${encodeURIComponent(route.query)}`;
  }
}
