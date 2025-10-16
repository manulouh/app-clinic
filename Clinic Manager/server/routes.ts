import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import bcrypt from "bcrypt";
import "./types";
import {
  insertUserSchema,
  insertPatientSchema,
  insertAppointmentSchema,
  insertConsultationSchema,
  insertExamSchema,
  insertMedicationSchema,
} from "@shared/schema";

// Auth middleware
function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.session.userId) {
    return res.status(401).json({ message: "Non autorisé" });
  }
  next();
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth routes
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      const user = await storage.getUserByEmail(email);

      if (!user) {
        return res.status(401).json({ message: "Email ou mot de passe incorrect" });
      }

      // Verify hashed password
      const passwordMatch = await bcrypt.compare(password, user.password);
      if (!passwordMatch) {
        return res.status(401).json({ message: "Email ou mot de passe incorrect" });
      }

      // Create session
      req.session.userId = user.id;

      // Don't send password to client
      const { password: _, ...userWithoutPassword } = user;
      res.json({ user: userWithoutPassword });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ message: "Erreur serveur" });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ message: "Erreur lors de la déconnexion" });
      }
      res.json({ success: true });
    });
  });

  app.get("/api/auth/me", async (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ message: "Non autorisé" });
    }

    try {
      const user = await storage.getUser(req.session.userId);
      if (!user) {
        return res.status(404).json({ message: "Utilisateur non trouvé" });
      }

      const { password: _, ...userWithoutPassword } = user;
      res.json({ user: userWithoutPassword });
    } catch (error) {
      console.error("Get user error:", error);
      res.status(500).json({ message: "Erreur serveur" });
    }
  });

  // User routes (protected)
  app.get("/api/users/medecins", requireAuth, async (req, res) => {
    try {
      const medecins = await storage.getAllMedecins();
      res.json(medecins);
    } catch (error) {
      console.error("Get medecins error:", error);
      res.status(500).json({ message: "Erreur serveur" });
    }
  });

  // Patient routes (protected)
  app.get("/api/patients", requireAuth, async (req, res) => {
    try {
      const patients = await storage.getAllPatients();
      res.json(patients);
    } catch (error) {
      console.error("Get patients error:", error);
      res.status(500).json({ message: "Erreur serveur" });
    }
  });

  app.post("/api/patients", requireAuth, async (req, res) => {
    try {
      const data = insertPatientSchema.parse(req.body);
      const patient = await storage.createPatient(data);
      res.json(patient);
    } catch (error) {
      console.error("Create patient error:", error);
      res.status(400).json({ message: "Données invalides" });
    }
  });

  app.put("/api/patients/:id", requireAuth, async (req, res) => {
    try {
      const data = insertPatientSchema.parse(req.body);
      const patient = await storage.updatePatient(req.params.id, data);
      res.json(patient);
    } catch (error) {
      console.error("Update patient error:", error);
      res.status(400).json({ message: "Données invalides" });
    }
  });

  app.delete("/api/patients/:id", requireAuth, async (req, res) => {
    try {
      await storage.deletePatient(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Delete patient error:", error);
      res.status(500).json({ message: "Erreur serveur" });
    }
  });

  // Appointment routes (protected)
  app.get("/api/appointments", requireAuth, async (req, res) => {
    try {
      const appointments = await storage.getAllAppointments();
      res.json(appointments);
    } catch (error) {
      console.error("Get appointments error:", error);
      res.status(500).json({ message: "Erreur serveur" });
    }
  });

  app.post("/api/appointments", requireAuth, async (req, res) => {
    try {
      const data = insertAppointmentSchema.parse(req.body);
      const appointment = await storage.createAppointment(data);
      res.json(appointment);
    } catch (error) {
      console.error("Create appointment error:", error);
      res.status(400).json({ message: "Données invalides" });
    }
  });

  app.put("/api/appointments/:id", requireAuth, async (req, res) => {
    try {
      const data = insertAppointmentSchema.parse(req.body);
      const appointment = await storage.updateAppointment(req.params.id, data);
      res.json(appointment);
    } catch (error) {
      console.error("Update appointment error:", error);
      res.status(400).json({ message: "Données invalides" });
    }
  });

  app.delete("/api/appointments/:id", requireAuth, async (req, res) => {
    try {
      await storage.deleteAppointment(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Delete appointment error:", error);
      res.status(500).json({ message: "Erreur serveur" });
    }
  });

  // Consultation routes (protected)
  app.get("/api/consultations", requireAuth, async (req, res) => {
    try {
      const consultations = await storage.getAllConsultations();
      res.json(consultations);
    } catch (error) {
      console.error("Get consultations error:", error);
      res.status(500).json({ message: "Erreur serveur" });
    }
  });

  app.post("/api/consultations", requireAuth, async (req, res) => {
    try {
      const data = insertConsultationSchema.parse(req.body);
      const consultation = await storage.createConsultation(data);
      res.json(consultation);
    } catch (error) {
      console.error("Create consultation error:", error);
      res.status(400).json({ message: "Données invalides" });
    }
  });

  app.put("/api/consultations/:id", requireAuth, async (req, res) => {
    try {
      const data = insertConsultationSchema.parse(req.body);
      const consultation = await storage.updateConsultation(req.params.id, data);
      res.json(consultation);
    } catch (error) {
      console.error("Update consultation error:", error);
      res.status(400).json({ message: "Données invalides" });
    }
  });

  app.delete("/api/consultations/:id", requireAuth, async (req, res) => {
    try {
      await storage.deleteConsultation(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Delete consultation error:", error);
      res.status(500).json({ message: "Erreur serveur" });
    }
  });

  // Exam routes (protected)
  app.get("/api/exams", requireAuth, async (req, res) => {
    try {
      const exams = await storage.getAllExams();
      res.json(exams);
    } catch (error) {
      console.error("Get exams error:", error);
      res.status(500).json({ message: "Erreur serveur" });
    }
  });

  app.post("/api/exams", requireAuth, async (req, res) => {
    try {
      const data = insertExamSchema.parse(req.body);
      const exam = await storage.createExam(data);
      res.json(exam);
    } catch (error) {
      console.error("Create exam error:", error);
      res.status(400).json({ message: "Données invalides" });
    }
  });

  app.put("/api/exams/:id", requireAuth, async (req, res) => {
    try {
      const data = insertExamSchema.parse(req.body);
      const exam = await storage.updateExam(req.params.id, data);
      res.json(exam);
    } catch (error) {
      console.error("Update exam error:", error);
      res.status(400).json({ message: "Données invalides" });
    }
  });

  app.delete("/api/exams/:id", requireAuth, async (req, res) => {
    try {
      await storage.deleteExam(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Delete exam error:", error);
      res.status(500).json({ message: "Erreur serveur" });
    }
  });

  // Medication routes (protected)
  app.get("/api/medications", requireAuth, async (req, res) => {
    try {
      const medications = await storage.getAllMedications();
      res.json(medications);
    } catch (error) {
      console.error("Get medications error:", error);
      res.status(500).json({ message: "Erreur serveur" });
    }
  });

  app.post("/api/medications", requireAuth, async (req, res) => {
    try {
      const data = insertMedicationSchema.parse(req.body);
      const medication = await storage.createMedication(data);
      res.json(medication);
    } catch (error) {
      console.error("Create medication error:", error);
      res.status(400).json({ message: "Données invalides" });
    }
  });

  app.put("/api/medications/:id", requireAuth, async (req, res) => {
    try {
      const data = insertMedicationSchema.parse(req.body);
      const medication = await storage.updateMedication(req.params.id, data);
      res.json(medication);
    } catch (error) {
      console.error("Update medication error:", error);
      res.status(400).json({ message: "Données invalides" });
    }
  });

  app.delete("/api/medications/:id", requireAuth, async (req, res) => {
    try {
      await storage.deleteMedication(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Delete medication error:", error);
      res.status(500).json({ message: "Erreur serveur" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
