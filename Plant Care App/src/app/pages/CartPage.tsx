import { Trash2, Plus, Minus } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { useCart } from '@/app/context/CartContext';
import { useState } from 'react';

interface CartPageProps {
  onNavigate: (page: string) => void;
}

export const CartPage: React.FC<CartPageProps> = ({ onNavigate }) => {
  const { cart, removeFromCart, updateQuantity, getCartTotal } = useCart();
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const subtotal = getCartTotal();
  const shipping = subtotal > 2000 ? 0 : 100;
  const total = subtotal + shipping - discount;

  const applyPromoCode = () => {
    if (promoCode.toUpperCase() === 'WELCOME10') {
      setDiscount(subtotal * 0.1);
    } else {
      setDiscount(0);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
        <div className="text-center">
          <h2
            className="text-3xl mb-4 text-[#0F172A]"
            style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}
          >
            Your cart is empty
          </h2>
          <p className="text-gray-600 mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
            Add some products to get started!
          </p>
          <Button
            onClick={() => onNavigate('home')}
            className="bg-[#FF6B00] hover:bg-[#e55f00] text-white"
          >
            Continue Shopping
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="container mx-auto px-4 py-8">
        <h1
          className="text-3xl md:text-4xl mb-8 text-[#0F172A]"
          style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}
        >
          Shopping Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item, index) => (
              <div key={`${item.product.id}-${item.size}-${index}`} className="bg-white p-4 rounded-lg shadow-sm">
                <div className="flex gap-4">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3
                      className="font-semibold text-lg mb-1 text-[#0F172A]"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      {item.product.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      Size: {item.size}
                      {item.customName && ` | Name: ${item.customName}`}
                      {item.customNumber && ` | Number: ${item.customNumber}`}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="w-8 text-center font-semibold">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                      <div className="text-right">
                        <p
                          className="text-lg font-bold text-[#FF6B00]"
                          style={{ fontFamily: 'Roboto Mono, monospace' }}
                        >
                          ৳{(item.product.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeFromCart(item.product.id, item.size)}
                    className="text-[#EF4444] hover:text-[#dc2626] hover:bg-red-50"
                  >
                    <Trash2 className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            ))}

            {/* Promo Code */}
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h3 className="font-semibold mb-3 text-[#0F172A]">Have a promo code?</h3>
              <div className="flex gap-2">
                <Input
                  placeholder="Enter promo code"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                />
                <Button
                  onClick={applyPromoCode}
                  className="bg-[#1E40AF] hover:bg-[#1a3a9e] text-white"
                >
                  Apply
                </Button>
              </div>
              {discount > 0 && (
                <p className="text-sm text-[#22C55E] mt-2">✓ Promo code applied!</p>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow-sm sticky top-24">
              <h3
                className="text-xl font-semibold mb-6 text-[#0F172A]"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                Order Summary
              </h3>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span
                    className="font-semibold"
                    style={{ fontFamily: 'Roboto Mono, monospace' }}
                  >
                    ৳{subtotal.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span
                    className="font-semibold"
                    style={{ fontFamily: 'Roboto Mono, monospace' }}
                  >
                    {shipping === 0 ? 'FREE' : `৳${shipping}`}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#22C55E]">
                    <span>Discount</span>
                    <span style={{ fontFamily: 'Roboto Mono, monospace' }}>
                      -৳{discount.toFixed(0)}
                    </span>
                  </div>
                )}
                <div className="border-t pt-3 flex justify-between text-lg">
                  <span className="font-bold text-[#0F172A]">Total</span>
                  <span
                    className="font-bold text-[#FF6B00]"
                    style={{ fontFamily: 'Roboto Mono, monospace' }}
                  >
                    ৳{total.toFixed(0)}
                  </span>
                </div>
              </div>

              {subtotal < 2000 && (
                <p className="text-sm text-[#FF6B00] mb-4 text-center">
                  Add ৳{(2000 - subtotal).toLocaleString()} more for free shipping!
                </p>
              )}

              <Button
                onClick={() => onNavigate('checkout')}
                className="w-full bg-[#FF6B00] hover:bg-[#e55f00] text-white py-6 text-lg mb-3"
              >
                Proceed to Checkout
              </Button>
              <Button
                variant="outline"
                onClick={() => onNavigate('home')}
                className="w-full"
              >
                Continue Shopping
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
