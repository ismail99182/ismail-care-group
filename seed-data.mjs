import mysql from 'mysql2/promise';

const connection = await mysql.createConnection(process.env.DATABASE_URL);

// Seed departments
const departments = [
  { name: 'Cardiology', description: 'Heart and cardiovascular diseases' },
  { name: 'Neurology', description: 'Brain and nervous system disorders' },
  { name: 'Orthopedics', description: 'Bone and joint disorders' },
  { name: 'Pediatrics', description: 'Child health and development' },
  { name: 'Gynecology', description: 'Womens reproductive health' },
  { name: 'Dermatology', description: 'Skin disorders and conditions' },
  { name: 'ENT', description: 'Ear, Nose, and Throat disorders' },
  { name: 'General Surgery', description: 'General surgical procedures' },
];

for (const dept of departments) {
  await connection.execute(
    'INSERT INTO departments (name, description) VALUES (?, ?)',
    [dept.name, dept.description]
  );
}

// Seed doctors
const doctors = [
  { name: 'Dr. Ahmed Khan', specialty: 'Cardiologist', departmentId: 1, fee: '3000', experience: '15 years' },
  { name: 'Dr. Fatima Noor', specialty: 'Neurologist', departmentId: 2, fee: '2500', experience: '12 years' },
  { name: 'Dr. Hassan Ali', specialty: 'Orthopedic Surgeon', departmentId: 3, fee: '2800', experience: '10 years' },
  { name: 'Dr. Ayesha Siddiqui', specialty: 'Pediatrician', departmentId: 4, fee: '2000', experience: '8 years' },
  { name: 'Dr. Usman Tariq', specialty: 'General Surgeon', departmentId: 8, fee: '3500', experience: '18 years' },
  { name: 'Dr. Sana Malik', specialty: 'Gynecologist', departmentId: 5, fee: '2500', experience: '11 years' },
  { name: 'Dr. Bilal Raza', specialty: 'Dermatologist', departmentId: 6, fee: '2000', experience: '9 years' },
  { name: 'Dr. Zainab Iqbal', specialty: 'ENT Specialist', departmentId: 7, fee: '1800', experience: '7 years' },
  { name: 'Dr. Imran Sheikh', specialty: 'Pulmonologist', departmentId: 2, fee: '2500', experience: '13 years' },
  { name: 'Dr. Hira Nawaz', specialty: 'Ophthalmologist', departmentId: 1, fee: '2200', experience: '10 years' },
  { name: 'Dr. Kamran Yousuf', specialty: 'Urologist', departmentId: 8, fee: '3000', experience: '14 years' },
  { name: 'Dr. Nadia Ashraf', specialty: 'Psychiatrist', departmentId: 2, fee: '2500', experience: '11 years' },
  { name: 'Dr. Tariq Mehmood', specialty: 'Gastroenterologist', departmentId: 8, fee: '2800', experience: '12 years' },
  { name: 'Dr. Rabia Zafar', specialty: 'Endocrinologist', departmentId: 4, fee: '2500', experience: '10 years' },
  { name: 'Dr. Waqas Ahmad', specialty: 'Nephrologist', departmentId: 3, fee: '3000', experience: '13 years' },
];

for (const doctor of doctors) {
  await connection.execute(
    'INSERT INTO doctors (name, specialty, departmentId, fee, experience, availableDays) VALUES (?, ?, ?, ?, ?, ?)',
    [doctor.name, doctor.specialty, doctor.departmentId, doctor.fee, doctor.experience, 'Mon-Fri']
  );
}

// Seed surgeries
const surgeries = [
  { name: 'Appendectomy', description: 'Removal of appendix', price: '80000', estimatedRecoveryDays: 14, departmentId: 8 },
  { name: 'Hernia Repair', description: 'Repair of hernia defect', price: '70000', estimatedRecoveryDays: 21, departmentId: 8 },
  { name: 'Gallbladder Removal', description: 'Cholecystectomy procedure', price: '90000', estimatedRecoveryDays: 28, departmentId: 8 },
  { name: 'Knee Replacement', description: 'Total knee arthroplasty', price: '350000', estimatedRecoveryDays: 60, departmentId: 3 },
  { name: 'Hip Replacement', description: 'Total hip arthroplasty', price: '400000', estimatedRecoveryDays: 60, departmentId: 3 },
  { name: 'Heart Bypass (CABG)', description: 'Coronary artery bypass grafting', price: '500000', estimatedRecoveryDays: 90, departmentId: 1 },
  { name: 'Angioplasty', description: 'Percutaneous coronary intervention', price: '250000', estimatedRecoveryDays: 7, departmentId: 1 },
  { name: 'C-Section', description: 'Cesarean section delivery', price: '120000', estimatedRecoveryDays: 42, departmentId: 5 },
  { name: 'Cataract Surgery', description: 'Cataract removal and IOL implant', price: '50000', estimatedRecoveryDays: 14, departmentId: 1 },
  { name: 'Tonsillectomy', description: 'Removal of tonsils', price: '45000', estimatedRecoveryDays: 14, departmentId: 7 },
  { name: 'Spinal Surgery', description: 'Vertebral fusion or decompression', price: '300000', estimatedRecoveryDays: 60, departmentId: 3 },
  { name: 'Brain Surgery', description: 'Craniotomy and tumor removal', price: '600000', estimatedRecoveryDays: 90, departmentId: 2 },
  { name: 'Kidney Stone Removal', description: 'Ureteroscopy and stone extraction', price: '100000', estimatedRecoveryDays: 7, departmentId: 8 },
  { name: 'Prostate Surgery', description: 'TURP or prostatectomy', price: '150000', estimatedRecoveryDays: 21, departmentId: 8 },
  { name: 'Cosmetic Surgery', description: 'Various cosmetic procedures', price: '200000', estimatedRecoveryDays: 30, departmentId: 6 },
];

for (const surgery of surgeries) {
  await connection.execute(
    'INSERT INTO surgeries (name, description, price, estimatedRecoveryDays, departmentId) VALUES (?, ?, ?, ?, ?)',
    [surgery.name, surgery.description, surgery.price, surgery.estimatedRecoveryDays, surgery.departmentId]
  );
}

console.log('Data seeded successfully!');
await connection.end();
