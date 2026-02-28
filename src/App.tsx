import { Helmet, HelmetProvider } from 'react-helmet-async';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { RecipeGrid } from './components/RecipeGrid';
import { About } from './components/About';
import { GlobalMap } from './components/GlobalMap';
import { Newsletter } from './components/Newsletter';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import MenuPage from './pages/Menu';
import ProductDetailsPage from './pages/ProductDetails';
import ContactPage from './pages/Contact';
import OffersPage from './pages/Offers';
import { CartProvider } from './context/CartContext';
import { CartDrawer } from './components/Cart/CartDrawer';

// Admin Imports
import AdminLayout from './layouts/AdminLayout';
import AdminDashboard from './pages/admin/Dashboard';
import AdminOrders from './pages/admin/Orders';
import AdminProducts from './pages/admin/Products';
import AdminDrivers from './pages/admin/Drivers';
import AdminReviews from './pages/admin/Reviews';

function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <RecipeGrid />
        <About />
        <GlobalMap />
        <Newsletter />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <CartProvider>
        <Router>
          <div className="min-h-screen bg-cream-50 font-sans text-navy-900 selection:bg-navy-900 selection:text-white">
            <Helmet>
              <title>Master Burger | Discover the True Taste</title>
              <meta name="description" content="Master Burger Marrakech - Fresh burgers prepared to order. Open daily 11am - 3am. Best burgers in town." />
              <meta name="keywords" content="burger, marrakech, fast food, halal, delivery, master burger" />
              <meta property="og:title" content="Master Burger" />
              <meta property="og:description" content="Discover the true taste of the burger in Marrakech." />
              <meta property="og:type" content="website" />
            </Helmet>
            
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/menu" element={<MenuPage />} />
              <Route path="/menu/:id" element={<ProductDetailsPage />} />
              <Route path="/offers" element={<OffersPage />} />
              <Route path="/contact" element={<ContactPage />} />

              {/* Admin Routes */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminDashboard />} />
                <Route path="orders" element={<AdminOrders />} />
                <Route path="products" element={<AdminProducts />} />
                <Route path="drivers" element={<AdminDrivers />} />
                <Route path="reviews" element={<AdminReviews />} />
              </Route>
            </Routes>
            
            <CartDrawer />
          </div>
        </Router>
      </CartProvider>
    </HelmetProvider>
  );
}
