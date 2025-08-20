import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, timestamp, jsonb, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const mandiPrices = pgTable("mandi_prices", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  cropName: text("crop_name").notNull(),
  mandiName: text("mandi_name").notNull(),
  state: text("state").notNull(),
  currentPrice: decimal("current_price", { precision: 10, scale: 2 }).notNull(),
  previousPrice: decimal("previous_price", { precision: 10, scale: 2 }),
  unit: text("unit").notNull().default("quintal"),
  lastUpdated: timestamp("last_updated").notNull().defaultNow(),
});

export const soilTestBookings = pgTable("soil_test_bookings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  location: text("location").notNull(),
  farmSize: decimal("farm_size", { precision: 8, scale: 2 }),
  currentCrop: text("current_crop"),
  collectionDate: timestamp("collection_date"),
  additionalInfo: text("additional_info"),
  status: text("status").notNull().default("pending"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const contactMessages = pgTable("contact_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  status: text("status").notNull().default("unread"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const weatherData = pgTable("weather_data", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  location: text("location").notNull(),
  temperature: decimal("temperature", { precision: 5, scale: 2 }).notNull(),
  humidity: integer("humidity").notNull(),
  windSpeed: decimal("wind_speed", { precision: 5, scale: 2 }).notNull(),
  description: text("description").notNull(),
  uvIndex: integer("uv_index"),
  forecast: jsonb("forecast"),
  lastUpdated: timestamp("last_updated").notNull().defaultNow(),
});

export const chatMessages = pgTable("chat_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  message: text("message").notNull(),
  response: text("response").notNull(),
  language: text("language").notNull().default("en"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertMandiPriceSchema = createInsertSchema(mandiPrices).pick({
  cropName: true,
  mandiName: true,
  state: true,
  currentPrice: true,
  previousPrice: true,
  unit: true,
});

export const insertSoilTestBookingSchema = createInsertSchema(soilTestBookings).pick({
  name: true,
  phone: true,
  location: true,
  farmSize: true,
  currentCrop: true,
  collectionDate: true,
  additionalInfo: true,
});

export const insertContactMessageSchema = createInsertSchema(contactMessages).pick({
  name: true,
  phone: true,
  email: true,
  subject: true,
  message: true,
});

export const insertChatMessageSchema = createInsertSchema(chatMessages).pick({
  message: true,
  language: true,
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertMandiPrice = z.infer<typeof insertMandiPriceSchema>;
export type MandiPrice = typeof mandiPrices.$inferSelect;

export type InsertSoilTestBooking = z.infer<typeof insertSoilTestBookingSchema>;
export type SoilTestBooking = typeof soilTestBookings.$inferSelect;

export type InsertContactMessage = z.infer<typeof insertContactMessageSchema>;
export type ContactMessage = typeof contactMessages.$inferSelect;

export type InsertChatMessage = z.infer<typeof insertChatMessageSchema>;
export type ChatMessage = typeof chatMessages.$inferSelect;

export type WeatherData = typeof weatherData.$inferSelect;
