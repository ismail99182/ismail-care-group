import { useState } from 'react';
import { Link } from 'wouter';
import { useAuth } from '@/_core/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { getLoginUrl } from '@/const';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">IC</span>
          </div>
          <span className="text-xl font-bold text-gray-800 hidden sm:inline">Ismail Care</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-gray-700 hover:text-blue-600 transition">Home</Link>
          <Link href="/about" className="text-gray-700 hover:text-blue-600 transition">About</Link>
          <Link href="/services" className="text-gray-700 hover:text-blue-600 transition">Services</Link>
          <Link href="/departments" className="text-gray-700 hover:text-blue-600 transition">Departments</Link>
          <Link href="/doctors" className="text-gray-700 hover:text-blue-600 transition">Doctors</Link>
          <Link href="/surgeries" className="text-gray-700 hover:text-blue-600 transition">Surgeries</Link>
          <Link href="/contact" className="text-gray-700 hover:text-blue-600 transition">Contact</Link>
          <Link href="/careers" className="text-gray-700 hover:text-blue-600 transition">Careers</Link>
        </div>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center gap-4">
          {isAuthenticated ? (
            <>
              {user?.role === 'admin' && (
                <Link href="/admin">
                  <Button variant="outline">Admin Panel</Button>
                </Link>
              )}
              <span className="text-sm text-gray-600">{user?.name || user?.email}</span>
              <Button onClick={() => logout()} variant="outline">Logout</Button>
            </>
          ) : (
            <>
              <a href={getLoginUrl()}>
                <Button variant="outline">Login</Button>
              </a>
            </>
          )}
          <Link href="/appointments">
            <Button className="bg-blue-600 hover:bg-blue-700">Book Appointment</Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            <Link href="/" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-blue-600">Home</Link>
            <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-blue-600">About</Link>
            <Link href="/services" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-blue-600">Services</Link>
            <Link href="/departments" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-blue-600">Departments</Link>
            <Link href="/doctors" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-blue-600">Doctors</Link>
            <Link href="/surgeries" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-blue-600">Surgeries</Link>
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-blue-600">Contact</Link>
            <Link href="/careers" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-blue-600">Careers</Link>
            <div className="border-t pt-4">
              {isAuthenticated ? (
                <>
                  {user?.role === 'admin' && (
                    <Link href="/admin" onClick={() => setMobileMenuOpen(false)}>
                      <Button variant="outline" className="w-full mb-2">Admin Panel</Button>
                    </Link>
                  )}
                  <Button onClick={() => { logout(); setMobileMenuOpen(false); }} variant="outline" className="w-full">Logout</Button>
                </>
              ) : (
                <a href={getLoginUrl()}>
                  <Button variant="outline" className="w-full mb-2">Login</Button>
                </a>
              )}
              <Link href="/appointments" onClick={() => setMobileMenuOpen(false)}>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">Book Appointment</Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
