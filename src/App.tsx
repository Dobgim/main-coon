import { lazy, Suspense } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import PageLoader from './components/PageLoader';
import { CartProvider } from './lib/cart';
import { CHRISTMAS } from './lib/holiday';
import HolidayBanner from './components/christmas/HolidayBanner';
import Snowfall from './components/christmas/Snowfall';
import ChristmasWelcome from './components/christmas/ChristmasWelcome';
import ScrollProgress from './components/motion/ScrollProgress';

// Admin dashboard is fully isolated (its own chrome, no public header/footer).
const AdminApp = lazy(() => import('./admin/AdminApp'));

// Route-level code splitting — each page is its own chunk.
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Cats = lazy(() => import('./pages/Cats'));
const CatDetail = lazy(() => import('./pages/CatDetail'));
const Rehomed = lazy(() => import('./pages/Rehomed'));
const Help = lazy(() => import('./pages/Help'));
const Donate = lazy(() => import('./pages/Donate'));
const Contact = lazy(() => import('./pages/Contact'));
const Cart = lazy(() => import('./pages/Cart'));
const Checkout = lazy(() => import('./pages/Checkout'));
const Invoice = lazy(() => import('./pages/Invoice'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const Locations = lazy(() => import('./pages/Locations'));
const LocationPage = lazy(() => import('./pages/LocationPage'));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  const { pathname } = useLocation();

  // The admin dashboard renders without the public site header/footer.
  if (pathname.startsWith('/admin')) {
    return (
      <Suspense fallback={<PageLoader />}>
        <AdminApp />
      </Suspense>
    );
  }

  return (
    <CartProvider>
      <div className="flex min-h-screen flex-col bg-cream">
        <ScrollToTop />
        <ScrollProgress />
        {CHRISTMAS && <HolidayBanner />}
        {CHRISTMAS && <Snowfall />}
        {CHRISTMAS && <ChristmasWelcome />}
        <Header />
        <main id="main" className="flex-1">
          <Suspense fallback={<PageLoader />}>
            {/* Each page fades and rises in on navigation. */}
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/cats" element={<Cats />} />
              <Route path="/cats/:id" element={<CatDetail />} />
              <Route path="/rehomed" element={<Rehomed />} />
              <Route path="/help" element={<Help />} />
              <Route path="/donate" element={<Donate />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/invoice/:id" element={<Invoice />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/maine-coon-kittens" element={<Locations />} />
              <Route path="/maine-coon-kittens/:slug" element={<LocationPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            </motion.div>
          </Suspense>
        </main>
        <Footer />
      </div>
    </CartProvider>
  );
}
