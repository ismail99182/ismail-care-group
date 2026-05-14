import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Briefcase, MapPin, DollarSign } from 'lucide-react';
import { toast } from 'sonner';

const jobOpenings = [
  {
    id: 1,
    title: 'Registered Nurse',
    department: 'Nursing',
    location: 'Karachi',
    salary: 'Rs. 50,000 - 70,000',
    experience: '2+ years',
    description: 'We are looking for experienced nurses to join our healthcare team.',
  },
  {
    id: 2,
    title: 'Lab Technician',
    department: 'Laboratory',
    location: 'Karachi',
    salary: 'Rs. 35,000 - 50,000',
    experience: '1+ years',
    description: 'Skilled lab technician for diagnostic and pathology services.',
  },
  {
    id: 3,
    title: 'Receptionist',
    department: 'Administration',
    location: 'Karachi',
    salary: 'Rs. 25,000 - 40,000',
    experience: 'Freshers welcome',
    description: 'Friendly and professional receptionist for patient care and scheduling.',
  },
  {
    id: 4,
    title: 'Medical Assistant',
    department: 'Clinical',
    location: 'Karachi',
    salary: 'Rs. 30,000 - 45,000',
    experience: '1+ years',
    description: 'Support doctors and nurses in patient care and clinical procedures.',
  },
  {
    id: 5,
    title: 'Pharmacist',
    department: 'Pharmacy',
    location: 'Karachi',
    salary: 'Rs. 60,000 - 80,000',
    experience: '2+ years',
    description: 'Qualified pharmacist for medication dispensing and patient counseling.',
  },
  {
    id: 6,
    title: 'Radiographer',
    department: 'Radiology',
    location: 'Karachi',
    salary: 'Rs. 45,000 - 65,000',
    experience: '2+ years',
    description: 'Experienced radiographer for imaging and diagnostic procedures.',
  },
];

const benefits = [
  'Competitive salary and benefits',
  'Health insurance coverage',
  'Professional development opportunities',
  'Friendly and supportive work environment',
  'Career growth and advancement',
  'Flexible working hours',
  'Annual bonuses and incentives',
  'Paid leave and holidays',
];

export default function Careers() {
  const [selectedJob, setSelectedJob] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    experience: '',
    coverLetter: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.position || !formData.coverLetter) {
      toast.error('Please fill in all fields');
      return;
    }
    toast.success('Application submitted successfully! We will review your application soon.');
    setFormData({ name: '', email: '', phone: '', position: '', experience: '', coverLetter: '' });
    setSelectedJob(null);
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 px-4">
        <div className="container mx-auto">
          <h1 className="text-5xl font-bold mb-4">Join Our Team</h1>
          <p className="text-xl text-blue-100">
            Build a rewarding career in healthcare at Ismail Care Group
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Why Work With Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg shadow-md">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Briefcase className="text-blue-600" size={24} />
                </div>
                <p className="font-semibold text-gray-800">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Openings */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Current Job Openings</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Job List */}
            <div className="lg:col-span-1">
              <div className="space-y-4">
                {jobOpenings.map((job) => (
                  <div
                    key={job.id}
                    onClick={() => setSelectedJob(job.id)}
                    className={`p-4 rounded-lg cursor-pointer transition ${
                      selectedJob === job.id
                        ? 'bg-blue-600 text-white shadow-lg'
                        : 'bg-white border border-gray-200 hover:border-blue-600'
                    }`}
                  >
                    <h3 className="font-bold">{job.title}</h3>
                    <p className={selectedJob === job.id ? 'text-blue-100' : 'text-gray-600'}>
                      {job.department}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Job Details & Form */}
            <div className="lg:col-span-2">
              {selectedJob ? (
                (() => {
                  const job = jobOpenings.find(j => j.id === selectedJob);
                  return (
                    <div>
                      {/* Job Details */}
                      <div className="bg-white p-8 rounded-lg shadow-md mb-8">
                        <h2 className="text-3xl font-bold mb-4">{job?.title}</h2>
                        <div className="space-y-3 mb-6">
                          <div className="flex items-center gap-2">
                            <Briefcase size={20} className="text-blue-600" />
                            <span className="text-gray-700">{job?.department}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin size={20} className="text-blue-600" />
                            <span className="text-gray-700">{job?.location}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <DollarSign size={20} className="text-blue-600" />
                            <span className="text-gray-700">{job?.salary}</span>
                          </div>
                        </div>
                        <p className="text-gray-700 mb-4"><strong>Experience:</strong> {job?.experience}</p>
                        <p className="text-gray-700">{job?.description}</p>
                      </div>

                      {/* Application Form */}
                      <div className="bg-white p-8 rounded-lg shadow-md">
                        <h3 className="text-2xl font-bold mb-6">Apply Now</h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                          <div>
                            <label className="block text-sm font-semibold mb-2">Full Name</label>
                            <Input
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              placeholder="Your name"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-semibold mb-2">Email</label>
                            <Input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              placeholder="your@email.com"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-semibold mb-2">Phone</label>
                            <Input
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleChange}
                              placeholder="+92-300-1234567"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-semibold mb-2">Years of Experience</label>
                            <Input
                              type="text"
                              name="experience"
                              value={formData.experience}
                              onChange={handleChange}
                              placeholder="e.g., 3 years"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-semibold mb-2">Cover Letter</label>
                            <Textarea
                              name="coverLetter"
                              value={formData.coverLetter}
                              onChange={handleChange}
                              placeholder="Tell us about yourself and why you want to join our team..."
                              rows={5}
                            />
                          </div>

                          <input type="hidden" name="position" value={job?.title || ''} />

                          <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                            Submit Application
                          </Button>
                        </form>
                      </div>
                    </div>
                  );
                })()
              ) : (
                <div className="bg-gray-50 p-12 rounded-lg text-center">
                  <Briefcase size={48} className="text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 text-lg">Select a job opening to view details and apply</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
