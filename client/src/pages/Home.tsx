import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Users, Stethoscope, Award, Heart } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Home() {
  const [stats, setStats] = useState({ doctors: 0, departments: 0, patients: 0, years: 25 });

  useEffect(() => {
    // Animate stats on load
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        doctors: Math.min(prev.doctors + 1, 15),
        departments: Math.min(prev.departments + 1, 8),
        patients: Math.min(prev.patients + 100, 5000),
      }));
    }, 50);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20 px-4">
        <div className="container mx-auto text-center animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Ismail Care Group</h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            Excellence in Healthcare, Compassion in Care
          </p>
          <div className="flex gap-4 justify-center flex-col sm:flex-row">
            <Link href="/appointments">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 w-full sm:w-auto">
                Book Appointment
              </Button>
            </Link>
            <Link href="/services">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-blue-700 w-full sm:w-auto">
                Explore Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Stethoscope size={40} className="text-blue-600" />
              </div>
              <h3 className="text-3xl font-bold text-gray-800">{stats.doctors}</h3>
              <p className="text-gray-600">Specialist Doctors</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Users size={40} className="text-blue-600" />
              </div>
              <h3 className="text-3xl font-bold text-gray-800">{stats.departments}</h3>
              <p className="text-gray-600">Departments</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Heart size={40} className="text-blue-600" />
              </div>
              <h3 className="text-3xl font-bold text-gray-800">{stats.patients}</h3>
              <p className="text-gray-600">Patients Served</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Award size={40} className="text-blue-600" />
              </div>
              <h3 className="text-3xl font-bold text-gray-800">{stats.years}+</h3>
              <p className="text-gray-600">Years of Experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Emergency Care', desc: '24/7 emergency services with expert physicians' },
              { title: 'Surgery', desc: 'Advanced surgical procedures with latest technology' },
              { title: 'Diagnostics', desc: 'Comprehensive diagnostic and imaging services' },
              { title: 'Pharmacy', desc: 'Full-service pharmacy with quality medications' },
              { title: 'Lab Tests', desc: 'Accurate and fast laboratory testing services' },
              { title: 'Rehabilitation', desc: 'Physical therapy and rehabilitation programs' },
            ].map((service, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition transform hover:scale-105">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Heart className="text-blue-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg mb-8 text-blue-100">
            Schedule your appointment with our expert doctors today
          </p>
          <Link href="/appointments">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              Book Your Appointment Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
