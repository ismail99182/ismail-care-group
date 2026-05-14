import { trpc } from '@/lib/trpc';
import { Calendar, DollarSign, Zap } from 'lucide-react';

export default function Surgeries() {
  const { data: surgeries = [] } = trpc.surgeries.list.useQuery();
  const { data: departments = [] } = trpc.departments.list.useQuery();

  const getDepartmentName = (deptId: number | null) => {
    if (!deptId) return 'General';
    return departments.find(d => d.id === deptId)?.name || 'General';
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 px-4">
        <div className="container mx-auto">
          <h1 className="text-5xl font-bold mb-4">Surgery Prices</h1>
          <p className="text-xl text-blue-100">
            Transparent pricing for all surgical procedures
          </p>
        </div>
      </section>

      {/* Surgeries Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          {surgeries.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">Loading surgeries...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {surgeries.map((surgery) => (
                <div
                  key={surgery.id}
                  className="bg-white rounded-lg shadow-md hover:shadow-lg transition transform hover:scale-105 overflow-hidden"
                >
                  {/* Header */}
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 text-white">
                    <h3 className="text-2xl font-bold mb-2">{surgery.name}</h3>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-bold">Rs. {surgery.price}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <p className="text-gray-700 mb-6 leading-relaxed">
                      {surgery.description}
                    </p>

                    {/* Details */}
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-3">
                        <Calendar size={20} className="text-blue-600" />
                        <div>
                          <p className="text-sm text-gray-600">Recovery Time</p>
                          <p className="font-semibold text-gray-800">
                            {surgery.estimatedRecoveryDays || 'N/A'} days
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Zap size={20} className="text-blue-600" />
                        <div>
                          <p className="text-sm text-gray-600">Department</p>
                          <p className="font-semibold text-gray-800">
                            {getDepartmentName(surgery.departmentId)}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Info Box */}
                    <div className="bg-blue-50 p-4 rounded-lg text-sm text-gray-700">
                      <p className="font-semibold mb-2">Includes:</p>
                      <ul className="space-y-1">
                        <li>✓ Pre-operative consultation</li>
                        <li>✓ Surgical procedure</li>
                        <li>✓ Post-operative care</li>
                        <li>✓ Follow-up visits</li>
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Price Information */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Price Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-4 text-blue-600">What's Included</h3>
              <ul className="space-y-2 text-gray-700">
                <li>✓ Pre-operative assessment</li>
                <li>✓ Surgical procedure</li>
                <li>✓ Anesthesia charges</li>
                <li>✓ Hospital stay (as applicable)</li>
                <li>✓ Post-operative medications</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-4 text-blue-600">Payment Options</h3>
              <ul className="space-y-2 text-gray-700">
                <li>✓ Cash payment</li>
                <li>✓ Credit/Debit cards</li>
                <li>✓ Bank transfers</li>
                <li>✓ Insurance coverage</li>
                <li>✓ Installment plans</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-4 text-blue-600">Additional Costs</h3>
              <ul className="space-y-2 text-gray-700">
                <li>✓ Diagnostic tests</li>
                <li>✓ Special medications</li>
                <li>✓ Implants (if needed)</li>
                <li>✓ Extended ICU stay</li>
                <li>✓ Consultation fees</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 text-white py-16 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Need More Information?</h2>
          <p className="text-lg mb-8 text-blue-100">
            Contact our medical consultants for detailed pricing and payment options
          </p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
            Contact Us
          </button>
        </div>
      </section>
    </div>
  );
}
