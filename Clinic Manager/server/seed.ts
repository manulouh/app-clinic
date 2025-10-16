import { db } from "./db";
import { users } from "@shared/schema";
import bcrypt from "bcrypt";

async function seed() {
  console.log("Seeding database...");

  // Check if users already exist
  const existingUsers = await db.select().from(users);
  if (existingUsers.length > 0) {
    console.log("Database already seeded, skipping...");
    return;
  }

  // Hash passwords
  const saltRounds = 10;
  const hashedAdmin = await bcrypt.hash("admin123", saltRounds);
  const hashedMedecin = await bcrypt.hash("medecin123", saltRounds);
  const hashedReception = await bcrypt.hash("reception123", saltRounds);

  // Insert demo users with hashed passwords
  const demoUsers = [
    {
      nom: "Admin",
      email: "admin@clinic.com",
      password: hashedAdmin,
      role: "Admin",
    },
    {
      nom: "Dr. Martin",
      email: "medecin@clinic.com",
      password: hashedMedecin,
      role: "Médecin",
    },
    {
      nom: "Sophie Dupont",
      email: "reception@clinic.com",
      password: hashedReception,
      role: "Réceptionniste",
    },
  ];

  await db.insert(users).values(demoUsers);
  console.log("Demo users created successfully with hashed passwords!");
  process.exit(0);
}

seed().catch((error) => {
  console.error("Error seeding database:", error);
  process.exit(1);
});
