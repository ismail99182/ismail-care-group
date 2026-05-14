import { useState } from 'react';
import { useAuth } from '@/_core/hooks/useAuth';
import { useLocation } from 'wouter';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { BarChart3, Users, Stethoscope, Calendar, Plus, Trash2, Edit2 } from 'lucide-react';

export default function AdminPanel() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'doctors' | 'patients' | 'appointments'>('dashboard');

  // Queries
  const { data: doctors = [] } = trpc.doctors.list.useQuery();
  const { data: departments = [] } = trpc.departments.list.useQuery();
  const { data: patients = [] } = trpc.patients.list.useQuery();
  const { data: appointments = [] } = trpc.appointments.list.useQuery();
  const { data: surgeries = [] } = trpc.surgeries.list.useQuery();

  // Mutations
  const createDoctor = trpc.doctors.create.useMutation();
  const deleteDoctor = trpc.doctors.delete.useMutation();
  const updateAppointment = trpc.appointments.update.useMutation();

  // Form states
  const [newDoctor, setNewDoctor] = useState({
    name: '',
    specialty: '',
    departmentId: '',
    fee: '',
    experience: '',
    qualifications: '',
  });

  // Redirect if not admin
  if (user?.role !== 'admin') {
    setLocation('/');
    return null;
  }

  const handleAddDoctor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDoctor.name || !newDoctor.specialty || !newDoctor.departmentId || !newDoctor.fee) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      await createDoctor.mutateAsync({
        name: newDoctor.name,
        specialty: newDoctor.specialty,
        departmentId: parseInt(newDoctor.departmentId),
        fee: newDoctor.fee,
        experience: newDoctor.experience,
        qualifications: newDoctor.qualifications,
        availableDays: 'Mon-Fri',
      });
      toast.success('Doctor added successfully');
      setNewDoctor({
        name: '',
        specialty: '',
        departmentId: '',
        fee: '',
        experience: '',
        qualifications: '',
      });
    } catch (error) {
      toast.error('Failed to add doctor');
    }
  };

  const handleDeleteDoctor = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this doctor?')) {
      try {
        await deleteDoctor.mutateAsync(id);
        toast.success('Doctor deleted successfully');
      } catch (error) {
        toast.error('Failed to delete doctor');
      }
    }
  };

  const handleUpdateAppointment = async (id: number, status: string) => {
    try {
      await updateAppointment.mutateAsync({
        id,
        status: status as 'pending' | 'confirmed' | 'completed' | 'cancelled',
      });
      toast.success('Appointment updated');
    } catch (error) {
      toast.error('Failed to update appointment');
    }
  };

  const totalRevenue = surgeries.reduce((sum, s) => sum + parseFloat(s.price || '0'), 0);
  const getDepartmentName = (deptId: number) => departments.find(d => d.id === deptId)?.name || '';
  const getDoctorName = (doctorId: number) => doctors.find(d => d.id === doctorId)?.name || '';
  const getPatientName = (patientId: number) => patients.find(p => p.id === patientId)?.name || '';

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Admin Panel</h1>
            <p className="text-gray-600">Welcome, {user?.name || 'Admin'}</p>
          </div>
        </div>
      </div>

      {/* Sidebar Navigation */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-4 space-y-2">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`w-full text-left px-4 py-3 rounded-lg transition flex items-center gap-2 ${
                  activeTab === 'dashboard'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <BarChart3 size={20} />
                Dashboard
              </button>
              <button
                onClick={() => setActiveTab('doctors')}
                className={`w-full text-left px-4 py-3 rounded-lg transition flex items-center gap-2 ${
                  activeTab === 'doctors'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Stethoscope size={20} />
                Doctors
              </button>
              <button
                onClick={() => setActiveTab('patients')}
                className={`w-full text-left px-4 py-3 rounded-lg transition flex items-center gap-2 ${
                  activeTab === 'patients'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Users size={20} />
                Patients
              </button>
              <button
                onClick={() => setActiveTab('appointments')}
                className={`w-full text-left px-4 py-3 rounded-lg transition flex items-center gap-2 ${
                  activeTab === 'appointments'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Calendar size={20} />
                Appointments
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Dashboard Tab */}
            {activeTab === 'dashboard' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold">Dashboard</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-600 text-sm">Total Doctors</p>
                        <p className="text-3xl font-bold">{doctors.length}</p>
                      </div>
                      <Stethoscope size={32} className="text-blue-600" />
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-600 text-sm">Total Patients</p>
                        <p className="text-3xl font-bold">{patients.length}</p>
                      </div>
                      <Users size={32} className="text-green-600" />
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-600 text-sm">Total Appointments</p>
                        <p className="text-3xl font-bold">{appointments.length}</p>
                      </div>
                      <Calendar size={32} className="text-purple-600" />
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-600 text-sm">Total Revenue</p>
                        <p className="text-2xl font-bold">Rs. {totalRevenue.toLocaleString()}</p>
                      </div>
                      <BarChart3 size={32} className="text-orange-600" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Doctors Tab */}
            {activeTab === 'doctors' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold">Manage Doctors</h2>

                {/* Add Doctor Form */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Plus size={24} />
                    Add New Doctor
                  </h3>
                  <form onSubmit={handleAddDoctor} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        type="text"
                        placeholder="Doctor Name"
                        value={newDoctor.name}
                        onChange={(e) => setNewDoctor({ ...newDoctor, name: e.target.value })}
                        required
                      />
                      <Input
                        type="text"
                        placeholder="Specialty"
                        value={newDoctor.specialty}
                        onChange={(e) => setNewDoctor({ ...newDoctor, specialty: e.target.value })}
                        required
                      />
                      <select
                        value={newDoctor.departmentId}
                        onChange={(e) => setNewDoctor({ ...newDoctor, departmentId: e.target.value })}
                        className="px-3 py-2 border border-gray-300 rounded-md"
                        required
                      >
                        <option value="">Select Department</option>
                        {departments.map(dept => (
                          <option key={dept.id} value={dept.id}>{dept.name}</option>
                        ))}
                      </select>
                      <Input
                        type="text"
                        placeholder="Fee (Rs.)"
                        value={newDoctor.fee}
                        onChange={(e) => setNewDoctor({ ...newDoctor, fee: e.target.value })}
                        required
                      />
                      <Input
                        type="text"
                        placeholder="Experience"
                        value={newDoctor.experience}
                        onChange={(e) => setNewDoctor({ ...newDoctor, experience: e.target.value })}
                      />
                      <Input
                        type="text"
                        placeholder="Qualifications"
                        value={newDoctor.qualifications}
                        onChange={(e) => setNewDoctor({ ...newDoctor, qualifications: e.target.value })}
                      />
                    </div>
                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                      Add Doctor
                    </Button>
                  </form>
                </div>

                {/* Doctors List */}
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-100">
                        <tr>
                          <th className="px-6 py-3 text-left">Name</th>
                          <th className="px-6 py-3 text-left">Specialty</th>
                          <th className="px-6 py-3 text-left">Department</th>
                          <th className="px-6 py-3 text-left">Fee</th>
                          <th className="px-6 py-3 text-left">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {doctors.map(doctor => (
                          <tr key={doctor.id} className="border-t hover:bg-gray-50">
                            <td className="px-6 py-3">{doctor.name}</td>
                            <td className="px-6 py-3">{doctor.specialty}</td>
                            <td className="px-6 py-3">{getDepartmentName(doctor.departmentId)}</td>
                            <td className="px-6 py-3">Rs. {doctor.fee}</td>
                            <td className="px-6 py-3">
                              <button
                                onClick={() => handleDeleteDoctor(doctor.id)}
                                className="text-red-600 hover:text-red-800"
                              >
                                <Trash2 size={18} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Patients Tab */}
            {activeTab === 'patients' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold">Patient Records</h2>
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-100">
                        <tr>
                          <th className="px-6 py-3 text-left">Name</th>
                          <th className="px-6 py-3 text-left">Email</th>
                          <th className="px-6 py-3 text-left">Phone</th>
                          <th className="px-6 py-3 text-left">Age</th>
                          <th className="px-6 py-3 text-left">Gender</th>
                        </tr>
                      </thead>
                      <tbody>
                        {patients.map(patient => (
                          <tr key={patient.id} className="border-t hover:bg-gray-50">
                            <td className="px-6 py-3">{patient.name}</td>
                            <td className="px-6 py-3">{patient.email}</td>
                            <td className="px-6 py-3">{patient.phone}</td>
                            <td className="px-6 py-3">{patient.age || '-'}</td>
                            <td className="px-6 py-3 capitalize">{patient.gender || '-'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Appointments Tab */}
            {activeTab === 'appointments' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold">Appointment Management</h2>
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-100">
                        <tr>
                          <th className="px-6 py-3 text-left">Patient</th>
                          <th className="px-6 py-3 text-left">Doctor</th>
                          <th className="px-6 py-3 text-left">Department</th>
                          <th className="px-6 py-3 text-left">Date</th>
                          <th className="px-6 py-3 text-left">Status</th>
                          <th className="px-6 py-3 text-left">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {appointments.map(appointment => (
                          <tr key={appointment.id} className="border-t hover:bg-gray-50">
                            <td className="px-6 py-3">{getPatientName(appointment.patientId)}</td>
                            <td className="px-6 py-3">{getDoctorName(appointment.doctorId)}</td>
                            <td className="px-6 py-3">{getDepartmentName(appointment.departmentId)}</td>
                            <td className="px-6 py-3">{new Date(appointment.appointmentDate).toLocaleDateString()}</td>
                            <td className="px-6 py-3">
                              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                appointment.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                                appointment.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                                appointment.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                                'bg-yellow-100 text-yellow-800'
                              }`}>
                                {appointment.status}
                              </span>
                            </td>
                            <td className="px-6 py-3">
                              <select
                                value={appointment.status}
                                onChange={(e) => handleUpdateAppointment(appointment.id, e.target.value)}
                                className="px-2 py-1 border border-gray-300 rounded text-sm"
                              >
                                <option value="pending">Pending</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
