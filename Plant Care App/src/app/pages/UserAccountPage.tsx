import { useState } from 'react';
import { User, Package, MapPin, Heart, LogOut } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Badge } from '@/app/components/ui/badge';

interface UserAccountPageProps {
  onNavigate: (page: string) => void;
}

export const UserAccountPage: React.FC<UserAccountPageProps> = ({ onNavigate }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Mock orders
  const orders = [
    {
      id: 'SPT123456',
      date: '2024-01-15',
      status: 'delivered',
      total: 3899,
      items: 2
    },
    {
      id: 'SPT123455',
      date: '2024-01-10',
      status: 'shipped',
      total: 1999,
      items: 1
    },
    {
      id: 'SPT123454',
      date: '2024-01-05',
      status: 'processing',
      total: 2499,
      items: 1
    }
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-[#22C55E]';
      case 'shipped':
        return 'bg-[#1E40AF]';
      case 'processing':
        return 'bg-[#FF6B00]';
      default:
        return 'bg-gray-500';
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center py-12">
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full mx-4">
          <h2
            className="text-3xl mb-6 text-center text-[#0F172A]"
            style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}
          >
            Login to Your Account
          </h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
              />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-[#FF6B00] hover:bg-[#e55f00] text-white py-6"
            >
              Login
            </Button>
          </form>
          <p className="text-center mt-4 text-sm text-gray-600">
            Don't have an account?{' '}
            <button className="text-[#1E40AF] hover:underline">Register</button>
          </p>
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
          My Account
        </h1>

        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 lg:grid-cols-5">
            <TabsTrigger value="dashboard">
              <User className="w-4 h-4 mr-2" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="orders">
              <Package className="w-4 h-4 mr-2" />
              Orders
            </TabsTrigger>
            <TabsTrigger value="addresses">
              <MapPin className="w-4 h-4 mr-2" />
              Addresses
            </TabsTrigger>
            <TabsTrigger value="wishlist">
              <Heart className="w-4 h-4 mr-2" />
              Wishlist
            </TabsTrigger>
            <TabsTrigger value="account">
              <User className="w-4 h-4 mr-2" />
              Account
            </TabsTrigger>
          </TabsList>

          {/* Dashboard */}
          <TabsContent value="dashboard" className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2
                className="text-2xl mb-4 text-[#0F172A]"
                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600 }}
              >
                Welcome back, Rakib!
              </h2>
              <p className="text-gray-600 mb-6">
                From your account dashboard you can view your recent orders, manage your shipping addresses, and edit your account details.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-[#F8FAFC] p-4 rounded-lg">
                  <Package className="w-8 h-8 text-[#FF6B00] mb-2" />
                  <h3 className="font-semibold text-lg">{orders.length}</h3>
                  <p className="text-sm text-gray-600">Total Orders</p>
                </div>
                <div className="bg-[#F8FAFC] p-4 rounded-lg">
                  <MapPin className="w-8 h-8 text-[#1E40AF] mb-2" />
                  <h3 className="font-semibold text-lg">2</h3>
                  <p className="text-sm text-gray-600">Saved Addresses</p>
                </div>
                <div className="bg-[#F8FAFC] p-4 rounded-lg">
                  <Heart className="w-8 h-8 text-[#EF4444] mb-2" />
                  <h3 className="font-semibold text-lg">5</h3>
                  <p className="text-sm text-gray-600">Wishlist Items</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-4">Recent Orders</h3>
              <div className="space-y-3">
                {orders.slice(0, 3).map(order => (
                  <div key={order.id} className="flex justify-between items-center p-4 bg-[#F8FAFC] rounded-lg">
                    <div>
                      <p className="font-semibold">Order #{order.id}</p>
                      <p className="text-sm text-gray-600">{order.date} • {order.items} items</p>
                    </div>
                    <div className="text-right">
                      <Badge className={`${getStatusColor(order.status)} text-white mb-1`}>
                        {order.status}
                      </Badge>
                      <p
                        className="font-semibold text-[#FF6B00]"
                        style={{ fontFamily: 'Roboto Mono, monospace' }}
                      >
                        ৳{order.total.toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Orders */}
          <TabsContent value="orders">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2
                className="text-2xl mb-6 text-[#0F172A]"
                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600 }}
              >
                Order History
              </h2>
              <div className="space-y-4">
                {orders.map(order => (
                  <div key={order.id} className="border rounded-lg p-4">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      <div>
                        <p className="font-semibold text-lg">Order #{order.id}</p>
                        <p className="text-sm text-gray-600">Placed on {order.date}</p>
                        <p className="text-sm text-gray-600">{order.items} items</p>
                      </div>
                      <div className="flex flex-col md:flex-row items-start md:items-center gap-3">
                        <Badge className={`${getStatusColor(order.status)} text-white`}>
                          {order.status.toUpperCase()}
                        </Badge>
                        <p
                          className="text-xl font-semibold text-[#FF6B00]"
                          style={{ fontFamily: 'Roboto Mono, monospace' }}
                        >
                          ৳{order.total.toLocaleString()}
                        </p>
                        <Button variant="outline" size="sm">View Details</Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Addresses */}
          <TabsContent value="addresses">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h2
                  className="text-2xl text-[#0F172A]"
                  style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600 }}
                >
                  Saved Addresses
                </h2>
                <Button className="bg-[#FF6B00] hover:bg-[#e55f00]">Add New Address</Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold">Home</h3>
                    <Badge className="bg-[#22C55E] text-white">Default</Badge>
                  </div>
                  <p className="text-sm text-gray-700">Rakib Ahmed</p>
                  <p className="text-sm text-gray-600">House 10, Road 5, Dhanmondi</p>
                  <p className="text-sm text-gray-600">Dhaka - 1205</p>
                  <p className="text-sm text-gray-600">Phone: 01712345678</p>
                  <div className="flex gap-2 mt-3">
                    <Button variant="outline" size="sm">Edit</Button>
                    <Button variant="outline" size="sm" className="text-[#EF4444]">Delete</Button>
                  </div>
                </div>
                <div className="border rounded-lg p-4">
                  <h3 className="font-semibold mb-2">Office</h3>
                  <p className="text-sm text-gray-700">Rakib Ahmed</p>
                  <p className="text-sm text-gray-600">Level 5, Building 8, Gulshan</p>
                  <p className="text-sm text-gray-600">Dhaka - 1212</p>
                  <p className="text-sm text-gray-600">Phone: 01712345678</p>
                  <div className="flex gap-2 mt-3">
                    <Button variant="outline" size="sm">Edit</Button>
                    <Button variant="outline" size="sm" className="text-[#EF4444]">Delete</Button>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Wishlist */}
          <TabsContent value="wishlist">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2
                className="text-2xl mb-6 text-[#0F172A]"
                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600 }}
              >
                My Wishlist
              </h2>
              <p className="text-gray-600">Your wishlist is empty. Add some products to see them here!</p>
            </div>
          </TabsContent>

          {/* Account Details */}
          <TabsContent value="account">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2
                className="text-2xl mb-6 text-[#0F172A]"
                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600 }}
              >
                Account Details
              </h2>
              <form className="space-y-4 max-w-lg">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" defaultValue="Rakib Ahmed" />
                </div>
                <div>
                  <Label htmlFor="email-account">Email</Label>
                  <Input id="email-account" type="email" defaultValue="rakib@example.com" />
                </div>
                <div>
                  <Label htmlFor="phone-account">Phone</Label>
                  <Input id="phone-account" defaultValue="01712345678" />
                </div>
                <div className="pt-4">
                  <h3 className="font-semibold mb-3">Change Password</h3>
                  <div className="space-y-3">
                    <div>
                      <Label htmlFor="current-password">Current Password</Label>
                      <Input id="current-password" type="password" />
                    </div>
                    <div>
                      <Label htmlFor="new-password">New Password</Label>
                      <Input id="new-password" type="password" />
                    </div>
                    <div>
                      <Label htmlFor="confirm-password">Confirm New Password</Label>
                      <Input id="confirm-password" type="password" />
                    </div>
                  </div>
                </div>
                <Button className="bg-[#FF6B00] hover:bg-[#e55f00]">Save Changes</Button>
              </form>
              <div className="mt-8 pt-6 border-t">
                <Button
                  variant="outline"
                  className="text-[#EF4444] border-[#EF4444] hover:bg-red-50"
                  onClick={() => setIsLoggedIn(false)}
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};
