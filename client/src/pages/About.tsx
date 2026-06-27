import { Users, Target, Eye, Award } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 px-4">
        <div className="container mx-auto">
          <h1 className="text-5xl font-bold mb-4">About Ismail Care Group</h1>
          <p className="text-xl text-blue-100">
            Delivering excellence in healthcare for over 25 years
          </p>
        </div>
      </section>

      {/* History */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold mb-8">Our History</h2>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <p className="text-gray-700 mb-4 text-lg leading-relaxed">
              Founded in 1999, Ismail Care Group has been a beacon of hope and healing in the healthcare industry. 
              What started as a small clinic with a vision to provide accessible, quality healthcare has grown into 
              a comprehensive medical institution serving thousands of patients annually.
            </p>
            <p className="text-gray-700 mb-4 text-lg leading-relaxed">
              Our journey has been marked by continuous innovation, investment in cutting-edge medical technology, 
              and a commitment to maintaining the highest standards of patient care. We have expanded our facilities 
              and services to meet the evolving needs of our community.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              Today, Ismail Care Group stands as a testament to the dedication of our medical professionals and 
              the trust placed in us by our patients and their families.
            </p>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Mission */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <Target className="text-blue-600" size={32} />
                <h3 className="text-2xl font-bold">Our Mission</h3>
              </div>
              <p className="text-gray-700">
                To provide compassionate, high-quality healthcare services that are accessible, affordable, 
                and centered on the well-being of our patients and community.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <Eye className="text-blue-600" size={32} />
                <h3 className="text-2xl font-bold">Our Vision</h3>
              </div>
              <p className="text-gray-700">
                To be the leading healthcare provider in the region, recognized for excellence, innovation, 
                and our unwavering commitment to patient satisfaction and outcomes.
              </p>
            </div>

            {/* Values */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <Award className="text-blue-600" size={32} />
                <h3 className="text-2xl font-bold">Our Values</h3>
              </div>
              <p className="text-gray-700">
                Compassion, Integrity, Excellence, Innovation, and Accountability guide every decision we make 
                and every interaction we have with our patients and staff.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Overview */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Our Leadership Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Mr. Ismail qadri', title: 'Founder & CEO', bio: 'Visionary leader with 25+ years in healthcare' },
              { name: 'Dr. Muhammad khan', title: 'Chief Medical Officer', bio: 'Renowned physician with expertise in multiple specialties' },
              { name: 'Mr. Usman Malik', title: 'Chief Operations Officer', bio: 'Operations expert ensuring excellence in service delivery' },
            ].map((member, idx) => (
              <div key={idx} className="text-center">
                <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users size={64} className="text-white" />
                </div>
                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <p className="text-blue-600 font-semibold mb-2">{member.title}</p>
                <p className="text-gray-600">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="bg-blue-50 py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Achievements & Milestones</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { year: '1999', achievement: 'Founded Ismail Care Group with a vision to serve the community' },
              { year: '2005', achievement: 'Expanded to multiple departments and specialized services' },
              { year: '2010', achievement: 'Introduced advanced diagnostic and imaging technology' },
              { year: '2015', achievement: 'Established 24/7 emergency care and trauma center' },
              { year: '2018', achievement: 'Achieved ISO 9001 certification for quality management' },
              { year: '2023', achievement: 'Recognized as Best Hospital in the Region' },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-600 text-white font-bold">
                    {item.year.slice(2)}
                  </div>
                </div>
                <div>
                  <p className="text-lg font-semibold text-gray-800">{item.year}</p>
                  <p className="text-gray-600">{item.achievement}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
