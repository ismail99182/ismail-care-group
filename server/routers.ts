import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import { TRPCError } from "@trpc/server";

// Admin-only procedure
const adminProcedure = protectedProcedure.use(async ({ ctx, next }) => {
  if (ctx.user?.role !== 'admin') {
    throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
  }
  return next({ ctx });
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  // Doctors procedures
  doctors: router({
    list: publicProcedure.query(async () => {
      return db.getAllDoctors();
    }),
    byId: publicProcedure.input(z.number()).query(async ({ input }) => {
      return db.getDoctorById(input);
    }),
    byDepartment: publicProcedure.input(z.number()).query(async ({ input }) => {
      return db.getDoctorsByDepartment(input);
    }),
    create: adminProcedure
      .input(z.object({
        name: z.string(),
        specialty: z.string(),
        departmentId: z.number(),
        fee: z.string(),
        qualifications: z.string().optional(),
        experience: z.string().optional(),
        availableDays: z.string().optional(),
        photo: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        return db.createDoctor(input);
      }),
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        name: z.string().optional(),
        specialty: z.string().optional(),
        departmentId: z.number().optional(),
        fee: z.string().optional(),
        qualifications: z.string().optional(),
        experience: z.string().optional(),
        availableDays: z.string().optional(),
        photo: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return db.updateDoctor(id, data);
      }),
    delete: adminProcedure
      .input(z.number())
      .mutation(async ({ input }) => {
        return db.deleteDoctor(input);
      }),
  }),

  // Departments procedures
  departments: router({
    list: publicProcedure.query(async () => {
      return db.getAllDepartments();
    }),
    byId: publicProcedure.input(z.number()).query(async ({ input }) => {
      return db.getDepartmentById(input);
    }),
  }),

  // Patients procedures
  patients: router({
    list: adminProcedure.query(async () => {
      return db.getAllPatients();
    }),
    byId: publicProcedure.input(z.number()).query(async ({ input }) => {
      return db.getPatientById(input);
    }),
    create: publicProcedure
      .input(z.object({
        name: z.string(),
        email: z.string().email(),
        phone: z.string(),
        age: z.number().optional(),
        gender: z.enum(['male', 'female', 'other']).optional(),
        address: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        return db.createPatient(input);
      }),
    update: protectedProcedure
      .input(z.object({
        id: z.number(),
        name: z.string().optional(),
        email: z.string().email().optional(),
        phone: z.string().optional(),
        age: z.number().optional(),
        gender: z.enum(['male', 'female', 'other']).optional(),
        address: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return db.updatePatient(id, data);
      }),
  }),

  // Appointments procedures
  appointments: router({
    list: adminProcedure.query(async () => {
      return db.getAllAppointments();
    }),
    byId: publicProcedure.input(z.number()).query(async ({ input }) => {
      return db.getAppointmentById(input);
    }),
    byPatient: protectedProcedure.input(z.number()).query(async ({ input }) => {
      return db.getAppointmentsByPatient(input);
    }),
    create: publicProcedure
      .input(z.object({
        patientId: z.number(),
        doctorId: z.number(),
        departmentId: z.number(),
        appointmentDate: z.date(),
        symptoms: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        return db.createAppointment({
          ...input,
          status: 'pending',
        });
      }),
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        status: z.enum(['pending', 'confirmed', 'completed', 'cancelled']).optional(),
        notes: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return db.updateAppointment(id, data);
      }),
  }),

  // Surgeries procedures
  surgeries: router({
    list: publicProcedure.query(async () => {
      return db.getAllSurgeries();
    }),
    byId: publicProcedure.input(z.number()).query(async ({ input }) => {
      return db.getSurgeryById(input);
    }),
    byDepartment: publicProcedure.input(z.number()).query(async ({ input }) => {
      return db.getSurgeriesByDepartment(input);
    }),
    create: adminProcedure
      .input(z.object({
        name: z.string(),
        description: z.string().optional(),
        price: z.string(),
        estimatedRecoveryDays: z.number().optional(),
        departmentId: z.number().optional(),
      }))
      .mutation(async ({ input }) => {
        return db.createSurgery(input);
      }),
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        name: z.string().optional(),
        description: z.string().optional(),
        price: z.string().optional(),
        estimatedRecoveryDays: z.number().optional(),
        departmentId: z.number().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return db.updateSurgery(id, data);
      }),
    delete: adminProcedure
      .input(z.number())
      .mutation(async ({ input }) => {
        return db.deleteSurgery(input);
      }),
  }),
});

export type AppRouter = typeof appRouter;
