import { Facebook, Instagram, MessageCircle, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#0F172A] text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: Logo & Description */}
          <div>
            <h3 className="text-2xl font-bold text-[#FF6B00] mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Sports Editz
            </h3>
            <p className="text-gray-300 text-sm mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
              Your trusted source for authentic football merchandise. Quality jerseys, balls, and accessories for passionate fans.
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#FF6B00] transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#FF6B00] transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://wa.me/8801309444653" target="_blank" rel="noopener noreferrer" className="hover:text-[#FF6B00] transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Shop */}
          <div>
            <h4 className="font-semibold mb-4 text-lg" style={{ fontFamily: 'Montserrat, sans-serif' }}>Shop</h4>
            <ul className="space-y-2 text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
              <li>
                <button onClick={() => onNavigate('jerseys')} className="text-gray-300 hover:text-[#FF6B00] transition-colors">
                  Club Jerseys
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('jerseys')} className="text-gray-300 hover:text-[#FF6B00] transition-colors">
                  National Teams
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('footballs')} className="text-gray-300 hover:text-[#FF6B00] transition-colors">
                  Footballs
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('shoes')} className="text-gray-300 hover:text-[#FF6B00] transition-colors">
                  Football Shoes
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('accessories')} className="text-gray-300 hover:text-[#FF6B00] transition-colors">
                  Accessories
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('sale')} className="text-gray-300 hover:text-[#FF6B00] transition-colors">
                  Sale Items
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Help */}
          <div>
            <h4 className="font-semibold mb-4 text-lg" style={{ fontFamily: 'Montserrat, sans-serif' }}>Help</h4>
            <ul className="space-y-2 text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
              <li>
                <button className="text-gray-300 hover:text-[#FF6B00] transition-colors">
                  FAQ
                </button>
              </li>
              <li>
                <button className="text-gray-300 hover:text-[#FF6B00] transition-colors">
                  Shipping Info
                </button>
              </li>
              <li>
                <button className="text-gray-300 hover:text-[#FF6B00] transition-colors">
                  Returns & Exchanges
                </button>
              </li>
              <li>
                <button className="text-gray-300 hover:text-[#FF6B00] transition-colors">
                  Size Guide
                </button>
              </li>
              <li>
                <button className="text-gray-300 hover:text-[#FF6B00] transition-colors">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-lg" style={{ fontFamily: 'Montserrat, sans-serif' }}>Contact</h4>
            <ul className="space-y-3 text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-1 flex-shrink-0" />
                <a href="mailto:yeasirch444@gmail.com" className="text-gray-300 hover:text-[#FF6B00] transition-colors">
                  yeasirch444@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-1 flex-shrink-0" />
                <a href="tel:01309444653" className="text-gray-300 hover:text-[#FF6B00] transition-colors">
                  01309444653
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span className="text-gray-300">
                  Dhaka, Bangladesh
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Payment Methods & Copyright */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4 flex-wrap justify-center">
              <span className="text-sm text-gray-400">We Accept:</span>
              <div className="flex items-center gap-3">
                <div className="bg-white px-3 py-1 rounded text-xs font-semibold text-pink-600">bKash</div>
                <div className="bg-white px-3 py-1 rounded text-xs font-semibold text-orange-600">Nagad</div>
                <div className="bg-white px-3 py-1 rounded text-xs font-semibold text-blue-600">VISA</div>
                <div className="bg-white px-3 py-1 rounded text-xs font-semibold text-gray-700">COD</div>
              </div>
            </div>
            <p className="text-sm text-gray-400" style={{ fontFamily: 'Inter, sans-serif' }}>
              © 2024 Sports Editz. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
