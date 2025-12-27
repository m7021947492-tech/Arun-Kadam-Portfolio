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
    { category: "Marathi Film", title: "Jugad" },
    { category: "Marathi Film", title: "Yere Yere Paisa" },
    { category: "Marathi Film", title: "Paisach Paisa" },
    { category: "Marathi Film", title: "Jalsa" },
    { category: "Marathi Film", title: "Kuber" },
    { category: "Marathi Film", title: "Nana Mama" },
    { category: "Marathi Film", title: "Garud" },
    { category: "Marathi Film", title: "Dhav Dhav" },
    { category: "Marathi Film", title: "Tata Birla Ani Laila" },
    { category: "Marathi Film", title: "Janata Janardan" },
    { category: "Marathi Film", title: "Sasubai Geli Chorila" },

    // Hindi Films
    { category: "Hindi Film", title: "Pran Jaye Par Shaan Na Jaye" },
    { category: "Hindi Film", title: "Hathyar" },
    { category: "Hindi Film", title: "Kafila" },
    { category: "Hindi Film", title: "Dil Toh Baccha Hai Ji" },
    { category: "Hindi Film", title: "Chalo Dilli" },

    // Marathi Serials
    { category: "Marathi Serial", title: "Maharashtrachi Hasyajatra" },
    { category: "Marathi Serial", title: "Comedy Express" },
    { category: "Marathi Serial", title: "Comedychi Jatra" },
    { category: "Marathi Serial", title: "Chaar Diwas Sasuche" },
    { category: "Marathi Serial", title: "Kon Honar Marathi Crorepati" },
    { category: "Marathi Serial", title: "Khul Ja Sim Sim" },
    { category: "Marathi Serial", title: "Comedy Dot Com" },

    // Hindi Serials
    { category: "Hindi Serial", title: "Taarak Mehta Ka Ooltah Chashmah" },
    { category: "Hindi Serial", title: "Tu Tu Main Main" },
    { category: "Hindi Serial", title: "Sahib Biwi Aur TV" },
    { category: "Hindi Serial", title: "Family No. 1" },
    { category: "Hindi Serial", title: "Kehta Hai Dil" },

    // Web Series
    { category: "Web Series", title: "Rait (Hindi)" },

    // Theatre
    { category: "Theatre", title: "Maharashtra Chi Lokdhara", details: "Dir. Shahir Sable" },
    { category: "Theatre", title: "Natarang", details: "Dir. Sayaji Shinde" },
    { category: "Theatre", title: "Lekure Udand Zhali" },
    { category: "Theatre", title: "Bakri" },
    { category: "Theatre", title: "Paisach Paisa" },
    { category: "Theatre", title: "Mr. & Mrs. 36" },

    // Directed Plays
    { category: "Directed Play", title: "Gadhvach Lagn" },
    { category: "Directed Play", title: "Vanj Mati" },
    { category: "Directed Play", title: "Fountain Company" },
    { category: "Directed Play", title: "Paisach Paisa" },

    // Ads
    { category: "Advertisement", title: "Rupit Mix Cement" },
    { category: "Advertisement", title: "JM Mutual Fund" },
    { category: "Advertisement", title: "Philips" },
    { category: "Advertisement", title: "Zandu" },
    { category: "Advertisement", title: "Castrol" },
    { category: "Advertisement", title: "Super Max Lotto" },
    { category: "Advertisement", title: "MTV Promo", details: "Actor & Assistant Director" },
    { category: "Advertisement", title: "50-50" },

    // Awards
    { category: "Award", title: "P. B. Bhave Smruti Ekankika Competition", year: "1991", details: "Best Actor" },
    { category: "Award", title: "Suphala Trophy (RCF) Ekankika", year: "1992", details: "Best Actor" },
    { category: "Award", title: "Bharatiya Lok Kala Sangh, Mumbai", year: "1993", details: "Best Comic Actor" },
  ];

  for (const project of projects) {
    await storage.createProject(project);
  }
  console.log("Database seeded successfully!");
}
