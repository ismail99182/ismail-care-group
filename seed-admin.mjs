import mysql from 'mysql2/promise';

const connection = await mysql.createConnection(process.env.DATABASE_URL);

// Seed admin user with specific credentials
// Note: In production, this would be hashed. For this demo, we use a simple approach.
await connection.execute(
  `INSERT INTO users (openId, name, email, loginMethod, role) 
   VALUES (?, ?, ?, ?, ?)
   ON DUPLICATE KEY UPDATE role = 'admin'`,
  ['admin-mr-ismail', 'Mr. Ismail', 'admin@ismailcare.com', 'local', 'admin']
);

console.log('Admin user seeded successfully!');
await connection.end();
