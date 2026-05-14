import { useEffect, useState } from 'react';
import { trpc } from '@/lib/trpc';

export default function Departments() {
  const { data: departments = [] } = trpc.departments.list.useQuery();
  const { data: doctors = [] } = trpc.doctors.list.useQuery();

  const getDepartmentHead = (deptId: number) => {
    return doctors.find(d => d.departmentId === deptId)?.name || 'TBA';
  };

  const getDepartmentDoctors = (deptId: number) => {
    return doctors.filter(d => d.departmentId === deptId).length;
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 px-4">
        <div className="container mx-auto">
          <h1 className="text-5xl font-bold mb-4">Our Departments</h1>
          <p className="text-xl text-blue-100">
            Specialized medical services across {departments.length} departments
          </p>
        </div>
      </section>

      {/* Departments Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.map((dept) => (
              <div
                key={dept.id}
                className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition transform hover:scale-105"
              >
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">🏥</span>
                </div>
                <h3 className="text-2xl font-bold mb-2">{dept.name}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{dept.description}</p>
                
                <div className="border-t pt-4 mt-4">
                  <div className="mb-3">
                    <p className="text-sm text-gray-500">Department Head</p>
                    <p className="font-semibold text-gray-800">{getDepartmentHead(dept.id)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Specialist Doctors</p>
                    <p className="font-semibold text-gray-800">{getDepartmentDoctors(dept.id)} doctors</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Offered */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Services Offered</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { dept: 'Cardiology', services: ['ECG', 'Echocardiography', 'Cardiac Catheterization', 'Stress Testing'] },
              { dept: 'Neurology', services: ['EEG', 'MRI Brain', 'Lumbar Puncture', 'Neuropsychological Testing'] },
              { dept: 'Orthopedics', services: ['X-ray', 'CT Scan', 'Arthroscopy', 'Joint Replacement'] },
              { dept: 'Pediatrics', services: ['Vaccination', 'Growth Monitoring', 'Developmental Screening', 'Pediatric Surgery'] },
              { dept: 'Gynecology', services: ['Ultrasound', 'Pap Smear', 'Colposcopy', 'Hysteroscopy'] },
              { dept: 'Dermatology', services: ['Skin Biopsy', 'Laser Treatment', 'Chemical Peeling', 'Dermatoscopy'] },
              { dept: 'ENT', services: ['Audiometry', 'Endoscopy', 'Allergy Testing', 'Hearing Aid Fitting'] },
              { dept: 'General Surgery', services: ['Pre-operative Assessment', 'Surgical Procedures', 'Post-operative Care', 'Wound Management'] },
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold mb-4 text-blue-600">{item.dept}</h3>
                <ul className="space-y-2">
                  {item.services.map((service, sidx) => (
                    <li key={sidx} className="flex items-center gap-2 text-gray-700">
                      <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
