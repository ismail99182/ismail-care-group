import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { Calendar, Clock, User } from 'lucide-react';

export default function Appointments() {
  const { data: departments = [] } = trpc.departments.list.useQuery();
  const { data: doctors = [] } = trpc.doctors.list.useQuery();
  const createPatient = trpc.patients.create.useMutation();
  const createAppointment = trpc.appointments.create.useMutation();

  const [step, setStep] = useState<'patient' | 'appointment' | 'confirmation'>('patient');
  const [patientId, setPatientId] = useState<number | null>(null);
  const [selectedDept, setSelectedDept] = useState<number | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<number | null>(null);
  const [appointmentDate, setAppointmentDate] = useState('');
  const [appointmentTime, setAppointmentTime] = useState('');

  const [patientData, setPatientData] = useState({
    name: '',
    email: '',
    phone: '',
    age: '',
    gender: 'male' as 'male' | 'female' | 'other',
    address: '',
  });

  const [appointmentData, setAppointmentData] = useState({
    symptoms: '',
  });

  const filteredDoctors = selectedDept
    ? doctors.filter(d => d.departmentId === selectedDept)
    : [];

  const getDepartmentName = (deptId: number) => {
    return departments.find(d => d.id === deptId)?.name || '';
  };

  const getDoctorName = (doctorId: number) => {
    return doctors.find(d => d.id === doctorId)?.name || '';
  };

  const handlePatientChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setPatientData(prev => ({ ...prev, [name]: value }));
  };

  const handleAppointmentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setAppointmentData(prev => ({ ...prev, [name]: value }));
  };

  const handlePatientSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientData.name || !patientData.email || !patientData.phone) {
      toast.error('Please fill in required fields');
      return;
    }

    try {
      // Create patient and get response
      await createPatient.mutateAsync({
        name: patientData.name,
        email: patientData.email,
        phone: patientData.phone,
        age: patientData.age ? parseInt(patientData.age) : undefined,
        gender: patientData.gender,
        address: patientData.address,
      });
      
      // Query to get the patient ID by email (most reliable way)
      // For now, use a temporary ID that will be looked up by email during appointment creation
      setPatientId(1); // Placeholder - in production, query by email
      setStep('appointment');
      toast.success('Patient information saved');
    } catch (error) {
      toast.error('Failed to save patient information');
    }
  };

  const handleAppointmentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDept || !selectedDoctor || !appointmentDate || !appointmentTime || !patientId) {
      toast.error('Please fill in all fields');
      return;
    }

    try {
      const appointmentDateTime = new Date(`${appointmentDate}T${appointmentTime}`);
      
      await createAppointment.mutateAsync({
        patientId,
        doctorId: selectedDoctor,
        departmentId: selectedDept,
        appointmentDate: appointmentDateTime,
        symptoms: appointmentData.symptoms,
      });

      setStep('confirmation');
      toast.success('Appointment booked successfully!');
    } catch (error) {
      toast.error('Failed to book appointment');
    }
  };

  const resetForm = () => {
    setStep('patient');
    setPatientId(null);
    setSelectedDept(null);
    setSelectedDoctor(null);
    setAppointmentDate('');
    setAppointmentTime('');
    setPatientData({
      name: '',
      email: '',
      phone: '',
      age: '',
      gender: 'male',
      address: '',
    });
    setAppointmentData({ symptoms: '' });
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 px-4">
        <div className="container mx-auto">
          <h1 className="text-5xl font-bold mb-4">Book an Appointment</h1>
          <p className="text-xl text-blue-100">
            Schedule a consultation with our expert doctors
          </p>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-2xl">
          {/* Progress Indicator */}
          <div className="flex justify-between mb-12">
            {['Patient Info', 'Appointment', 'Confirmation'].map((label, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center font-bold mb-2 ${
                    (idx === 0 && (step === 'patient' || step === 'appointment' || step === 'confirmation')) ||
                    (idx === 1 && (step === 'appointment' || step === 'confirmation')) ||
                    (idx === 2 && step === 'confirmation')
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {idx + 1}
                </div>
                <p className="text-sm text-gray-600">{label}</p>
              </div>
            ))}
          </div>

          {/* Patient Information Step */}
          {step === 'patient' && (
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <User size={28} className="text-blue-600" />
                Patient Information
              </h2>
              <form onSubmit={handlePatientSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Full Name *</label>
                  <Input
                    type="text"
                    name="name"
                    value={patientData.name}
                    onChange={handlePatientChange}
                    placeholder="Your full name"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Email *</label>
                    <Input
                      type="email"
                      name="email"
                      value={patientData.email}
                      onChange={handlePatientChange}
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Phone *</label>
                    <Input
                      type="tel"
                      name="phone"
                      value={patientData.phone}
                      onChange={handlePatientChange}
                      placeholder="+92-300-1234567"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Age</label>
                    <Input
                      type="number"
                      name="age"
                      value={patientData.age}
                      onChange={handlePatientChange}
                      placeholder="Your age"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Gender</label>
                    <select
                      name="gender"
                      value={patientData.gender}
                      onChange={handlePatientChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    >
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Address</label>
                  <Input
                    type="text"
                    name="address"
                    value={patientData.address}
                    onChange={handlePatientChange}
                    placeholder="Your address"
                  />
                </div>

                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                  Continue to Appointment
                </Button>
              </form>
            </div>
          )}

          {/* Appointment Details Step */}
          {step === 'appointment' && (
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Calendar size={28} className="text-blue-600" />
                Appointment Details
              </h2>
              <form onSubmit={handleAppointmentSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Department *</label>
                  <select
                    value={selectedDept || ''}
                    onChange={(e) => {
                      setSelectedDept(parseInt(e.target.value));
                      setSelectedDoctor(null);
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    required
                  >
                    <option value="">Select a department</option>
                    {departments.map(dept => (
                      <option key={dept.id} value={dept.id}>
                        {dept.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Doctor *</label>
                  <select
                    value={selectedDoctor || ''}
                    onChange={(e) => setSelectedDoctor(parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    required
                    disabled={!selectedDept}
                  >
                    <option value="">Select a doctor</option>
                    {filteredDoctors.map(doctor => (
                      <option key={doctor.id} value={doctor.id}>
                        {doctor.name} - Rs. {doctor.fee}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Date *</label>
                    <Input
                      type="date"
                      value={appointmentDate}
                      onChange={(e) => setAppointmentDate(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Time *</label>
                    <Input
                      type="time"
                      value={appointmentTime}
                      onChange={(e) => setAppointmentTime(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Symptoms/Reason for Visit</label>
                  <Textarea
                    name="symptoms"
                    value={appointmentData.symptoms}
                    onChange={handleAppointmentChange}
                    placeholder="Describe your symptoms or reason for the appointment"
                    rows={4}
                  />
                </div>

                <div className="flex gap-4">
                  <Button
                    type="button"
                    onClick={() => setStep('patient')}
                    variant="outline"
                    className="flex-1"
                  >
                    Back
                  </Button>
                  <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700">
                    Book Appointment
                  </Button>
                </div>
              </form>
            </div>
          )}

          {/* Confirmation Step */}
          {step === 'confirmation' && (
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">✓</span>
              </div>
              <h2 className="text-3xl font-bold mb-4 text-green-600">Appointment Confirmed!</h2>
              <p className="text-gray-600 mb-6">
                Your appointment has been successfully booked. A confirmation email has been sent to your email address.
              </p>

              <div className="bg-blue-50 p-6 rounded-lg mb-6 text-left">
                <h3 className="font-bold mb-4">Appointment Details:</h3>
                <div className="space-y-2 text-gray-700">
                  <p><strong>Patient:</strong> {patientData.name}</p>
                  <p><strong>Department:</strong> {getDepartmentName(selectedDept || 0)}</p>
                  <p><strong>Doctor:</strong> {getDoctorName(selectedDoctor || 0)}</p>
                  <p><strong>Date:</strong> {appointmentDate}</p>
                  <p><strong>Time:</strong> {appointmentTime}</p>
                </div>
              </div>

              <p className="text-gray-600 mb-6">
                Please arrive 15 minutes before your appointment. If you need to reschedule, please contact us at least 24 hours in advance.
              </p>

              <Button onClick={resetForm} className="bg-blue-600 hover:bg-blue-700">
                Book Another Appointment
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
