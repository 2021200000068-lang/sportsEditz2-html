import { useState } from 'react';
import { ChevronDown, Grid, List, SlidersHorizontal } from 'lucide-react';
import { Product } from '@/app/types';
import { products } from '@/app/data';
import { ProductCard } from '@/app/components/ProductCard';
import { Button } from '@/app/components/ui/button';
import { Checkbox } from '@/app/components/ui/checkbox';
import { Slider } from '@/app/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { useCart } from '@/app/context/CartContext';
import { toast } from 'sonner';
import { Sheet, SheetContent, SheetTrigger } from '@/app/components/ui/sheet';

interface ProductListingPageProps {
  onNavigate: (page: string, product?: Product) => void;
  category?: string;
}

export const ProductListingPage: React.FC<ProductListingPageProps> = ({ onNavigate, category = 'jerseys' }) => {
  const [priceRange, setPriceRange] = useState([500, 5000]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedClubs, setSelectedClubs] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [onSaleOnly, setOnSaleOnly] = useState(false);
  const [sortBy, setSortBy] = useState('popularity');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const { addToCart } = useCart();

  const clubs = ['Barcelona', 'Real Madrid', 'PSG', 'Manchester United', 'Argentina', 'Brazil'];
  const types = ['Home Kit', 'Away Kit', 'Third Kit', 'Retro'];
  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];
  const colors = ['Red', 'Blue', 'White', 'Black', 'Yellow', 'Green'];

  // Filter products
  const filteredProducts = products.filter(product => {
    if (product.category !== category) return false;
    if (product.price < priceRange[0] || product.price > priceRange[1]) return false;
    if (selectedSizes.length > 0 && !product.sizes.some(s => selectedSizes.includes(s))) return false;
    if (selectedClubs.length > 0 && !selectedClubs.includes(product.club || product.country || '')) return false;
    if (selectedTypes.length > 0 && !selectedTypes.includes(product.type || '')) return false;
    if (selectedColors.length > 0 && !product.colors.some(c => selectedColors.includes(c))) return false;
    if (onSaleOnly && !product.discount) return false;
    return true;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'newest':
        return b.id.localeCompare(a.id);
      case 'discount':
        return (b.discount || 0) - (a.discount || 0);
      default:
        return b.rating - a.rating;
    }
  });

  const handleAddToCart = (product: Product) => {
    addToCart(product, product.sizes[0]);
    toast.success(`${product.name} added to cart!`);
  };

  const toggleFilter = (value: string, list: string[], setter: (list: string[]) => void) => {
    if (list.includes(value)) {
      setter(list.filter(item => item !== value));
    } else {
      setter([...list, value]);
    }
  };

  const FilterSidebar = () => (
    <div className="space-y-6">
      {/* Price Range */}
      <div>
        <h3 className="font-semibold mb-4 text-[#0F172A]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          Price Range
        </h3>
        <Slider
          value={priceRange}
          onValueChange={setPriceRange}
          min={500}
          max={5000}
          step={100}
          className="mb-2"
        />
        <div className="flex justify-between text-sm text-gray-600">
          <span style={{ fontFamily: 'Roboto Mono, monospace' }}>৳{priceRange[0]}</span>
          <span style={{ fontFamily: 'Roboto Mono, monospace' }}>৳{priceRange[1]}</span>
        </div>
      </div>

      {/* Size */}
      <div>
        <h3 className="font-semibold mb-4 text-[#0F172A]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          Size
        </h3>
        <div className="space-y-2">
          {sizes.map(size => (
            <div key={size} className="flex items-center">
              <Checkbox
                id={`size-${size}`}
                checked={selectedSizes.includes(size)}
                onCheckedChange={() => toggleFilter(size, selectedSizes, setSelectedSizes)}
              />
              <label htmlFor={`size-${size}`} className="ml-2 text-sm cursor-pointer">
                {size}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Club/Country */}
      <div>
        <h3 className="font-semibold mb-4 text-[#0F172A]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          Team
        </h3>
        <div className="space-y-2">
          {clubs.map(club => (
            <div key={club} className="flex items-center">
              <Checkbox
                id={`club-${club}`}
                checked={selectedClubs.includes(club)}
                onCheckedChange={() => toggleFilter(club, selectedClubs, setSelectedClubs)}
              />
              <label htmlFor={`club-${club}`} className="ml-2 text-sm cursor-pointer">
                {club}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Type */}
      <div>
        <h3 className="font-semibold mb-4 text-[#0F172A]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          Type
        </h3>
        <div className="space-y-2">
          {types.map(type => (
            <div key={type} className="flex items-center">
              <Checkbox
                id={`type-${type}`}
                checked={selectedTypes.includes(type)}
                onCheckedChange={() => toggleFilter(type, selectedTypes, setSelectedTypes)}
              />
              <label htmlFor={`type-${type}`} className="ml-2 text-sm cursor-pointer">
                {type}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Color */}
      <div>
        <h3 className="font-semibold mb-4 text-[#0F172A]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          Color
        </h3>
        <div className="space-y-2">
          {colors.map(color => (
            <div key={color} className="flex items-center">
              <Checkbox
                id={`color-${color}`}
                checked={selectedColors.includes(color)}
                onCheckedChange={() => toggleFilter(color, selectedColors, setSelectedColors)}
              />
              <label htmlFor={`color-${color}`} className="ml-2 text-sm cursor-pointer">
                {color}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* On Sale */}
      <div>
        <div className="flex items-center">
          <Checkbox
            id="on-sale"
            checked={onSaleOnly}
            onCheckedChange={(checked) => setOnSaleOnly(checked as boolean)}
          />
          <label htmlFor="on-sale" className="ml-2 font-semibold cursor-pointer text-[#FF6B00]">
            On Sale Only
          </label>
        </div>
      </div>

      {/* Clear Filters */}
      <Button
        variant="outline"
        onClick={() => {
          setPriceRange([500, 5000]);
          setSelectedSizes([]);
          setSelectedClubs([]);
          setSelectedTypes([]);
          setSelectedColors([]);
          setOnSaleOnly(false);
        }}
        className="w-full"
      >
        Clear All Filters
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="mb-6 text-sm text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
          <button onClick={() => onNavigate('home')} className="hover:text-[#FF6B00]">Home</button>
          <span className="mx-2">/</span>
          <span className="text-[#0F172A] capitalize">{category}</span>
        </div>

        <div className="flex gap-8">
          {/* Sidebar - Desktop */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="bg-white p-6 rounded-lg shadow-sm sticky top-24">
              <h2
                className="text-xl mb-6 text-[#0F172A]"
                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600 }}
              >
                Filters
              </h2>
              <FilterSidebar />
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Top Bar */}
            <div className="bg-white p-4 rounded-lg shadow-sm mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center gap-4 w-full sm:w-auto">
                {/* Mobile Filter Toggle */}
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="lg:hidden">
                      <SlidersHorizontal className="w-4 h-4 mr-2" />
                      Filters
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80 overflow-y-auto">
                    <h2
                      className="text-xl mb-6 text-[#0F172A]"
                      style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600 }}
                    >
                      Filters
                    </h2>
                    <FilterSidebar />
                  </SheetContent>
                </Sheet>

                <span className="text-gray-600">
                  {sortedProducts.length} products found
                </span>
              </div>

              <div className="flex items-center gap-4 w-full sm:w-auto">
                {/* Sort */}
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-full sm:w-[200px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="popularity">Popularity</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="discount">Discount</SelectItem>
                  </SelectContent>
                </Select>

                {/* View Toggle */}
                <div className="hidden sm:flex border rounded-lg">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'ghost'}
                    size="icon"
                    onClick={() => setViewMode('grid')}
                    className={viewMode === 'grid' ? 'bg-[#FF6B00]' : ''}
                  >
                    <Grid className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'ghost'}
                    size="icon"
                    onClick={() => setViewMode('list')}
                    className={viewMode === 'list' ? 'bg-[#FF6B00]' : ''}
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            {sortedProducts.length > 0 ? (
              <div className={`grid gap-6 ${
                viewMode === 'grid'
                  ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3'
                  : 'grid-cols-1'
              }`}>
                {sortedProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onViewDetails={(p) => onNavigate('product', p)}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white p-12 rounded-lg shadow-sm text-center">
                <p className="text-xl text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                  No products found matching your filters.
                </p>
                <Button
                  onClick={() => {
                    setPriceRange([500, 5000]);
                    setSelectedSizes([]);
                    setSelectedClubs([]);
                    setSelectedTypes([]);
                    setSelectedColors([]);
                    setOnSaleOnly(false);
                  }}
                  className="mt-4 bg-[#FF6B00] hover:bg-[#e55f00]"
                >
                  Clear All Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
