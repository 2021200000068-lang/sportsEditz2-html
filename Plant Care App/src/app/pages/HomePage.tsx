import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, TrendingUp, Shield, Truck, RotateCcw, Clock } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { ProductCard } from '@/app/components/ProductCard';
import { products, categories, teams } from '@/app/data';
import { Product } from '@/app/types';
import { useCart } from '@/app/context/CartContext';
import { toast } from 'sonner';

interface HomePageProps {
  onNavigate: (page: string, product?: Product) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [email, setEmail] = useState('');
  const { addToCart } = useCart();

  const slides = [
    {
      title: 'Official Match Jerseys',
      subtitle: 'Get Your Favorite Team Jersey',
      buttonText: 'Shop Now',
      action: 'jerseys',
      image: 'https://images.unsplash.com/photo-1522778526097-ce0a22ceb253?w=1920'
    },
    {
      title: 'Custom Name & Number Printing',
      subtitle: 'Personalize Your Jersey',
      buttonText: 'Customize Now',
      action: 'customize',
      image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=1920'
    },
    {
      title: 'New Arrivals 2024',
      subtitle: 'Latest Collection Just Dropped',
      buttonText: 'Explore Collection',
      action: 'jerseys',
      image: 'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=1920'
    }
  ];

  // Auto-slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const bestsellers = products.slice(0, 6);
  const newArrivals = products.filter(p => p.badge === 'new' || p.id <= '8');

