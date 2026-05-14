import { Link } from 'wouter';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">IC</span>
              </div>
              <h3 className="text-lg font-bold">Ismail Care</h3>
            </div>
            <p className="text-gray-400 text-sm">
              Providing world-class healthcare services with compassion and excellence.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link href="/" className="hover:text-white transition">Home</Link></li>
              <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
              <li><Link href="/services" className="hover:text-white transition">Services</Link></li>
              <li><Link href="/departments" className="hover:text-white transition">Departments</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link href="/doctors" className="hover:text-white transition">Find Doctors</Link></li>
              <li><Link href="/appointments" className="hover:text-white transition">Book Appointment</Link></li>
              <li><Link href="/surgeries" className="hover:text-white transition">Surgery Prices</Link></li>
              <li><Link href="/careers" className="hover:text-white transition">Careers</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <span>+92-300-1234567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <span>info@ismailcare.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-1" />
                <span>123 Medical Plaza, Karachi, Pakistan</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media */}
        <div className="border-t border-gray-800 pt-8 flex justify-between items-center flex-col md:flex-row gap-4">
          <div className="flex gap-4">
            <a href="#" className="text-gray-400 hover:text-blue-600 transition">
              <Facebook size={20} />
            </a>
            <a href="#" className="text-gray-400 hover:text-blue-600 transition">
              <Twitter size={20} />
            </a>
            <a href="#" className="text-gray-400 hover:text-blue-600 transition">
              <Linkedin size={20} />
            </a>
          </div>
          <p className="text-gray-400 text-sm">
            &copy; 2024 Ismail Care Group. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
