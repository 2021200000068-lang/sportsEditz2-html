import { ShoppingCart, Star, Eye } from 'lucide-react';
import { Product } from '@/app/types';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onViewDetails, onAddToCart }) => {
  const [isHovered, setIsHovered] = useState(false);

  const getBadgeColor = (badge: string) => {
    switch (badge) {
      case 'sale':
        return 'bg-[#EF4444] text-white';
      case 'new':
        return 'bg-[#22C55E] text-white';
      case 'outofstock':
        return 'bg-gray-500 text-white';
      case 'freeship':
        return 'bg-[#1E40AF] text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= Math.floor(rating)
                ? 'fill-yellow-400 text-yellow-400'
                : star - 0.5 <= rating
                ? 'fill-yellow-400 text-yellow-400'
                : 'text-gray-300'
            }`}
          />
        ))}
        <span className="text-sm text-gray-600 ml-1">({product.reviews})</span>
      </div>
    );
  };

  return (
    <div
      className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-200 group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Badge */}
        {product.badge && (
          <Badge className={`absolute top-3 left-3 ${getBadgeColor(product.badge)}`}>
            {product.badge === 'sale' && `${product.discount}% OFF`}
            {product.badge === 'new' && 'NEW'}
            {product.badge === 'outofstock' && 'OUT OF STOCK'}
            {product.badge === 'freeship' && 'FREE SHIP'}
          </Badge>
        )}

        {/* Stock Warning */}
        {product.stockCount && product.stockCount < 5 && (
          <Badge className="absolute top-3 right-3 bg-orange-500 text-white">
            Only {product.stockCount} left!
          </Badge>
        )}

        {/* Hover Overlay */}
        <div
          className={`absolute inset-0 bg-black/40 flex items-center justify-center gap-2 transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Button
            size="sm"
            onClick={() => onViewDetails(product)}
            className="bg-white text-[#0F172A] hover:bg-gray-100"
          >
            <Eye className="w-4 h-4 mr-1" />
            Quick View
          </Button>
        </div>
      </div>

      <div className="p-4">
        {/* Club/Country */}
        {(product.club || product.country) && (
          <p className="text-xs text-[#1E40AF] font-medium mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>
            {product.club || product.country}
          </p>
        )}

        {/* Product Name */}
        <h3
          className="font-semibold text-[#0F172A] mb-2 line-clamp-2 min-h-[3rem]"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          {product.name}
        </h3>

        {/* Rating */}
        <div className="mb-3">
          {renderStars(product.rating)}
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mb-3">
          <span
            className="text-xl font-bold text-[#FF6B00]"
            style={{ fontFamily: 'Roboto Mono, monospace' }}
          >
            ৳{product.price.toLocaleString()}
          </span>
          {product.oldPrice && (
            <span
              className="text-sm text-gray-500 line-through"
              style={{ fontFamily: 'Roboto Mono, monospace' }}
            >
              ৳{product.oldPrice.toLocaleString()}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <Button
          onClick={() => onAddToCart(product)}
          className="w-full bg-[#FF6B00] hover:bg-[#e55f00] text-white"
          disabled={!product.inStock}
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </Button>
      </div>
    </div>
  );
};
