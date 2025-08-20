import { 
  type User, 
  type InsertUser,
  type MandiPrice,
  type InsertMandiPrice,
  type SoilTestBooking,
  type InsertSoilTestBooking,
  type ContactMessage,
  type InsertContactMessage,
  type WeatherData,
  type ChatMessage,
  type InsertChatMessage
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Mandi price methods
  getMandiPrices(filters?: { cropName?: string; state?: string; mandiName?: string }): Promise<MandiPrice[]>;
  createMandiPrice(price: InsertMandiPrice): Promise<MandiPrice>;
  updateMandiPrice(id: string, price: Partial<MandiPrice>): Promise<MandiPrice | undefined>;

  // Soil test booking methods
  getSoilTestBookings(): Promise<SoilTestBooking[]>;
  getSoilTestBooking(id: string): Promise<SoilTestBooking | undefined>;
  createSoilTestBooking(booking: InsertSoilTestBooking): Promise<SoilTestBooking>;
  updateSoilTestBookingStatus(id: string, status: string): Promise<SoilTestBooking | undefined>;

  // Contact message methods
  getContactMessages(): Promise<ContactMessage[]>;
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  updateContactMessageStatus(id: string, status: string): Promise<ContactMessage | undefined>;

  // Weather data methods
  getWeatherData(location: string): Promise<WeatherData | undefined>;
  createWeatherData(data: Omit<WeatherData, 'id' | 'lastUpdated'>): Promise<WeatherData>;
  updateWeatherData(location: string, data: Partial<WeatherData>): Promise<WeatherData | undefined>;

  // Chat message methods
  getChatMessages(): Promise<ChatMessage[]>;
  createChatMessage(message: InsertChatMessage & { response: string }): Promise<ChatMessage>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private mandiPrices: Map<string, MandiPrice>;
  private soilTestBookings: Map<string, SoilTestBooking>;
  private contactMessages: Map<string, ContactMessage>;
  private weatherData: Map<string, WeatherData>;
  private chatMessages: Map<string, ChatMessage>;

  constructor() {
    this.users = new Map();
    this.mandiPrices = new Map();
    this.soilTestBookings = new Map();
    this.contactMessages = new Map();
    this.weatherData = new Map();
    this.chatMessages = new Map();

    // Initialize with some sample mandi prices
    this.initializeSampleData();
  }

  private initializeSampleData() {
    const samplePrices: MandiPrice[] = [
      {
        id: randomUUID(),
        cropName: "Wheat",
        mandiName: "Ludhiana",
        state: "Punjab",
        currentPrice: "2150",
        previousPrice: "2100",
        unit: "quintal",
        lastUpdated: new Date(),
      },
      {
        id: randomUUID(),
        cropName: "Rice (Basmati)",
        mandiName: "Karnal",
        state: "Haryana",
        currentPrice: "3200",
        previousPrice: "3225",
        unit: "quintal",
        lastUpdated: new Date(),
      },
      {
        id: randomUUID(),
        cropName: "Cotton",
        mandiName: "Sirsa",
        state: "Haryana",
        currentPrice: "7800",
        previousPrice: "7700",
        unit: "quintal",
        lastUpdated: new Date(),
      },
      {
        id: randomUUID(),
        cropName: "Sugarcane",
        mandiName: "Meerut",
        state: "Uttar Pradesh",
        currentPrice: "350",
        previousPrice: "345",
        unit: "quintal",
        lastUpdated: new Date(),
      },
    ];

    samplePrices.forEach(price => {
      this.mandiPrices.set(price.id, price);
    });
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Mandi price methods
  async getMandiPrices(filters?: { cropName?: string; state?: string; mandiName?: string }): Promise<MandiPrice[]> {
    let prices = Array.from(this.mandiPrices.values());
    
    if (filters) {
      if (filters.cropName) {
        prices = prices.filter(p => p.cropName.toLowerCase().includes(filters.cropName!.toLowerCase()));
      }
      if (filters.state) {
        prices = prices.filter(p => p.state.toLowerCase().includes(filters.state!.toLowerCase()));
      }
      if (filters.mandiName) {
        prices = prices.filter(p => p.mandiName.toLowerCase().includes(filters.mandiName!.toLowerCase()));
      }
    }
    
    return prices.sort((a, b) => new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime());
  }

  async createMandiPrice(insertPrice: InsertMandiPrice): Promise<MandiPrice> {
    const id = randomUUID();
    const price: MandiPrice = { 
      ...insertPrice, 
      id, 
      lastUpdated: new Date() 
    };
    this.mandiPrices.set(id, price);
    return price;
  }

  async updateMandiPrice(id: string, updateData: Partial<MandiPrice>): Promise<MandiPrice | undefined> {
    const price = this.mandiPrices.get(id);
    if (!price) return undefined;

    const updatedPrice = { ...price, ...updateData, lastUpdated: new Date() };
    this.mandiPrices.set(id, updatedPrice);
    return updatedPrice;
  }

  // Soil test booking methods
  async getSoilTestBookings(): Promise<SoilTestBooking[]> {
    return Array.from(this.soilTestBookings.values())
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async getSoilTestBooking(id: string): Promise<SoilTestBooking | undefined> {
    return this.soilTestBookings.get(id);
  }

  async createSoilTestBooking(insertBooking: InsertSoilTestBooking): Promise<SoilTestBooking> {
    const id = randomUUID();
    const booking: SoilTestBooking = { 
      ...insertBooking, 
      id, 
      status: "pending",
      createdAt: new Date(),
      collectionDate: insertBooking.collectionDate || null,
      farmSize: insertBooking.farmSize || null,
      currentCrop: insertBooking.currentCrop || null,
      additionalInfo: insertBooking.additionalInfo || null
    };
    this.soilTestBookings.set(id, booking);
    return booking;
  }

  async updateSoilTestBookingStatus(id: string, status: string): Promise<SoilTestBooking | undefined> {
    const booking = this.soilTestBookings.get(id);
    if (!booking) return undefined;

    const updatedBooking = { ...booking, status };
    this.soilTestBookings.set(id, updatedBooking);
    return updatedBooking;
  }

  // Contact message methods
  async getContactMessages(): Promise<ContactMessage[]> {
    return Array.from(this.contactMessages.values())
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async createContactMessage(insertMessage: InsertContactMessage): Promise<ContactMessage> {
    const id = randomUUID();
    const message: ContactMessage = { 
      ...insertMessage, 
      id, 
      status: "unread",
      createdAt: new Date(),
      email: insertMessage.email || null
    };
    this.contactMessages.set(id, message);
    return message;
  }

  async updateContactMessageStatus(id: string, status: string): Promise<ContactMessage | undefined> {
    const message = this.contactMessages.get(id);
    if (!message) return undefined;

    const updatedMessage = { ...message, status };
    this.contactMessages.set(id, updatedMessage);
    return updatedMessage;
  }

  // Weather data methods
  async getWeatherData(location: string): Promise<WeatherData | undefined> {
    return this.weatherData.get(location);
  }

  async createWeatherData(data: Omit<WeatherData, 'id' | 'lastUpdated'>): Promise<WeatherData> {
    const id = randomUUID();
    const weatherRecord: WeatherData = { 
      ...data, 
      id, 
      lastUpdated: new Date(),
      uvIndex: data.uvIndex || null,
      forecast: data.forecast || null
    };
    this.weatherData.set(data.location, weatherRecord);
    return weatherRecord;
  }

  async updateWeatherData(location: string, updateData: Partial<WeatherData>): Promise<WeatherData | undefined> {
    const data = this.weatherData.get(location);
    if (!data) return undefined;

    const updatedData = { ...data, ...updateData, lastUpdated: new Date() };
    this.weatherData.set(location, updatedData);
    return updatedData;
  }

  // Chat message methods
  async getChatMessages(): Promise<ChatMessage[]> {
    return Array.from(this.chatMessages.values())
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async createChatMessage(data: InsertChatMessage & { response: string }): Promise<ChatMessage> {
    const id = randomUUID();
    const message: ChatMessage = { 
      ...data, 
      id, 
      createdAt: new Date() 
    };
    this.chatMessages.set(id, message);
    return message;
  }
}

export const storage = new MemStorage();
