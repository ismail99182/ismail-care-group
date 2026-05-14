import { eq, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, doctors, departments, patients, appointments, surgeries } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// Doctors queries
export async function getAllDoctors() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(doctors);
}

export async function getDoctorById(id: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(doctors).where(eq(doctors.id, id)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function getDoctorsByDepartment(departmentId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(doctors).where(eq(doctors.departmentId, departmentId));
}

export async function createDoctor(data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(doctors).values(data);
  return result;
}

export async function updateDoctor(id: number, data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.update(doctors).set(data).where(eq(doctors.id, id));
}

export async function deleteDoctor(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.delete(doctors).where(eq(doctors.id, id));
}

// Departments queries
export async function getAllDepartments() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(departments);
}

export async function getDepartmentById(id: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(departments).where(eq(departments.id, id)).limit(1);
  return result.length > 0 ? result[0] : null;
}

// Patients queries
export async function getAllPatients() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(patients);
}

export async function getPatientById(id: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(patients).where(eq(patients.id, id)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function createPatient(data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(patients).values(data);
  return result;
}

export async function updatePatient(id: number, data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.update(patients).set(data).where(eq(patients.id, id));
}

// Appointments queries
export async function getAllAppointments() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(appointments);
}

export async function getAppointmentById(id: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(appointments).where(eq(appointments.id, id)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function createAppointment(data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(appointments).values(data);
  return result;
}

export async function updateAppointment(id: number, data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.update(appointments).set(data).where(eq(appointments.id, id));
}

export async function getAppointmentsByPatient(patientId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(appointments).where(eq(appointments.patientId, patientId));
}

// Surgeries queries
export async function getAllSurgeries() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(surgeries);
}

export async function getSurgeryById(id: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(surgeries).where(eq(surgeries.id, id)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function getSurgeriesByDepartment(departmentId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(surgeries).where(eq(surgeries.departmentId, departmentId));
}

export async function createSurgery(data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(surgeries).values(data);
  return result;
}

export async function updateSurgery(id: number, data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.update(surgeries).set(data).where(eq(surgeries.id, id));
}

export async function deleteSurgery(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.delete(surgeries).where(eq(surgeries.id, id));
}
