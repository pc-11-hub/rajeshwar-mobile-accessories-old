import { useRouter } from '@/lib/router';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HomePage from '@/pages/HomePage';
import CategoryPage from '@/pages/CategoryPage';
import ContactPage from '@/pages/ContactPage';
import AboutPage from '@/pages/AboutPage';
import AdminPage from '@/pages/AdminPage';
import SearchPage from '@/pages/SearchPage';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

function App() {
  const route = useRouter();

  let page: React.ReactNode;
  switch (route.name) {
    case 'home':
      page = <HomePage />;
      break;
    case 'category':
      page = <CategoryPage slug={route.slug} />;
      break;
    case 'contact':
      page = <ContactPage />;
      break;
    case 'about':
      page = <AboutPage />;
      break;
    case 'admin':
      page = <AdminPage />;
      break;
    case 'login':
      page = <AdminPage />;
      break;
    case 'search':
      page = <SearchPage query={route.query} />;
      break;
    default:
      page = <HomePage />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Navbar />
      <main className="flex-1">{page}</main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
