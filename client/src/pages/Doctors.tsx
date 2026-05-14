import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Star, MapPin } from 'lucide-react';

export default function Doctors() {
  const { data: doctors = [] } = trpc.doctors.list.useQuery();
  const { data: departments = [] } = trpc.departments.list.useQuery();
  const [selectedDept, setSelectedDept] = useState<number | null>(null);

  const filteredDoctors = selectedDept
    ? doctors.filter(d => d.departmentId === selectedDept)
    : doctors;

  const getDepartmentName = (deptId: number) => {
    return departments.find(d => d.id === deptId)?.name || 'Unknown';
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 px-4">
        <div className="container mx-auto">
          <h1 className="text-5xl font-bold mb-4">Our Doctors</h1>
          <p className="text-xl text-blue-100">
            Meet our team of experienced and qualified medical professionals
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="bg-gray-50 py-8 px-4">
        <div className="container mx-auto">
          <h3 className="font-semibold mb-4">Filter by Department:</h3>
          <div className="flex flex-wrap gap-3">
            <Button
              onClick={() => setSelectedDept(null)}
              variant={selectedDept === null ? 'default' : 'outline'}
              className={selectedDept === null ? 'bg-blue-600' : ''}
            >
              All Doctors
            </Button>
            {departments.map(dept => (
              <Button
                key={dept.id}
                onClick={() => setSelectedDept(dept.id)}
                variant={selectedDept === dept.id ? 'default' : 'outline'}
                className={selectedDept === dept.id ? 'bg-blue-600' : ''}
              >
                {dept.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDoctors.map((doctor) => (
              <div
                key={doctor.id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition transform hover:scale-105 overflow-hidden"
              >
                {/* Avatar */}
                <div className="bg-gradient-to-br from-blue-400 to-blue-600 h-32 flex items-center justify-center">
                  <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center">
                    <span className="text-3xl font-bold text-blue-600">
                      {getInitials(doctor.name)}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1">{doctor.name}</h3>
                  <p className="text-blue-600 font-semibold mb-2">{doctor.specialty}</p>
                  <p className="text-gray-600 text-sm mb-4">{getDepartmentName(doctor.departmentId)}</p>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                    ))}
                    <span className="text-sm text-gray-600 ml-2">(4.8)</span>
                  </div>

                  {/* Details */}
                  <div className="space-y-2 mb-4 text-sm text-gray-700">
                    <p><strong>Experience:</strong> {doctor.experience}</p>
                    <p><strong>Fee:</strong> Rs. {doctor.fee}</p>
                    <p className="flex items-center gap-1">
                      <MapPin size={14} />
                      <strong>Available:</strong> {doctor.availableDays}
                    </p>
                  </div>

                  {/* Button */}
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    Book Appointment
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {filteredDoctors.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No doctors found in this department.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
