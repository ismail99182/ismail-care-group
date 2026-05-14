import { Heart, Ambulance, Microscope, Pill, Beaker, Zap } from 'lucide-react';

const services = [
  {
    icon: Ambulance,
    title: 'Emergency Care',
    description: 'Round-the-clock emergency services with experienced trauma specialists and state-of-the-art equipment.',
  },
  {
    icon: Heart,
    title: 'Surgery',
    description: 'Advanced surgical procedures including general, orthopedic, cardiac, and minimally invasive surgeries.',
  },
  {
    icon: Microscope,
    title: 'Diagnostics',
    description: 'Comprehensive diagnostic services including CT, MRI, X-ray, and ultrasound imaging.',
  },
  {
    icon: Pill,
    title: 'Pharmacy',
    description: 'Full-service pharmacy with quality medications, expert pharmacists, and home delivery options.',
  },
  {
    icon: Beaker,
    title: 'Lab Tests',
    description: 'Accurate laboratory testing with quick turnaround times and certified technicians.',
  },
  {
    icon: Zap,
    title: 'Rehabilitation',
    description: 'Physical therapy and rehabilitation programs for post-operative and chronic condition management.',
  },
];

const specializedServices = [
  'Maternity Care',
  'ICU Services',
  'Pediatric Care',
  'Cardiology Services',
  'Neurology Services',
  'Orthopedic Services',
  'Dermatology Services',
  'ENT Services',
  'Dental Services',
  'Ophthalmology Services',
  'Mental Health Services',
  'Preventive Care',
];

export default function Services() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 px-4">
        <div className="container mx-auto">
          <h1 className="text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-xl text-blue-100">
            Comprehensive healthcare solutions for all your medical needs
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Core Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <div
                  key={idx}
                  className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition transform hover:scale-105"
                >
                  <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="text-blue-600" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Specialized Services */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Specialized Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {specializedServices.map((service, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition text-center"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Heart className="text-blue-600" size={24} />
                </div>
                <h3 className="font-semibold text-gray-800">{service}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Why Choose Ismail Care?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: 'Expert Doctors', desc: 'Board-certified specialists with years of experience' },
              { title: 'Modern Technology', desc: 'State-of-the-art medical equipment and facilities' },
              { title: 'Patient-Centric Care', desc: 'Personalized treatment plans for each patient' },
              { title: 'Affordable Pricing', desc: 'Quality healthcare at competitive rates' },
              { title: '24/7 Availability', desc: 'Round-the-clock services for emergencies' },
              { title: 'Accredited Facility', desc: 'ISO certified and internationally recognized' },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-600 text-white">
                    ✓
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