  const handleAddToCart = (product: Product) => {
    addToCart(product, product.sizes[0]);
    toast.success(`${product.name} added to cart!`);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success('Thanks for subscribing! Check your email for 10% off code.');
      setEmail('');
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Slider */}
      <section className="relative h-[500px] md:h-[600px] overflow-hidden bg-gray-900">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white max-w-3xl px-4">
                <h1
                  className="text-4xl md:text-6xl mb-4"
                  style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}
                >
                  {slide.title}
                </h1>
                <p className="text-xl md:text-2xl mb-8" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {slide.subtitle}
                </p>
                <Button
                  size="lg"
                  onClick={() => onNavigate(slide.action)}
                  className="bg-[#FF6B00] hover:bg-[#e55f00] text-white px-8 py-6 text-lg"
                >
                  {slide.buttonText}
                </Button>
              </div>
            </div>
          </div>
        ))}

        {/* Slider Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide ? 'bg-white w-8' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Category Grid */}
      <section className="container mx-auto px-4 py-16">
        <h2
          className="text-3xl md:text-4xl text-center mb-12 text-[#0F172A]"
          style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}
        >
          Shop by Category
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onNavigate('jerseys')}
              className="group relative overflow-hidden rounded-lg aspect-square hover:shadow-xl transition-shadow"
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3
                  className="text-white text-lg md:text-xl text-center"
                  style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600 }}
                >
                  {category.name}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Bestsellers */}
      <section className="container mx-auto px-4 py-16 bg-white">
        <div className="flex items-center justify-between mb-12">
          <h2
            className="text-3xl md:text-4xl text-[#0F172A]"
            style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}
          >
            <TrendingUp className="inline w-8 h-8 mr-2 text-[#FF6B00]" />
            Bestsellers
          </h2>
          <Button
            variant="outline"
            onClick={() => onNavigate('jerseys')}
            className="border-[#FF6B00] text-[#FF6B00] hover:bg-[#FF6B00] hover:text-white"
          >
            View All
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {bestsellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onViewDetails={(p) => onNavigate('product', p)}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </section>

      {/* Team Collection */}
      <section className="bg-[#F8FAFC] py-16">
        <div className="container mx-auto px-4">
          <h2
            className="text-3xl md:text-4xl text-center mb-12 text-[#0F172A]"
            style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}
          >
            Shop by Team
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {teams.map((team) => (
              <button
                key={team.id}
                onClick={() => onNavigate('jerseys')}
                className="bg-white p-6 rounded-lg shadow-sm hover:shadow-lg transition-all group"
              >
                <div className="aspect-square flex items-center justify-center mb-3">
                  <img
                    src={team.logo}
                    alt={team.name}
                    className="w-16 h-16 object-contain group-hover:scale-110 transition-transform"
                  />
                </div>
                <h3
                  className="text-center text-sm font-medium text-[#0F172A]"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {team.name}
                </h3>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="bg-gradient-to-r from-[#FF6B00] to-[#FF8C00] py-12">
        <div className="container mx-auto px-4 text-center text-white">
          <h2
            className="text-3xl md:text-5xl mb-4"
            style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}
          >
            Season Sale - Up to 40% Off
          </h2>
          <div className="flex items-center justify-center gap-4 mb-6">
            <Clock className="w-6 h-6" />
            <p className="text-xl" style={{ fontFamily: 'Inter, sans-serif' }}>
              Limited Time Offer - Ends Soon!
            </p>
          </div>
          <Button
            size="lg"
            onClick={() => onNavigate('sale')}
            className="bg-white text-[#FF6B00] hover:bg-gray-100 px-8 py-6 text-lg"
          >
            Shop Sale Now
          </Button>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="container mx-auto px-4 py-16">
        <h2
          className="text-3xl md:text-4xl text-center mb-12 text-[#0F172A]"
          style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}
        >
          New Arrivals
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {newArrivals.slice(0, 8).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onViewDetails={(p) => onNavigate('product', p)}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-[#F8FAFC] py-16">
        <div className="container mx-auto px-4">
          <h2
            className="text-3xl md:text-4xl text-center mb-12 text-[#0F172A]"
            style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}
          >
            Why Choose Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-[#FF6B00] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3
                className="text-xl mb-2"
                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600 }}
              >
                Authentic Products
              </h3>
              <p className="text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                100% genuine merchandise from official suppliers
              </p>
            </div>
            <div className="text-center">
              <div className="bg-[#1E40AF] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <h3
                className="text-xl mb-2"
                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600 }}
              >
                Free Shipping
              </h3>
              <p className="text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                Free delivery on orders over ৳2000
              </p>
            </div>
            <div className="text-center">
              <div className="bg-[#22C55E] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <RotateCcw className="w-8 h-8 text-white" />
              </div>
              <h3
                className="text-xl mb-2"
                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600 }}
              >
                Easy Returns
              </h3>
              <p className="text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                7-day hassle-free return policy
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="container mx-auto px-4 py-16">
        <h2
          className="text-3xl md:text-4xl text-center mb-12 text-[#0F172A]"
          style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}
        >
          What Our Customers Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: 'Rakib Ahmed',
              rating: 5,
              comment: 'Best quality jerseys in Bangladesh! Fast delivery and authentic products.',
              date: 'Jan 15, 2024'
            },
            {
              name: 'Sakib Hasan',
              rating: 5,
              comment: 'Got my Argentina jersey with Messi name. Perfect quality!',
              date: 'Jan 10, 2024'
            },
            {
              name: 'Fahim Rahman',
              rating: 4,
              comment: 'Great collection and customer service. Highly recommended!',
              date: 'Jan 08, 2024'
            }
          ].map((review, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <p className="text-gray-700 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                "{review.comment}"
              </p>
              <div>
                <p className="font-semibold text-[#0F172A]" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {review.name}
                </p>
                <p className="text-sm text-gray-500">{review.date}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-[#1E40AF] py-16">
        <div className="container mx-auto px-4 text-center">
          <h2
            className="text-3xl md:text-4xl mb-4 text-white"
            style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}
          >
            Get 10% Off Your First Order
          </h2>
          <p className="text-xl text-white mb-8" style={{ fontFamily: 'Inter, sans-serif' }}>
            Subscribe to our newsletter for exclusive deals and updates
          </p>
          <form onSubmit={handleSubscribe} className="max-w-md mx-auto flex gap-2">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-white"
              required
            />
            <Button type="submit" className="bg-[#FF6B00] hover:bg-[#e55f00] text-white px-8">
              Subscribe
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
};
