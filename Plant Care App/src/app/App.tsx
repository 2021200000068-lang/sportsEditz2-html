import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { Header } from '@/app/components/Header';
import { Footer } from '@/app/components/Footer';
import { HomePage } from '@/app/pages/HomePage';
import { ProductListingPage } from '@/app/pages/ProductListingPage';
import { ProductDetailPage } from '@/app/pages/ProductDetailPage';
import { CartPage } from '@/app/pages/CartPage';
import { CheckoutPage } from '@/app/pages/CheckoutPage';
import { UserAccountPage } from '@/app/pages/UserAccountPage';
import { CartProvider } from '@/app/context/CartContext';
import { Product } from '@/app/types';
import { Toaster } from '@/app/components/ui/sonner';
import { Button } from '@/app/components/ui/button';

type Page = 'home' | 'jerseys' | 'footballs' | 'shoes' | 'accessories' | 'customize' | 'sale' | 'product' | 'cart' | 'checkout' | 'account';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [currentCategory, setCurrentCategory] = useState<string>('jerseys');

  const handleNavigate = (page: string, product?: Product) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    if (product) {
      setSelectedProduct(product);
      setCurrentPage('product');
    } else {
      setCurrentPage(page as Page);
      
      // Set category for listing pages
      if (['jerseys', 'footballs', 'shoes', 'accessories', 'sale'].includes(page)) {
        setCurrentCategory(page);
      }
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'jerseys':
      case 'footballs':
      case 'shoes':
      case 'accessories':
      case 'sale':
        return <ProductListingPage onNavigate={handleNavigate} category={currentCategory} />;
      case 'product':
        return selectedProduct ? (
          <ProductDetailPage product={selectedProduct} onNavigate={handleNavigate} />
        ) : (
          <HomePage onNavigate={handleNavigate} />
        );
      case 'cart':
        return <CartPage onNavigate={handleNavigate} />;
      case 'checkout':
        return <CheckoutPage onNavigate={handleNavigate} />;
      case 'account':
        return <UserAccountPage onNavigate={handleNavigate} />;
      case 'customize':
        return <HomePage onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col" style={{ fontFamily: 'Inter, sans-serif' }}>
        <Header onNavigate={handleNavigate} currentPage={currentPage} />
        <main className="flex-1">
          {renderPage()}
        </main>
        <Footer onNavigate={handleNavigate} />
        
        {/* WhatsApp Floating Button */}
        <a
          href="https://wa.me/8801309444653"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full p-4 shadow-lg transition-all hover:scale-110"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-6 h-6" />
        </a>

        <Toaster position="top-right" />
      </div>
    </CartProvider>
  );
}

export default App;
