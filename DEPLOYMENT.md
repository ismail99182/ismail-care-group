# Ismail Care Group - Deployment Guide

## Project Overview

Ismail Care Group is a professional hospital management website built with React, Tailwind CSS, Express, and MySQL. It includes a public-facing website with appointment booking and a comprehensive admin panel.

## Quick Start

### Prerequisites
- Node.js 22.13.0+
- pnpm 10.4.1+
- MySQL database

### Installation

```bash
# Install dependencies
pnpm install

# Set up environment variables
# The following are automatically injected by Manus:
# - DATABASE_URL
# - JWT_SECRET
# - VITE_APP_ID
# - OAUTH_SERVER_URL
# - VITE_OAUTH_PORTAL_URL

# Generate database schema
pnpm drizzle-kit generate

# Apply migrations
pnpm drizzle-kit migrate

# Seed initial data
node seed-data.mjs
node seed-admin.mjs
```

### Development

```bash
# Start dev server (runs on http://localhost:3000)
pnpm dev

# Run tests
pnpm test

# Type checking
pnpm check

# Format code
pnpm format
```

### Production Build & Deployment

```bash
# Build for production
pnpm build

# Start production server (runs on http://localhost:3000 or PORT env var)
pnpm start
```

## Deployment on Port 8000

To deploy on port 8000:

```bash
# Build the project
pnpm build

# Set PORT environment variable and start
PORT=8000 NODE_ENV=production node dist/index.js
```

Or use the provided script:

```bash
./start-server.sh
```

## Database Schema

The application uses the following main tables:

- **users**: User accounts with roles (admin/user)
- **doctors**: Medical professionals with specialties and fees
- **departments**: Hospital departments
- **patients**: Patient records
- **appointments**: Appointment bookings
- **surgeries**: Available surgical procedures with pricing

## Key Features

### Public Pages
- **Home**: Hero section with stats and services preview
- **About**: Hospital history, mission, vision, and team
- **Services**: 18 medical services offered
- **Departments**: 8 hospital departments
- **Doctors**: 15+ specialist doctors with filtering
- **Surgeries**: 15 surgical procedures with pricing
- **Contact**: Contact form and information
- **Careers**: Job listings and applications
- **Appointments**: Multi-step appointment booking system

### Admin Panel
- **Dashboard**: Statistics on doctors, patients, appointments, revenue
- **Doctor Management**: Add, view, and delete doctors
- **Patient Records**: View all patient information
- **Appointment Management**: Update appointment status

## Authentication

The system uses Manus OAuth for user authentication. The admin account is pre-seeded:

- **Email**: admin@ismailcare.com
- **Role**: admin
- **Access**: Full admin panel access

## Testing

All features are covered by 18 unit tests:

```bash
pnpm test
```

Tests include:
- Department listing
- Doctor management (CRUD operations)
- Patient creation
- Appointment booking
- Admin-only operations
- Authentication flows

## API Endpoints

The application uses tRPC for API communication. Key procedures:

- `auth.me`: Get current user
- `auth.logout`: Logout user
- `departments.list`: List all departments
- `doctors.list`: List doctors
- `doctors.create`: Create doctor (admin only)
- `patients.create`: Create patient
- `appointments.create`: Create appointment
- `appointments.list`: List appointments (admin only)
- `surgeries.list`: List surgeries

## Environment Variables

Required environment variables (automatically set by Manus):

```
DATABASE_URL=mysql://user:password@host/dbname
JWT_SECRET=your-secret-key
VITE_APP_ID=your-app-id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://portal.manus.im
OWNER_OPEN_ID=owner-id
OWNER_NAME=Owner Name
```

## File Structure

```
ismail-care-group/
├── client/                 # React frontend
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable components
│   │   ├── App.tsx        # Main app component
│   │   └── index.css      # Global styles
│   └── index.html         # HTML entry point
├── server/                # Express backend
│   ├── routers.ts         # tRPC procedures
│   ├── db.ts              # Database queries
│   └── _core/             # Core server logic
├── drizzle/               # Database schema
│   ├── schema.ts          # Table definitions
│   └── migrations/        # SQL migrations
├── seed-data.mjs          # Initial data seeding
├── seed-admin.mjs         # Admin user seeding
└── package.json           # Dependencies
```

## Troubleshooting

### Port Already in Use
If port 8000 is already in use, either:
1. Kill the process using the port: `lsof -i :8000`
2. Use a different port: `PORT=8001 pnpm start`

### Database Connection Issues
- Verify DATABASE_URL is correct
- Ensure MySQL server is running
- Check database user permissions

### OAuth Issues
- Verify VITE_APP_ID and OAUTH_SERVER_URL are correct
- Check browser cookies are enabled
- Clear browser cache and try again

## Performance Optimization

The production build includes:
- Minified JavaScript and CSS
- Code splitting
- Optimized images
- Gzip compression

## Security Notes

- All sensitive data is stored server-side
- Passwords are handled by Manus OAuth
- Admin operations are protected by role-based access control
- CSRF protection is enabled
- SQL injection is prevented through parameterized queries

## Support

For issues or questions, refer to the project's GitHub repository or contact the development team.

## License

MIT License - See LICENSE file for details
