import { useState } from 'react';
import { Star, ShoppingCart, Heart, Plus, Minus, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { Product } from '@/app/types';
import { products, reviews as allReviews } from '@/app/data';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Badge } from '@/app/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { ProductCard } from '@/app/components/ProductCard';
import { useCart } from '@/app/context/CartContext';
import { toast } from 'sonner';

interface ProductDetailPageProps {
  product: Product;
  onNavigate: (page: string, product?: Product) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ product, onNavigate }) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [customName, setCustomName] = useState('');
  const [customNumber, setCustomNumber] = useState('');
  const [addedToWishlist, setAddedToWishlist] = useState(false);
  const { addToCart } = useCart();

  const relatedProducts = products.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4);
  const productReviews = allReviews.filter(r => r.productId === product.id);

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error('Please select a size');
      return;
    }
    addToCart(product, selectedSize, quantity, customName || undefined, customNumber || undefined);
    toast.success(`${product.name} added to cart!`);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    onNavigate('cart');
  };

  const nextImage = () => setSelectedImage((prev) => (prev + 1) % product.images.length);
  const prevImage = () => setSelectedImage((prev) => (prev - 1 + product.images.length) % product.images.length);

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-5 h-5 ${
              star <= Math.floor(rating)
                ? 'fill-yellow-400 text-yellow-400'
                : star - 0.5 <= rating
                ? 'fill-yellow-400 text-yellow-400'
                : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="mb-6 text-sm text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
          <button onClick={() => onNavigate('home')} className="hover:text-[#FF6B00]">Home</button>
          <span className="mx-2">/</span>
          <button onClick={() => onNavigate('jerseys')} className="hover:text-[#FF6B00] capitalize">
            {product.category}
          </button>
          <span className="mx-2">/</span>
          <span className="text-[#0F172A]">{product.club || product.country}</span>
          <span className="mx-2">/</span>
          <span className="text-[#0F172A]">{product.name}</span>
        </div>

        {/* Product Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-white p-6 rounded-lg shadow-sm mb-8">
          {/* Left: Image Gallery */}
          <div>
            <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.badge && (
                <Badge className={`absolute top-4 left-4 ${
                  product.badge === 'sale' ? 'bg-[#EF4444]' : 'bg-[#22C55E]'
                } text-white`}>
                  {product.badge === 'sale' ? `${product.discount}% OFF` : 'NEW'}
                </Badge>
              )}
              <button
                onClick={prevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-2">
              {product.images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === index ? 'border-[#FF6B00]' : 'border-transparent'
                  }`}
                >
                  <img src={img} alt={`${product.name} ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Info */}
          <div>
            <h1
              className="text-3xl mb-3 text-[#0F172A]"
              style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}
            >
              {product.name}
            </h1>

            <div className="flex items-center gap-3 mb-4">
              {renderStars(product.rating)}
              <span className="text-sm text-gray-600">
                ({product.reviews} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              <span
                className="text-4xl text-[#FF6B00]"
                style={{ fontFamily: 'Roboto Mono, monospace', fontWeight: 700 }}
              >
                ৳{product.price.toLocaleString()}
              </span>
              {product.oldPrice && (
                <>
                  <span
                    className="text-xl text-gray-500 line-through"
                    style={{ fontFamily: 'Roboto Mono, monospace' }}
                  >
                    ৳{product.oldPrice.toLocaleString()}
                  </span>
                  <Badge className="bg-[#EF4444] text-white">
                    Save ৳{(product.oldPrice - product.price).toLocaleString()} ({product.discount}% off)
                  </Badge>
                </>
              )}
            </div>

            {/* Size Selector */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <label className="font-semibold text-[#0F172A]">Select Size</label>
                <button className="text-sm text-[#1E40AF] hover:underline">Size Guide</button>
              </div>
              <div className="flex gap-2">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border-2 rounded-lg transition-all ${
                      selectedSize === size
                        ? 'border-[#FF6B00] bg-[#FF6B00] text-white'
                        : 'border-gray-300 hover:border-[#FF6B00]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {selectedSize === 'M' && (
                <p className="text-sm text-[#22C55E] mt-2">✓ Most customers choose this size</p>
              )}
            </div>

            {/* Customization */}
            {product.customizable && (
              <div className="mb-6 p-4 bg-[#F8FAFC] rounded-lg">
                <h3 className="font-semibold mb-3 text-[#0F172A]">Customize Your Jersey</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm mb-1 block">Player Name</label>
                    <Input
                      placeholder="e.g. MESSI"
                      value={customName}
                      onChange={(e) => setCustomName(e.target.value.toUpperCase())}
                      maxLength={15}
                    />
                  </div>
                  <div>
                    <label className="text-sm mb-1 block">Number (1-99)</label>
                    <Input
                      type="number"
                      placeholder="e.g. 10"
                      value={customNumber}
                      onChange={(e) => setCustomNumber(e.target.value)}
                      min={1}
                      max={99}
                    />
                  </div>
                </div>
                {(customName || customNumber) && (
                  <p className="text-sm text-[#FF6B00] mt-2">
                    Customization will be printed on the back
                  </p>
                )}
              </div>
            )}

            {/* Quantity */}
            <div className="mb-6">
              <label className="font-semibold mb-3 block text-[#0F172A]">Quantity</label>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.min(10, quantity + 1))}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 mb-6">
              <Button
                onClick={handleAddToCart}
                className="flex-1 bg-[#FF6B00] hover:bg-[#e55f00] text-white py-6 text-lg"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Add to Cart
              </Button>
              <Button
                onClick={handleBuyNow}
                className="flex-1 bg-[#1E40AF] hover:bg-[#1a3a9e] text-white py-6 text-lg"
              >
                Buy Now
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => {
                  setAddedToWishlist(!addedToWishlist);
                  toast.success(addedToWishlist ? 'Removed from wishlist' : 'Added to wishlist');
                }}
                className={`py-6 ${addedToWishlist ? 'bg-red-50 border-red-500 text-red-500' : ''}`}
              >
                <Heart className={`w-5 h-5 ${addedToWishlist ? 'fill-red-500' : ''}`} />
              </Button>
            </div>

            {/* Delivery Info */}
            <div className="border-t pt-6 space-y-3 text-sm">
              <div className="flex items-center gap-2 text-[#22C55E]">
                <Check className="w-5 h-5" />
                <span>Free shipping on orders over ৳2000</span>
              </div>
              <div className="flex items-center gap-2 text-[#22C55E]">
                <Check className="w-5 h-5" />
                <span>Cash on Delivery available</span>
              </div>
              <div className="flex items-center gap-2 text-[#22C55E]">
                <Check className="w-5 h-5" />
                <span>Delivery in 3-5 days in Dhaka</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Tabs */}
        <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
          <Tabs defaultValue="description">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="description">Description</TabsTrigger>
              <TabsTrigger value="reviews">Reviews ({productReviews.length})</TabsTrigger>
              <TabsTrigger value="shipping">Shipping & Returns</TabsTrigger>
            </TabsList>
            <TabsContent value="description" className="mt-6">
              <div style={{ fontFamily: 'Inter, sans-serif' }}>
                <h3 className="font-semibold text-lg mb-3">Product Description</h3>
                <p className="text-gray-700 mb-4">{product.description}</p>
                <h4 className="font-semibold mb-2">Features:</h4>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                  <li>100% authentic and officially licensed</li>
                  <li>Premium breathable fabric</li>
                  <li>Comfortable fit for all-day wear</li>
                  <li>Machine washable</li>
                  {product.customizable && <li>Customization available</li>}
                </ul>
              </div>
            </TabsContent>
            <TabsContent value="reviews" className="mt-6">
              <div className="space-y-4">
                {productReviews.length > 0 ? (
                  productReviews.map(review => (
                    <div key={review.id} className="border-b pb-4">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="font-semibold">{review.userName}</span>
                        <span className="text-sm text-gray-500">{review.date}</span>
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500">No reviews yet. Be the first to review!</p>
                )}
              </div>
            </TabsContent>
            <TabsContent value="shipping" className="mt-6">
              <div style={{ fontFamily: 'Inter, sans-serif' }}>
                <h3 className="font-semibold text-lg mb-3">Shipping Information</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6">
                  <li>Free shipping on orders over ৳2000</li>
                  <li>Delivery within 3-5 business days in Dhaka</li>
                  <li>Delivery within 5-7 business days outside Dhaka</li>
                  <li>Cash on Delivery available</li>
                </ul>
                <h3 className="font-semibold text-lg mb-3">Returns & Exchanges</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>7-day return policy</li>
                  <li>Item must be unused and in original packaging</li>
                  <li>Free exchange for size issues</li>
                  <li>Contact us at yeasirch444@gmail.com for returns</li>
                </ul>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2
              className="text-2xl md:text-3xl mb-6 text-[#0F172A]"
              style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}
            >
              Related Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map(p => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onViewDetails={(prod) => onNavigate('product', prod)}
                  onAddToCart={(prod) => {
                    addToCart(prod, prod.sizes[0]);
                    toast.success(`${prod.name} added to cart!`);
                  }}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
