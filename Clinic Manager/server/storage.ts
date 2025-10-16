// Reference: javascript_database blueprint - adapted for ClinicManager schema
import {
  users,
  patients,
  appointments,
  consultations,
  exams,
  medications,
  type User,
  type InsertUser,
  type Patient,
  type InsertPatient,
  type Appointment,
  type InsertAppointment,
  type Consultation,
  type InsertConsultation,
  type Exam,
  type InsertExam,
  type Medication,
  type InsertMedication,
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getAllMedecins(): Promise<User[]>;

  // Patients
  getAllPatients(): Promise<Patient[]>;
  getPatient(id: string): Promise<Patient | undefined>;
  createPatient(patient: InsertPatient): Promise<Patient>;
  updatePatient(id: string, patient: InsertPatient): Promise<Patient>;
  deletePatient(id: string): Promise<void>;

  // Appointments
  getAllAppointments(): Promise<Appointment[]>;
  createAppointment(appointment: InsertAppointment): Promise<Appointment>;
  updateAppointment(id: string, appointment: InsertAppointment): Promise<Appointment>;
  deleteAppointment(id: string): Promise<void>;

  // Consultations
  getAllConsultations(): Promise<Consultation[]>;
  createConsultation(consultation: InsertConsultation): Promise<Consultation>;
  updateConsultation(id: string, consultation: InsertConsultation): Promise<Consultation>;
  deleteConsultation(id: string): Promise<void>;

  // Exams
  getAllExams(): Promise<Exam[]>;
  createExam(exam: InsertExam): Promise<Exam>;
  updateExam(id: string, exam: InsertExam): Promise<Exam>;
  deleteExam(id: string): Promise<void>;

  // Medications
  getAllMedications(): Promise<Medication[]>;
  createMedication(medication: InsertMedication): Promise<Medication>;
  updateMedication(id: string, medication: InsertMedication): Promise<Medication>;
  deleteMedication(id: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getAllMedecins(): Promise<User[]> {
    return await db.select().from(users).where(eq(users.role, "Médecin"));
  }

  // Patients
  async getAllPatients(): Promise<Patient[]> {
    return await db.select().from(patients);
  }

  async getPatient(id: string): Promise<Patient | undefined> {
    const [patient] = await db.select().from(patients).where(eq(patients.id, id));
    return patient || undefined;
  }

  async createPatient(insertPatient: InsertPatient): Promise<Patient> {
    const [patient] = await db.insert(patients).values(insertPatient).returning();
    return patient;
  }

  async updatePatient(id: string, insertPatient: InsertPatient): Promise<Patient> {
    const [patient] = await db
      .update(patients)
      .set(insertPatient)
      .where(eq(patients.id, id))
      .returning();
    return patient;
  }

  async deletePatient(id: string): Promise<void> {
    await db.delete(patients).where(eq(patients.id, id));
  }

  // Appointments
  async getAllAppointments(): Promise<Appointment[]> {
    return await db.select().from(appointments);
  }

  async createAppointment(insertAppointment: InsertAppointment): Promise<Appointment> {
    const [appointment] = await db
      .insert(appointments)
      .values(insertAppointment)
      .returning();
    return appointment;
  }

  async updateAppointment(id: string, insertAppointment: InsertAppointment): Promise<Appointment> {
    const [appointment] = await db
      .update(appointments)
      .set(insertAppointment)
      .where(eq(appointments.id, id))
      .returning();
    return appointment;
  }

  async deleteAppointment(id: string): Promise<void> {
    await db.delete(appointments).where(eq(appointments.id, id));
  }

  // Consultations
  async getAllConsultations(): Promise<Consultation[]> {
    return await db.select().from(consultations);
  }

  async createConsultation(insertConsultation: InsertConsultation): Promise<Consultation> {
    const [consultation] = await db
      .insert(consultations)
      .values(insertConsultation)
      .returning();
    return consultation;
  }

  async updateConsultation(id: string, insertConsultation: InsertConsultation): Promise<Consultation> {
    const [consultation] = await db
      .update(consultations)
      .set(insertConsultation)
      .where(eq(consultations.id, id))
      .returning();
    return consultation;
  }

  async deleteConsultation(id: string): Promise<void> {
    await db.delete(consultations).where(eq(consultations.id, id));
  }

  // Exams
  async getAllExams(): Promise<Exam[]> {
    return await db.select().from(exams);
  }

  async createExam(insertExam: InsertExam): Promise<Exam> {
    const [exam] = await db.insert(exams).values(insertExam).returning();
    return exam;
  }

  async updateExam(id: string, insertExam: InsertExam): Promise<Exam> {
    const [exam] = await db
      .update(exams)
      .set(insertExam)
      .where(eq(exams.id, id))
      .returning();
    return exam;
  }

  async deleteExam(id: string): Promise<void> {
    await db.delete(exams).where(eq(exams.id, id));
  }

  // Medications
  async getAllMedications(): Promise<Medication[]> {
    return await db.select().from(medications);
  }

  async createMedication(insertMedication: InsertMedication): Promise<Medication> {
    const [medication] = await db
      .insert(medications)
      .values(insertMedication)
      .returning();
    return medication;
  }

  async updateMedication(id: string, insertMedication: InsertMedication): Promise<Medication> {
    const [medication] = await db
      .update(medications)
      .set(insertMedication)
      .where(eq(medications.id, id))
      .returning();
    return medication;
  }

  async deleteMedication(id: string): Promise<void> {
    await db.delete(medications).where(eq(medications.id, id));
  }
}

export const storage = new DatabaseStorage();
