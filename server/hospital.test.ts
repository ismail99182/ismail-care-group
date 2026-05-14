import { describe, it, expect } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock context for testing
function createMockContext(isAdmin: boolean = false): TrpcContext {
  return {
    user: isAdmin ? {
      id: 1,
      openId: "admin-user",
      email: "admin@ismailcare.com",
      name: "Admin User",
      loginMethod: "manus",
      role: "admin",
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
    } : {
      id: 2,
      openId: "regular-user",
      email: "user@example.com",
      name: "Regular User",
      loginMethod: "manus",
      role: "user",
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
    },
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };
}

describe("Hospital Management System", () => {
  describe("Departments", () => {
    it("should list all departments", async () => {
      const ctx = createMockContext();
      const caller = appRouter.createCaller(ctx);
      const departments = await caller.departments.list();
      expect(Array.isArray(departments)).toBe(true);
      expect(departments.length).toBeGreaterThan(0);
    });

    it("should get department by id", async () => {
      const ctx = createMockContext();
      const caller = appRouter.createCaller(ctx);
      const dept = await caller.departments.byId(1);
      expect(dept).toBeDefined();
    });
  });

  describe("Doctors", () => {
    it("should list all doctors", async () => {
      const ctx = createMockContext();
      const caller = appRouter.createCaller(ctx);
      const doctors = await caller.doctors.list();
      expect(Array.isArray(doctors)).toBe(true);
      expect(doctors.length).toBeGreaterThanOrEqual(15);
    });

    it("should filter doctors by department", async () => {
      const ctx = createMockContext();
      const caller = appRouter.createCaller(ctx);
      const doctors = await caller.doctors.byDepartment(1);
      expect(Array.isArray(doctors)).toBe(true);
      if (doctors.length > 0) {
        expect(doctors[0].departmentId).toBe(1);
      }
    });

    it("should allow admin to create doctor", async () => {
      const ctx = createMockContext(true);
      const caller = appRouter.createCaller(ctx);
      const result = await caller.doctors.create({
        name: "Dr. Test Doctor",
        specialty: "Test Specialty",
        departmentId: 1,
        fee: "2500",
        experience: "5 years",
        qualifications: "MBBS, MD",
      });
      expect(result).toBeDefined();
    });

    it("should deny non-admin from creating doctor", async () => {
      const ctx = createMockContext(false);
      const caller = appRouter.createCaller(ctx);
      try {
        await caller.doctors.create({
          name: "Dr. Test Doctor",
          specialty: "Test Specialty",
          departmentId: 1,
          fee: "2500",
        });
        expect.fail("Should have thrown error");
      } catch (error: any) {
        expect(error.code).toBe("FORBIDDEN");
      }
    });
  });

  describe("Patients", () => {
    it("should allow anyone to create patient", async () => {
      const ctx = createMockContext(false);
      const caller = appRouter.createCaller(ctx);
      const result = await caller.patients.create({
        name: "Test Patient",
        email: "patient@test.com",
        phone: "+92-300-1234567",
        age: 30,
        gender: "male",
      });
      expect(result).toBeDefined();
    });

    it("should allow admin to list all patients", async () => {
      const ctx = createMockContext(true);
      const caller = appRouter.createCaller(ctx);
      const patients = await caller.patients.list();
      expect(Array.isArray(patients)).toBe(true);
    });

    it("should deny non-admin from listing patients", async () => {
      const ctx = createMockContext(false);
      const caller = appRouter.createCaller(ctx);
      try {
        await caller.patients.list();
        expect.fail("Should have thrown error");
      } catch (error: any) {
        expect(error.code).toBe("FORBIDDEN");
      }
    });
  });

  describe("Appointments", () => {
    it("should allow anyone to create appointment", async () => {
      const ctx = createMockContext(false);
      const caller = appRouter.createCaller(ctx);
      const result = await caller.appointments.create({
        patientId: 1,
        doctorId: 1,
        departmentId: 1,
        appointmentDate: new Date(Date.now() + 86400000), // Tomorrow
        symptoms: "Chest pain",
      });
      expect(result).toBeDefined();
    });

    it("should allow admin to list all appointments", async () => {
      const ctx = createMockContext(true);
      const caller = appRouter.createCaller(ctx);
      const appointments = await caller.appointments.list();
      expect(Array.isArray(appointments)).toBe(true);
    });

    it("should allow admin to update appointment status", async () => {
      const ctx = createMockContext(true);
      const caller = appRouter.createCaller(ctx);
      const result = await caller.appointments.update({
        id: 1,
        status: "confirmed",
      });
      expect(result).toBeDefined();
    });
  });

  describe("Surgeries", () => {
    it("should list all surgeries", async () => {
      const ctx = createMockContext();
      const caller = appRouter.createCaller(ctx);
      const surgeries = await caller.surgeries.list();
      expect(Array.isArray(surgeries)).toBe(true);
      expect(surgeries.length).toBeGreaterThanOrEqual(15);
    });

    it("should get surgery by id", async () => {
      const ctx = createMockContext();
      const caller = appRouter.createCaller(ctx);
      const surgery = await caller.surgeries.byId(1);
      expect(surgery).toBeDefined();
    });

    it("should allow admin to create surgery", async () => {
      const ctx = createMockContext(true);
      const caller = appRouter.createCaller(ctx);
      const result = await caller.surgeries.create({
        name: "Test Surgery",
        description: "Test surgical procedure",
        price: "100000",
        estimatedRecoveryDays: 30,
        departmentId: 1,
      });
      expect(result).toBeDefined();
    });
  });

  describe("Authentication", () => {
    it("should allow user to check auth status", async () => {
      const ctx = createMockContext();
      const caller = appRouter.createCaller(ctx);
      const user = await caller.auth.me();
      expect(user).toBeDefined();
      expect(user?.role).toBe("user");
    });

    it("should allow admin to check auth status", async () => {
      const ctx = createMockContext(true);
      const caller = appRouter.createCaller(ctx);
      const user = await caller.auth.me();
      expect(user).toBeDefined();
      expect(user?.role).toBe("admin");
    });
  });
});
