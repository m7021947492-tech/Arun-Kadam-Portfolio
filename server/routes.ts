import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.projects.list.path, async (req, res) => {
    const projects = await storage.getProjects();
    res.json(projects);
  });

  app.post(api.inquiries.create.path, async (req, res) => {
    try {
      const input = api.inquiries.create.input.parse(req.body);
      const inquiry = await storage.createInquiry(input);
      res.status(201).json(inquiry);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Seed Data
  seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingProjects = await storage.getProjects();
  if (existingProjects.length > 0) return;

  const projects = [
    // Marathi Films
    { category: "marathi_film", title: "Jugad" },
    { category: "marathi_film", title: "Yere Yere Paisa" },
    { category: "marathi_film", title: "Paisach Paisa" },
    { category: "marathi_film", title: "Jalsa" },
    { category: "marathi_film", title: "Kuber" },
    { category: "marathi_film", title: "Nana Mama" },
    { category: "marathi_film", title: "Garud" },
    { category: "marathi_film", title: "Dhav Dhav" },
    { category: "marathi_film", title: "Tata Birla Ani Laila" },
    { category: "marathi_film", title: "Janata Janardan" },
    { category: "marathi_film", title: "Sasubai Geli Chorila" },

    // Hindi Films
    { category: "hindi_film", title: "Pran Jaye Par Shaan Na Jaye" },
    { category: "hindi_film", title: "Hathyar" },
    { category: "hindi_film", title: "Kafila" },
    { category: "hindi_film", title: "Dil Toh Baccha Hai Ji" },
    { category: "hindi_film", title: "Chalo Dilli" },

    // Marathi Serials
    { category: "marathi_serial", title: "Maharashtrachi Hasyajatra" },
    { category: "marathi_serial", title: "Comedy Express" },
    { category: "marathi_serial", title: "Comedychi Jatra" },
    { category: "marathi_serial", title: "Chaar Diwas Sasuche" },
    { category: "marathi_serial", title: "Kon Honar Marathi Crorepati" },
    { category: "marathi_serial", title: "Khul Ja Sim Sim" },
    { category: "marathi_serial", title: "Comedy Dot Com" },

    // Hindi Serials
    { category: "hindi_serial", title: "Taarak Mehta Ka Ooltah Chashmah" },
    { category: "hindi_serial", title: "Tu Tu Main Main" },
    { category: "hindi_serial", title: "Sahib Biwi Aur TV" },
    { category: "hindi_serial", title: "Family No. 1" },
    { category: "hindi_serial", title: "Kehta Hai Dil" },

    // Web Series
    { category: "web_series", title: "Rait (Hindi)" },

    // Theatre
    { category: "theatre", title: "Maharashtra Chi Lokdhara", details: "Dir. Shahir Sable" },
    { category: "theatre", title: "Natarang", details: "Dir. Sayaji Shinde" },
    { category: "theatre", title: "Lekure Udand Zhali" },
    { category: "theatre", title: "Bakri" },
    { category: "theatre", title: "Paisach Paisa" },
    { category: "theatre", title: "Mr. & Mrs. 36" },

    // Awards
    { category: "award", title: "P. B. Bhave Smruti Ekankika Competition", year: "1991", details: "Best Actor" },
    { category: "award", title: "Suphala Trophy (RCF) Ekankika", year: "1992", details: "Best Actor" },
    { category: "award", title: "Bharatiya Lok Kala Sangh, Mumbai", year: "1993", details: "Best Comic Actor" },
  ];

  for (const project of projects) {
    await storage.createProject(project);
  }
  console.log("Database seeded successfully!");
}
