import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertSoilTestBookingSchema, 
  insertContactMessageSchema, 
  insertChatMessageSchema 
} from "@shared/schema";
import { geminiService } from "./services/gemini-service";
import { weatherService } from "./services/weather-service";

export async function registerRoutes(app: Express): Promise<Server> {
  // Mandi Prices API
  app.get("/api/mandi-prices", async (req, res) => {
    try {
      const { cropName, state, mandiName } = req.query;
      const filters = {
        cropName: cropName as string,
        state: state as string,
        mandiName: mandiName as string
      };
      
      const prices = await storage.getMandiPrices(filters);
      res.json(prices);
    } catch (error) {
      console.error("Error fetching mandi prices:", error);
      res.status(500).json({ message: "Failed to fetch mandi prices" });
    }
  });

  // Weather API
  app.get("/api/weather/:location", async (req, res) => {
    try {
      const { location } = req.params;
      
      // Check if we have cached weather data
      const cachedData = await storage.getWeatherData(location);
      const now = new Date();
      
      if (cachedData && (now.getTime() - new Date(cachedData.lastUpdated).getTime()) < 30 * 60 * 1000) {
        // Return cached data if less than 30 minutes old
        res.json(cachedData);
        return;
      }

      // Fetch fresh weather data
      const weatherData = await weatherService.getCurrentWeather(location);
      
      // Store in cache
      const stored = await storage.createWeatherData({
        location: weatherData.location,
        temperature: weatherData.temperature.toString(),
        humidity: weatherData.humidity,
        windSpeed: weatherData.windSpeed.toString(),
        description: weatherData.description,
        uvIndex: weatherData.uvIndex || null,
        forecast: null
      });

      res.json(stored);
    } catch (error) {
      console.error("Error fetching weather data:", error);
      res.status(500).json({ message: "Failed to fetch weather data" });
    }
  });

  // Weather Forecast API
  app.get("/api/weather/:location/forecast", async (req, res) => {
    try {
      const { location } = req.params;
      const forecast = await weatherService.getForecast(location);
      res.json(forecast);
    } catch (error) {
      console.error("Error fetching weather forecast:", error);
      res.status(500).json({ message: "Failed to fetch weather forecast" });
    }
  });

  // Soil Test Booking API
  app.post("/api/soil-test-booking", async (req, res) => {
    try {
      const validatedData = insertSoilTestBookingSchema.parse(req.body);
      const booking = await storage.createSoilTestBooking(validatedData);
      res.json(booking);
    } catch (error) {
      console.error("Error creating soil test booking:", error);
      res.status(400).json({ message: "Invalid booking data" });
    }
  });

  app.get("/api/soil-test-bookings", async (req, res) => {
    try {
      const bookings = await storage.getSoilTestBookings();
      res.json(bookings);
    } catch (error) {
      console.error("Error fetching soil test bookings:", error);
      res.status(500).json({ message: "Failed to fetch bookings" });
    }
  });

  // Contact Messages API
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactMessageSchema.parse(req.body);
      const message = await storage.createContactMessage(validatedData);
      res.json(message);
    } catch (error) {
      console.error("Error creating contact message:", error);
      res.status(400).json({ message: "Invalid contact data" });
    }
  });

  app.get("/api/contact-messages", async (req, res) => {
    try {
      const messages = await storage.getContactMessages();
      res.json(messages);
    } catch (error) {
      console.error("Error fetching contact messages:", error);
      res.status(500).json({ message: "Failed to fetch messages" });
    }
  });

  // Chatbot API
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, language = "en" } = req.body;
      
      if (!message) {
        return res.status(400).json({ message: "Message is required" });
      }

      const chatResponse = await geminiService.getChatResponse(message, language);
      
      // Store chat message
      const storedMessage = await storage.createChatMessage({
        message,
        language,
        response: chatResponse.response
      });

      res.json({
        response: chatResponse.response,
        language: chatResponse.language,
        id: storedMessage.id
      });
    } catch (error) {
      console.error("Error processing chat message:", error);
      res.status(500).json({ message: "Failed to process chat message" });
    }
  });

  // Insurance Premium Calculator API
  app.post("/api/insurance/calculate", async (req, res) => {
    try {
      const { cropType, area, sumInsured, state } = req.body;
      
      if (!cropType || !area || !sumInsured || !state) {
        return res.status(400).json({ message: "All fields are required" });
      }

      // Simple premium calculation logic
      const baseRate = 0.02; // 2% base rate
      const stateMultiplier = state === "punjab" ? 0.8 : state === "haryana" ? 0.9 : 1.0;
      const cropMultiplier = cropType === "cotton" ? 1.2 : cropType === "sugarcane" ? 1.1 : 1.0;
      
      const totalSumInsured = parseFloat(area) * parseFloat(sumInsured);
      const premium = totalSumInsured * baseRate * stateMultiplier * cropMultiplier;
      const subsidyRate = 0.75; // 75% subsidy
      const farmerPremium = premium * (1 - subsidyRate);

      res.json({
        totalSumInsured,
        totalPremium: Math.round(premium),
        subsidyAmount: Math.round(premium * subsidyRate),
        farmerPremium: Math.round(farmerPremium),
        subsidyPercentage: subsidyRate * 100
      });
    } catch (error) {
      console.error("Error calculating insurance premium:", error);
      res.status(500).json({ message: "Failed to calculate premium" });
    }
  });

  // Government Schemes API
  app.get("/api/schemes", async (req, res) => {
    try {
      const schemes = [
        {
          id: "pm-kisan",
          name: "PM-KISAN Scheme",
          description: "Direct income support of ₹6,000 per year to small and marginal farmers.",
          amount: "₹2,000 per installment",
          eligibility: "Small and marginal farmers",
          category: "income-support"
        },
        {
          id: "kisan-credit-card",
          name: "Kisan Credit Card",
          description: "Easy credit access for farming needs with subsidized interest rates.",
          amount: "Up to ₹3 Lakh",
          eligibility: "All farmers",
          category: "credit"
        },
        {
          id: "soil-health-card",
          name: "Soil Health Card",
          description: "Free soil testing and nutrient recommendations for optimal crop yield.",
          amount: "Free Testing",
          eligibility: "All farmers",
          category: "testing"
        }
      ];
      
      res.json(schemes);
    } catch (error) {
      console.error("Error fetching schemes:", error);
      res.status(500).json({ message: "Failed to fetch schemes" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
