import { useState } from 'react';
import { Check, CreditCard, Smartphone } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/app/components/ui/radio-group';
import { Checkbox } from '@/app/components/ui/checkbox';
import { useCart } from '@/app/context/CartContext';
import { toast } from 'sonner';

interface CheckoutPageProps {
  onNavigate: (page: string) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ onNavigate }) => {
  const { cart, getCartTotal, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  // Form data
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: 'Dhaka',
    postalCode: ''
  });

  const subtotal = getCartTotal();
  const shipping = subtotal > 2000 ? 0 : 100;
  const total = subtotal + shipping;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmitShipping = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone || !formData.address) {
      toast.error('Please fill in all required fields');
      return;
    }
    setStep(2);
  };

  const handleSubmitPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreedToTerms) {
      toast.error('Please agree to terms and conditions');
      return;
    }
    setStep(3);
    const orderNum = 'SPT' + Math.random().toString(36).substr(2, 9).toUpperCase();
    setOrderNumber(orderNum);
    clearCart();
  };

  if (cart.length === 0 && step !== 3) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
        <div className="text-center">
          <h2
            className="text-3xl mb-4 text-[#0F172A]"
            style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}
          >
            Your cart is empty
          </h2>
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
          Checkout
        </h1>

        {/* Steps Indicator */}
        <div className="flex items-center justify-center mb-12">
          <div className="flex items-center gap-4">
            <div className={`flex items-center gap-2 ${step >= 1 ? 'text-[#FF6B00]' : 'text-gray-400'}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                step >= 1 ? 'bg-[#FF6B00] text-white' : 'bg-gray-200'
              }`}>
                {step > 1 ? <Check className="w-5 h-5" /> : '1'}
              </div>
              <span className="hidden sm:inline font-medium">Shipping</span>
            </div>
            <div className="w-12 h-0.5 bg-gray-300" />
            <div className={`flex items-center gap-2 ${step >= 2 ? 'text-[#FF6B00]' : 'text-gray-400'}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                step >= 2 ? 'bg-[#FF6B00] text-white' : 'bg-gray-200'
              }`}>
                {step > 2 ? <Check className="w-5 h-5" /> : '2'}
              </div>
              <span className="hidden sm:inline font-medium">Payment</span>
            </div>
            <div className="w-12 h-0.5 bg-gray-300" />
            <div className={`flex items-center gap-2 ${step >= 3 ? 'text-[#FF6B00]' : 'text-gray-400'}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                step >= 3 ? 'bg-[#FF6B00] text-white' : 'bg-gray-200'
              }`}>
                {step >= 3 ? <Check className="w-5 h-5" /> : '3'}
              </div>
              <span className="hidden sm:inline font-medium">Confirm</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {/* Step 1: Shipping Address */}
            {step === 1 && (
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h2
                  className="text-2xl mb-6 text-[#0F172A]"
                  style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600 }}
                >
                  Shipping Address
                </h2>
                <form onSubmit={handleSubmitShipping} className="space-y-4">
                  <div>
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone *</Label>
                      <Input
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="01XXXXXXXXX"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="address">Address *</Label>
                    <Input
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="House, Street, Area"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city">City *</Label>
                      <Select value={formData.city} onValueChange={(value) => setFormData({ ...formData, city: value })}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Dhaka">Dhaka</SelectItem>
                          <SelectItem value="Chittagong">Chittagong</SelectItem>
                          <SelectItem value="Sylhet">Sylhet</SelectItem>
                          <SelectItem value="Rajshahi">Rajshahi</SelectItem>
                          <SelectItem value="Khulna">Khulna</SelectItem>
                          <SelectItem value="Barishal">Barishal</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="postalCode">Postal Code</Label>
                      <Input
                        id="postalCode"
                        name="postalCode"
                        value={formData.postalCode}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                  <Button type="submit" className="w-full bg-[#FF6B00] hover:bg-[#e55f00] text-white py-6">
                    Continue to Payment
                  </Button>
                </form>
              </div>
            )}

            {/* Step 2: Payment Method */}
            {step === 2 && (
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h2
                  className="text-2xl mb-6 text-[#0F172A]"
                  style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600 }}
                >
                  Payment Method
                </h2>
                <form onSubmit={handleSubmitPayment} className="space-y-6">
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                    <div className="border rounded-lg p-4">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="bkash" id="bkash" />
                        <Label htmlFor="bkash" className="flex items-center gap-2 cursor-pointer flex-1">
                          <Smartphone className="w-5 h-5 text-pink-600" />
                          <span>bKash</span>
                          <div className="ml-auto bg-pink-600 text-white px-2 py-0.5 rounded text-xs font-semibold">
                            bKash
                          </div>
                        </Label>
                      </div>
                      {paymentMethod === 'bkash' && (
                        <div className="mt-4 p-4 bg-pink-50 rounded">
                          <p className="text-sm">Send money to: <strong>01309444653</strong></p>
                          <p className="text-sm mt-1">Reference: Your Order Number</p>
                        </div>
                      )}
                    </div>

                    <div className="border rounded-lg p-4">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="nagad" id="nagad" />
                        <Label htmlFor="nagad" className="flex items-center gap-2 cursor-pointer flex-1">
                          <Smartphone className="w-5 h-5 text-orange-600" />
                          <span>Nagad</span>
                          <div className="ml-auto bg-orange-600 text-white px-2 py-0.5 rounded text-xs font-semibold">
                            Nagad
                          </div>
                        </Label>
                      </div>
                      {paymentMethod === 'nagad' && (
                        <div className="mt-4 p-4 bg-orange-50 rounded">
                          <p className="text-sm">Send money to: <strong>01309444653</strong></p>
                          <p className="text-sm mt-1">Reference: Your Order Number</p>
                        </div>
                      )}
                    </div>

                    <div className="border rounded-lg p-4">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="card" id="card" />
                        <Label htmlFor="card" className="flex items-center gap-2 cursor-pointer flex-1">
                          <CreditCard className="w-5 h-5 text-blue-600" />
                          <span>Credit/Debit Card</span>
                          <div className="ml-auto flex gap-1">
                            <div className="bg-blue-600 text-white px-2 py-0.5 rounded text-xs font-semibold">
                              VISA
                            </div>
                          </div>
                        </Label>
                      </div>
                      {paymentMethod === 'card' && (
                        <div className="mt-4 space-y-3">
                          <Input placeholder="Card Number" />
                          <div className="grid grid-cols-2 gap-3">
                            <Input placeholder="MM/YY" />
                            <Input placeholder="CVV" />
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="border rounded-lg p-4">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="cod" id="cod" />
                        <Label htmlFor="cod" className="flex items-center gap-2 cursor-pointer flex-1">
                          <span>Cash on Delivery</span>
                          <div className="ml-auto bg-gray-700 text-white px-2 py-0.5 rounded text-xs font-semibold">
                            COD
                          </div>
                        </Label>
                      </div>
                      {paymentMethod === 'cod' && (
                        <div className="mt-4 p-4 bg-gray-50 rounded">
                          <p className="text-sm">Pay with cash when your order is delivered</p>
                        </div>
                      )}
                    </div>
                  </RadioGroup>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="terms"
                      checked={agreedToTerms}
                      onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
                    />
                    <label htmlFor="terms" className="text-sm cursor-pointer">
                      I agree to the terms and conditions
                    </label>
                  </div>

                  <div className="flex gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setStep(1)}
                      className="flex-1"
                    >
                      Back
                    </Button>
                    <Button
                      type="submit"
                      className="flex-1 bg-[#FF6B00] hover:bg-[#e55f00] text-white py-6"
                    >
                      Place Order
                    </Button>
                  </div>
                </form>
              </div>
            )}

            {/* Step 3: Order Confirmation */}
            {step === 3 && (
              <div className="bg-white p-8 rounded-lg shadow-sm text-center">
                <div className="w-20 h-20 bg-[#22C55E] rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check className="w-10 h-10 text-white" />
                </div>
                <h2
                  className="text-3xl mb-4 text-[#0F172A]"
                  style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}
                >
                  Order Placed Successfully!
                </h2>
                <p className="text-lg text-gray-600 mb-2">Thank you for your order</p>
                <p
                  className="text-2xl font-bold text-[#FF6B00] mb-6"
                  style={{ fontFamily: 'Roboto Mono, monospace' }}
                >
                  Order #{orderNumber}
                </p>
                <div className="bg-[#F8FAFC] p-6 rounded-lg mb-6 text-left">
                  <h3 className="font-semibold mb-3">Order Details</h3>
                  <p className="text-sm text-gray-600 mb-2">
                    <strong>Delivery Address:</strong> {formData.address}, {formData.city}
                  </p>
                  <p className="text-sm text-gray-600 mb-2">
                    <strong>Email:</strong> {formData.email}
                  </p>
                  <p className="text-sm text-gray-600 mb-2">
                    <strong>Phone:</strong> {formData.phone}
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Estimated Delivery:</strong> 3-5 business days
                  </p>
                </div>
                <div className="flex gap-3">
                  <Button
                    onClick={() => onNavigate('home')}
                    className="flex-1 bg-[#FF6B00] hover:bg-[#e55f00] text-white"
                  >
                    Continue Shopping
                  </Button>
                  <Button
                    onClick={() => onNavigate('account')}
                    variant="outline"
                    className="flex-1"
                  >
                    Track Order
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          {step !== 3 && (
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-lg shadow-sm sticky top-24">
                <h3
                  className="text-xl font-semibold mb-6 text-[#0F172A]"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  Order Summary
                </h3>
                <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                  {cart.map((item, index) => (
                    <div key={`${item.product.id}-${index}`} className="flex gap-3">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div className="flex-1">
                        <p className="text-sm font-medium line-clamp-1">{item.product.name}</p>
                        <p className="text-xs text-gray-600">
                          Size: {item.size} | Qty: {item.quantity}
                        </p>
                        <p
                          className="text-sm font-semibold text-[#FF6B00]"
                          style={{ fontFamily: 'Roboto Mono, monospace' }}
                        >
                          ৳{(item.product.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t pt-4 space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span style={{ fontFamily: 'Roboto Mono, monospace' }}>
                      ৳{subtotal.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Shipping</span>
                    <span style={{ fontFamily: 'Roboto Mono, monospace' }}>
                      {shipping === 0 ? 'FREE' : `৳${shipping}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-lg font-bold border-t pt-2">
                    <span>Total</span>
                    <span
                      className="text-[#FF6B00]"
                      style={{ fontFamily: 'Roboto Mono, monospace' }}
                    >
                      ৳{total.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
